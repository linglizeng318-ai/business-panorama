import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, User, ChevronDown, Check } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

function RoleSwitcher() {
  const { currentRole, switchRole, getRoleConfig, ROLES, ROLE_CONFIG } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const currentConfig = getRoleConfig()
  const CurrentIcon = currentRole === ROLES.ADMIN ? Shield : User

  return (
    <div style={{ position: 'relative' }}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 10,
          cursor: 'pointer',
          transition: 'all 0.3s',
        }}
      >
        <div style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          background: currentConfig.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <CurrentIcon size={14} color="#fff" />
        </div>
        <span style={{
          fontSize: 13,
          fontWeight: 500,
          color: 'rgba(255, 255, 255, 0.9)',
        }}>
          {currentConfig.label}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={14} color="rgba(255, 255, 255, 0.5)" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* 背景遮罩 */}
            <div
              onClick={() => setIsOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 998,
              }}
            />

            {/* 下拉菜单 */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: 8,
                background: 'rgba(21, 27, 53, 0.98)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 12,
                padding: 8,
                minWidth: 180,
                zIndex: 999,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{
                padding: '8px 12px',
                fontSize: 11,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}>
                切换角色
              </div>

              {Object.entries(ROLE_CONFIG).map(([role, config]) => {
                const isActive = currentRole === role
                const Icon = role === ROLES.ADMIN ? Shield : User

                return (
                  <motion.button
                    key={role}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                    onClick={() => {
                      switchRole(role)
                      setIsOpen(false)
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                      border: 'none',
                      borderRadius: 8,
                      cursor: 'pointer',
                      marginBottom: 4,
                    }}
                  >
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: isActive ? config.color : 'rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Icon size={16} color={isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)'} />
                    </div>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <div style={{
                        fontSize: 13,
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
                      }}>
                        {config.label}
                      </div>
                      <div style={{
                        fontSize: 11,
                        color: 'rgba(255, 255, 255, 0.4)',
                        marginTop: 2,
                      }}>
                        {role === ROLES.ADMIN ? '可上传、删除、编辑' : '仅查看和导出'}
                      </div>
                    </div>
                    {isActive && (
                      <Check size={16} color={config.color} />
                    )}
                  </motion.button>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default RoleSwitcher
