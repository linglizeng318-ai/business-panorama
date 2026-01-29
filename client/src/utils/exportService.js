const API_BASE = 'http://localhost:3001'

/**
 * 将文件保存到服务器
 * @param {Object} options
 * @param {Blob} options.blob - 文件 Blob 对象
 * @param {string} options.fileName - 文件名
 * @param {string} options.fileType - 文件类型 (pdf/docx)
 * @param {string} options.projectName - 项目名称
 * @param {string} options.evaluator - 评估人
 * @param {string} options.evalDate - 评估日期
 * @param {string} options.modelType - 模型类型 (evaluation/investment/calculation)
 * @param {Object} options.metadata - 额外元数据
 */
export const saveToServer = async (options) => {
  const {
    blob,
    fileName,
    fileType,
    projectName,
    evaluator,
    evalDate,
    modelType,
    metadata = {}
  } = options

  try {
    // 将 Blob 转换为 Base64
    const reader = new FileReader()
    const base64Promise = new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
    })
    reader.readAsDataURL(blob)
    const fileData = await base64Promise

    const response = await fetch(`${API_BASE}/api/exports/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fileName,
        fileData,
        fileType,
        projectName,
        evaluator,
        evalDate,
        modelType,
        metadata
      })
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || '保存失败')
    }

    return result
  } catch (error) {
    console.error('保存到服务器失败:', error)
    throw error
  }
}

/**
 * 获取历史记录
 * @param {Object} filters
 * @param {string} filters.modelType - 模型类型
 * @param {string} filters.projectName - 项目名称
 * @param {string} filters.startDate - 开始日期
 * @param {string} filters.endDate - 结束日期
 */
export const getHistory = async (filters = {}) => {
  try {
    const params = new URLSearchParams()
    if (filters.modelType) params.append('modelType', filters.modelType)
    if (filters.projectName) params.append('projectName', filters.projectName)
    if (filters.startDate) params.append('startDate', filters.startDate)
    if (filters.endDate) params.append('endDate', filters.endDate)

    const response = await fetch(`${API_BASE}/api/exports/history?${params}`)
    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || '获取历史记录失败')
    }

    return result
  } catch (error) {
    console.error('获取历史记录失败:', error)
    throw error
  }
}

/**
 * 获取项目列表
 */
export const getProjects = async () => {
  try {
    const response = await fetch(`${API_BASE}/api/exports/projects`)
    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || '获取项目列表失败')
    }

    return result.data
  } catch (error) {
    console.error('获取项目列表失败:', error)
    throw error
  }
}

/**
 * 删除导出文件
 */
export const deleteExport = async (filePath) => {
  try {
    // 从路径中解析参数
    const parts = filePath.replace('/exports/', '').split('/')
    const [modelType, projectName, date, fileName] = parts

    const response = await fetch(
      `${API_BASE}/api/exports/${encodeURIComponent(modelType)}/${encodeURIComponent(projectName)}/${encodeURIComponent(date)}/${encodeURIComponent(fileName)}`,
      { method: 'DELETE' }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || '删除失败')
    }

    return result
  } catch (error) {
    console.error('删除文件失败:', error)
    throw error
  }
}

/**
 * 获取文件下载链接
 */
export const getDownloadUrl = (filePath) => {
  return `${API_BASE}${filePath}`
}
