import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card, Row, Col, Tag, Input, Select, Modal, Typography, Divider, Empty, Button, Progress, List, Tooltip } from 'antd'
import { SearchOutlined, TagOutlined, UploadOutlined, FileOutlined, DeleteOutlined, DownloadOutlined, PaperClipOutlined, FileExcelOutlined, FileWordOutlined, FilePptOutlined, FilePdfOutlined, LockOutlined } from '@ant-design/icons'
import { knowledgeItems, categories } from '../data/knowledge'
import { preloadedAttachments } from '../data/attachments'
import ReactMarkdown from 'react-markdown'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext'

const { Title, Paragraph, Text } = Typography

// 支持的文件类型
const ACCEPTED_TYPES = {
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'application/pdf': ['.pdf'],
  'text/markdown': ['.md'],
  'text/plain': ['.txt'],
  'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
}

const MAX_SIZE = 50 * 1024 * 1024 // 50MB

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

// 根据文件名获取图标
const getFileIcon = (filename) => {
  const ext = filename.split('.').pop()?.toLowerCase()
  const iconStyle = { fontSize: 24 }
  switch (ext) {
    case 'xlsx':
    case 'xls':
      return <FileExcelOutlined style={{ ...iconStyle, color: '#52c41a' }} />
    case 'docx':
    case 'doc':
      return <FileWordOutlined style={{ ...iconStyle, color: '#1890ff' }} />
    case 'pptx':
    case 'ppt':
      return <FilePptOutlined style={{ ...iconStyle, color: '#fa8c16' }} />
    case 'pdf':
      return <FilePdfOutlined style={{ ...iconStyle, color: '#f5222d' }} />
    default:
      return <FileOutlined style={{ ...iconStyle, color: '#8c8c8c' }} />
  }
}

function Knowledge() {
  const { hasPermission } = useAuth()
  const canUpload = hasPermission('upload')
  const canDelete = hasPermission('delete')

  const [searchParams, setSearchParams] = useSearchParams()
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)
  // 存储每个知识库条目的附件（初始化时加载预置附件）
  const [attachments, setAttachments] = useState(() => {
    // 深拷贝预置附件
    const initial = {}
    Object.keys(preloadedAttachments).forEach(key => {
      initial[key] = [...preloadedAttachments[key]]
    })
    return initial
  })
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  // 从URL参数打开详情
  useEffect(() => {
    const id = searchParams.get('id')
    if (id) {
      const item = knowledgeItems.find(k => k.id === id)
      if (item) {
        setSelectedItem(item)
        setModalVisible(true)
      }
    }
  }, [searchParams])

  // 过滤知识库
  const filteredItems = knowledgeItems.filter(item => {
    const matchSearch = !searchText ||
      item.title.includes(searchText) ||
      item.summary.includes(searchText) ||
      item.tags.some(tag => tag.includes(searchText))
    const matchCategory = !selectedCategory || item.category === selectedCategory
    return matchSearch && matchCategory
  })

  const handleViewDetail = (item) => {
    setSelectedItem(item)
    setModalVisible(true)
    setSearchParams({ id: item.id })
  }

  const handleCloseModal = () => {
    setModalVisible(false)
    setSelectedItem(null)
    setSearchParams({})
  }

  // 处理文件上传
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (!selectedItem) return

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

    if (acceptedFiles.length === 0) return

    setUploading(true)
    setUploadProgress(0)

    // 模拟上传进度
    const uploadFile = async (file) => {
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadProgress(progress)
      }

      const newAttachment = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toLocaleString('zh-CN'),
        file: file, // 存储文件对象以便下载
      }

      setAttachments(prev => ({
        ...prev,
        [selectedItem.id]: [...(prev[selectedItem.id] || []), newAttachment]
      }))

      toast.success(`${file.name} 上传成功`)
    }

    // 依次上传所有文件
    const uploadAll = async () => {
      for (const file of acceptedFiles) {
        await uploadFile(file)
      }
      setUploading(false)
      setUploadProgress(0)
    }

    uploadAll()
  }, [selectedItem])

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE,
    noClick: true,
    noKeyboard: true,
  })

  // 删除附件
  const handleDeleteAttachment = (attachmentId) => {
    if (!selectedItem) return
    setAttachments(prev => ({
      ...prev,
      [selectedItem.id]: (prev[selectedItem.id] || []).filter(a => a.id !== attachmentId)
    }))
    toast.success('附件已删除')
  }

  // 下载附件
  const handleDownloadAttachment = (attachment) => {
    const a = document.createElement('a')

    if (attachment.isPreloaded) {
      // 预置附件通过 URL 下载
      a.href = attachment.url
      a.download = attachment.name
    } else {
      // 用户上传的附件通过 File 对象下载
      const url = URL.createObjectURL(attachment.file)
      a.href = url
      a.download = attachment.name
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      return
    }

    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  // 获取当前选中条目的附件
  const currentAttachments = selectedItem ? (attachments[selectedItem.id] || []) : []

  const categoryColors = {
    '前策': 'blue',
    '咨询': 'purple',
    '招商': 'green',
    '运营': 'orange'
  }

  return (
    <div>
      <Title level={4} style={{ color: '#ffffff' }}>知识库</Title>
      <Paragraph style={{ color: '#d4a574', fontSize: '14px', fontStyle: 'italic', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '24px' }}>
        The biggest room in the world is the room for improvement
      </Paragraph>

      {/* 筛选栏 */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="搜索标题、内容、标签..."
              prefix={<SearchOutlined />}
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              placeholder="选择业务板块"
              allowClear
              style={{ width: '100%' }}
              value={selectedCategory || undefined}
              onChange={setSelectedCategory}
              options={categories.map(c => ({ label: c, value: c }))}
            />
          </Col>
          <Col xs={24} sm={24} md={8}>
            <Text type="secondary">共 {filteredItems.length} 条记录</Text>
          </Col>
        </Row>
      </Card>

      {/* 知识库列表 */}
      {filteredItems.length > 0 ? (
        <Row gutter={[16, 16]}>
          {filteredItems.map(item => (
            <Col xs={24} sm={12} lg={8} key={item.id}>
              <Card
                hoverable
                onClick={() => handleViewDetail(item)}
                actions={[
                  <span key="date"><Text type="secondary">{item.createdAt}</Text></span>,
                  <span key="attachments">
                    <PaperClipOutlined style={{ marginRight: 4 }} />
                    <Text type="secondary">{(attachments[item.id] || []).length}</Text>
                  </span>,
                  <span key="tags">
                    {item.tags.slice(0, 1).map(tag => (
                      <Tag key={tag} icon={<TagOutlined />}>{tag}</Tag>
                    ))}
                  </span>
                ]}
              >
                <Card.Meta
                  title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Tag color={categoryColors[item.category]}>{item.category}</Tag>
                      <span>{item.title}</span>
                    </div>
                  }
                  description={
                    <Paragraph ellipsis={{ rows: 3 }} style={{ marginBottom: 0 }}>
                      {item.summary}
                    </Paragraph>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty description="暂无匹配的知识内容" />
      )}

      {/* 详情弹窗 */}
      <Modal
        title={selectedItem?.title}
        open={modalVisible}
        onCancel={handleCloseModal}
        footer={null}
        width={800}
      >
        {selectedItem && (
          <div {...getRootProps()}>
            <input {...getInputProps()} />
            <div style={{ marginBottom: 16 }}>
              <Tag color={categoryColors[selectedItem.category]}>{selectedItem.category}</Tag>
              {selectedItem.tags.map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
              <Text type="secondary" style={{ marginLeft: 8 }}>{selectedItem.createdAt}</Text>
            </div>

            <Paragraph>{selectedItem.summary}</Paragraph>

            <Divider />

            <div className="markdown-content">
              <ReactMarkdown>{selectedItem.content}</ReactMarkdown>
            </div>

            {/* 附件区域 */}
            <Divider orientation="left">
              <PaperClipOutlined style={{ marginRight: 8 }} />
              附件 ({currentAttachments.length})
            </Divider>

            {/* 上传区域 */}
            {canUpload ? (
              <div
                style={{
                  border: isDragActive ? '2px dashed #1890ff' : '2px dashed #d9d9d9',
                  borderRadius: 8,
                  padding: 24,
                  textAlign: 'center',
                  marginBottom: 16,
                  backgroundColor: isDragActive ? '#e6f7ff' : '#fafafa',
                  transition: 'all 0.3s',
                }}
              >
                {uploading ? (
                  <div>
                    <Progress percent={uploadProgress} status="active" />
                    <Text type="secondary">正在上传...</Text>
                  </div>
                ) : (
                  <div>
                    <UploadOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
                    <div>
                      <Text>拖拽文件到此处，或</Text>
                      <Button type="link" onClick={open} style={{ padding: '0 4px' }}>
                        点击上传
                      </Button>
                    </div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      支持 docx、xlsx、pptx、pdf、md、txt、图片，单文件最大 50MB
                    </Text>
                  </div>
                )}
              </div>
            ) : (
              <div
                style={{
                  border: '2px dashed #d9d9d9',
                  borderRadius: 8,
                  padding: 24,
                  textAlign: 'center',
                  marginBottom: 16,
                  backgroundColor: '#f5f5f5',
                }}
              >
                <LockOutlined style={{ fontSize: 32, color: '#bfbfbf', marginBottom: 8 }} />
                <div>
                  <Text type="secondary">需要管理员权限才能上传附件</Text>
                </div>
              </div>
            )}

            {/* 附件列表 */}
            {currentAttachments.length > 0 && (
              <List
                size="small"
                dataSource={currentAttachments}
                renderItem={(item) => (
                  <List.Item
                    actions={[
                      <Button
                        key="download"
                        type="text"
                        size="small"
                        icon={<DownloadOutlined />}
                        onClick={() => handleDownloadAttachment(item)}
                      >
                        下载
                      </Button>,
                      canDelete ? (
                        <Button
                          key="delete"
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => handleDeleteAttachment(item.id)}
                        >
                          删除
                        </Button>
                      ) : (
                        <Tooltip key="delete" title="需要管理员权限">
                          <Button
                            type="text"
                            size="small"
                            disabled
                            icon={<LockOutlined />}
                          >
                            删除
                          </Button>
                        </Tooltip>
                      )
                    ]}
                  >
                    <List.Item.Meta
                      avatar={getFileIcon(item.name)}
                      title={<span style={{ fontWeight: 500 }}>{item.name}</span>}
                      description={
                        <span>
                          {formatFileSize(item.size)} · {item.uploadedAt}
                          {item.isPreloaded && <Tag color="blue" style={{ marginLeft: 8 }}>预置</Tag>}
                        </span>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Knowledge
