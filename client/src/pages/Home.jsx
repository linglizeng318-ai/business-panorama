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
import '../styles/unifiedDarkTheme.css'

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
    </div>
  )
}

export default Home
