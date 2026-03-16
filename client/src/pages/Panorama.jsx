import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal, Tag, Typography, List, Button, Divider, Space } from 'antd'
import { BookOutlined, CalculatorOutlined, FileTextOutlined, ToolOutlined, TrophyOutlined, ClockCircleOutlined, DownloadOutlined } from '@ant-design/icons'
import './Panorama.css'
import '../styles/darkTheme.css'
import '../styles/unifiedDarkTheme.css'

import { panoramaNodes } from '../data/panorama'
import { knowledgeItems } from '../data/knowledge'
import { calculationModels } from '../data/models'

const { Title, Paragraph, Text } = Typography

// 四个阶段的配置
const stages = [
  { id: 'stage-1', label: '策划咨询', subtitle: '帮客户"想清楚"', color: '#4A90E2' },
  { id: 'stage-2', label: '管理咨询', subtitle: '帮客户"做对了"', color: '#357ABD' },
  { id: 'stage-3', label: '招商管理', subtitle: '帮客户"招来人"', color: '#2C5F96' },
  { id: 'stage-4', label: '委托经营', subtitle: '帮客户"持续赚"', color: '#1E4470' },
]

// 从数据中提取任务节点，按阶段分组
const getTasksByStage = (stageIndex) => {
  return panoramaNodes
    .filter(node => node.type === 'task' && node.id.startsWith(`task-${stageIndex + 1}-`))
    .sort((a, b) => {
      const aNum = parseInt(a.id.split('-')[2])
      const bNum = parseInt(b.id.split('-')[2])
      return aNum - bNum
    })
    .slice(0, 3) // 只显示前3个任务
}

function Panorama() {
  const navigate = useNavigate()
  const [selectedTask, setSelectedTask] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)

  const handleTaskClick = (task) => {
    setSelectedTask(task)
    setModalVisible(true)
  }

  // 获取关联的知识库
  const getRelatedKnowledge = () => {
    if (!selectedTask?.data?.relatedKb) return []
    return selectedTask.data.relatedKb
      .map(id => knowledgeItems.find(k => k.id === id))
      .filter(Boolean)
  }

  // 获取关联的模型
  const getRelatedModels = () => {
    if (!selectedTask?.data?.relatedModel) return []
    return selectedTask.data.relatedModel
      .map(id => calculationModels.find(m => m.id === id))
      .filter(Boolean)
  }

  return (
    <div className="panorama-container">
      {/* Hero 头部区域 */}
      <div className="panorama-hero">
        <div className="panorama-hero-content">
          <Title level={4} className="panorama-main-title">城市空间运营业务全景图</Title>
          <Paragraph className="panorama-subtitle">
            策划咨询 → 管理咨询 → 招商管理 → 委托经营 | 全流程业务能力展示
          </Paragraph>
        </div>
      </div>

      {/* 四阶段网格 */}
      <div className="stages-grid">
        {stages.map((stage, stageIndex) => {
          const tasks = getTasksByStage(stageIndex)

          return (
            <>
              <div key={stage.id} className={`stage-column stage-${stageIndex + 1}`}>
                {/* 主卡片 */}
                <div className="main-card">
                  <div className="stage-title">{stage.label}</div>
                  <div className="stage-subtitle">{stage.subtitle}</div>
                </div>

                {/* 子任务卡片 */}
                {tasks.map(task => (
                  <div
                    key={task.id}
                    className="task-card"
                    onClick={() => handleTaskClick(task)}
                  >
                    <div className="task-title">{task.data.label}</div>
                    <div className="task-description">{task.data.description}</div>
                    <div className="task-tags">
                      {task.data.deliverables?.length > 0 && (
                        <span className="tag">交付：{task.data.deliverables[0]}</span>
                      )}
                      {task.data.tools?.length > 0 && (
                        <span className="tag">工具：{task.data.tools[0]}</span>
                      )}
                      {task.data.cases?.length > 0 && (
                        <span className="tag">案例：{task.data.cases[0]}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* 阶段间箭头 */}
              {stageIndex < stages.length - 1 && (
                <div key={`arrow-${stageIndex}`} className="stage-arrow">
                  <svg width="48" height="24" viewBox="0 0 48 24">
                    <defs>
                      <linearGradient id={`arrow-gradient-${stageIndex}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={stage.color} stopOpacity="0.6" />
                        <stop offset="100%" stopColor={stages[stageIndex + 1]?.color || stage.color} stopOpacity="0.8" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,12 L36,12 L36,6 L48,12 L36,18 L36,12"
                      fill={`url(#arrow-gradient-${stageIndex})`}
                      stroke="rgba(255, 255, 255, 0.3)"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              )}
            </>
          )
        })}
      </div>

      {/* 任务详情弹窗 - 左右分栏布局 */}
      <Modal
        title={selectedTask?.data?.label}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={1000}
        className="panorama-modal"
      >
        {selectedTask && (
          <div style={{ display: 'flex', gap: 24 }}>
            {/* 左侧：基础信息 */}
            <div style={{ flex: '0 0 360px' }}>
              <div style={{
                background: 'rgba(245, 158, 11, 0.08)',
                padding: 20,
                borderRadius: 12,
                border: '2px solid rgba(245, 158, 11, 0.25)'
              }}>
                <Title level={5} style={{ color: '#fbbf24', marginBottom: 16, fontWeight: 700 }}>任务描述</Title>
                <Paragraph style={{ color: '#e7d4c0', lineHeight: 1.8, fontSize: 14 }}>
                  {selectedTask.data.description}
                </Paragraph>

                {selectedTask.data.duration && (
                  <div style={{ marginTop: 20 }}>
                    <Text strong style={{ color: '#d4a574', fontSize: 12, display: 'block', marginBottom: 8 }}>
                      执行周期
                    </Text>
                    <Tag className="panorama-modal-tag modal-tag-orange" icon={<ClockCircleOutlined />}>
                      {selectedTask.data.duration}
                    </Tag>
                  </div>
                )}
              </div>
            </div>

            {/* 右侧：资源列表 */}
            <div style={{ flex: 1 }}>
              {selectedTask.data.deliverables && selectedTask.data.deliverables.length > 0 && (
              <>
                <Divider orientation="left" style={{ marginTop: 0 }}>
                  <Space>
                    <FileTextOutlined className="panorama-section-icon icon-deliverable" />
                    <Text strong>交付物</Text>
                  </Space>
                </Divider>
                <div style={{ marginBottom: 16 }}>
                  {selectedTask.data.deliverables.map((item, index) => (
                    <Tag key={index} className="panorama-modal-tag modal-tag-blue">{item}</Tag>
                  ))}
                </div>
              </>
            )}

            {selectedTask.data.tools && selectedTask.data.tools.length > 0 && (
              <>
                <Divider orientation="left">
                  <Space>
                    <ToolOutlined className="panorama-section-icon icon-tool" />
                    <Text strong>工具模板</Text>
                  </Space>
                </Divider>
                <div style={{ marginBottom: 16 }}>
                  {selectedTask.data.tools.map((item, index) => (
                    <Tag key={index} className="panorama-modal-tag modal-tag-green">{item}</Tag>
                  ))}
                </div>
              </>
            )}

            {selectedTask.data.attachments && selectedTask.data.attachments.length > 0 && (
              <>
                <Divider orientation="left">
                  <Space>
                    <DownloadOutlined className="panorama-section-icon icon-deliverable" />
                    <Text strong>附件下载</Text>
                  </Space>
                </Divider>
                <List
                  size="small"
                  dataSource={selectedTask.data.attachments}
                  renderItem={attachment => (
                    <List.Item>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <Text>{attachment.name}</Text>
                        <Button
                          type="primary"
                          size="small"
                          icon={<DownloadOutlined />}
                          onClick={() => window.open(attachment.path, '_blank')}
                        >
                          下载
                        </Button>
                      </div>
                    </List.Item>
                  )}
                />
              </>
            )}

            {selectedTask.data.cases && selectedTask.data.cases.length > 0 && (
              <>
                <Divider orientation="left">
                  <Space>
                    <TrophyOutlined className="panorama-section-icon icon-case" />
                    <Text strong>典型案例</Text>
                  </Space>
                </Divider>
                <div style={{ marginBottom: 16 }}>
                  {selectedTask.data.cases.map((item, index) => (
                    <Tag key={index} className="panorama-modal-tag modal-tag-gold">{item}</Tag>
                  ))}
                </div>
              </>
            )}

            {getRelatedKnowledge().length > 0 && (
              <>
                <Divider orientation="left">
                  <Space>
                    <BookOutlined className="panorama-section-icon icon-knowledge" />
                    <Text strong>相关知识</Text>
                  </Space>
                </Divider>
                <List
                  size="small"
                  dataSource={getRelatedKnowledge()}
                  renderItem={item => (
                    <List.Item>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <div>
                          <Tag className="panorama-modal-tag modal-tag-purple">{item.category}</Tag>
                          <Text>{item.title}</Text>
                        </div>
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => {
                            setModalVisible(false)
                            navigate(`/knowledge?id=${item.id}`)
                          }}
                        >
                          查看
                        </Button>
                      </div>
                    </List.Item>
                  )}
                />
              </>
            )}

            {getRelatedModels().length > 0 && (
              <>
                <Divider orientation="left">
                  <Space>
                    <CalculatorOutlined className="panorama-section-icon icon-model" />
                    <Text strong>相关模型</Text>
                  </Space>
                </Divider>
                <List
                  size="small"
                  dataSource={getRelatedModels()}
                  renderItem={item => (
                    <List.Item>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <div>
                          <Tag className="panorama-modal-tag modal-tag-cyan">{item.category}</Tag>
                          <Text>{item.name}</Text>
                        </div>
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => {
                            setModalVisible(false)
                            navigate(`/models?id=${item.id}`)
                          }}
                        >
                          使用
                        </Button>
                      </div>
                    </List.Item>
                  )}
                />
              </>
            )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Panorama
