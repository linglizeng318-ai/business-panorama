import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import ReactECharts from 'echarts-for-react'
import { TrendingUp, TrendingDown, AlertTriangle, Sliders } from 'lucide-react'

// 敏感性分析组件
const SensitivityAnalysis = ({ baseFormData, theme, analysisData }) => {
  // 敏感性参数调整
  const [sensitivity, setSensitivity] = useState({
    incomeChange: 0,      // 收入变化 -30% ~ +30%
    costChange: 0,        // 成本变化 -30% ~ +30%
    discountRateChange: 0 // 折现率变化 -3% ~ +3%
  })

  // 计算敏感性分析结果
  const sensitivityResults = useMemo(() => {
    if (!baseFormData || !analysisData) return null

    const calculateWithChanges = (incomeChange, costChange, discountChange) => {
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
      } = baseFormData

      // 应用变化
      const adjustedIncome = annualIncome * (1 + incomeChange / 100)
      const adjustedCost = annualCost * (1 + costChange / 100)
      const adjustedDiscountRate = discountRate + discountChange

      const totalInvestment = landCost + constructionCost + softCost + workingCapital
      const r = adjustedDiscountRate / 100
      const VAT_RATE = 0.06
      const INCOME_TAX_RATE = 0.25
      const annualDepreciation = (constructionCost + softCost) / operatingPeriod

      // 计算现金流
      const cashFlows = []
      const annualInvestment = totalInvestment / constructionPeriod

      // 建设期
      for (let i = 0; i < constructionPeriod; i++) {
        cashFlows.push(-annualInvestment)
      }

      // 运营期
      let cumulativeCashFlow = -totalInvestment
      let paybackYear = null
      let discountedCumulative = -totalInvestment
      let dynamicPaybackYear = null

      for (let i = 0; i < operatingPeriod; i++) {
        const income = adjustedIncome * Math.pow(1 + incomeGrowthRate / 100, i)
        const cost = adjustedCost * Math.pow(1 + costGrowthRate / 100, i)

        let netCashFlow
        if (enableTax) {
          const vat = income * VAT_RATE
          const taxableIncome = income - vat - cost - annualDepreciation
          const incomeTax = Math.max(0, taxableIncome * INCOME_TAX_RATE)
          netCashFlow = income - vat - cost - incomeTax
        } else {
          netCashFlow = income - cost
        }

        cashFlows.push(netCashFlow)
        cumulativeCashFlow += netCashFlow

        if (paybackYear === null && cumulativeCashFlow >= 0) {
          paybackYear = constructionPeriod + i + 1 - (cumulativeCashFlow / netCashFlow)
        }
      }

      // 残值
      const landResidual = landCost
      const buildingResidual = constructionCost * (residualRate / 100)
      const residualValue = landResidual + buildingResidual + workingCapital
      cashFlows[cashFlows.length - 1] += residualValue

      // 计算NPV和动态回收期
      let npv = 0
      for (let i = 0; i < cashFlows.length; i++) {
        const discountedCf = cashFlows[i] / Math.pow(1 + r, i + 1)
        npv += discountedCf
        discountedCumulative += discountedCf
        if (dynamicPaybackYear === null && discountedCumulative >= 0) {
          dynamicPaybackYear = (i + 1) - (discountedCumulative / discountedCf)
        }
      }

      // 计算IRR
      const calculateNPV = (rate) => {
        let result = 0
        for (let i = 0; i < cashFlows.length; i++) {
          result += cashFlows[i] / Math.pow(1 + rate, i + 1)
        }
        return result
      }

      let irrLow = -0.5, irrHigh = 1.0, irr = 0
      for (let iter = 0; iter < 100; iter++) {
        irr = (irrLow + irrHigh) / 2
        const npvTest = calculateNPV(irr)
        if (Math.abs(npvTest) < 0.01) break
        if (npvTest > 0) irrLow = irr
        else irrHigh = irr
      }

      return {
        irr: irr * 100,
        npv,
        paybackYear: dynamicPaybackYear || operatingPeriod + constructionPeriod
      }
    }

    // 当前调整后的结果
    const current = calculateWithChanges(
      sensitivity.incomeChange,
      sensitivity.costChange,
      sensitivity.discountRateChange
    )

    // 龙卷风图数据 - 计算各因素单独变化±20%的影响
    const tornadoData = [
      {
        name: '年均收入',
        low: calculateWithChanges(-20, 0, 0).irr,
        high: calculateWithChanges(20, 0, 0).irr,
        base: analysisData.irr
      },
      {
        name: '年均成本',
        low: calculateWithChanges(0, 20, 0).irr,  // 成本增加导致IRR降低
        high: calculateWithChanges(0, -20, 0).irr, // 成本减少导致IRR升高
        base: analysisData.irr
      },
      {
        name: '折现率',
        low: calculateWithChanges(0, 0, 2).irr,
        high: calculateWithChanges(0, 0, -2).irr,
        base: analysisData.irr
      }
    ].sort((a, b) => Math.abs(b.high - b.low) - Math.abs(a.high - a.low))

    return {
      current,
      base: {
        irr: analysisData.irr,
        npv: analysisData.npv,
        paybackYear: analysisData.dynamicPaybackYear
      },
      tornadoData
    }
  }, [baseFormData, analysisData, sensitivity])

  if (!sensitivityResults) return null

  const { current, base, tornadoData } = sensitivityResults

  // 龙卷风图配置
  const tornadoOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(21, 27, 53, 0.95)',
      borderColor: theme.cardBorder,
      textStyle: { color: theme.textPrimary }
    },
    grid: { left: 100, right: 50, top: 30, bottom: 30 },
    xAxis: {
      type: 'value',
      name: 'IRR (%)',
      nameTextStyle: { color: theme.textMuted },
      axisLabel: { color: theme.textMuted },
      axisLine: { lineStyle: { color: theme.cardBorder } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }
    },
    yAxis: {
      type: 'category',
      data: tornadoData.map(d => d.name),
      axisLabel: { color: theme.textSecondary, fontSize: 12 },
      axisLine: { lineStyle: { color: theme.cardBorder } }
    },
    series: [
      {
        name: '负向影响',
        type: 'bar',
        stack: 'total',
        data: tornadoData.map(d => d.low - d.base),
        itemStyle: { color: '#ef4444' },
        label: {
          show: true,
          position: 'left',
          formatter: (params) => `${(params.value + base.irr).toFixed(1)}%`,
          color: theme.textSecondary,
          fontSize: 11
        }
      },
      {
        name: '正向影响',
        type: 'bar',
        stack: 'total',
        data: tornadoData.map(d => d.high - d.base),
        itemStyle: { color: '#10b981' },
        label: {
          show: true,
          position: 'right',
          formatter: (params) => `${(params.value + base.irr).toFixed(1)}%`,
          color: theme.textSecondary,
          fontSize: 11
        }
      }
    ]
  }

  // 滑块组件
  const Slider = ({ label, value, onChange, min, max, step, unit }) => {
    const percentage = ((value - min) / (max - min)) * 100
    const isNegative = value < 0
    const isPositive = value > 0

    return (
      <div style={{ marginBottom: 20 }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8
        }}>
          <span style={{ fontSize: 13, color: theme.textSecondary, fontWeight: 500 }}>
            {label}
          </span>
          <span style={{
            fontSize: 14,
            fontWeight: 700,
            color: isNegative ? '#ef4444' : isPositive ? '#10b981' : theme.textPrimary
          }}>
            {value > 0 ? '+' : ''}{value}{unit}
          </span>
        </div>
        <div style={{ position: 'relative' }}>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            style={{
              width: '100%',
              height: 6,
              borderRadius: 3,
              outline: 'none',
              background: `linear-gradient(to right,
                #ef4444 0%,
                #ef4444 ${(0 - min) / (max - min) * 100}%,
                ${theme.cardBorder} ${(0 - min) / (max - min) * 100}%,
                ${theme.cardBorder} ${(0 - min) / (max - min) * 100}%,
                #10b981 ${(0 - min) / (max - min) * 100}%,
                #10b981 100%)`,
              cursor: 'pointer',
              WebkitAppearance: 'none',
              appearance: 'none'
            }}
          />
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 4,
          fontSize: 10,
          color: theme.textMuted
        }}>
          <span>{min}{unit}</span>
          <span>0{unit}</span>
          <span>+{max}{unit}</span>
        </div>
      </div>
    )
  }

  // 指标对比卡片
  const MetricCard = ({ label, baseValue, currentValue, unit, isPercentage }) => {
    const change = currentValue - baseValue
    const changePercent = (change / baseValue) * 100
    const isPositive = change > 0
    const Icon = isPositive ? TrendingUp : TrendingDown

    return (
      <div style={{
        padding: 16,
        background: theme.cardBg,
        borderRadius: 12,
        border: `1px solid ${theme.cardBorder}`
      }}>
        <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 6 }}>
          {label}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: theme.textPrimary }}>
            {currentValue.toFixed(isPercentage ? 2 : 0)}
          </span>
          <span style={{ fontSize: 12, color: theme.textMuted }}>{unit}</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          fontSize: 11,
          color: Math.abs(change) < 0.01 ? theme.textMuted : (isPositive ? '#10b981' : '#ef4444')
        }}>
          {Math.abs(change) > 0.01 && <Icon size={12} />}
          <span>
            {Math.abs(change) < 0.01 ? '无变化' :
              `${isPositive ? '+' : ''}${change.toFixed(isPercentage ? 2 : 0)}${unit} (${changePercent > 0 ? '+' : ''}${changePercent.toFixed(1)}%)`
            }
          </span>
        </div>
        <div style={{ fontSize: 10, color: theme.textMuted, marginTop: 4 }}>
          基准: {baseValue.toFixed(isPercentage ? 2 : 0)}{unit}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: theme.cardBg,
        backdropFilter: 'blur(20px)',
        borderRadius: 20,
        padding: 24,
        border: `1px solid ${theme.cardBorder}`
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 24
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Sliders size={20} color="#fff" />
        </div>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.textPrimary, margin: 0 }}>
            交互式敏感性分析
          </h3>
          <p style={{ fontSize: 12, color: theme.textMuted, margin: '4px 0 0 0' }}>
            拖动滑块实时查看参数变化对投资收益的影响
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* 左侧：参数调整 */}
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: theme.textPrimary, marginBottom: 16 }}>
            参数调整
          </h4>

          <Slider
            label="年均收入变化"
            value={sensitivity.incomeChange}
            onChange={(v) => setSensitivity(prev => ({ ...prev, incomeChange: v }))}
            min={-30}
            max={30}
            step={5}
            unit="%"
          />

          <Slider
            label="年均成本变化"
            value={sensitivity.costChange}
            onChange={(v) => setSensitivity(prev => ({ ...prev, costChange: v }))}
            min={-30}
            max={30}
            step={5}
            unit="%"
          />

          <Slider
            label="折现率变化"
            value={sensitivity.discountRateChange}
            onChange={(v) => setSensitivity(prev => ({ ...prev, discountRateChange: v }))}
            min={-3}
            max={3}
            step={0.5}
            unit="%"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSensitivity({ incomeChange: 0, costChange: 0, discountRateChange: 0 })}
            style={{
              width: '100%',
              padding: '10px 16px',
              background: theme.cardBg,
              border: `1px solid ${theme.cardBorder}`,
              borderRadius: 10,
              color: theme.textSecondary,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: 8
            }}
          >
            重置为基准值
          </motion.button>
        </div>

        {/* 右侧：指标变化 */}
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: theme.textPrimary, marginBottom: 16 }}>
            指标变化
          </h4>

          <div style={{ display: 'grid', gap: 12 }}>
            <MetricCard
              label="内部收益率 (IRR)"
              baseValue={base.irr}
              currentValue={current.irr}
              unit="%"
              isPercentage={true}
            />
            <MetricCard
              label="净现值 (NPV)"
              baseValue={base.npv}
              currentValue={current.npv}
              unit="万元"
              isPercentage={false}
            />
            <MetricCard
              label="动态投资回收期"
              baseValue={base.paybackYear}
              currentValue={current.paybackYear}
              unit="年"
              isPercentage={true}
            />
          </div>

          {/* 风险提示 */}
          {(Math.abs(sensitivity.incomeChange) > 20 || Math.abs(sensitivity.costChange) > 20) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                marginTop: 12,
                padding: 12,
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}
            >
              <AlertTriangle size={16} color="#ef4444" />
              <span style={{ fontSize: 11, color: '#ef4444' }}>
                参数变化幅度较大，请谨慎评估项目风险
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* 龙卷风图 */}
      <div style={{ marginTop: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 600, color: theme.textPrimary, marginBottom: 12 }}>
          因素影响程度分析（龙卷风图）
        </h4>
        <p style={{ fontSize: 11, color: theme.textMuted, marginBottom: 16 }}>
          展示各因素变化±20%对IRR的影响，条形越长表示影响越大
        </p>
        <ReactECharts option={tornadoOption} style={{ height: 250 }} />
      </div>
    </motion.div>
  )
}

export default SensitivityAnalysis
