import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, Typography, Button, Modal, Form, Input, Select, Tag, Dropdown, message } from 'antd'
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ExportOutlined,
  MoreOutlined,
  EnvironmentOutlined,
  UserOutlined,
  CalendarOutlined,
  PhoneOutlined,
  FileTextOutlined
} from '@ant-design/icons'
import { Layers, TrendingUp, Target, CheckCircle } from 'lucide-react'
import '../styles/unifiedDarkTheme.css'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

// 项目状态配置
const PROJECT_STATUSES = [
  { value: 'lead', label: '线索', color: '#6b7280', bgColor: 'rgba(107, 116, 128, 0.15)' },
  { value: 'contact', label: '初步接触', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.15)' },
  { value: 'communication', label: '深度沟通', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.15)' },
  { value: 'intention', label: '意向达成', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.15)' },
  { value: 'signed', label: '已签约', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.15)' },
  { value: 'lost', label: '已流失', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)' }
]

// 项目类型配置
const PROJECT_TYPES = [
  { value: 'mall', label: '购物中心' },
  { value: 'community', label: '社区商业' },
  { value: 'office', label: '写字楼' },
  { value: 'hotel', label: '酒店' },
  { value: 'industrial', label: '产业园' },
  { value: 'other', label: '其他' }
]

const OpportunityPool = () => {
  const [projects, setProjects] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [form] = Form.useForm()

  // 从 localStorage 加载数据
  useEffect(() => {
    const savedProjects = localStorage.getItem('opportunityProjects')
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }
  }, [])

  // 保存数据到 localStorage
  const saveProjects = (newProjects) => {
    setProjects(newProjects)
    localStorage.setItem('opportunityProjects', JSON.stringify(newProjects))
  }

  // 打开添加/编辑对话框
  const openModal = (project = null) => {
    setEditingProject(project)
    if (project) {
      form.setFieldsValue(project)
    } else {
      form.resetFields()
      form.setFieldsValue({ status: 'lead' })
    }
    setIsModalOpen(true)
  }

  // 关闭对话框
  const closeModal = () => {
    setIsModalOpen(false)
    setEditingProject(null)
    form.resetFields()
  }

  // 保存项目
  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      const timestamp = new Date().toISOString()

      if (editingProject) {
        // 编辑现有项目
        const newProjects = projects.map(p =>
          p.id === editingProject.id
            ? { ...p, ...values, updatedAt: timestamp }
            : p
        )
        saveProjects(newProjects)
        message.success('项目已更新')
      } else {
        // 添加新项目
        const newProject = {
          id: Date.now().toString(),
          ...values,
          createdAt: timestamp,
          updatedAt: timestamp
        }
        saveProjects([...projects, newProject])
        message.success('项目已添加')
      }

      closeModal()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 删除项目
  const handleDelete = (projectId) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个项目吗？',
      okText: '删除',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        const newProjects = projects.filter(p => p.id !== projectId)
        saveProjects(newProjects)
        message.success('项目已删除')
      }
    })
  }

  // 导出到其他模块
  const handleExport = (project, target) => {
    message.success(`项目"${project.name}"已导出到${target}`)
    // 这里可以添加实际的导出逻辑
  }

  // 计算统计数据
  const stats = {
    total: projects.length,
    lead: projects.filter(p => p.status === 'lead').length,
    contact: projects.filter(p => p.status === 'contact').length,
    communication: projects.filter(p => p.status === 'communication').length,
    intention: projects.filter(p => p.status === 'intention').length,
    signed: projects.filter(p => p.status === 'signed').length,
    lost: projects.filter(p => p.status === 'lost').length,
    conversionRate: projects.length > 0
      ? ((projects.filter(p => p.status === 'signed').length / projects.length) * 100).toFixed(1)
      : 0
  }

  // 按状态分组项目
  const projectsByStatus = PROJECT_STATUSES.map(status => ({
    ...status,
    projects: projects.filter(p => p.status === status.value)
  }))

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero 区域 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="hero-dark"
        style={{ marginBottom: 32 }}
      >
        <div className="hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(236, 72, 153, 0.3)'
            }}>
              <Layers size={28} color="#fff" />
            </div>
            <div>
              <Title level={2} className="dark-theme-text-primary" style={{
                margin: 0,
                background: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: 32,
                fontWeight: 700
              }}>
                机会池
              </Title>
              <Paragraph className="dark-theme-text-secondary" style={{ margin: 0, fontSize: 16 }}>
                潜在项目收集与跟踪管理
              </Paragraph>
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={() => openModal()}
            style={{
              background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
              border: 'none',
              height: 44,
              borderRadius: 12,
              fontWeight: 600,
              boxShadow: '0 4px 16px rgba(236, 72, 153, 0.3)'
            }}
          >
            添加项目机会
          </Button>
        </div>
      </motion.div>

      {/* 统计卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
          marginBottom: 32
        }}
      >
        <StatCard
          icon={<Layers size={32} />}
          label="总项目数"
          value={stats.total}
          color="#ec4899"
          gradient="linear-gradient(135deg, #ec4899 0%, #db2777 100%)"
        />
        <StatCard
          icon={<TrendingUp size={32} />}
          label="进行中"
          value={stats.lead + stats.contact + stats.communication + stats.intention}
          color="#3b82f6"
          gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
        />
        <StatCard
          icon={<CheckCircle size={32} />}
          label="已签约"
          value={stats.signed}
          color="#10b981"
          gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
        />
        <StatCard
          icon={<Target size={32} />}
          label="转化率"
          value={`${stats.conversionRate}%`}
          color="#8b5cf6"
          gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
        />
      </motion.div>

      {/* 卡片视图 - 按状态分组 */}
      <div style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 20 }}>
        {projectsByStatus.map((statusGroup, index) => (
          <motion.div
            key={statusGroup.value}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ minWidth: 320, flex: '0 0 320px' }}
          >
            {/* 状态列标题 */}
            <div style={{
              marginBottom: 16,
              padding: '12px 16px',
              background: statusGroup.bgColor,
              border: `1px solid ${statusGroup.color}40`,
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <Text style={{
                color: statusGroup.color,
                fontWeight: 600,
                fontSize: 14
              }}>
                {statusGroup.label}
              </Text>
              <Tag style={{
                background: statusGroup.color,
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                fontWeight: 600
              }}>
                {statusGroup.projects.length}
              </Tag>
            </div>

            {/* 项目卡片列表 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <AnimatePresence>
                {statusGroup.projects.map(project => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onEdit={() => openModal(project)}
                    onDelete={() => handleDelete(project.id)}
                    onExport={handleExport}
                  />
                ))}
              </AnimatePresence>

              {statusGroup.projects.length === 0 && (
                <div style={{
                  padding: 32,
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderRadius: 12,
                  border: '1px dashed rgba(255, 255, 255, 0.1)'
                }}>
                  <Text className="dark-theme-text-tertiary">暂无项目</Text>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 添加/编辑项目对话框 */}
      <Modal
        title={editingProject ? '编辑项目' : '添加项目机会'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={closeModal}
        width={600}
        okText="保存"
        cancelText="取消"
        className="dark-theme"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{ status: 'lead' }}
        >
          <Form.Item
            label="项目名称"
            name="name"
            rules={[{ required: true, message: '请输入项目名称' }]}
          >
            <Input placeholder="请输入项目名称" size="large" />
          </Form.Item>

          <Form.Item
            label="项目类型"
            name="type"
            rules={[{ required: true, message: '请选择项目类型' }]}
          >
            <Select placeholder="请选择项目类型" size="large">
              {PROJECT_TYPES.map(type => (
                <Select.Option key={type.value} value={type.value}>
                  {type.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="项目地点"
            name="location"
            rules={[{ required: true, message: '请输入项目地点' }]}
          >
            <Input placeholder="例如：重庆市渝中区" size="large" />
          </Form.Item>

          <Form.Item
            label="项目状态"
            name="status"
            rules={[{ required: true, message: '请选择项目状态' }]}
          >
            <Select placeholder="请选择项目状态" size="large">
              {PROJECT_STATUSES.map(status => (
                <Select.Option key={status.value} value={status.value}>
                  {status.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="联系人"
            name="contact"
          >
            <Input placeholder="请输入联系人姓名" size="large" />
          </Form.Item>

          <Form.Item
            label="联系电话"
            name="phone"
          >
            <Input placeholder="请输入联系电话" size="large" />
          </Form.Item>

          <Form.Item
            label="初步评估"
            name="evaluation"
          >
            <TextArea
              placeholder="记录初步评估结果、项目亮点、潜在风险等"
              rows={4}
            />
          </Form.Item>

          <Form.Item
            label="备注"
            name="notes"
          >
            <TextArea
              placeholder="其他需要记录的信息"
              rows={3}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

// 统计卡片组件
const StatCard = ({ icon, label, value, color, gradient }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.02 }}
    className="glass-card-dark"
    style={{
      padding: 24,
      borderRadius: 16,
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div style={{
        width: 56,
        height: 56,
        borderRadius: 14,
        background: gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        boxShadow: `0 8px 24px ${color}40`
      }}>
        {icon}
      </div>
      <Text className="dark-theme-text-secondary" style={{ display: 'block', marginBottom: 8 }}>
        {label}
      </Text>
      <Title level={2} className="dark-theme-text-primary" style={{
        margin: 0,
        color: color,
        fontSize: 36,
        fontWeight: 700
      }}>
        {value}
      </Title>
    </div>
  </motion.div>
)

// 项目卡片组件
const ProjectCard = ({ project, onEdit, onDelete, onExport }) => {
  const statusConfig = PROJECT_STATUSES.find(s => s.value === project.status)
  const typeConfig = PROJECT_TYPES.find(t => t.value === project.type)

  const menuItems = [
    {
      key: 'edit',
      label: '编辑',
      icon: <EditOutlined />
    },
    {
      key: 'export-evaluation',
      label: '流转到前期评估',
      icon: <ExportOutlined />
    },
    {
      key: 'export-analysis',
      label: '流转到投资分析',
      icon: <ExportOutlined />
    },
    {
      type: 'divider'
    },
    {
      key: 'delete',
      label: '删除',
      icon: <DeleteOutlined />,
      danger: true
    }
  ]

  const handleMenuClick = ({ key }) => {
    if (key === 'edit') {
      onEdit()
    } else if (key === 'delete') {
      onDelete()
    } else if (key === 'export-evaluation') {
      onExport(project, '前期评估')
    } else if (key === 'export-analysis') {
      onExport(project, '投资分析')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        padding: 16,
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
    >
      {/* 卡片头部 */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Title level={5} className="dark-theme-text-primary" style={{
            margin: 0,
            marginBottom: 8,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {project.name}
          </Title>
          <Tag color={typeConfig?.value} style={{ marginBottom: 0 }}>
            {typeConfig?.label || project.type}
          </Tag>
        </div>

        <Dropdown
          menu={{ items: menuItems, onClick: handleMenuClick }}
          trigger={['click']}
          placement="bottomRight"
        >
          <Button
            type="text"
            icon={<MoreOutlined />}
            style={{ color: 'rgba(255, 255, 255, 0.5)' }}
          />
        </Dropdown>
      </div>

      {/* 项目信息 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {project.location && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <EnvironmentOutlined style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
            <Text className="dark-theme-text-secondary" style={{ fontSize: 13 }}>
              {project.location}
            </Text>
          </div>
        )}

        {project.contact && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <UserOutlined style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
            <Text className="dark-theme-text-secondary" style={{ fontSize: 13 }}>
              {project.contact}
              {project.phone && ` (${project.phone})`}
            </Text>
          </div>
        )}

        {project.evaluation && (
          <div style={{
            marginTop: 8,
            padding: 8,
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 8,
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <FileTextOutlined style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }} />
              <Text className="dark-theme-text-tertiary" style={{ fontSize: 12 }}>
                初步评估
              </Text>
            </div>
            <Text className="dark-theme-text-secondary" style={{
              fontSize: 12,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {project.evaluation}
            </Text>
          </div>
        )}

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 8,
          paddingTop: 8,
          borderTop: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <CalendarOutlined style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: 12 }} />
            <Text className="dark-theme-text-tertiary" style={{ fontSize: 12 }}>
              {new Date(project.createdAt).toLocaleDateString()}
            </Text>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default OpportunityPool
