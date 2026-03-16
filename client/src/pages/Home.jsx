import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Card, Row, Col, Tag, Empty, Typography, Statistic, Tooltip } from 'antd'
import {
  BookOutlined,
  CalculatorOutlined,
  ApartmentOutlined,
  FileTextOutlined,
  RocketOutlined,
  FileSearchOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  CheckSquareOutlined,
  LineChartOutlined,
  GlobalOutlined
} from '@ant-design/icons'
import { knowledgeItems } from '../data/knowledge'
import { calculationModels } from '../data/models'
import './Home.css'
import '../styles/unifiedDarkTheme.css'

const { Title, Paragraph, Text } = Typography

function Home() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const searchQuery = searchParams.get('search') || ''
  const [searchResults, setSearchResults] = useState(null)

  useEffect(() => {
    if (searchQuery) {
      // 搜索知识库
      const kbResults = knowledgeItems.filter(item =>
        item.title.includes(searchQuery) ||
        item.summary.includes(searchQuery) ||
        item.tags.some(tag => tag.includes(searchQuery)) ||
        item.category.includes(searchQuery)
      )

      // 搜索模型
      const modelResults = calculationModels.filter(item =>
        item.name.includes(searchQuery) ||
        item.description.includes(searchQuery) ||
        item.category.includes(searchQuery)
      )

      setSearchResults({ knowledge: kbResults, models: modelResults })
    } else {
      setSearchResults(null)
    }
  }, [searchQuery])

  // 搜索结果视图
  if (searchResults) {
    const totalResults = searchResults.knowledge.length + searchResults.models.length
    return (
      <div className="home-container search-results-view">
        <div className="search-header">
          <Title level={4} className="search-title">
            搜索结果: <span className="search-keyword">"{searchQuery}"</span>
            <span className="result-count">共 {totalResults} 条</span>
          </Title>
        </div>

        {searchResults.knowledge.length > 0 && (
          <div className="result-section">
            <Title level={5} className="section-title">
              <BookOutlined className="section-icon" /> 知识库
              <span className="count-badge">{searchResults.knowledge.length}</span>
            </Title>
            <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
              {searchResults.knowledge.map((item, index) => (
                <Col xs={24} sm={12} lg={8} key={item.id}>
                  <Card
                    hoverable
                    className="result-card knowledge-card"
                    onClick={() => navigate(`/knowledge?id=${item.id}`)}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="card-corner-accent"></div>
                    <Card.Meta
                      title={<span className="card-title">{item.title}</span>}
                      description={
                        <>
                          <Tag color="blue" className="category-tag">{item.category}</Tag>
                          <Paragraph ellipsis={{ rows: 2 }} className="card-description">
                            {item.summary}
                          </Paragraph>
                        </>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}

        {searchResults.models.length > 0 && (
          <div className="result-section">
            <Title level={5} className="section-title">
              <CalculatorOutlined className="section-icon" /> 测算模型
              <span className="count-badge">{searchResults.models.length}</span>
            </Title>
            <Row gutter={[16, 16]}>
              {searchResults.models.map((item, index) => (
                <Col xs={24} sm={12} lg={8} key={item.id}>
                  <Card
                    hoverable
                    className="result-card model-card"
                    onClick={() => navigate(`/models?id=${item.id}`)}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="card-corner-accent"></div>
                    <Card.Meta
                      title={<span className="card-title">{item.name}</span>}
                      description={
                        <>
                          <Tag color="green" className="category-tag">{item.category}</Tag>
                          <Paragraph ellipsis={{ rows: 2 }} className="card-description">
                            {item.description}
                          </Paragraph>
                        </>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}

        {totalResults === 0 && (
          <div className="empty-container">
            <Empty 
              description={<span className="empty-text">未找到相关内容</span>}
              className="empty-state"
            />
          </div>
        )}
      </div>
    )
  }

  // 首页概览视图
  return (
    <div className="home-container overview-view">
      <div className="hero-section hero-dark">
        <div className="hero-background"></div>
        <div className="hero-content">
          <Title level={3} className="main-title dark-theme-text-primary" style={{
            background: 'linear-gradient(135deg, #4f7cff 0%, #9d5cff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            重庆城市运营业务全景计划
          </Title>
          <Paragraph className="main-subtitle dark-theme-text-secondary">
            集成前策顾问、管理咨询、招商、运营全流程的知识管理与业务工具平台
          </Paragraph>
        </div>
      </div>

      {/* 决策流程引导 */}
      <div className="workflow-guide-section">
        <Title level={4} className="section-main-title">
          如何使用本平台
        </Title>
        <Paragraph className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: 32 }}>
          根据项目评估阶段，选择合适的工具模块
        </Paragraph>

        <div className="workflow-timeline">
          {/* 步骤1：前期评估 */}
          <div className="workflow-step" onClick={() => navigate('/evaluation')}>
            <div className="step-number">01</div>
            <div className="step-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
              <CheckSquareOutlined style={{ fontSize: 24 }} />
            </div>
            <div className="step-content">
              <div className="step-title">前期评估</div>
              <div className="step-description">项目定性判断</div>
              <div className="step-scenario">
                <Text className="scenario-label">使用场景：</Text>
                <Text className="scenario-text">快速评估项目可行性，打分判断是否值得深入</Text>
              </div>
              <div className="step-output">
                <Text className="output-label">输出成果：</Text>
                <Text className="output-text">项目评分、各维度分析</Text>
              </div>
            </div>
            <div className="step-action">点击进入 →</div>
          </div>

          {/* 箭头 */}
          <div className="workflow-arrow">
            <ArrowRightOutlined style={{ fontSize: 24, color: 'rgba(255,255,255,0.3)' }} />
          </div>

          {/* 步骤2：测算模型 */}
          <div className="workflow-step" onClick={() => navigate('/models')}>
            <div className="step-number">02</div>
            <div className="step-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
              <CalculatorOutlined style={{ fontSize: 24 }} />
            </div>
            <div className="step-content">
              <div className="step-title">测算模型</div>
              <div className="step-description">业务细节测算</div>
              <div className="step-scenario">
                <Text className="scenario-label">使用场景：</Text>
                <Text className="scenario-text">计算租金、坪效、运营成本等具体业务指标</Text>
              </div>
              <div className="step-output">
                <Text className="output-label">输出成果：</Text>
                <Text className="output-text">租金测算、坪效分析等</Text>
              </div>
            </div>
            <div className="step-action">点击进入 →</div>
          </div>

          {/* 箭头 */}
          <div className="workflow-arrow">
            <ArrowRightOutlined style={{ fontSize: 24, color: 'rgba(255,255,255,0.3)' }} />
          </div>

          {/* 步骤3：投资分析 */}
          <div className="workflow-step" onClick={() => navigate('/analysis')}>
            <div className="step-number">03</div>
            <div className="step-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }}>
              <LineChartOutlined style={{ fontSize: 24 }} />
            </div>
            <div className="step-content">
              <div className="step-title">投资分析</div>
              <div className="step-description">财务可行性决策</div>
              <div className="step-scenario">
                <Text className="scenario-label">使用场景：</Text>
                <Text className="scenario-text">计算IRR、NPV、回收期，判断投资决策</Text>
              </div>
              <div className="step-output">
                <Text className="output-label">输出成果：</Text>
                <Text className="output-text">投资分析报告、决策建议</Text>
              </div>
            </div>
            <div className="step-action">点击进入 →</div>
          </div>

          {/* 箭头 */}
          <div className="workflow-arrow">
            <ArrowRightOutlined style={{ fontSize: 24, color: 'rgba(255,255,255,0.3)' }} />
          </div>

          {/* 步骤4：全景计划 */}
          <div className="workflow-step" onClick={() => navigate('/panorama')}>
            <div className="step-number">04</div>
            <div className="step-icon" style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}>
              <GlobalOutlined style={{ fontSize: 24 }} />
            </div>
            <div className="step-content">
              <div className="step-title">全景计划</div>
              <div className="step-description">全流程业务规划</div>
              <div className="step-scenario">
                <Text className="scenario-label">使用场景：</Text>
                <Text className="scenario-text">查看策划→咨询→招商→运营全业务流程</Text>
              </div>
              <div className="step-output">
                <Text className="output-label">输出成果：</Text>
                <Text className="output-text">业务全景图、工作计划</Text>
              </div>
            </div>
            <div className="step-action">点击进入 →</div>
          </div>
        </div>

        <div className="guide-tips">
          <div className="tip-card">
            <CheckCircleOutlined style={{ fontSize: 18, color: '#10b981', marginRight: 8 }} />
            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
              <strong style={{ color: '#fff' }}>提示：</strong>各模块可独立使用，也可按流程依次推进
            </Text>
          </div>
        </div>
      </div>

      <Row gutter={[16, 16]} className="stats-grid">
        <Col xs={12} sm={6}>
          <Card
            hoverable
            className="stat-card-dark stat-blue"
            onClick={() => navigate('/knowledge')}
          >
            <div className="stat-icon-wrapper-dark" style={{
              background: 'linear-gradient(135deg, #4f7cff 0%, #3b5ce5 100%)'
            }}>
              <FileTextOutlined className="stat-icon" style={{ fontSize: '28px', color: 'white' }} />
            </div>
            <Statistic
              title={<span className="stat-title" style={{ color: 'rgba(255,255,255,0.7)' }}>知识库</span>}
              value={knowledgeItems.length}
              suffix={<span className="stat-suffix" style={{ color: 'rgba(255,255,255,0.5)' }}>篇</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#ffffff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card
            hoverable
            className="stat-card-dark stat-green"
            onClick={() => navigate('/models')}
          >
            <div className="stat-icon-wrapper-dark" style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            }}>
              <CalculatorOutlined className="stat-icon" style={{ fontSize: '28px', color: 'white' }} />
            </div>
            <Statistic
              title={<span className="stat-title" style={{ color: 'rgba(255,255,255,0.7)' }}>测算模型</span>}
              value={calculationModels.length}
              suffix={<span className="stat-suffix" style={{ color: 'rgba(255,255,255,0.5)' }}>个</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#ffffff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card
            hoverable
            className="stat-card-dark stat-orange"
            onClick={() => navigate('/panorama')}
          >
            <div className="stat-icon-wrapper-dark" style={{
              background: 'linear-gradient(135deg, #ff8c42 0%, #f59e0b 100%)'
            }}>
              <ApartmentOutlined className="stat-icon" style={{ fontSize: '28px', color: 'white' }} />
            </div>
            <Statistic
              title={<span className="stat-title" style={{ color: 'rgba(255,255,255,0.7)' }}>业务流程</span>}
              value={3}
              suffix={<span className="stat-suffix" style={{ color: 'rgba(255,255,255,0.5)' }}>阶段</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#ffffff' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card className="stat-card-dark stat-purple">
            <div className="stat-icon-wrapper-dark" style={{
              background: 'linear-gradient(135deg, #9d5cff 0%, #7c3aed 100%)'
            }}>
              <BookOutlined className="stat-icon" style={{ fontSize: '28px', color: 'white' }} />
            </div>
            <Statistic
              title={<span className="stat-title" style={{ color: 'rgba(255,255,255,0.7)' }}>业务板块</span>}
              value={4}
              suffix={<span className="stat-suffix" style={{ color: 'rgba(255,255,255,0.5)' }}>个</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#ffffff' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 业务推进策略 - 横向时间线 */}
      <div className="strategy-section">
        <Title level={4} className="strategy-title">
          业务推进策略三阶段
        </Title>

        <div className="strategy-timeline">
          {/* 阶段一 */}
          <Tooltip
            title={
              <div className="strategy-tooltip-content">
                <div className="tooltip-section">
                  <strong>关键动作：</strong>
                  <p>仅展示 3-5 个硬核案例。不讲通用流程，只讲：甲方遇到了什么死局 + 我们用了什么关键变量 + 最终实现了什么闭环</p>
                </div>
                <div className="tooltip-section">
                  <strong>心态建设：</strong>
                  <p>明确传达一个信号——我们不是来卖体力的（代运营），我们是来卖脑力的（策略驱动）</p>
                </div>
                <div className="tooltip-section">
                  <strong>关键话术：</strong>
                  <p>"我们的服务是从'诊断'开始的，所以第一步是顾问合同。没有这个前提，后面的执行都是盲目的。"</p>
                </div>
              </div>
            }
            placement="top"
            overlayClassName="strategy-tooltip"
          >
            <div className="strategy-card stage-1">
              <div className="stage-number">01</div>
              <div className="stage-icon">
                <RocketOutlined />
              </div>
              <div className="stage-title">能力降维打击</div>
              <div className="stage-subtitle">锁定"顾问"身份</div>
              <div className="stage-logic">
                <Text className="logic-label">核心逻辑</Text>
                <Text className="logic-text">停止证明，开始展示</Text>
              </div>
              <div className="hover-tip">悬停查看详情</div>
            </div>
          </Tooltip>

          {/* 连接线 */}
          <div className="timeline-connector">
            <div className="connector-line"></div>
            <div className="connector-arrow">→</div>
          </div>

          {/* 阶段二 */}
          <Tooltip
            title={
              <div className="strategy-tooltip-content">
                <div className="tooltip-section">
                  <strong>核心要点：</strong>
                  <p>既然甲方认可了"顾问费"这个前提，服务建议书就是一份"行动地图"，而非"投标书"</p>
                </div>
                <div className="tooltip-section">
                  <strong>关键策略：</strong>
                  <p>在第一阶段转向第二阶段的节点上，要顶住甲方的"惯性索取"。甲方可能会说："你先出个详细方案，我看行不行再签顾问合同。"</p>
                </div>
                <div className="tooltip-section">
                  <strong>应对话术：</strong>
                  <p>"方案是基于深度诊断后的结果。在顾问合同达成前，我们可以提供的是'解决思路'（建议书），而非'执行手册'。因为后者需要我们投入核心专家精力去摸底，这本身就是顾问服务的一部分。"</p>
                </div>
              </div>
            }
            placement="top"
            overlayClassName="strategy-tooltip"
          >
            <div className="strategy-card stage-2">
              <div className="stage-number">02</div>
              <div className="stage-icon">
                <FileSearchOutlined />
              </div>
              <div className="stage-title">服务建议书</div>
              <div className="stage-subtitle">极简而不失厚度</div>
              <div className="stage-logic">
                <Text className="logic-label">核心逻辑</Text>
                <Text className="logic-text">行动地图，而非投标书</Text>
              </div>
              <div className="hover-tip">悬停查看详情</div>
            </div>
          </Tooltip>

          {/* 连接线 */}
          <div className="timeline-connector">
            <div className="connector-line"></div>
            <div className="connector-arrow">→</div>
          </div>

          {/* 阶段三 */}
          <Tooltip
            title={
              <div className="strategy-tooltip-content">
                <div className="tooltip-section">
                  <strong>对内策略：</strong>
                  <p>趁着合同盖章的间隙，带团队进场做深度调研（摸底）。这是为了防止合同签了才发现是个坑，或者发现我们的能力边界覆盖不了甲方的野心。</p>
                </div>
                <div className="tooltip-section">
                  <strong>对外策略：</strong>
                  <p>表现出"已经进入角色"的姿态，增强甲方的确定性，缩短合同审批的心理时长。</p>
                </div>
                <div className="tooltip-section">
                  <strong>关键提示：</strong>
                  <p>同步开展工作，解决信息不对称，确保项目顺利推进。</p>
                </div>
              </div>
            }
            placement="top"
            overlayClassName="strategy-tooltip"
          >
            <div className="strategy-card stage-3">
              <div className="stage-number">03</div>
              <div className="stage-icon">
                <CheckCircleOutlined />
              </div>
              <div className="stage-title">合同推进与摸底</div>
              <div className="stage-subtitle">实地调研，降低风险</div>
              <div className="stage-logic">
                <Text className="logic-label">核心逻辑</Text>
                <Text className="logic-text">同步开展，解决信息不对称</Text>
              </div>
              <div className="hover-tip">悬停查看详情</div>
            </div>
          </Tooltip>
        </div>
      </div>
    </div>
  )
}

export default Home
