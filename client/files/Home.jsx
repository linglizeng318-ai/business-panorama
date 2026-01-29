import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Card, Row, Col, Tag, Empty, Typography, Statistic } from 'antd'
import {
  BookOutlined,
  CalculatorOutlined,
  ApartmentOutlined,
  FileTextOutlined
} from '@ant-design/icons'
import { knowledgeItems } from '../data/knowledge'
import { calculationModels } from '../data/models'
import './Home.css'

const { Title, Paragraph } = Typography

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
      <div className="hero-section">
        <div className="hero-background"></div>
        <div className="hero-content">
          <Title level={3} className="main-title">
            重庆城市运营业务全景计划
          </Title>
          <Paragraph className="main-subtitle">
            集成前策顾问、管理咨询、招商、运营全流程的知识管理与业务工具平台
          </Paragraph>
        </div>
      </div>

      <Row gutter={[16, 16]} className="stats-grid">
        <Col xs={12} sm={6}>
          <Card 
            hoverable 
            className="stat-card stat-card-1"
            onClick={() => navigate('/knowledge')}
          >
            <div className="stat-icon-wrapper knowledge-icon">
              <FileTextOutlined className="stat-icon" />
            </div>
            <Statistic
              title={<span className="stat-title">知识库</span>}
              value={knowledgeItems.length}
              suffix={<span className="stat-suffix">篇</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#1e40af' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card 
            hoverable 
            className="stat-card stat-card-2"
            onClick={() => navigate('/models')}
          >
            <div className="stat-icon-wrapper model-icon">
              <CalculatorOutlined className="stat-icon" />
            </div>
            <Statistic
              title={<span className="stat-title">测算模型</span>}
              value={calculationModels.length}
              suffix={<span className="stat-suffix">个</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#059669' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card 
            hoverable 
            className="stat-card stat-card-3"
            onClick={() => navigate('/panorama')}
          >
            <div className="stat-icon-wrapper flow-icon">
              <ApartmentOutlined className="stat-icon" />
            </div>
            <Statistic
              title={<span className="stat-title">业务流程</span>}
              value={3}
              suffix={<span className="stat-suffix">阶段</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#d97706' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card className="stat-card stat-card-4">
            <div className="stat-icon-wrapper module-icon">
              <BookOutlined className="stat-icon" />
            </div>
            <Statistic
              title={<span className="stat-title">业务板块</span>}
              value={4}
              suffix={<span className="stat-suffix">个</span>}
              valueStyle={{ fontSize: '32px', fontWeight: '700', color: '#7c3aed' }}
            />
          </Card>
        </Col>
      </Row>

      <div className="quick-access-section">
        <Title level={4} className="section-header">快速入口</Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={8}>
            <Card
              className="quick-card knowledge-quick-card"
              hoverable
              onClick={() => navigate('/knowledge')}
            >
              <div className="quick-card-header">
                <BookOutlined className="quick-icon" />
                <span className="quick-title">知识库</span>
              </div>
              <Paragraph className="quick-description">
                浏览标准文档、流程规范、案例模板等知识资料
              </Paragraph>
              <div className="quick-tags">
                <Tag className="quick-tag tag-1">前策</Tag>
                <Tag className="quick-tag tag-2">咨询</Tag>
                <Tag className="quick-tag tag-3">招商</Tag>
                <Tag className="quick-tag tag-4">运营</Tag>
              </div>
              <div className="card-shine"></div>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              className="quick-card model-quick-card"
              hoverable
              onClick={() => navigate('/models')}
            >
              <div className="quick-card-header">
                <CalculatorOutlined className="quick-icon" />
                <span className="quick-title">测算模型</span>
              </div>
              <Paragraph className="quick-description">
                使用投资回报、租金收益、品牌评估等计算工具
              </Paragraph>
              <div className="quick-tags">
                <Tag className="quick-tag model-tag-1">ROI测算</Tag>
                <Tag className="quick-tag model-tag-2">租金测算</Tag>
                <Tag className="quick-tag model-tag-3">坪效分析</Tag>
              </div>
              <div className="card-shine"></div>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              className="quick-card panorama-quick-card"
              hoverable
              onClick={() => navigate('/panorama')}
            >
              <div className="quick-card-header">
                <ApartmentOutlined className="quick-icon" />
                <span className="quick-title">业务全景图</span>
              </div>
              <Paragraph className="quick-description">
                查看完整的业务流程图和各环节关联关系
              </Paragraph>
              <div className="quick-tags">
                <Tag className="quick-tag panorama-tag-1">前策阶段</Tag>
                <Tag className="quick-tag panorama-tag-2">招商阶段</Tag>
                <Tag className="quick-tag panorama-tag-3">运营阶段</Tag>
              </div>
              <div className="card-shine"></div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Home
