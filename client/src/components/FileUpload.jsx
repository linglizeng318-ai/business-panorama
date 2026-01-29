import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { Modal, Form, Input, Select, Button, Progress, Tag } from 'antd'
import {
  Upload,
  X,
  FileText,
  FileSpreadsheet,
  FileType,
  File,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

const { TextArea } = Input

// 支持的文件类型
const ACCEPTED_TYPES = {
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'application/pdf': ['.pdf'],
  'text/markdown': ['.md'],
  'text/plain': ['.txt'],
}

const MAX_SIZE = 50 * 1024 * 1024 // 50MB
const MAX_FILES = 10

// 业务线选项
const businessLines = [
  { label: '前策顾问', value: '前策' },
  { label: '管理咨询', value: '咨询' },
  { label: '招商运营', value: '招商' },
  { label: '运营管理', value: '运营' },
  { label: '工程管理', value: '工程' },
  { label: '客户服务', value: '客服' },
]

// 文档类型选项
const documentTypes = [
  { label: '标准规范', value: 'standard' },
  { label: '流程文档', value: 'process' },
  { label: '模板文件', value: 'template' },
  { label: '案例库', value: 'case' },
  { label: '测算模型', value: 'model' },
  { label: '培训资料', value: 'training' },
]

// 获取文件图标
const getFileIcon = (filename) => {
  const ext = filename.split('.').pop()?.toLowerCase()
  switch (ext) {
    case 'docx':
    case 'doc':
      return <FileText size={20} color="#2563eb" />
    case 'xlsx':
    case 'xls':
      return <FileSpreadsheet size={20} color="#16a34a" />
    case 'pptx':
    case 'ppt':
      return <FileType size={20} color="#ea580c" />
    case 'pdf':
      return <FileText size={20} color="#dc2626" />
    default:
      return <File size={20} color="#64748b" />
  }
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function FileUpload({ pageType = 'knowledge', onUploadComplete }) {
  const [files, setFiles] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const [form] = Form.useForm()

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    // 处理被拒绝的文件
    rejectedFiles.forEach(({ file, errors }) => {
      errors.forEach(error => {
        if (error.code === 'file-too-large') {
          toast.error(`${file.name} 超过50MB限制`)
        } else if (error.code === 'file-invalid-type') {
          toast.error(`${file.name} 格式不支持`)
        }
      })
    })

    // 检查文件数量限制
    if (files.length + acceptedFiles.length > MAX_FILES) {
      toast.error(`最多只能上传${MAX_FILES}个文件`)
      return
    }

    // 添加新文件
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending',
    }))

    setFiles(prev => [...prev, ...newFiles])

    if (newFiles.length > 0) {
      setModalVisible(true)
      toast.success(`已添加 ${newFiles.length} 个文件`)
    }
  }, [files])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    maxFiles: MAX_FILES,
  })

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  const handleUpload = async (values) => {
    setUploading(true)

    // 模拟上传进度
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      setUploadProgress(prev => ({ ...prev, [file.id]: 0 }))

      // 模拟上传进度
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadProgress(prev => ({ ...prev, [file.id]: progress }))
      }

      setFiles(prev => prev.map(f =>
        f.id === file.id ? { ...f, status: 'success' } : f
      ))
    }

    // 模拟上传完成
    await new Promise(resolve => setTimeout(resolve, 500))

    toast.success(`成功上传 ${files.length} 个文件`, {
      icon: <CheckCircle size={20} color="#16a34a" />,
    })

    setUploading(false)
    setModalVisible(false)
    setFiles([])
    setUploadProgress({})
    form.resetFields()

    if (onUploadComplete) {
      onUploadComplete(files, values)
    }
  }

  return (
    <>
      {/* 上传按钮 */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          type="primary"
          icon={<Upload size={16} />}
          onClick={() => setModalVisible(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            height: 40,
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          上传文档
        </Button>
      </motion.div>

      {/* 全局拖拽覆盖层 */}
      <AnimatePresence>
        {isDragActive && (
          <motion.div
            className="drag-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Upload size={64} strokeWidth={1.5} />
            <div style={{ fontSize: 24, fontWeight: 600, marginTop: 24 }}>
              释放文件即可上传
            </div>
            <div style={{ marginTop: 8, opacity: 0.7 }}>
              支持 docx、xlsx、pptx、pdf、md、txt 格式
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 上传弹窗 */}
      <Modal
        title="上传文档"
        open={modalVisible}
        onCancel={() => {
          if (!uploading) {
            setModalVisible(false)
            setFiles([])
            form.resetFields()
          }
        }}
        footer={null}
        width={680}
        maskClosable={!uploading}
        closable={!uploading}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpload}
          initialValues={{
            businessLine: pageType === 'models' ? '前策' : '招商',
            documentType: pageType === 'models' ? 'model' : 'standard',
          }}
        >
          {/* 拖拽上传区域 */}
          <div
            {...getRootProps()}
            className={`upload-dropzone ${isDragActive ? 'active' : ''}`}
            style={{ marginBottom: 24 }}
          >
            <input {...getInputProps()} />
            <Upload size={40} color="#94a3b8" strokeWidth={1.5} />
            <div style={{ marginTop: 16, fontSize: 15, color: '#475569' }}>
              拖拽文件到此处，或 <span style={{ color: '#1e3a8a', fontWeight: 500 }}>点击选择文件</span>
            </div>
            <div style={{ marginTop: 8, fontSize: 13, color: '#94a3b8' }}>
              支持 docx、xlsx、pptx、pdf、md、txt 格式，单文件最大 50MB，最多 10 个文件
            </div>
          </div>

          {/* 文件列表 */}
          {files.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ marginBottom: 12, fontWeight: 500, color: '#1e293b' }}>
                已选择 {files.length} 个文件
              </div>
              <AnimatePresence>
                {files.map((item) => (
                  <motion.div
                    key={item.id}
                    className="file-item"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    {getFileIcon(item.file.name)}
                    <div style={{ flex: 1, marginLeft: 12 }}>
                      <div style={{ fontWeight: 500, color: '#1e293b' }}>
                        {item.file.name}
                      </div>
                      <div style={{ fontSize: 12, color: '#94a3b8' }}>
                        {formatFileSize(item.file.size)}
                      </div>
                      {uploadProgress[item.id] !== undefined && (
                        <Progress
                          percent={uploadProgress[item.id]}
                          size="small"
                          showInfo={false}
                          style={{ marginTop: 4 }}
                        />
                      )}
                    </div>
                    {item.status === 'success' ? (
                      <CheckCircle size={18} color="#16a34a" />
                    ) : item.status === 'error' ? (
                      <AlertCircle size={18} color="#dc2626" />
                    ) : (
                      <Button
                        type="text"
                        size="small"
                        icon={<X size={16} />}
                        onClick={() => removeFile(item.id)}
                        disabled={uploading}
                      />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* 表单字段 */}
          <Form.Item
            name="title"
            label="文档标题"
            rules={[{ required: true, message: '请输入文档标题' }]}
          >
            <Input placeholder="请输入文档标题" />
          </Form.Item>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Form.Item
              name="businessLine"
              label="业务线"
              rules={[{ required: true, message: '请选择业务线' }]}
            >
              <Select options={businessLines} placeholder="请选择业务线" />
            </Form.Item>

            <Form.Item
              name="documentType"
              label="文档类型"
              rules={[{ required: true, message: '请选择文档类型' }]}
            >
              <Select options={documentTypes} placeholder="请选择文档类型" />
            </Form.Item>
          </div>

          <Form.Item
            name="keywords"
            label="关键词"
          >
            <Select
              mode="tags"
              placeholder="输入关键词后按回车添加"
              tokenSeparators={[',']}
            />
          </Form.Item>

          <Form.Item
            name="summary"
            label="文档摘要"
          >
            <TextArea
              rows={3}
              placeholder="请输入文档摘要（选填）"
              maxLength={500}
              showCount
            />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
            <Button
              onClick={() => {
                setModalVisible(false)
                setFiles([])
                form.resetFields()
              }}
              disabled={uploading}
            >
              取消
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={uploading}
              disabled={files.length === 0}
            >
              {uploading ? '上传中...' : '开始上传'}
            </Button>
          </div>
        </Form>
      </Modal>
    </>
  )
}

export default FileUpload
