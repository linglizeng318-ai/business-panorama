import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  History,
  FileText,
  Download,
  Trash2,
  Search,
  Filter,
  Calendar,
  User,
  Folder,
  RefreshCw,
  ExternalLink,
  ChevronDown
} from 'lucide-react'
import { getHistory, getProjects, deleteExport, getDownloadUrl } from '../utils/exportService'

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
  green: '#10b981',
  red: '#ef4444',
  gradientMain: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
}

const glassStyle = {
  background: theme.cardBg,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${theme.cardBorder}`,
  borderRadius: 16,
}

const modelTypeLabels = {
  evaluation: '前期评估',
  investment: '投资分析',
  calculation: '测算模型'
}

const modelTypeColors = {
  evaluation: theme.gold,
  investment: theme.blue,
  calculation: theme.green
}

function ExportHistory() {
  const [history, setHistory] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    modelType: '',
    projectName: '',
    startDate: '',
    endDate: ''
  })
  const [showFilters, setShowFilters] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const [historyResult, projectList] = await Promise.all([
        getHistory(filters),
        getProjects()
      ])
      setHistory(historyResult.data || [])
      setProjects(projectList || [])
    } catch (error) {
      console.error('加载数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleFilter = () => {
    loadData()
  }

  const handleDelete = async (item) => {
    if (!confirm(`确定要删除 "${item.originalName}" 吗？`)) return

    try {
      await deleteExport(item.downloadUrl)
      loadData()
    } catch (error) {
      alert('删除失败')
    }
  }

  const handleDownload = (item) => {
    const url = getDownloadUrl(item.downloadUrl)
    window.open(url, '_blank')
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    const date = new Date(dateStr)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div style={{
      background: theme.bgPrimary,
      minHeight: '100vh',
      margin: '-32px -36px',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* 背景装饰 */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1400, margin: '0 auto' }}>
        {/* 标题栏 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: theme.gradientMain,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
            }}>
              <History size={24} color="#fff" />
            </div>
            <div>
              <h1 style={{
                fontSize: 24,
                fontWeight: 700,
                color: theme.textPrimary,
                margin: 0
              }}>
                导出历史
              </h1>
              <p style={{
                fontSize: 14,
                color: theme.textMuted,
                margin: 0
              }}>
                查看和管理已导出的报告文件
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowFilters(!showFilters)}
              style={{
                ...glassStyle,
                padding: '10px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: theme.textSecondary,
                fontSize: 14
              }}
            >
              <Filter size={16} />
              筛选
              <ChevronDown size={14} style={{
                transform: showFilters ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 0.2s'
              }} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={loadData}
              style={{
                ...glassStyle,
                padding: '10px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: theme.textSecondary,
                fontSize: 14
              }}
            >
              <RefreshCw size={16} />
              刷新
            </motion.button>
          </div>
        </div>

        {/* 筛选面板 */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                ...glassStyle,
                padding: 20,
                marginBottom: 24,
                overflow: 'hidden'
              }}
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 16
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 12,
                    color: theme.textSecondary,
                    marginBottom: 6
                  }}>
                    模型类型
                  </label>
                  <select
                    value={filters.modelType}
                    onChange={(e) => setFilters({ ...filters, modelType: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: `1px solid ${theme.cardBorder}`,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.03)',
                      color: theme.textPrimary,
                      fontSize: 14,
                      outline: 'none'
                    }}
                  >
                    <option value="">全部</option>
                    <option value="evaluation">前期评估</option>
                    <option value="investment">投资分析</option>
                    <option value="calculation">测算模型</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 12,
                    color: theme.textSecondary,
                    marginBottom: 6
                  }}>
                    项目名称
                  </label>
                  <select
                    value={filters.projectName}
                    onChange={(e) => setFilters({ ...filters, projectName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: `1px solid ${theme.cardBorder}`,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.03)',
                      color: theme.textPrimary,
                      fontSize: 14,
                      outline: 'none'
                    }}
                  >
                    <option value="">全部项目</option>
                    {projects.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 12,
                    color: theme.textSecondary,
                    marginBottom: 6
                  }}>
                    开始日期
                  </label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: `1px solid ${theme.cardBorder}`,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.03)',
                      color: theme.textPrimary,
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 12,
                    color: theme.textSecondary,
                    marginBottom: 6
                  }}>
                    结束日期
                  </label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: `1px solid ${theme.cardBorder}`,
                      borderRadius: 8,
                      background: 'rgba(255,255,255,0.03)',
                      color: theme.textPrimary,
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFilters({ modelType: '', projectName: '', startDate: '', endDate: '' })}
                  style={{
                    padding: '8px 16px',
                    background: 'transparent',
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 8,
                    color: theme.textSecondary,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  重置
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleFilter}
                  style={{
                    padding: '8px 20px',
                    background: theme.gradientMain,
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  应用筛选
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 统计卡片 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
          marginBottom: 24
        }}>
          <div style={{ ...glassStyle, padding: 20 }}>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>总文件数</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: theme.cyan }}>{history.length}</div>
          </div>
          <div style={{ ...glassStyle, padding: 20 }}>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>前期评估</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: theme.gold }}>
              {history.filter(h => h.modelType === 'evaluation').length}
            </div>
          </div>
          <div style={{ ...glassStyle, padding: 20 }}>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>投资分析</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: theme.blue }}>
              {history.filter(h => h.modelType === 'investment').length}
            </div>
          </div>
          <div style={{ ...glassStyle, padding: 20 }}>
            <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 8 }}>测算模型</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: theme.green }}>
              {history.filter(h => h.modelType === 'calculation').length}
            </div>
          </div>
        </div>

        {/* 文件列表 */}
        <div style={{ ...glassStyle, overflow: 'hidden' }}>
          {/* 表头 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 120px',
            gap: 16,
            padding: '16px 20px',
            background: 'rgba(255,255,255,0.03)',
            borderBottom: `1px solid ${theme.cardBorder}`,
            fontSize: 12,
            fontWeight: 600,
            color: theme.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: 0.5
          }}>
            <div>文件名</div>
            <div>项目</div>
            <div>类型</div>
            <div>评估人</div>
            <div>保存时间</div>
            <div style={{ textAlign: 'center' }}>操作</div>
          </div>

          {/* 列表内容 */}
          {loading ? (
            <div style={{
              padding: 60,
              textAlign: 'center',
              color: theme.textMuted
            }}>
              <RefreshCw size={32} style={{ animation: 'spin 1s linear infinite' }} />
              <div style={{ marginTop: 12 }}>加载中...</div>
            </div>
          ) : history.length === 0 ? (
            <div style={{
              padding: 60,
              textAlign: 'center',
              color: theme.textMuted
            }}>
              <Folder size={48} style={{ marginBottom: 12, opacity: 0.5 }} />
              <div>暂无导出记录</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>导出的文件将自动保存在这里</div>
            </div>
          ) : (
            <div>
              {history.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 120px',
                    gap: 16,
                    padding: '16px 20px',
                    borderBottom: `1px solid ${theme.cardBorder}`,
                    alignItems: 'center',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: item.fileType === 'pdf'
                        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                        : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FileText size={18} color="#fff" />
                    </div>
                    <div>
                      <div style={{
                        color: theme.textPrimary,
                        fontWeight: 500,
                        fontSize: 14
                      }}>
                        {item.originalName}
                      </div>
                      <div style={{
                        color: theme.textMuted,
                        fontSize: 11,
                        textTransform: 'uppercase'
                      }}>
                        {item.fileType}
                      </div>
                    </div>
                  </div>

                  <div style={{ color: theme.textSecondary, fontSize: 14 }}>
                    {item.projectName || '-'}
                  </div>

                  <div>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 500,
                      background: `${modelTypeColors[item.modelType] || theme.cyan}20`,
                      color: modelTypeColors[item.modelType] || theme.cyan
                    }}>
                      {modelTypeLabels[item.modelType] || item.modelType}
                    </span>
                  </div>

                  <div style={{ color: theme.textSecondary, fontSize: 14 }}>
                    {item.evaluator || '-'}
                  </div>

                  <div style={{ color: theme.textMuted, fontSize: 13 }}>
                    {formatDate(item.savedAt)}
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: 8,
                    justifyContent: 'center'
                  }}>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDownload(item)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: 'rgba(59, 130, 246, 0.2)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="下载"
                    >
                      <Download size={14} color={theme.blue} />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(item)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="删除"
                    >
                      <Trash2 size={14} color={theme.red} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        select option {
          background: #151b35;
          color: white;
        }
      `}</style>
    </div>
  )
}

export default ExportHistory
