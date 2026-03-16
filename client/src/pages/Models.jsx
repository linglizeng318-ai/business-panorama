import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calculator,
  ChevronDown,
  RefreshCw,
  Play,
  Layers,
  TrendingUp,
  Building2,
  ShoppingBag,
  BarChart3,
  PieChart,
  Target,
  Search
} from 'lucide-react'
import ReactECharts from 'echarts-for-react'
import { calculationModels } from '../data/models'

// 主题色 - 与InvestmentModel保持一致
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
  purple: '#8b5cf6',
  gradientMain: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  gradientSuccess: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  gradientWarning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
}

// 玻璃态样式
const glassStyle = {
  background: theme.cardBg,
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: `1px solid ${theme.cardBorder}`,
  borderRadius: 16,
}

// 分类颜色和图标
const categoryConfig = {
  '前策': { color: theme.blue, icon: Building2 },
  '咨询': { color: theme.purple, icon: Target },
  '招商': { color: theme.green, icon: ShoppingBag },
  '运营': { color: theme.gold, icon: BarChart3 }
}

// 输入组件
const InputField = ({ label, value, onChange, unit, placeholder, min = 0, step = 1 }) => {
  const [focused, setFocused] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ marginBottom: 12 }}
    >
      <label style={{
        fontSize: 12,
        color: theme.textSecondary,
        fontWeight: 500,
        display: 'block',
        marginBottom: 6
      }}>
        {label} {unit && <span style={{ color: theme.textMuted }}>({unit})</span>}
      </label>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        border: `1px solid ${focused ? theme.cyan : theme.cardBorder}`,
        borderRadius: 10,
        overflow: 'hidden',
        transition: 'all 0.3s',
        background: focused ? 'rgba(6, 182, 212, 0.1)' : 'rgba(255,255,255,0.03)',
        boxShadow: focused ? '0 0 20px rgba(6, 182, 212, 0.2)' : 'none'
      }}>
        <input
          type="number"
          value={value || ''}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder || '0'}
          min={min}
          step={step}
          style={{
            flex: 1,
            border: 'none',
            padding: '10px 14px',
            fontSize: 14,
            outline: 'none',
            background: 'transparent',
            color: theme.textPrimary
          }}
        />
        {unit && (
          <span style={{
            padding: '0 12px',
            color: theme.textMuted,
            fontSize: 12,
            background: 'rgba(255,255,255,0.05)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            borderLeft: `1px solid ${theme.cardBorder}`
          }}>
            {unit}
          </span>
        )}
      </div>
    </motion.div>
  )
}

// 可折叠分组
const InputGroup = ({ title, icon: Icon, children, defaultOpen = true, color = theme.blue }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        ...glassStyle,
        marginBottom: 12,
        overflow: 'hidden'
      }}
    >
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          cursor: 'pointer',
          background: isOpen ? 'rgba(255,255,255,0.03)' : 'transparent',
          transition: 'all 0.2s'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: `linear-gradient(135deg, ${color} 0%, ${color}99 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 15px ${color}40`
          }}>
            <Icon size={16} color="#fff" />
          </div>
          <span style={{ fontWeight: 600, color: theme.textPrimary, fontSize: 14 }}>{title}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={18} color={theme.textMuted} />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '12px 16px' }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// 模型卡片组件
const ModelCard = ({ model, selected, onClick }) => {
  const config = categoryConfig[model.category] || { color: theme.blue, icon: Calculator }
  const IconComponent = config.icon

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        ...glassStyle,
        padding: 16,
        cursor: 'pointer',
        marginBottom: 10,
        border: selected ? `2px solid ${theme.cyan}` : `1px solid ${theme.cardBorder}`,
        boxShadow: selected ? `0 0 30px ${theme.cyan}30` : 'none',
        transition: 'all 0.3s'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: `linear-gradient(135deg, ${config.color} 0%, ${config.color}80 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: `0 4px 15px ${config.color}40`
        }}>
          <IconComponent size={18} color="#fff" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontWeight: 600,
            color: theme.textPrimary,
            fontSize: 14,
            marginBottom: 4
          }}>
            {model.name}
          </div>
          <div style={{
            fontSize: 11,
            padding: '2px 8px',
            borderRadius: 4,
            background: `${config.color}20`,
            color: config.color,
            display: 'inline-block',
            fontWeight: 500
          }}>
            {model.category}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// 结果统计卡片
const ResultCard = ({ label, value, unit, color = theme.cyan }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    style={{
      ...glassStyle,
      padding: 16,
      textAlign: 'center'
    }}
  >
    <div style={{
      fontSize: 12,
      color: theme.textSecondary,
      marginBottom: 8
    }}>
      {label}
    </div>
    <div style={{
      fontSize: typeof value === 'string' && value.length > 6 ? 18 : 24,
      fontWeight: 700,
      color: color,
      textShadow: `0 0 20px ${color}50`
    }}>
      {value}
      {unit && <span style={{ fontSize: 12, marginLeft: 4, color: theme.textMuted }}>{unit}</span>}
    </div>
  </motion.div>
)

function Models() {
  const [searchParams] = useSearchParams()
  const [selectedModel, setSelectedModel] = useState(null)
  const [formValues, setFormValues] = useState({})
  const [results, setResults] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [projectName, setProjectName] = useState('')
  const [evaluator, setEvaluator] = useState('')
  const [evalDate, setEvalDate] = useState('')

  // 从URL参数选择模型
  useEffect(() => {
    const id = searchParams.get('id')
    if (id) {
      const model = calculationModels.find(m => m.id === id)
      if (model) {
        handleSelectModel(model)
      }
    }
  }, [searchParams])

  const handleSelectModel = (model) => {
    setSelectedModel(model)
    setResults(null)
    // 设置默认值
    const defaults = {}
    model.inputs.forEach(input => {
      if (input.defaultValue !== undefined) {
        defaults[input.key] = input.defaultValue
      }
    })
    setFormValues(defaults)
  }

  const handleInputChange = (key, value) => {
    setFormValues(prev => ({ ...prev, [key]: value }))
  }

  const handleCalculate = () => {
    if (selectedModel && selectedModel.calculate) {
      const result = selectedModel.calculate(formValues)
      setResults(result)
    }
  }

  const handleReset = () => {
    if (selectedModel) {
      const defaults = {}
      selectedModel.inputs.forEach(input => {
        if (input.defaultValue !== undefined) {
          defaults[input.key] = input.defaultValue
        }
      })
      setFormValues(defaults)
      setResults(null)
    }
  }

  // 过滤模型
  const filteredModels = calculationModels.filter(model =>
    !searchText ||
    model.name.includes(searchText) ||
    model.description.includes(searchText) ||
    model.category.includes(searchText)
  )

  // 获取图表配置（深色主题）
  const getChartOption = () => {
    if (!results?.chartData) return null

    const { type, data, title } = results.chartData

    const darkTheme = {
      backgroundColor: 'transparent',
      textStyle: { color: theme.textSecondary },
      title: {
        textStyle: { color: theme.textPrimary, fontSize: 14 }
      }
    }

    if (type === 'bar') {
      return {
        ...darkTheme,
        tooltip: {
          trigger: 'axis',
          backgroundColor: theme.bgSecondary,
          borderColor: theme.cardBorder,
          textStyle: { color: theme.textPrimary }
        },
        xAxis: {
          type: 'category',
          data: data.map(d => d.name),
          axisLine: { lineStyle: { color: theme.cardBorder } },
          axisLabel: { color: theme.textSecondary }
        },
        yAxis: {
          type: 'value',
          axisLine: { lineStyle: { color: theme.cardBorder } },
          axisLabel: { color: theme.textSecondary },
          splitLine: { lineStyle: { color: theme.cardBorder, opacity: 0.3 } }
        },
        series: [{
          type: 'bar',
          data: data.map(d => d.value),
          itemStyle: {
            color: (params) => {
              const colors = [theme.blue, theme.green, theme.gold, '#f5222d']
              return colors[params.dataIndex % colors.length]
            },
            borderRadius: [4, 4, 0, 0]
          }
        }]
      }
    }

    if (type === 'line') {
      return {
        ...darkTheme,
        title: { text: title || '', left: 'center', ...darkTheme.title },
        tooltip: {
          trigger: 'axis',
          backgroundColor: theme.bgSecondary,
          borderColor: theme.cardBorder,
          textStyle: { color: theme.textPrimary }
        },
        legend: {
          data: ['年度现金流', '累计现金流'],
          bottom: 0,
          textStyle: { color: theme.textSecondary }
        },
        xAxis: {
          type: 'category',
          data: data.map(d => d.name),
          axisLabel: { rotate: 30, color: theme.textSecondary },
          axisLine: { lineStyle: { color: theme.cardBorder } }
        },
        yAxis: {
          type: 'value',
          name: '万元',
          nameTextStyle: { color: theme.textSecondary },
          axisLine: { lineStyle: { color: theme.cardBorder } },
          axisLabel: { color: theme.textSecondary },
          splitLine: { lineStyle: { color: theme.cardBorder, opacity: 0.3 } }
        },
        series: [
          {
            name: '年度现金流',
            type: 'bar',
            data: data.map(d => d.value),
            itemStyle: {
              color: (params) => params.data >= 0 ? theme.green : '#f5222d',
              borderRadius: [4, 4, 0, 0]
            }
          },
          {
            name: '累计现金流',
            type: 'line',
            data: data.map(d => d.cumulative),
            smooth: true,
            lineStyle: { color: theme.cyan, width: 2 },
            itemStyle: { color: theme.cyan },
            areaStyle: { color: `${theme.cyan}20` }
          }
        ]
      }
    }

    if (type === 'stackedBar') {
      return {
        ...darkTheme,
        title: { text: title || '', left: 'center', ...darkTheme.title },
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: theme.bgSecondary,
          borderColor: theme.cardBorder,
          textStyle: { color: theme.textPrimary }
        },
        legend: {
          data: ['固定租金', '提成租金', '物业费'],
          bottom: 0,
          textStyle: { color: theme.textSecondary }
        },
        xAxis: {
          type: 'category',
          data: data.map(d => d.name),
          axisLine: { lineStyle: { color: theme.cardBorder } },
          axisLabel: { color: theme.textSecondary }
        },
        yAxis: {
          type: 'value',
          name: '万元',
          nameTextStyle: { color: theme.textSecondary },
          axisLine: { lineStyle: { color: theme.cardBorder } },
          axisLabel: { color: theme.textSecondary },
          splitLine: { lineStyle: { color: theme.cardBorder, opacity: 0.3 } }
        },
        series: [
          {
            name: '固定租金',
            type: 'bar',
            stack: 'total',
            data: data.map(d => d.fixedRent),
            itemStyle: { color: theme.blue }
          },
          {
            name: '提成租金',
            type: 'bar',
            stack: 'total',
            data: data.map(d => d.commissionRent),
            itemStyle: { color: theme.green }
          },
          {
            name: '物业费',
            type: 'bar',
            stack: 'total',
            data: data.map(d => d.propertyFee),
            itemStyle: { color: theme.gold }
          }
        ]
      }
    }

    if (type === 'pie') {
      return {
        ...darkTheme,
        title: { text: title || '', left: 'center', ...darkTheme.title },
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} ({d}%)',
          backgroundColor: theme.bgSecondary,
          borderColor: theme.cardBorder,
          textStyle: { color: theme.textPrimary }
        },
        series: [{
          type: 'pie',
          radius: ['40%', '70%'],
          data: data.map((d, i) => ({
            ...d,
            itemStyle: { color: [theme.blue, theme.green, theme.gold, '#f5222d', theme.purple][i % 5] }
          })),
          label: { color: theme.textSecondary }
        }]
      }
    }

    if (type === 'radar') {
      return {
        ...darkTheme,
        radar: {
          indicator: data.map(d => ({ name: d.name, max: d.max || 100 })),
          radius: '65%',
          axisLine: { lineStyle: { color: theme.cardBorder } },
          splitLine: { lineStyle: { color: theme.cardBorder } },
          splitArea: { areaStyle: { color: ['transparent', 'rgba(255,255,255,0.02)'] } },
          axisName: { color: theme.textSecondary }
        },
        series: [{
          type: 'radar',
          data: [{
            value: data.map(d => d.value),
            areaStyle: { color: `${theme.cyan}30` },
            lineStyle: { color: theme.cyan, width: 2 },
            itemStyle: { color: theme.cyan }
          }]
        }]
      }
    }

    if (type === 'gauge') {
      return {
        ...darkTheme,
        series: [{
          type: 'gauge',
          min: 0,
          max: 150,
          progress: {
            show: true,
            itemStyle: { color: theme.cyan }
          },
          axisLine: { lineStyle: { color: [[1, theme.cardBorder]] } },
          axisTick: { lineStyle: { color: theme.textMuted } },
          axisLabel: { color: theme.textSecondary },
          detail: {
            valueAnimation: true,
            formatter: '{value}%',
            color: theme.textPrimary,
            fontSize: 24
          },
          data: [{ value: data[0].value, name: data[0].name }],
          title: { color: theme.textSecondary }
        }]
      }
    }

    return null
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
      {/* 使用场景说明卡片 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          ...glassStyle,
          padding: '16px 24px',
          marginBottom: 24,
          background: 'rgba(16, 185, 129, 0.08)',
          borderColor: 'rgba(16, 185, 129, 0.2)',
          position: 'relative',
          zIndex: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Calculator size={20} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginBottom: 4 }}>
              📊 测算模型 - 业务细节测算工具
            </div>
            <div style={{ fontSize: 13, color: theme.textSecondary, lineHeight: 1.5 }}>
              <strong style={{ color: theme.textPrimary }}>使用场景：</strong>
              用于计算租金、坪效、运营成本等具体业务指标，为投资分析提供数据基础
              <span style={{ marginLeft: 12, color: theme.gold }}>💡 提示：完成测算后可进入"投资分析"进行财务决策</span>
            </div>
          </div>
        </div>
      </motion.div>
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
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        display: 'flex',
        gap: 24,
        position: 'relative',
        zIndex: 1
      }}>
        {/* 左侧模型列表 */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{
            width: 280,
            flexShrink: 0
          }}
        >
          <div style={{ position: 'sticky', top: 24 }}>
            {/* 标题 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ marginBottom: 20 }}
            >
              <h2 style={{
                fontSize: 18,
                fontWeight: 700,
                color: theme.textPrimary,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: theme.gradientMain,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
                }}>
                  <Layers size={18} color="#fff" />
                </div>
                测算模型
              </h2>
            </motion.div>

            {/* 搜索框 */}
            <div style={{
              ...glassStyle,
              padding: 12,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <Search size={16} color={theme.textMuted} />
              <input
                type="text"
                placeholder="搜索模型..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  color: theme.textPrimary,
                  fontSize: 14,
                  outline: 'none'
                }}
              />
            </div>

            {/* 模型列表 */}
            <div style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto', paddingRight: 8 }}>
              {filteredModels.map(model => (
                <ModelCard
                  key={model.id}
                  model={model}
                  selected={selectedModel?.id === model.id}
                  onClick={() => handleSelectModel(model)}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 右侧计算区域 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ flex: 1, minWidth: 0 }}
        >
          {selectedModel ? (
            <div>
              {/* 模型标题 */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{
                  ...glassStyle,
                  padding: 20,
                  marginBottom: 20
                }}
              >
                <h3 style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.textPrimary,
                  margin: 0,
                  marginBottom: 8
                }}>
                  {selectedModel.name}
                </h3>
                <p style={{
                  color: theme.textSecondary,
                  margin: 0,
                  fontSize: 14,
                  lineHeight: 1.6
                }}>
                  {selectedModel.description}
                </p>
              </motion.div>

              <div style={{ display: 'flex', gap: 24 }}>
                {/* 参数输入区 */}
                <div style={{ width: 340, flexShrink: 0 }}>
                  {/* 项目信息 */}
                  <InputGroup
                    title="项目信息"
                    icon={Building2}
                    defaultOpen={true}
                    color={theme.gold}
                  >
                    <div style={{ marginBottom: 10 }}>
                      <label style={{ fontSize: 12, color: theme.textSecondary, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                        项目名称
                      </label>
                      <input
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="请输入项目名称"
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          border: `1px solid ${theme.cardBorder}`,
                          borderRadius: 10,
                          background: 'rgba(255,255,255,0.03)',
                          color: theme.textPrimary,
                          fontSize: 14,
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <label style={{ fontSize: 12, color: theme.textSecondary, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                          评估日期
                        </label>
                        <input
                          type="date"
                          value={evalDate}
                          onChange={(e) => setEvalDate(e.target.value)}
                          style={{
                            width: '100%',
                            padding: '10px 14px',
                            border: `1px solid ${theme.cardBorder}`,
                            borderRadius: 10,
                            background: 'rgba(255,255,255,0.03)',
                            color: theme.textPrimary,
                            fontSize: 14,
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, color: theme.textSecondary, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                          评估人
                        </label>
                        <input
                          type="text"
                          value={evaluator}
                          onChange={(e) => setEvaluator(e.target.value)}
                          placeholder="评估人"
                          style={{
                            width: '100%',
                            padding: '10px 14px',
                            border: `1px solid ${theme.cardBorder}`,
                            borderRadius: 10,
                            background: 'rgba(255,255,255,0.03)',
                            color: theme.textPrimary,
                            fontSize: 14,
                            outline: 'none',
                            boxSizing: 'border-box'
                          }}
                        />
                      </div>
                    </div>
                  </InputGroup>

                  <InputGroup
                    title="输入参数"
                    icon={Calculator}
                    defaultOpen={true}
                    color={theme.cyan}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
                      {selectedModel.inputs.map(input => (
                        <InputField
                          key={input.key}
                          label={input.label}
                          value={formValues[input.key]}
                          onChange={(v) => handleInputChange(input.key, v)}
                          unit={input.unit}
                          placeholder={input.placeholder}
                        />
                      ))}
                    </div>
                  </InputGroup>

                  {/* 操作按钮 */}
                  <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleReset}
                      style={{
                        flex: 1,
                        padding: '12px 16px',
                        ...glassStyle,
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600,
                        color: theme.textSecondary,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8
                      }}
                    >
                      <RefreshCw size={14} />
                      重置
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCalculate}
                      style={{
                        flex: 2,
                        padding: '12px 16px',
                        background: theme.gradientMain,
                        border: 'none',
                        borderRadius: 12,
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
                      }}
                    >
                      <Play size={14} />
                      开始计算
                    </motion.button>
                  </div>
                </div>

                {/* 结果展示区 */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {results ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {/* 结果统计 */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                        gap: 12,
                        marginBottom: 20
                      }}>
                        {results.results.map((r, index) => (
                          <ResultCard
                            key={index}
                            label={r.label}
                            value={r.value}
                            unit={r.unit}
                            color={[theme.cyan, theme.green, theme.gold, theme.purple, theme.blue][index % 5]}
                          />
                        ))}
                      </div>

                      {/* 图表 */}
                      {getChartOption() && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          style={{
                            ...glassStyle,
                            padding: 20
                          }}
                        >
                          <ReactECharts
                            option={getChartOption()}
                            style={{ height: 350 }}
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{
                        ...glassStyle,
                        padding: 60,
                        textAlign: 'center'
                      }}
                    >
                      <div style={{
                        width: 80,
                        height: 80,
                        borderRadius: 20,
                        background: `linear-gradient(135deg, ${theme.cyan}20 0%, ${theme.blue}20 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px'
                      }}>
                        <TrendingUp size={36} color={theme.cyan} />
                      </div>
                      <h4 style={{
                        color: theme.textPrimary,
                        fontSize: 16,
                        fontWeight: 600,
                        marginBottom: 8
                      }}>
                        输入参数开始计算
                      </h4>
                      <p style={{
                        color: theme.textMuted,
                        fontSize: 14
                      }}>
                        填写左侧参数后点击"开始计算"查看结果
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                ...glassStyle,
                padding: 80,
                textAlign: 'center'
              }}
            >
              <div style={{
                width: 100,
                height: 100,
                borderRadius: 24,
                background: theme.gradientMain,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                boxShadow: '0 8px 40px rgba(102, 126, 234, 0.4)'
              }}>
                <Calculator size={48} color="#fff" />
              </div>
              <h3 style={{
                color: theme.textPrimary,
                fontSize: 20,
                fontWeight: 600,
                marginBottom: 12
              }}>
                请从左侧选择一个测算模型
              </h3>
              <p style={{
                color: theme.textMuted,
                fontSize: 14,
                maxWidth: 400,
                margin: '0 auto'
              }}>
                选择适合您需求的测算模型，输入相关参数，系统将自动为您计算结果并生成可视化图表
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Models
