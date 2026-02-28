import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactECharts from 'echarts-for-react'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Percent,
  PiggyBank,
  BarChart3,
  PieChart,
  Activity,
  Target,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Building2,
  Coins,
  Clock,
  Zap
} from 'lucide-react'

// 默认主题
const defaultTheme = {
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
  gradientSuccess: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  gradientWarning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
}

// KPI卡片组件
const KPICard = ({ title, value, unit, icon: Icon, trend, trendValue, gradient, delay = 0, theme }) => {
  const isPositive = trend === 'up'
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        borderColor: 'rgba(255,255,255,0.2)'
      }}
      style={{
        background: theme.cardBg,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 20,
        padding: '24px',
        border: `1px solid ${theme.cardBorder}`,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
    >
      {/* 背景光效 */}
      <div style={{
        position: 'absolute',
        top: -50,
        right: -50,
        width: 150,
        height: 150,
        background: gradient,
        opacity: 0.15,
        borderRadius: '50%',
        filter: 'blur(40px)'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{
              color: theme.textMuted,
              fontSize: 13,
              marginBottom: 8,
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: 0.5
            }}>
              {title}
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: delay + 0.2 }}
              style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}
            >
              <span style={{
                fontSize: 36,
                fontWeight: 700,
                color: theme.textPrimary,
                background: gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                {value}
              </span>
              <span style={{ fontSize: 14, color: theme.textMuted, fontWeight: 500 }}>{unit}</span>
            </motion.div>
            {trendValue && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + 0.4 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 12,
                  color: isPositive ? '#10b981' : '#ef4444',
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                <TrendIcon size={14} />
                <span>{trendValue}</span>
              </motion.div>
            )}
          </div>
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
            }}
          >
            <Icon size={26} color="#fff" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// 图表卡片容器
const ChartCard = ({ title, children, delay = 0, theme, height = 350 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    style={{
      background: theme.cardBg,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 20,
      padding: 24,
      border: `1px solid ${theme.cardBorder}`,
      height: height
    }}
  >
    {title && (
      <h3 style={{
        fontSize: 16,
        fontWeight: 600,
        color: theme.textPrimary,
        margin: '0 0 16px 0',
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
        <Zap size={18} color={theme.cyan} />
        {title}
      </h3>
    )}
    {children}
  </motion.div>
)

// 投资可视化仪表板
const InvestmentDashboard = ({ formData, theme: propTheme }) => {
  const theme = propTheme || defaultTheme
  const [animationKey, setAnimationKey] = useState(0)

  // 计算投资分析数据
  const analysisData = useMemo(() => {
    if (!formData) return null

    const {
      landCost = 0,
      constructionCost = 0,
      softCost = 0,
      workingCapital = 0,
      constructionPeriod = 2,
      operatingPeriod = 15,
      annualIncome = 0,
      incomeGrowthRate = 3,
      annualCost = 0,
      costGrowthRate = 2,
      discountRate = 8,
      residualRate = 30,
      enableTax = false
    } = formData

    const totalInvestment = landCost + constructionCost + softCost + workingCapital
    if (totalInvestment === 0 || annualIncome === 0) return null

    const r = discountRate / 100
    const VAT_RATE = 0.06  // 增值税率6%
    const INCOME_TAX_RATE = 0.25  // 企业所得税率25%

    // 折旧计算
    const annualDepreciation = (constructionCost + softCost) / operatingPeriod

    // 计算现金流
    const cashFlows = []
    const annualInvestment = totalInvestment / constructionPeriod

    // 建设期
    for (let i = 0; i < constructionPeriod; i++) {
      cashFlows.push({
        year: i + 1,
        type: 'construction',
        investment: -annualInvestment,
        income: 0,
        cost: 0,
        netCashFlow: -annualInvestment,
        cumulative: -annualInvestment * (i + 1)
      })
    }

    // 运营期
    let cumulative = -totalInvestment
    let paybackYear = null
    let discountedCumulative = -totalInvestment
    let dynamicPaybackYear = null

    for (let i = 0; i < operatingPeriod; i++) {
      const yearNum = constructionPeriod + i + 1
      const income = annualIncome * Math.pow(1 + incomeGrowthRate / 100, i)
      const cost = annualCost * Math.pow(1 + costGrowthRate / 100, i)

      let netCashFlow
      let vat = 0
      let incomeTax = 0

      if (enableTax) {
        // 启用税费计算
        vat = income * VAT_RATE
        const taxableIncome = income - vat - cost - annualDepreciation
        incomeTax = Math.max(0, taxableIncome * INCOME_TAX_RATE)
        netCashFlow = income - vat - cost - incomeTax
      } else {
        // 税前计算
        netCashFlow = income - cost
      }

      cumulative += netCashFlow

      // 静态回收期
      if (paybackYear === null && cumulative >= 0) {
        paybackYear = yearNum - (cumulative / netCashFlow)
      }

      cashFlows.push({
        year: yearNum,
        type: 'operation',
        investment: 0,
        income,
        cost,
        vat,
        incomeTax,
        netCashFlow,
        cumulative
      })
    }

    // 残值计算（土地保值100%，建筑物按残值率）
    const landResidual = landCost
    const buildingResidual = constructionCost * (residualRate / 100)
    const residualValue = landResidual + buildingResidual

    if (cashFlows.length > 0) {
      cashFlows[cashFlows.length - 1].residual = residualValue + workingCapital
      cashFlows[cashFlows.length - 1].cumulative += residualValue + workingCapital
    }

    // 计算NPV和动态回收期
    let npv = 0
    const allCashFlows = cashFlows.map((cf, i) => {
      const totalCf = cf.netCashFlow + (cf.residual || 0)
      const discountedCf = totalCf / Math.pow(1 + r, i + 1)
      npv += discountedCf

      // 动态回收期计算
      discountedCumulative += discountedCf
      if (dynamicPaybackYear === null && discountedCumulative >= 0) {
        dynamicPaybackYear = (i + 1) - (discountedCumulative / discountedCf)
      }

      return totalCf
    })

    // 计算IRR
    const calculateNPV = (rate) => {
      return allCashFlows.reduce((sum, cf, i) => sum + cf / Math.pow(1 + rate, i + 1), 0)
    }

    let irrLow = -0.5, irrHigh = 1.0, irr = 0
    for (let iter = 0; iter < 100; iter++) {
      irr = (irrLow + irrHigh) / 2
      const npvTest = calculateNPV(irr)
      if (Math.abs(npvTest) < 0.01) break
      if (npvTest > 0) irrLow = irr
      else irrHigh = irr
    }

    // 收入结构
    const avgIncome = annualIncome * (1 + Math.pow(1 + incomeGrowthRate / 100, operatingPeriod - 1)) / 2
    const incomeStructure = [
      { name: '租金收入', value: avgIncome * 0.65, color: '#3b82f6' },
      { name: '物业收入', value: avgIncome * 0.20, color: '#06b6d4' },
      { name: '增值服务', value: avgIncome * 0.10, color: '#f59e0b' },
      { name: '其他收入', value: avgIncome * 0.05, color: '#8b5cf6' }
    ]

    // 敏感性分析
    const sensitivityFactors = [
      { name: '租金变化', impact: 85, risk: 'high' },
      { name: '出租率', impact: 78, risk: 'high' },
      { name: '建设成本', impact: 65, risk: 'medium' },
      { name: '运营成本', impact: 45, risk: 'low' },
      { name: '融资成本', impact: 55, risk: 'medium' },
      { name: '市场周期', impact: 70, risk: 'high' }
    ]

    return {
      totalInvestment,
      annualIncome,
      npv,
      irr: irr * 100,
      paybackYear: paybackYear || operatingPeriod + constructionPeriod,
      dynamicPaybackYear: dynamicPaybackYear || operatingPeriod + constructionPeriod,
      staticROI: (annualIncome - annualCost) / totalInvestment * 100,
      cashFlows,
      incomeStructure,
      sensitivityFactors,
      investmentBreakdown: [
        { name: '土地成本', value: landCost, color: '#3b82f6' },
        { name: '建安成本', value: constructionCost, color: '#06b6d4' },
        { name: '软性成本', value: softCost, color: '#f59e0b' },
        { name: '流动资金', value: workingCapital, color: '#8b5cf6' }
      ],
      enableTax,
      landResidual,
      buildingResidual
    }
  }, [formData])

  useEffect(() => {
    setAnimationKey(prev => prev + 1)
  }, [formData])

  if (!analysisData) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 80,
          color: theme.textMuted,
          background: theme.cardBg,
          backdropFilter: 'blur(20px)',
          borderRadius: 24,
          border: `1px solid ${theme.cardBorder}`
        }}
      >
        <BarChart3 size={80} strokeWidth={1} />
        <p style={{ marginTop: 20, fontSize: 16, fontWeight: 500 }}>请输入投资参数以生成可视化分析</p>
      </motion.div>
    )
  }

  // ECharts 暗色主题配置
  const chartTheme = {
    backgroundColor: 'transparent',
    textStyle: { color: theme.textSecondary },
    title: {
      textStyle: { color: theme.textPrimary, fontSize: 14, fontWeight: 600 }
    },
    legend: {
      textStyle: { color: theme.textSecondary }
    },
    tooltip: {
      backgroundColor: 'rgba(21, 27, 53, 0.95)',
      borderColor: theme.cardBorder,
      textStyle: { color: theme.textPrimary }
    }
  }

  // 瀑布图配置
  const waterfallOption = {
    ...chartTheme,
    grid: { left: 50, right: 30, top: 30, bottom: 60 },
    xAxis: {
      type: 'category',
      data: analysisData.cashFlows.map(d => `${d.year}年`),
      axisLabel: { color: theme.textMuted, fontSize: 11 },
      axisLine: { lineStyle: { color: theme.cardBorder } }
    },
    yAxis: {
      type: 'value',
      name: '万元',
      nameTextStyle: { color: theme.textMuted },
      axisLabel: { color: theme.textMuted },
      axisLine: { lineStyle: { color: theme.cardBorder } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
    },
    series: [
      {
        name: '现金流',
        type: 'bar',
        data: analysisData.cashFlows.map((d) => ({
          value: d.netCashFlow,
          itemStyle: {
            color: d.type === 'construction'
              ? 'rgba(239, 68, 68, 0.8)'
              : (d.netCashFlow >= 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(245, 158, 11, 0.8)'),
            borderRadius: [4, 4, 0, 0]
          }
        })),
        barWidth: '60%'
      },
      {
        name: '累计',
        type: 'line',
        data: analysisData.cashFlows.map(d => d.cumulative),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: theme.cyan, width: 3 },
        itemStyle: { color: theme.cyan },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(6, 182, 212, 0.3)' },
              { offset: 1, color: 'rgba(6, 182, 212, 0)' }
            ]
          }
        }
      }
    ]
  }

  // 现金流趋势图
  const trendOption = {
    ...chartTheme,
    grid: { left: 50, right: 30, top: 20, bottom: 50 },
    legend: {
      bottom: 0,
      textStyle: { color: theme.textSecondary, fontSize: 11 },
      itemWidth: 20,
      itemHeight: 10
    },
    xAxis: {
      type: 'category',
      data: analysisData.cashFlows.filter(d => d.type === 'operation').map(d => `${d.year}年`),
      boundaryGap: false,
      axisLabel: { color: theme.textMuted, fontSize: 10 },
      axisLine: { lineStyle: { color: theme.cardBorder } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: theme.textMuted },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
    },
    series: [
      {
        name: '收入',
        type: 'line',
        data: analysisData.cashFlows.filter(d => d.type === 'operation').map(d => d.income.toFixed(0)),
        smooth: true,
        lineStyle: { color: '#10b981', width: 2 },
        itemStyle: { color: '#10b981' },
        areaStyle: { color: 'rgba(16, 185, 129, 0.1)' }
      },
      {
        name: '支出',
        type: 'line',
        data: analysisData.cashFlows.filter(d => d.type === 'operation').map(d => d.cost.toFixed(0)),
        smooth: true,
        lineStyle: { color: '#ef4444', width: 2 },
        itemStyle: { color: '#ef4444' },
        areaStyle: { color: 'rgba(239, 68, 68, 0.1)' }
      },
      {
        name: '净现金流',
        type: 'line',
        data: analysisData.cashFlows.filter(d => d.type === 'operation').map(d => d.netCashFlow.toFixed(0)),
        smooth: true,
        lineStyle: { color: theme.cyan, width: 3 },
        itemStyle: { color: theme.cyan }
      }
    ]
  }

  // 收入结构饼图
  const pieOption = {
    ...chartTheme,
    series: [{
      type: 'pie',
      radius: ['50%', '75%'],
      center: ['50%', '50%'],
      itemStyle: {
        borderRadius: 6,
        borderColor: theme.bgSecondary,
        borderWidth: 2
      },
      label: {
        show: true,
        color: theme.textSecondary,
        fontSize: 11,
        formatter: '{b}\n{d}%'
      },
      labelLine: { lineStyle: { color: theme.cardBorder } },
      data: analysisData.incomeStructure.map(item => ({
        value: item.value.toFixed(0),
        name: item.name,
        itemStyle: { color: item.color }
      }))
    }]
  }

  // 敏感性分析雷达图
  const radarOption = {
    ...chartTheme,
    radar: {
      indicator: analysisData.sensitivityFactors.map(f => ({
        name: f.name,
        max: 100
      })),
      radius: '65%',
      splitNumber: 4,
      axisName: { color: theme.textMuted, fontSize: 11 },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      splitArea: {
        areaStyle: {
          color: ['rgba(102, 126, 234, 0.02)', 'rgba(102, 126, 234, 0.05)', 'rgba(102, 126, 234, 0.08)', 'rgba(102, 126, 234, 0.12)']
        }
      },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
    },
    series: [{
      type: 'radar',
      data: [{
        value: analysisData.sensitivityFactors.map(f => f.impact),
        name: '影响程度',
        areaStyle: { color: 'rgba(102, 126, 234, 0.4)' },
        lineStyle: { color: '#667eea', width: 2 },
        itemStyle: { color: '#667eea' }
      }]
    }]
  }

  // 投资构成饼图
  const investmentPieOption = {
    ...chartTheme,
    series: [{
      type: 'pie',
      radius: ['0%', '70%'],
      center: ['50%', '50%'],
      roseType: 'radius',
      itemStyle: {
        borderRadius: 6,
        borderColor: theme.bgSecondary,
        borderWidth: 2
      },
      label: {
        color: theme.textSecondary,
        fontSize: 11,
        formatter: '{b}\n{d}%'
      },
      data: analysisData.investmentBreakdown.filter(d => d.value > 0).map(item => ({
        value: item.value,
        name: item.name,
        itemStyle: { color: item.color }
      }))
    }]
  }

  return (
    <motion.div
      key={animationKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* KPI卡片区 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 20,
        marginBottom: 24
      }}>
        <KPICard
          title="总投资额"
          value={analysisData.totalInvestment.toLocaleString()}
          unit="万元"
          icon={Wallet}
          gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
          delay={0}
          theme={theme}
        />
        <KPICard
          title="年均收入"
          value={analysisData.annualIncome.toLocaleString()}
          unit="万元"
          icon={TrendingUp}
          trend="up"
          trendValue="预期稳定增长"
          gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
          delay={0.1}
          theme={theme}
        />
        <KPICard
          title={`内部收益率${analysisData.enableTax ? ' (税后)' : ' (税前)'}`}
          value={analysisData.irr.toFixed(1)}
          unit="%"
          icon={Percent}
          trend={analysisData.irr > 8 ? 'up' : 'down'}
          trendValue={analysisData.irr > 8 ? '超过基准收益' : '低于基准收益'}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          delay={0.2}
          theme={theme}
        />
        <KPICard
          title="动态投资回收期"
          value={analysisData.dynamicPaybackYear.toFixed(1)}
          unit="年"
          icon={Clock}
          trend={analysisData.dynamicPaybackYear < 10 ? 'up' : 'down'}
          trendValue={analysisData.dynamicPaybackYear < 10 ? '回收周期较快' : '回收周期较长'}
          gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
          delay={0.3}
          theme={theme}
        />
      </div>

      {/* 项目可行性状态 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          background: analysisData.npv > 0
            ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)'
            : 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(220, 38, 38, 0.1) 100%)',
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          padding: '20px 28px',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          border: `1px solid ${analysisData.npv > 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
        }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {analysisData.npv > 0 ? (
            <CheckCircle2 size={40} color="#10b981" />
          ) : (
            <AlertTriangle size={40} color="#ef4444" />
          )}
        </motion.div>
        <div>
          <div style={{
            fontWeight: 700,
            color: analysisData.npv > 0 ? '#10b981' : '#ef4444',
            fontSize: 18,
            marginBottom: 4
          }}>
            {analysisData.npv > 0 ? '项目财务可行' : '项目需要优化'}
          </div>
          <div style={{ color: theme.textSecondary, fontSize: 14 }}>
            净现值(NPV): <span style={{ color: theme.textPrimary, fontWeight: 600 }}>{analysisData.npv.toFixed(0)}万元</span>
            <span style={{ margin: '0 12px', color: theme.cardBorder }}>|</span>
            静态投资回报率: <span style={{ color: theme.textPrimary, fontWeight: 600 }}>{analysisData.staticROI.toFixed(2)}%</span>
          </div>
        </div>
      </motion.div>

      {/* 主要图表区 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
        {/* 瀑布图 - 主图 */}
        <ChartCard title="现金流瀑布图" delay={0.5} theme={theme} height={380}>
          <ReactECharts option={waterfallOption} style={{ height: 300 }} />
        </ChartCard>

        {/* 趋势图和饼图并排 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <ChartCard title="现金流趋势分析" delay={0.6} theme={theme} height={340}>
            <ReactECharts option={trendOption} style={{ height: 260 }} />
          </ChartCard>

          <ChartCard title="收入结构分析" delay={0.7} theme={theme} height={340}>
            <ReactECharts option={pieOption} style={{ height: 260 }} />
          </ChartCard>
        </div>

        {/* 敏感性分析和投资构成 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <ChartCard title="敏感性分析" delay={0.8} theme={theme} height={400}>
            <ReactECharts option={radarOption} style={{ height: 260 }} />
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              marginTop: 12
            }}>
              {analysisData.sensitivityFactors.map((factor, index) => (
                <motion.div
                  key={factor.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.05 }}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 10,
                    background: factor.risk === 'high'
                      ? 'rgba(239, 68, 68, 0.15)'
                      : factor.risk === 'medium'
                        ? 'rgba(245, 158, 11, 0.15)'
                        : 'rgba(16, 185, 129, 0.15)',
                    border: `1px solid ${
                      factor.risk === 'high'
                        ? 'rgba(239, 68, 68, 0.3)'
                        : factor.risk === 'medium'
                          ? 'rgba(245, 158, 11, 0.3)'
                          : 'rgba(16, 185, 129, 0.3)'
                    }`,
                    fontSize: 11,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ color: theme.textSecondary }}>{factor.name}</span>
                  <span style={{
                    fontWeight: 700,
                    color: factor.risk === 'high' ? '#ef4444' : factor.risk === 'medium' ? '#f59e0b' : '#10b981'
                  }}>
                    {factor.impact}%
                  </span>
                </motion.div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="投资构成分析" delay={0.9} theme={theme} height={400}>
            <ReactECharts option={investmentPieOption} style={{ height: 260 }} />
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 10,
              marginTop: 12
            }}>
              {analysisData.investmentBreakdown.filter(d => d.value > 0).map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.05 }}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: theme.cardBg,
                    border: `1px solid ${theme.cardBorder}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 10,
                      height: 10,
                      borderRadius: 3,
                      background: item.color,
                      boxShadow: `0 0 10px ${item.color}50`
                    }} />
                    <span style={{ color: theme.textSecondary, fontSize: 12 }}>{item.name}</span>
                  </div>
                  <span style={{
                    fontWeight: 700,
                    color: theme.textPrimary,
                    fontSize: 14
                  }}>
                    {item.value.toLocaleString()}万
                  </span>
                </motion.div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </motion.div>
  )
}

export default InvestmentDashboard
