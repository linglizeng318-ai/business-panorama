import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Layout as AntLayout, Input } from 'antd'
import { Home, BookOpen, Calculator, Network, Search, TrendingUp, ClipboardCheck } from 'lucide-react'

const { Header, Sider, Content } = AntLayout

// 与投资分析页面一致的主题色
const theme = {
  bgPrimary: '#0a0e27',
  bgSecondary: '#151b35',
  cardBg: 'rgba(255,255,255,0.05)',
  cardBorder: 'rgba(255,255,255,0.1)',
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255,255,255,0.7)',
  textMuted: 'rgba(255,255,255,0.4)',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  gold: '#f59e0b',
  gradientMain: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
}

const menuItems = [
  { key: '/', icon: Home, label: '首页' },
  { key: '/knowledge', icon: BookOpen, label: '知识库' },
  { key: '/scoring', icon: ClipboardCheck, label: '项目判断模型' },
  { key: '/models', icon: Calculator, label: '测算模型' },
  { key: '/investment', icon: TrendingUp, label: '投资分析' },
  { key: '/panorama', icon: Network, label: '全景计划' },
]

function Layout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchValue, setSearchValue] = useState('')

  const handleMenuClick = (key) => {
    navigate(key)
  }

  const handleSearch = (value) => {
    if (value.trim()) {
      navigate(`/?search=${encodeURIComponent(value)}`)
    }
  }

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider
        width={260}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          overflow: 'auto',
          background: theme.bgPrimary,
        }}
      >
        {/* 背景装饰 */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-50%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '-30%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        {/* Logo 区域 - 玻璃态卡片 */}
        <div style={{
          margin: '20px 12px',
          padding: '20px',
          background: theme.cardBg,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${theme.cardBorder}`,
          borderRadius: 16,
          position: 'relative',
          zIndex: 1,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 16,
          }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: theme.gradientMain,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
            }}>
              <Network size={20} color="#fff" />
            </div>
            <div>
              <div style={{
                color: theme.gold,
                fontSize: '10px',
                fontWeight: '600',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: 2,
              }}>
                CHONGQING
              </div>
              <div style={{
                color: theme.textPrimary,
                fontSize: '16px',
                fontWeight: '700',
                lineHeight: '1.2',
              }}>
                重庆城市运营
              </div>
            </div>
          </div>
          <div style={{
            color: theme.textSecondary,
            fontSize: '12px',
            fontWeight: '500',
            padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: 8,
            border: `1px solid ${theme.cardBorder}`,
          }}>
            业务全景计划平台
          </div>
        </div>

        {/* 菜单列表 */}
        <div style={{
          padding: '16px 12px',
          position: 'relative',
          zIndex: 1,
        }}>
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.key
            return (
              <div
                key={item.key}
                onClick={() => handleMenuClick(item.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 16px',
                  marginBottom: 4,
                  borderRadius: 12,
                  cursor: 'pointer',
                  background: isActive ? theme.cardBg : 'transparent',
                  border: `1px solid ${isActive ? theme.cardBorder : 'transparent'}`,
                  backdropFilter: isActive ? 'blur(20px)' : 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: isActive ? theme.gradientMain : 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isActive ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none',
                  transition: 'all 0.3s ease',
                }}>
                  <Icon size={16} color={isActive ? '#fff' : theme.textSecondary} />
                </div>
                <span style={{
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? theme.textPrimary : theme.textSecondary,
                  transition: 'all 0.3s ease',
                }}>
                  {item.label}
                </span>
                {isActive && (
                  <div style={{
                    marginLeft: 'auto',
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: theme.cyan,
                    boxShadow: `0 0 10px ${theme.cyan}`,
                  }} />
                )}
              </div>
            )
          })}
        </div>

        {/* 底部信息 */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '20px 24px',
          borderTop: `1px solid ${theme.cardBorder}`,
          color: theme.textMuted,
          fontSize: '11px',
          background: theme.bgPrimary,
          zIndex: 1,
        }}>
          <div style={{ fontWeight: '500' }}>城市空间服务部</div>
          <div style={{ marginTop: '4px' }}>© 2026 内部使用</div>
        </div>
      </Sider>

      <AntLayout style={{ marginLeft: 260 }}>
        <Header style={{
          background: '#fff',
          padding: '0 36px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}>
          <Input.Search
            placeholder="搜索标准、流程、模型..."
            allowClear
            enterButton={<Search size={18} />}
            size="large"
            style={{ maxWidth: 500 }}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onSearch={handleSearch}
          />
          <div style={{
            color: '#64748b',
            fontSize: '13px',
            fontWeight: '500',
          }}>
            {new Date().toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long'
            })}
          </div>
        </Header>

        <Content style={{
          padding: '32px 36px',
          background: '#f8fafc',
          minHeight: 'calc(100vh - 64px)',
        }}>
          <div className="fade-in">
            {children}
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
