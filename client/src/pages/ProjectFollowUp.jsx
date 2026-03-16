import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Filter,
  Plus,
  ChevronDown,
  Calendar,
  User,
  MapPin,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Circle,
  Edit2,
  Trash2,
  Eye,
  Download
} from 'lucide-react'

// 项目状态配置
const projectStatuses = [
  { value: 'all', label: '全部', color: '#6b7280' },
  { value: 'planning', label: '规划中', color: '#3b82f6', icon: Circle },
  { value: 'negotiating', label: '洽谈中', color: '#f59e0b', icon: Clock },
  { value: 'signed', label: '已签约', color: '#10b981', icon: CheckCircle2 },
  { value: 'implementing', label: '实施中', color: '#8b5cf6', icon: TrendingUp },
  { value: 'completed', label: '已完成', color: '#06b6d4', icon: CheckCircle2 },
  { value: 'suspended', label: '已暂停', color: '#ef4444', icon: AlertCircle }
]

// 项目类型配置
const projectTypes = [
  { value: 'all', label: '全部类型' },
  { value: 'commercial', label: '商业运营' },
  { value: 'industrial', label: '产业园区' },
  { value: 'cultural', label: '文旅项目' },
  { value: 'infrastructure', label: '基础设施' },
  { value: 'mixed', label: '综合开发' }
]

// 初始项目数据
const initialProjects = [
  {
    id: 1,
    name: '重庆两江新区商业综合体项目',
    type: 'commercial',
    status: 'negotiating',
    location: '重庆市两江新区',
    investment: 58000,
    progress: 35,
    startDate: '2026-01',
    expectedCompletion: '2027-12',
    contact: '张经理',
    phone: '138****8888',
    notes: '已完成初步方案设计，等待政府审批',
    lastUpdate: '2026-02-25'
  },
  {
    id: 2,
    name: '渝北区产业园区开发项目',
    type: 'industrial',
    status: 'signed',
    location: '重庆市渝北区',
    investment: 120000,
    progress: 60,
    startDate: '2025-09',
    expectedCompletion: '2027-06',
    contact: '李总',
    phone: '139****6666',
    notes: '一期工程进展顺利，已完成60%',
    lastUpdate: '2026-02-20'
  },
  {
    id: 3,
    name: '南岸区文旅综合开发',
    type: 'cultural',
    status: 'planning',
    location: '重庆市南岸区',
    investment: 85000,
    progress: 15,
    startDate: '2026-03',
    expectedCompletion: '2028-12',
    contact: '王主任',
    phone: '137****9999',
    notes: '正在进行可行性研究',
    lastUpdate: '2026-02-28'
  },
  {
    id: 4,
    name: '江北区智慧城市基础设施',
    type: 'infrastructure',
    status: 'implementing',
    location: '重庆市江北区',
    investment: 95000,
    progress: 45,
    startDate: '2025-11',
    expectedCompletion: '2027-08',
    contact: '赵工',
    phone: '136****7777',
    notes: '基础设施建设按计划推进',
    lastUpdate: '2026-02-22'
  },
  {
    id: 5,
    name: '巴南区混合用途开发',
    type: 'mixed',
    status: 'completed',
    location: '重庆市巴南区',
    investment: 42000,
    progress: 100,
    startDate: '2024-06',
    expectedCompletion: '2026-01',
    contact: '刘经理',
    phone: '135****5555',
    notes: '项目已顺利完成并交付',
    lastUpdate: '2026-01-15'
  }
]

const ProjectFollowUp = () => {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [sortBy, setSortBy] = useState('lastUpdate')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  // 从localStorage加载数据
  useEffect(() => {
    const savedProjects = localStorage.getItem('projectFollowUpList')
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    } else {
      setProjects(initialProjects)
      localStorage.setItem('projectFollowUpList', JSON.stringify(initialProjects))
    }
  }, [])

  // 过滤和排序
  useEffect(() => {
    let filtered = [...projects]

    // 状态过滤
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(p => p.status === selectedStatus)
    }

    // 类型过滤
    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType)
    }

    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.contact.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // 排序
    filtered.sort((a, b) => {
      if (sortBy === 'lastUpdate') {
        return new Date(b.lastUpdate) - new Date(a.lastUpdate)
      } else if (sortBy === 'investment') {
        return b.investment - a.investment
      } else if (sortBy === 'progress') {
        return b.progress - a.progress
      }
      return 0
    })

    setFilteredProjects(filtered)
  }, [projects, selectedStatus, selectedType, searchQuery, sortBy])

  // 获取状态统计
  const getStatusStats = () => {
    return projectStatuses.slice(1).map(status => ({
      ...status,
      count: projects.filter(p => p.status === status.value).length
    }))
  }

  // 格式化金额
  const formatAmount = (amount) => {
    return `¥${(amount / 10000).toFixed(0)}万`
  }

  return (
    <div style={{
      minHeight: '100vh',
      color: '#fff'
    }}>
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          marginBottom: 32
        }}
      >
        <h1 style={{
          fontSize: 32,
          fontWeight: 700,
          marginBottom: 8,
          background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          项目跟进清单
        </h1>
        <p style={{
          fontSize: 14,
          color: 'rgba(255, 255, 255, 0.5)'
        }}>
          实时跟踪城市运营项目进展，管理项目全生命周期
        </p>
      </motion.div>

      {/* 状态统计卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          marginBottom: 24
        }}
      >
        {getStatusStats().map((status, index) => {
          const Icon = status.icon
          return (
            <motion.div
              key={status.value}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              onClick={() => setSelectedStatus(selectedStatus === status.value ? 'all' : status.value)}
              style={{
                background: selectedStatus === status.value
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${selectedStatus === status.value
                  ? status.color + '40'
                  : 'rgba(255, 255, 255, 0.08)'}`,
                borderRadius: 16,
                padding: 20,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `${status.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={20} color={status.color} />
                </div>
                <div style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: status.color
                }}>
                  {status.count}
                </div>
              </div>
              <div style={{
                fontSize: 13,
                color: 'rgba(255, 255, 255, 0.7)',
                fontWeight: 500
              }}>
                {status.label}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* 搜索和过滤栏 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 16,
          padding: 20,
          marginBottom: 24
        }}
      >
        <div style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          {/* 搜索框 */}
          <div style={{ flex: '1 1 300px', position: 'relative' }}>
            <Search
              size={18}
              color="rgba(255, 255, 255, 0.4)"
              style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索项目名称、地点、联系人..."
              style={{
                width: '100%',
                padding: '12px 14px 12px 44px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 12,
                color: '#fff',
                fontSize: 14,
                outline: 'none',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.08)'
                e.target.style.borderColor = '#3b82f6'
              }}
              onBlur={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.05)'
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
              }}
            />
          </div>

          {/* 类型筛选 */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            style={{
              padding: '12px 36px 12px 14px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='rgba(255,255,255,0.5)' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center'
            }}
          >
            {projectTypes.map(type => (
              <option key={type.value} value={type.value} style={{ background: '#1a1f3a' }}>
                {type.label}
              </option>
            ))}
          </select>

          {/* 排序 */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '12px 36px 12px 14px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='rgba(255,255,255,0.5)' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center'
            }}
          >
            <option value="lastUpdate" style={{ background: '#1a1f3a' }}>最近更新</option>
            <option value="investment" style={{ background: '#1a1f3a' }}>投资金额</option>
            <option value="progress" style={{ background: '#1a1f3a' }}>进度</option>
          </select>

          {/* 导出按钮 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <Download size={16} />
            导出
          </motion.button>
        </div>

        {/* 结果统计 */}
        <div style={{
          marginTop: 16,
          paddingTop: 16,
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          fontSize: 13,
          color: 'rgba(255, 255, 255, 0.5)'
        }}>
          共找到 <span style={{ color: '#3b82f6', fontWeight: 600 }}>{filteredProjects.length}</span> 个项目
        </div>
      </motion.div>

      {/* 项目列表 */}
      <div style={{
        display: 'grid',
        gap: 16
      }}>
        <AnimatePresence>
          {filteredProjects.map((project, index) => {
            const statusConfig = projectStatuses.find(s => s.value === project.status)
            const typeConfig = projectTypes.find(t => t.value === project.type)
            const StatusIcon = statusConfig?.icon || Circle

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01, y: -2 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 16,
                  padding: 24,
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onClick={() => setSelectedProject(project)}
              >
                <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                  {/* 左侧：项目信息 */}
                  <div style={{ flex: 1 }}>
                    {/* 项目名称和状态 */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <h3 style={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#fff',
                        margin: 0
                      }}>
                        {project.name}
                      </h3>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 12px',
                        background: `${statusConfig?.color}20`,
                        border: `1px solid ${statusConfig?.color}40`,
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        color: statusConfig?.color
                      }}>
                        <StatusIcon size={14} />
                        {statusConfig?.label}
                      </div>
                      <div style={{
                        padding: '4px 12px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: 8,
                        fontSize: 12,
                        color: 'rgba(255, 255, 255, 0.7)'
                      }}>
                        {typeConfig?.label}
                      </div>
                    </div>

                    {/* 项目详情网格 */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: 16,
                      marginBottom: 16
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <MapPin size={16} color="rgba(255, 255, 255, 0.5)" />
                        <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)' }}>
                          {project.location}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <DollarSign size={16} color="rgba(255, 255, 255, 0.5)" />
                        <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)' }}>
                          投资: {formatAmount(project.investment)}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <User size={16} color="rgba(255, 255, 255, 0.5)" />
                        <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)' }}>
                          {project.contact} {project.phone}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Calendar size={16} color="rgba(255, 255, 255, 0.5)" />
                        <span style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)' }}>
                          {project.startDate} ~ {project.expectedCompletion}
                        </span>
                      </div>
                    </div>

                    {/* 进度条 */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 8
                      }}>
                        <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.5)' }}>
                          项目进度
                        </span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#3b82f6' }}>
                          {project.progress}%
                        </span>
                      </div>
                      <div style={{
                        height: 6,
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 3,
                        overflow: 'hidden'
                      }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                          style={{
                            height: '100%',
                            background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)',
                            borderRadius: 3
                          }}
                        />
                      </div>
                    </div>

                    {/* 备注 */}
                    <div style={{
                      padding: 12,
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: 8,
                      fontSize: 13,
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontStyle: 'italic'
                    }}>
                      {project.notes}
                    </div>
                  </div>

                  {/* 右侧：操作按钮 */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        padding: 10,
                        background: 'rgba(59, 130, 246, 0.1)',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        borderRadius: 10,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        // 查看详情
                      }}
                    >
                      <Eye size={18} color="#3b82f6" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        padding: 10,
                        background: 'rgba(139, 92, 246, 0.1)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        borderRadius: 10,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        // 编辑
                      }}
                    >
                      <Edit2 size={18} color="#8b5cf6" />
                    </motion.button>
                  </div>
                </div>

                {/* 最后更新时间 */}
                <div style={{
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: 12,
                  color: 'rgba(255, 255, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Clock size={14} />
                  最后更新: {project.lastUpdate}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* 空状态 */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            textAlign: 'center',
            padding: 60,
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 16
          }}
        >
          <div style={{
            width: 80,
            height: 80,
            margin: '0 auto 20px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Search size={32} color="rgba(255, 255, 255, 0.3)" />
          </div>
          <h3 style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.7)',
            marginBottom: 8
          }}>
            未找到匹配的项目
          </h3>
          <p style={{
            fontSize: 14,
            color: 'rgba(255, 255, 255, 0.5)'
          }}>
            尝试调整搜索条件或筛选器
          </p>
        </motion.div>
      )}
    </div>
  )
}

export default ProjectFollowUp
