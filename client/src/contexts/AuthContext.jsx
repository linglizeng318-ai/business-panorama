import { createContext, useContext, useState, useEffect } from 'react'

// 用户凭证配置
const VALID_CREDENTIALS = {
  username: '外星人',
  password: '1209',
}

// 角色定义
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
}

// 角色配置
export const ROLE_CONFIG = {
  [ROLES.ADMIN]: {
    label: '管理员',
    color: '#ef4444',
    permissions: ['view', 'upload', 'delete', 'edit', 'export'],
  },
  [ROLES.USER]: {
    label: '普通用户',
    color: '#3b82f6',
    permissions: ['view', 'export'],
  },
}

// 创建上下文
const AuthContext = createContext(null)

// 权限提供者
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true'
  })

  const [currentRole, setCurrentRole] = useState(() => {
    // 从localStorage读取保存的角色
    const saved = localStorage.getItem('userRole')
    return saved || ROLES.USER
  })

  // 保存角色到localStorage
  useEffect(() => {
    localStorage.setItem('userRole', currentRole)
  }, [currentRole])

  // 保存认证状态到localStorage
  useEffect(() => {
    localStorage.setItem('isAuthenticated', isAuthenticated)
  }, [isAuthenticated])

  // 登录验证
  const login = (username, password) => {
    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
      setIsAuthenticated(true)
      return { success: true }
    }
    return { success: false, message: '账号或密码错误' }
  }

  // 登出
  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('isAuthenticated')
  }

  // 检查是否有某个权限
  const hasPermission = (permission) => {
    const roleConfig = ROLE_CONFIG[currentRole]
    return roleConfig?.permissions.includes(permission) || false
  }

  // 检查是否是管理员
  const isAdmin = () => currentRole === ROLES.ADMIN

  // 切换角色
  const switchRole = (role) => {
    if (ROLE_CONFIG[role]) {
      setCurrentRole(role)
    }
  }

  // 获取当前角色配置
  const getRoleConfig = () => ROLE_CONFIG[currentRole]

  const value = {
    isAuthenticated,
    login,
    logout,
    currentRole,
    switchRole,
    hasPermission,
    isAdmin,
    getRoleConfig,
    ROLES,
    ROLE_CONFIG,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// 自定义Hook
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
