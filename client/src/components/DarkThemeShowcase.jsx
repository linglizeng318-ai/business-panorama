import { Card, Row, Col, Button, Tag, Typography, Space } from 'antd'
import {
  CheckCircleOutlined,
  RocketOutlined,
  TrophyOutlined,
  StarOutlined
} from '@ant-design/icons'
import '../styles/unifiedDarkTheme.css'

const { Title, Paragraph, Text } = Typography

/**
 * 深色主题优化展示组件
 *
 * 展示了统一深色主题的各个优化元素：
 * 1. 导航按钮的三种状态
 * 2. 统计卡片的视觉效果
 * 3. 业务阶段标签
 * 4. 快速入口卡片
 */
function DarkThemeShowcase() {
  return (
    <div style={{
      padding: '32px',
      background: 'var(--content-bg-primary)',
      minHeight: '100vh'
    }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <Title level={2} className="dark-theme-text-primary" style={{
          background: 'linear-gradient(135deg, #4f7cff 0%, #9d5cff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px'
        }}>
          深色主题配色方案
        </Title>
        <Paragraph className="dark-theme-text-secondary" style={{ fontSize: '16px' }}>
          统一的深蓝紫色系 · 玻璃态效果 · 精致的交互动画
        </Paragraph>
      </div>

      {/* 导航按钮状态展示 */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          1. 导航按钮状态
        </Title>
        <Space size="large" wrap>
          <button className="nav-btn" style={{
            padding: '12px 24px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            默认状态
          </button>
          <button className="nav-btn active" style={{
            padding: '12px 24px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            激活状态 <span className="badge-new" style={{ marginLeft: '8px' }}>NEW</span>
          </button>
          <button className="nav-btn" style={{
            padding: '12px 24px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--nav-btn-bg-hover)'
            e.currentTarget.style.borderColor = 'var(--nav-btn-border-hover)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--nav-btn-bg-default)'
            e.currentTarget.style.borderColor = 'var(--nav-btn-border-default)'
          }}>
            悬停查看效果
          </button>
        </Space>
      </div>

      {/* 统计卡片展示 */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          2. 统计卡片
        </Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <div className="stat-card-dark stat-blue">
              <div className="stat-icon-wrapper-dark" style={{
                background: 'linear-gradient(135deg, #4f7cff 0%, #3b5ce5 100%)'
              }}>
                <CheckCircleOutlined style={{ fontSize: '32px', color: 'white' }} />
              </div>
              <div style={{ marginTop: '16px' }}>
                <Text className="dark-theme-text-secondary" style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  前策咨询
                </Text>
                <div style={{
                  fontSize: '32px',
                  fontWeight: '700',
                  color: '#4f7cff'
                }}>
                  126 <span style={{ fontSize: '18px', color: 'var(--text-tertiary)' }}>项</span>
                </div>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div className="stat-card-dark stat-purple">
              <div className="stat-icon-wrapper-dark" style={{
                background: 'linear-gradient(135deg, #9d5cff 0%, #7c3aed 100%)'
              }}>
                <StarOutlined style={{ fontSize: '32px', color: 'white' }} />
              </div>
              <div style={{ marginTop: '16px' }}>
                <Text className="dark-theme-text-secondary" style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  管理咨询
                </Text>
                <div style={{
                  fontSize: '32px',
                  fontWeight: '700',
                  color: '#9d5cff'
                }}>
                  89 <span style={{ fontSize: '18px', color: 'var(--text-tertiary)' }}>项</span>
                </div>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div className="stat-card-dark stat-orange">
              <div className="stat-icon-wrapper-dark" style={{
                background: 'linear-gradient(135deg, #ff8c42 0%, #f59e0b 100%)'
              }}>
                <RocketOutlined style={{ fontSize: '32px', color: 'white' }} />
              </div>
              <div style={{ marginTop: '16px' }}>
                <Text className="dark-theme-text-secondary" style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  招商执行
                </Text>
                <div style={{
                  fontSize: '32px',
                  fontWeight: '700',
                  color: '#ff8c42'
                }}>
                  234 <span style={{ fontSize: '18px', color: 'var(--text-tertiary)' }}>项</span>
                </div>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div className="stat-card-dark stat-green">
              <div className="stat-icon-wrapper-dark" style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
              }}>
                <TrophyOutlined style={{ fontSize: '32px', color: 'white' }} />
              </div>
              <div style={{ marginTop: '16px' }}>
                <Text className="dark-theme-text-secondary" style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  委托运营
                </Text>
                <div style={{
                  fontSize: '32px',
                  fontWeight: '700',
                  color: '#10b981'
                }}>
                  67 <span style={{ fontSize: '18px', color: 'var(--text-tertiary)' }}>项</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* 业务阶段标签展示 */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          3. 业务阶段标签（悬停查看发光效果）
        </Title>
        <Space size="middle" wrap>
          <Tag className="stage-tag-planning">前策咨询</Tag>
          <Tag className="stage-tag-consulting">管理咨询</Tag>
          <Tag className="stage-tag-investment">招商执行</Tag>
          <Tag className="stage-tag-operation">委托运营</Tag>
        </Space>
      </div>

      {/* 按钮样式展示 */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          4. 按钮样式
        </Title>
        <Space size="large" wrap>
          <button className="btn-primary-dark">
            主要按钮
          </button>
          <button className="btn-secondary-dark">
            次要按钮
          </button>
        </Space>
      </div>

      {/* 快速入口卡片展示 */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          5. 快速入口卡片（悬停查看光泽扫过效果）
        </Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={8}>
            <div className="quick-card-dark">
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #4f7cff 0%, #3b5ce5 100%)',
                    display: 'inline-flex'
                  }}>
                    <CheckCircleOutlined style={{ fontSize: '24px', color: 'white' }} />
                  </div>
                  <Title level={5} className="dark-theme-text-primary" style={{
                    margin: '0 0 0 12px',
                    fontWeight: '700'
                  }}>
                    前策咨询
                  </Title>
                </div>
                <Paragraph className="dark-theme-text-secondary" style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  marginBottom: '20px'
                }}>
                  提供市场调研、可行性分析、定位策划等前期咨询服务
                </Paragraph>
                <Space wrap>
                  <Tag className="stage-tag-planning">市场分析</Tag>
                  <Tag className="stage-tag-planning">定位策划</Tag>
                </Space>
              </div>
            </div>
          </Col>
          <Col xs={24} md={8}>
            <div className="quick-card-dark">
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #9d5cff 0%, #7c3aed 100%)',
                    display: 'inline-flex'
                  }}>
                    <StarOutlined style={{ fontSize: '24px', color: 'white' }} />
                  </div>
                  <Title level={5} className="dark-theme-text-primary" style={{
                    margin: '0 0 0 12px',
                    fontWeight: '700'
                  }}>
                    管理咨询
                  </Title>
                </div>
                <Paragraph className="dark-theme-text-secondary" style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  marginBottom: '20px'
                }}>
                  提供组织架构、流程优化、运营管理等咨询服务
                </Paragraph>
                <Space wrap>
                  <Tag className="stage-tag-consulting">流程优化</Tag>
                  <Tag className="stage-tag-consulting">运营管理</Tag>
                </Space>
              </div>
            </div>
          </Col>
          <Col xs={24} md={8}>
            <div className="quick-card-dark">
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    padding: '12px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #ff8c42 0%, #f59e0b 100%)',
                    display: 'inline-flex'
                  }}>
                    <RocketOutlined style={{ fontSize: '24px', color: 'white' }} />
                  </div>
                  <Title level={5} className="dark-theme-text-primary" style={{
                    margin: '0 0 0 12px',
                    fontWeight: '700'
                  }}>
                    招商执行
                  </Title>
                </div>
                <Paragraph className="dark-theme-text-secondary" style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  marginBottom: '20px'
                }}>
                  品牌引进、商务谈判、合同签订等招商落地执行
                </Paragraph>
                <Space wrap>
                  <Tag className="stage-tag-investment">品牌引进</Tag>
                  <Tag className="stage-tag-investment">商务谈判</Tag>
                </Space>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* 配色说明 */}
      <div className="glass-card-dark" style={{ padding: '32px' }}>
        <Title level={4} className="dark-theme-text-primary" style={{ marginBottom: '24px' }}>
          配色系统说明
        </Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Title level={5} className="dark-theme-text-primary">主题色</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">背景色</Text>
                <code style={{
                  background: 'var(--glass-bg-light)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  border: '1px solid var(--glass-border)'
                }}>
                  #1a1a2e
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">次要背景</Text>
                <code style={{
                  background: 'var(--glass-bg-light)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  border: '1px solid var(--glass-border)'
                }}>
                  #16213e
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">玻璃态卡片</Text>
                <code style={{
                  background: 'var(--glass-bg-light)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  border: '1px solid var(--glass-border)'
                }}>
                  rgba(255,255,255,0.05)
                </code>
              </div>
            </Space>
          </Col>
          <Col xs={24} md={12}>
            <Title level={5} className="dark-theme-text-primary">业务阶段色</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">前策咨询</Text>
                <code style={{
                  background: 'var(--stage-planning-bg)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--stage-planning)',
                  fontSize: '13px',
                  border: '1px solid var(--stage-planning-border)'
                }}>
                  #4f7cff
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">管理咨询</Text>
                <code style={{
                  background: 'var(--stage-consulting-bg)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--stage-consulting)',
                  fontSize: '13px',
                  border: '1px solid var(--stage-consulting-border)'
                }}>
                  #9d5cff
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">招商执行</Text>
                <code style={{
                  background: 'var(--stage-investment-bg)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--stage-investment)',
                  fontSize: '13px',
                  border: '1px solid var(--stage-investment-border)'
                }}>
                  #ff8c42
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="dark-theme-text-secondary">委托运营</Text>
                <code style={{
                  background: 'var(--stage-operation-bg)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  color: 'var(--stage-operation)',
                  fontSize: '13px',
                  border: '1px solid var(--stage-operation-border)'
                }}>
                  #ff5c7c
                </code>
              </div>
            </Space>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default DarkThemeShowcase
