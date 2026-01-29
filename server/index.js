const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3001

// 中间件
app.use(cors())
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))

// 文件存储根目录
const STORAGE_ROOT = path.join(__dirname, 'exports')

// 确保存储目录存在
const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }
}

// 初始化存储目录
ensureDir(STORAGE_ROOT)

// 静态文件服务 - 用于下载已保存的文件
app.use('/exports', express.static(STORAGE_ROOT))

// 保存导出文件
app.post('/api/exports/save', (req, res) => {
  try {
    const {
      fileName,
      fileData,
      fileType,
      projectName,
      evaluator,
      evalDate,
      modelType,  // evaluation | investment | calculation
      metadata
    } = req.body

    if (!fileName || !fileData) {
      return res.status(400).json({ error: '缺少必要参数' })
    }

    // 按模型类型和项目名称组织文件夹
    const modelFolder = modelType || 'other'
    const projectFolder = projectName ? projectName.replace(/[\/\\:*?"<>|]/g, '_') : '未命名项目'
    const dateFolder = evalDate || new Date().toISOString().split('T')[0]

    const targetDir = path.join(STORAGE_ROOT, modelFolder, projectFolder, dateFolder)
    ensureDir(targetDir)

    // 生成唯一文件名（避免覆盖）
    const timestamp = Date.now()
    const finalFileName = `${path.basename(fileName, path.extname(fileName))}_${timestamp}${path.extname(fileName)}`
    const filePath = path.join(targetDir, finalFileName)

    // 保存文件（Base64 解码）
    const buffer = Buffer.from(fileData.split(',')[1] || fileData, 'base64')
    fs.writeFileSync(filePath, buffer)

    // 保存元数据
    const metadataPath = path.join(targetDir, `${finalFileName}.meta.json`)
    const metaInfo = {
      originalName: fileName,
      savedName: finalFileName,
      fileType,
      projectName,
      evaluator,
      evalDate,
      modelType,
      savedAt: new Date().toISOString(),
      ...metadata
    }
    fs.writeFileSync(metadataPath, JSON.stringify(metaInfo, null, 2))

    res.json({
      success: true,
      message: '文件保存成功',
      filePath: `/exports/${modelFolder}/${projectFolder}/${dateFolder}/${finalFileName}`,
      metadata: metaInfo
    })
  } catch (error) {
    console.error('保存文件失败:', error)
    res.status(500).json({ error: '保存文件失败', details: error.message })
  }
})

// 获取历史记录列表
app.get('/api/exports/history', (req, res) => {
  try {
    const { modelType, projectName, startDate, endDate } = req.query
    const history = []

    const scanDir = (dir, relativePath = '') => {
      if (!fs.existsSync(dir)) return

      const items = fs.readdirSync(dir)
      for (const item of items) {
        const itemPath = path.join(dir, item)
        const stat = fs.statSync(itemPath)

        if (stat.isDirectory()) {
          scanDir(itemPath, path.join(relativePath, item))
        } else if (item.endsWith('.meta.json')) {
          try {
            const meta = JSON.parse(fs.readFileSync(itemPath, 'utf-8'))
            const filePath = itemPath.replace('.meta.json', '')

            // 过滤条件
            if (modelType && meta.modelType !== modelType) continue
            if (projectName && !meta.projectName?.includes(projectName)) continue
            if (startDate && meta.evalDate < startDate) continue
            if (endDate && meta.evalDate > endDate) continue

            history.push({
              ...meta,
              downloadUrl: `/exports/${relativePath.replace('.meta.json', '')}`.replace(/\\/g, '/'),
              fileExists: fs.existsSync(filePath)
            })
          } catch (e) {
            // 忽略无法解析的元数据文件
          }
        }
      }
    }

    scanDir(STORAGE_ROOT)

    // 按保存时间倒序排列
    history.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))

    res.json({
      success: true,
      total: history.length,
      data: history
    })
  } catch (error) {
    console.error('获取历史记录失败:', error)
    res.status(500).json({ error: '获取历史记录失败', details: error.message })
  }
})

// 删除导出文件
app.delete('/api/exports/:modelType/:projectName/:date/:fileName', (req, res) => {
  try {
    const { modelType, projectName, date, fileName } = req.params
    const filePath = path.join(STORAGE_ROOT, modelType, projectName, date, fileName)
    const metaPath = filePath + '.meta.json'

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
    }
    if (fs.existsSync(metaPath)) {
      fs.unlinkSync(metaPath)
    }

    res.json({ success: true, message: '文件删除成功' })
  } catch (error) {
    console.error('删除文件失败:', error)
    res.status(500).json({ error: '删除文件失败', details: error.message })
  }
})

// 获取项目列表（用于筛选）
app.get('/api/exports/projects', (req, res) => {
  try {
    const projects = new Set()

    const scanDir = (dir) => {
      if (!fs.existsSync(dir)) return

      const items = fs.readdirSync(dir)
      for (const item of items) {
        const itemPath = path.join(dir, item)
        if (fs.statSync(itemPath).isDirectory()) {
          // 第二层目录是项目名称
          const subItems = fs.readdirSync(itemPath)
          for (const subItem of subItems) {
            if (fs.statSync(path.join(itemPath, subItem)).isDirectory()) {
              projects.add(subItem)
            }
          }
        }
      }
    }

    scanDir(STORAGE_ROOT)

    res.json({
      success: true,
      data: Array.from(projects).sort()
    })
  } catch (error) {
    res.status(500).json({ error: '获取项目列表失败' })
  }
})

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`)
  console.log(`文件存储目录: ${STORAGE_ROOT}`)
})
