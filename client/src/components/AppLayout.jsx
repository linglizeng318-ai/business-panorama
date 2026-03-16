import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home,
  BookOpen,
  Calculator,
  TrendingUp,
  Network,
  Menu,
  X,
  ChevronRight,
  Search,
  Target,
  History,
  Layers,
  Store,
  ClipboardList
} from 'lucide-react'
import RoleSwitcher from './RoleSwitcher'

// 导航菜单配置
const menuItems = [
  {
    path: '/',
    icon: Home,
    label: '首页',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
  },
  {
    path: '/opportunity',
    icon: Layers,
    label: '机会池',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
  },
  {
    path: '/follow-up',
    icon: ClipboardList,
    label: '项目跟进清单',
    color: '#14b8a6',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)'
  },
  {
    path: '/merchant-pool',
    icon: Store,
    label: '商家资源储备池',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    badge: 'NEW'
  },
  {
    path: '/evaluation',
    icon: Target,
    label: '前期评估',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  {
    path: '/models',
    icon: Calculator,
    label: '测算模型',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  {
    path: '/analysis',
    icon: TrendingUp,
    label: '投资分析',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
  },
  {
    path: '/panorama',
    icon: Network,
    label: '全景计划',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
  },
  {
    path: '/knowledge',
    icon: BookOpen,
    label: '知识库',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  {
    path: '/history',
    icon: History,
    label: '导出历史',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
  }
]

const AppLayout = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleNavigation = (path) => {
    navigate(path)
    setMobileMenuOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#0a0e27',
      position: 'relative'
    }}>
      {/* 移动端菜单按钮 */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{
          position: 'fixed',
          top: 16,
          left: 16,
          zIndex: 1001,
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 12,
          padding: 12,
          cursor: 'pointer',
          display: 'none'
        }}
        className="mobile-menu-btn"
      >
        {mobileMenuOpen ? (
          <X size={20} color="#fff" />
        ) : (
          <Menu size={20} color="#fff" />
        )}
      </motion.button>

      {/* 侧边栏 */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarCollapsed ? 80 : 280
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'linear-gradient(180deg, #151b35 0%, #0f1428 100%)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          position: 'sticky',
          top: 0,
          left: 0,
          height: '100vh',
          overflow: 'hidden',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column'
        }}
        className="sidebar"
      >
        {/* Logo区域 */}
        <div style={{
          padding: sidebarCollapsed ? '24px 12px' : '28px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12
        }}>
          <motion.div
            initial={false}
            animate={{
              width: sidebarCollapsed ? 56 : '100%'
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              overflow: 'hidden'
            }}
          >
            {/* Logo图标 */}
            <motion.div
              whileHover={{ rotate: 10, scale: 1.05 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
              }}
            >
              <Network size={24} color="#fff" />
            </motion.div>

            {/* Logo文字 */}
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: '#fff',
                    letterSpacing: '-0.02em',
                    marginBottom: 2
                  }}>
                    CHONGQING
                  </div>
                  <div style={{
                    fontSize: 12,
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontWeight: 500
                  }}>
                    重庆城市运营
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 折叠按钮 */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 8,
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0
            }}
            className="collapse-btn"
          >
            <motion.div
              animate={{ rotate: sidebarCollapsed ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronRight size={16} color="rgba(255, 255, 255, 0.7)" />
            </motion.div>
          </motion.button>
        </div>

        {/* 搜索框 */}
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <form onSubmit={handleSearch}>
                <div style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <Search
                    size={16}
                    color="rgba(255, 255, 255, 0.4)"
                    style={{
                      position: 'absolute',
                      left: 12
                    }}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索标准、流程、模型..."
                    style={{
                      width: '100%',
                      padding: '10px 12px 10px 38px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: 10,
                      color: '#fff',
                      fontSize: 13,
                      outline: 'none',
                      transition: 'all 0.3s'
                    }}
                    onFocus={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.08)'
                      e.target.style.borderColor = '#3b82f6'
                      e.target.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.2)'
                    }}
                    onBlur={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)'
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 导航菜单 */}
        <nav style={{
          flex: 1,
          padding: '16px 12px',
          overflowY: 'auto',
          overflowX: 'hidden'
        }}>
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon

            return (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleNavigation(item.path)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: sidebarCollapsed ? '14px' : '14px 16px',
                  marginBottom: 6,
                  background: isActive
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'transparent',
                  border: `1px solid ${isActive
                    ? 'rgba(255, 255, 255, 0.15)'
                    : 'transparent'}`,
                  borderRadius: 12,
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s',
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'transparent'
                  }
                }}
              >
                {/* 活动状态指示器 */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      background: item.gradient,
                      borderRadius: '0 3px 3px 0'
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                {/* 图标 */}
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: isActive ? item.gradient : 'rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.3s'
                }}>
                  <Icon size={18} color={isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)'} />
                </div>

                {/* 标签文字 */}
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span style={{
                        fontSize: 14,
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
                        transition: 'all 0.3s'
                      }}>
                        {item.label}
                      </span>
                      {item.badge && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          style={{
                            padding: '3px 8px',
                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                            borderRadius: 6,
                            fontSize: 10,
                            fontWeight: 700,
                            color: '#fff',
                            letterSpacing: 0.5
                          }}
                        >
                          {item.badge}
                        </motion.span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </nav>

        {/* 角色切换器 */}
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: '16px 20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <RoleSwitcher />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 底部信息 */}
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: '16px 20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.4)',
                textAlign: 'center'
              }}
            >
              <div style={{ marginBottom: 6, fontWeight: 500 }}>
                城市空间服务部
              </div>
              <div>© 2026 内部使用</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>

      {/* 主内容区域 */}
      <main style={{
        flex: 1,
        minWidth: 0,
        background: '#0a0e27',
        position: 'relative'
      }}>
        {/* 顶部装饰渐变 */}
        <div style={{
          position: 'fixed',
          top: 0,
          left: sidebarCollapsed ? 80 : 280,
          right: 0,
          height: 200,
          background: 'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.1) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'left 0.3s'
        }} />

        {/* 内容容器 */}
        <div style={{
          padding: '32px',
          position: 'relative',
          zIndex: 1,
          maxWidth: 1600,
          margin: '0 auto'
        }}>
          {children}
        </div>
      </main>

      {/* 移动端遮罩和侧边栏 */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* 遮罩层 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(4px)',
                zIndex: 999,
                display: 'none'
              }}
              className="mobile-overlay"
            />

            {/* 移动端侧边栏 */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: 280,
                background: 'linear-gradient(180deg, #151b35 0%, #0f1428 100%)',
                zIndex: 1000,
                display: 'none',
                flexDirection: 'column',
                boxShadow: '4px 0 20px rgba(0, 0, 0, 0.5)'
              }}
              className="mobile-sidebar"
            >
              {/* 移动端Logo */}
              <div style={{
                padding: '24px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Network size={24} color="#fff" />
                  </div>
                  <div>
                    <div style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#fff',
                      marginBottom: 2
                    }}>
                      CHONGQING
                    </div>
                    <div style={{
                      fontSize: 12,
                      color: 'rgba(255, 255, 255, 0.5)'
                    }}>
                      重庆城市运营
                    </div>
                  </div>
                </div>
              </div>

              {/* 移动端菜单 */}
              <nav style={{
                flex: 1,
                padding: '16px 12px',
                overflowY: 'auto'
              }}>
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path
                  const Icon = item.icon

                  return (
                    <button
                      key={item.path}
                      onClick={() => handleNavigation(item.path)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '14px 16px',
                        marginBottom: 6,
                        background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                        border: `1px solid ${isActive ? 'rgba(255, 255, 255, 0.15)' : 'transparent'}`,
                        borderRadius: 12,
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: isActive ? item.gradient : 'rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={18} color={isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)'} />
                      </div>
                      <span style={{
                        flex: 1,
                        fontSize: 14,
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
                        textAlign: 'left'
                      }}>
                        {item.label}
                      </span>
                    </button>
                  )
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 响应式样式 */}
      <style>{`
        @media (max-width: 1024px) {
          .sidebar {
            display: none !important;
          }
          
          .mobile-menu-btn,
          .mobile-overlay,
          .mobile-sidebar {
            display: flex !important;
          }
          
          main > div:first-child {
            display: none;
          }
          
          main {
            padding-top: 60px;
          }
        }
        
        @media (max-width: 768px) {
          main > div:last-child {
            padding: 20px 16px;
          }
        }
        
        .collapse-btn {
          display: flex;
        }
        
        @media (max-width: 1024px) {
          .collapse-btn {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default AppLayout
