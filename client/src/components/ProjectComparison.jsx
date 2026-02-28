import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactECharts from 'echarts-for-react'
import {
  Save,
  Trash2,
  Edit2,
  Copy,
  X,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Clock,
  BarChart3,
  FileText,
  Plus
} from 'lucide-react'

// 方案对比组件
const ProjectComparison = ({ theme, currentFormData, currentAnalysisData, onLoadProject }) => {
  const [savedProjects, setSavedProjects] = useState([])
  const [selectedProjects, setSelectedProjects] = useState([])
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [editingProject, setEditingProject] = useState(null)

  // 从localStorage加载保存的方案
  useEffect(() => {
    const saved = localStorage.getItem('investmentProjects')
    if (saved) {
      try {
        setSavedProjects(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load projects:', e)
      }
    }
  }, [])

  // 保存方案到localStorage
  const saveProjects = (projects) => {
    localStorage.setItem('investmentProjects', JSON.stringify(projects))
    setSavedProjects(projects)
  }

  // 保存当前方案
  const handleSaveProject = () => {
    if (!projectName.trim()) {
      alert('请输入方案名称')
      return
    }

    if (!currentFormData || !currentAnalysisData) {
      alert('请先完成投资测算')
      return
    }

    const newProject = {
      id: editingProject?.id || Date.now().toString(),
      name: projectName,
      formData: currentFormData,
      analysisData: {
        totalInvestment: currentAnalysisData.totalInvestment,
        irr: currentAnalysisData.irr,
        npv: currentAnalysisData.npv,
        dynamicPaybackYear: currentAnalysisData.dynamicPaybackYear,
        staticROI: currentAnalysisData.staticROI,
        enableTax: currentFormData.enableTax
      },
      savedAt: new Date().toISOString()
    }

    let updatedProjects
    if (editingProject) {
      updatedProjects = savedProjects.map(p => p.id === editingProject.id ? newProject : p)
    } else {
      updatedProjects = [...savedProjects, newProject]
    }

    saveProjects(updatedProjects)
    setShowSaveModal(false)
    setProjectName('')
    setEditingProject(null)
  }

  // 删除方案
  const handleDeleteProject = (id) => {
    if (confirm('确定要删除这个方案吗？')) {
      const updatedProjects = savedProjects.filter(p => p.id !== id)
      saveProjects(updatedProjects)
      setSelectedProjects(selectedProjects.filter(pid => pid !== id))
    }
  }

  // 复制方案
  const handleDuplicateProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now().toString(),
      name: `${project.name} (副本)`,
      savedAt: new Date().toISOString()
    }
    saveProjects([...savedProjects, newProject])
  }

  // 加载方案
  const handleLoadProject = (project) => {
    if (onLoadProject) {
      onLoadProject(project.formData)
    }
  }

  // 切换选中状态
  const toggleProjectSelection = (id) => {
    if (selectedProjects.includes(id)) {
      setSelectedProjects(selectedProjects.filter(pid => pid !== id))
    } else {
      if (selectedProjects.length >= 5) {
        alert('最多只能同时对比5个方案')
        return
      }
      setSelectedProjects([...selectedProjects, id])
    }
  }

  // 获取选中的方案数据
  const comparisonData = selectedProjects
    .map(id => savedProjects.find(p => p.id === id))
    .filter(Boolean)

  // 对比图表配置
  const getComparisonChartOption = () => {
    if (comparisonData.length === 0) return null

    const categories = comparisonData.map(p => p.name)

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: 'rgba(21, 27, 53, 0.95)',
        borderColor: theme.cardBorder,
        textStyle: { color: theme.textPrimary }
      },
      legend: {
        data: ['IRR (%)', 'NPV (万元)', '回收期 (年)'],
        bottom: 0,
        textStyle: { color: theme.textSecondary }
      },
      grid: { left: 60, right: 60, top: 30, bottom: 60 },
      xAxis: {
        type: 'category',
        data: categories,
        axisLabel: { color: theme.textSecondary, rotate: 20 },
        axisLine: { lineStyle: { color: theme.cardBorder } }
      },
      yAxis: [
        {
          type: 'value',
          name: 'IRR (%) / 回收期 (年)',
          nameTextStyle: { color: theme.textMuted },
          axisLabel: { color: theme.textMuted },
          axisLine: { lineStyle: { color: theme.cardBorder } },
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
        },
        {
          type: 'value',
          name: 'NPV (万元)',
          nameTextStyle: { color: theme.textMuted },
          axisLabel: { color: theme.textMuted },
          axisLine: { lineStyle: { color: theme.cardBorder } },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: 'IRR (%)',
          type: 'bar',
          data: comparisonData.map(p => p.analysisData.irr.toFixed(2)),
          itemStyle: { color: '#667eea' },
          yAxisIndex: 0
        },
        {
          name: 'NPV (万元)',
          type: 'bar',
          data: comparisonData.map(p => p.analysisData.npv.toFixed(0)),
          itemStyle: { color: '#06b6d4' },
          yAxisIndex: 1
        },
        {
          name: '回收期 (年)',
          type: 'line',
          data: comparisonData.map(p => p.analysisData.dynamicPaybackYear.toFixed(1)),
          itemStyle: { color: '#f59e0b' },
          lineStyle: { width: 3 },
          yAxisIndex: 0
        }
      ]
    }
  }

  // 方案卡片
  const ProjectCard = ({ project, isSelected }) => {
    const { analysisData } = project

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        style={{
          background: isSelected ? 'rgba(102, 126, 234, 0.1)' : theme.cardBg,
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          padding: 16,
          border: isSelected ? `2px solid #667eea` : `1px solid ${theme.cardBorder}`,
          cursor: 'pointer',
          position: 'relative'
        }}
        onClick={() => toggleProjectSelection(project.id)}
      >
        {isSelected && (
          <div style={{
            position: 'absolute',
            top: 8,
            right: 8,
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#667eea',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CheckCircle2 size={16} color="#fff" />
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <h4 style={{
            fontSize: 14,
            fontWeight: 700,
            color: theme.textPrimary,
            margin: 0,
            marginBottom: 4
          }}>
            {project.name}
          </h4>
          <div style={{ fontSize: 10, color: theme.textMuted }}>
            保存于 {new Date(project.savedAt).toLocaleString('zh-CN')}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginBottom: 12
        }}>
          <div style={{
            padding: 8,
            background: 'rgba(102, 126, 234, 0.1)',
            borderRadius: 8
          }}>
            <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 2 }}>
              IRR {analysisData.enableTax ? '(税后)' : '(税前)'}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#667eea' }}>
              {analysisData.irr.toFixed(2)}%
            </div>
          </div>
          <div style={{
            padding: 8,
            background: 'rgba(6, 182, 212, 0.1)',
            borderRadius: 8
          }}>
            <div style={{ fontSize: 10, color: theme.textMuted, marginBottom: 2 }}>NPV</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#06b6d4' }}>
              {analysisData.npv.toFixed(0)}万
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginBottom: 12
        }}>
          <div style={{ fontSize: 11, color: theme.textSecondary }}>
            投资: {analysisData.totalInvestment.toLocaleString()}万
          </div>
          <div style={{ fontSize: 11, color: theme.textSecondary }}>
            回收期: {analysisData.dynamicPaybackYear.toFixed(1)}年
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: 6,
          borderTop: `1px solid ${theme.cardBorder}`,
          paddingTop: 12
        }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              handleLoadProject(project)
            }}
            style={{
              flex: 1,
              padding: '6px 10px',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 8,
              color: '#10b981',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4
            }}
          >
            <Edit2 size={12} />
            加载
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              handleDuplicateProject(project)
            }}
            style={{
              flex: 1,
              padding: '6px 10px',
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 8,
              color: '#f59e0b',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4
            }}
          >
            <Copy size={12} />
            复制
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              handleDeleteProject(project.id)
            }}
            style={{
              padding: '6px 10px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 8,
              color: '#ef4444',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Trash2 size={12} />
          </motion.button>
        </div>
      </motion.div>
    )
  }

  return (
    <div>
      {/* 保存当前方案按钮 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: theme.cardBg,
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          padding: 20,
          border: `1px solid ${theme.cardBorder}`,
          marginBottom: 24
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.textPrimary, margin: 0, marginBottom: 4 }}>
              方案管理
            </h3>
            <p style={{ fontSize: 12, color: theme.textMuted, margin: 0 }}>
              保存当前方案，或选择已保存的方案进行对比分析
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowSaveModal(true)
              setEditingProject(null)
              setProjectName('')
            }}
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: 10,
              color: '#fff',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
            }}
          >
            <Save size={16} />
            保存当前方案
          </motion.button>
        </div>
      </motion.div>

      {/* 已保存的方案列表 */}
      {savedProjects.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            padding: 20,
            border: `1px solid ${theme.cardBorder}`,
            marginBottom: 24
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.textPrimary, margin: 0 }}>
              已保存方案 ({savedProjects.length})
            </h3>
            <div style={{ fontSize: 12, color: theme.textMuted }}>
              点击方案卡片选择对比，最多5个
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 16
          }}>
            {savedProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                isSelected={selectedProjects.includes(project.id)}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* 方案对比 */}
      {comparisonData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            padding: 20,
            border: `1px solid ${theme.cardBorder}`
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <BarChart3 size={20} color="#fff" />
            </div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.textPrimary, margin: 0 }}>
                方案对比分析 ({comparisonData.length}个方案)
              </h3>
              <p style={{ fontSize: 12, color: theme.textMuted, margin: '4px 0 0 0' }}>
                并排对比关键指标，快速识别最优方案
              </p>
            </div>
          </div>

          {/* 对比表格 */}
          <div style={{ overflowX: 'auto', marginBottom: 20 }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 12
            }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${theme.cardBorder}` }}>
                  <th style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    color: theme.textSecondary,
                    fontWeight: 600,
                    minWidth: 120
                  }}>
                    指标
                  </th>
                  {comparisonData.map(project => (
                    <th key={project.id} style={{
                      padding: '12px 16px',
                      textAlign: 'center',
                      color: theme.textPrimary,
                      fontWeight: 700,
                      minWidth: 150
                    }}>
                      {project.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: '总投资额', key: 'totalInvestment', unit: '万元', format: (v) => v.toLocaleString() },
                  { label: 'IRR', key: 'irr', unit: '%', format: (v) => v.toFixed(2), highlight: true },
                  { label: 'NPV', key: 'npv', unit: '万元', format: (v) => v.toFixed(0), highlight: true },
                  { label: '动态回收期', key: 'dynamicPaybackYear', unit: '年', format: (v) => v.toFixed(1) },
                  { label: '静态ROI', key: 'staticROI', unit: '%', format: (v) => v.toFixed(2) }
                ].map((metric, index) => {
                  const values = comparisonData.map(p => p.analysisData[metric.key])
                  const maxValue = Math.max(...values)
                  const minValue = Math.min(...values)

                  return (
                    <tr key={metric.key} style={{
                      borderBottom: `1px solid ${theme.cardBorder}`,
                      background: index % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent'
                    }}>
                      <td style={{
                        padding: '12px 16px',
                        color: theme.textSecondary,
                        fontWeight: 500
                      }}>
                        {metric.label}
                      </td>
                      {comparisonData.map(project => {
                        const value = project.analysisData[metric.key]
                        const isBest = metric.highlight && (
                          (metric.key === 'dynamicPaybackYear' && value === minValue) ||
                          (metric.key !== 'dynamicPaybackYear' && value === maxValue)
                        )

                        return (
                          <td key={project.id} style={{
                            padding: '12px 16px',
                            textAlign: 'center',
                            color: isBest ? '#10b981' : theme.textPrimary,
                            fontWeight: isBest ? 700 : 600,
                            background: isBest ? 'rgba(16, 185, 129, 0.1)' : 'transparent'
                          }}>
                            {metric.format(value)} {metric.unit}
                            {isBest && ' ✓'}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* 对比图表 */}
          <ReactECharts option={getComparisonChartOption()} style={{ height: 350 }} />
        </motion.div>
      )}

      {/* 保存方案模态框 */}
      <AnimatePresence>
        {showSaveModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}
            onClick={() => setShowSaveModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: theme.bgSecondary,
                borderRadius: 20,
                padding: 32,
                maxWidth: 500,
                width: '90%',
                border: `1px solid ${theme.cardBorder}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: theme.textPrimary, margin: 0 }}>
                  保存投资方案
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowSaveModal(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 4
                  }}
                >
                  <X size={20} color={theme.textMuted} />
                </motion.button>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{
                  display: 'block',
                  fontSize: 13,
                  color: theme.textSecondary,
                  fontWeight: 500,
                  marginBottom: 8
                }}>
                  方案名称
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="例如：XX购物中心项目"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: theme.cardBg,
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 10,
                    color: theme.textPrimary,
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveProject()
                    }
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSaveModal(false)}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    background: theme.cardBg,
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 10,
                    color: theme.textSecondary,
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  取消
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveProject}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                  }}
                >
                  保存
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ProjectComparison
