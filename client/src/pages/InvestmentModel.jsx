import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Settings,
  RefreshCw,
  Download,
  Share2,
  Info,
  Wallet,
  TrendingUp,
  Clock,
  Percent,
  FileText,
  FileType,
  X
} from 'lucide-react'
import InvestmentDashboard from '../components/InvestmentDashboard'
import SensitivityAnalysis from '../components/SensitivityAnalysis'
import ProjectComparison from '../components/ProjectComparison'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, HeadingLevel, BorderStyle } from 'docx'
import { saveAs } from 'file-saver'

// 主题色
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

// 输入组件
const InputField = ({ label, value, onChange, unit, placeholder, tooltip, min = 0, step = 1 }) => {
  const [focused, setFocused] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ marginBottom: 12 }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6
      }}>
        <label style={{ fontSize: 12, color: theme.textSecondary, fontWeight: 500 }}>
          {label}
        </label>
        {tooltip && (
          <Info size={12} color={theme.textMuted} style={{ cursor: 'help' }} title={tooltip} />
        )}
      </div>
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
          placeholder={placeholder}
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

// 预设方案
const presets = [
  {
    name: '购物中心',
    icon: '🏬',
    data: {
      landCost: 15000,
      constructionCost: 25000,
      softCost: 3000,
      workingCapital: 2000,
      constructionPeriod: 2,
      operatingPeriod: 15,
      annualIncome: 8000,
      incomeGrowthRate: 3,
      annualCost: 3200,
      costGrowthRate: 2,
      discountRate: 8,
      residualRate: 30
    }
  },
  {
    name: '社区商业',
    icon: '🏪',
    data: {
      landCost: 5000,
      constructionCost: 8000,
      softCost: 1000,
      workingCapital: 500,
      constructionPeriod: 1,
      operatingPeriod: 15,
      annualIncome: 2500,
      incomeGrowthRate: 4,
      annualCost: 1000,
      costGrowthRate: 2,
      discountRate: 8,
      residualRate: 25
    }
  },
  {
    name: '写字楼',
    icon: '🏢',
    data: {
      landCost: 20000,
      constructionCost: 18000,
      softCost: 2500,
      workingCapital: 1500,
      constructionPeriod: 2,
      operatingPeriod: 20,
      annualIncome: 6000,
      incomeGrowthRate: 2,
      annualCost: 2000,
      costGrowthRate: 2,
      discountRate: 7,
      residualRate: 35
    }
  }
]

function InvestmentModel() {
  const [formData, setFormData] = useState({
    landCost: 15000,
    constructionCost: 25000,
    softCost: 3000,
    workingCapital: 2000,
    constructionPeriod: 2,
    operatingPeriod: 15,
    annualIncome: 8000,
    incomeGrowthRate: 3,
    annualCost: 3200,
    costGrowthRate: 2,
    discountRate: 8,
    residualRate: 30,
    enableTax: false,  // 是否启用税费计算
    riskLevel: 'regional'  // 风险等级: core/regional/community/suburban/high
  })

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [evaluator, setEvaluator] = useState('')
  const [evalDate, setEvalDate] = useState('')
  const [activeTab, setActiveTab] = useState('analysis') // 'analysis' | 'comparison'
  const dashboardRef = useRef(null)

  // 计算分析数据用于导出
  const analysisData = useMemo(() => {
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
      enableTax = false,
      riskLevel = 'regional'
    } = formData

    const totalInvestment = landCost + constructionCost + softCost + workingCapital
    if (totalInvestment === 0 || annualIncome === 0) return null

    const r = discountRate / 100
    const VAT_RATE = 0.06  // 增值税率6%
    const INCOME_TAX_RATE = 0.25  // 企业所得税率25%

    // 折旧计算（建安成本+软性成本，按运营期直线折旧）
    const annualDepreciation = (constructionCost + softCost) / operatingPeriod

    const cashFlows = []
    const annualInvestment = totalInvestment / constructionPeriod

    // 建设期现金流
    for (let i = 0; i < constructionPeriod; i++) {
      cashFlows.push({
        year: i + 1,
        type: 'construction',
        netCashFlow: -annualInvestment,
        cumulative: -annualInvestment * (i + 1)
      })
    }

    let cumulative = -totalInvestment
    let paybackYear = null
    let discountedCumulative = -totalInvestment  // 用于动态回收期
    let dynamicPaybackYear = null

    // 运营期现金流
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
        // 不启用税费（税前计算）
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
        income,
        cost,
        vat,
        incomeTax,
        netCashFlow,
        cumulative
      })
    }

    // 残值计算（土地保值100%，建筑物按残值率折旧）
    const landResidual = landCost  // 土地残值=原值
    const buildingResidual = constructionCost * (residualRate / 100)  // 建筑物残值
    const residualValue = landResidual + buildingResidual

    if (cashFlows.length > 0) {
      cashFlows[cashFlows.length - 1].residual = residualValue + workingCapital
      cashFlows[cashFlows.length - 1].cumulative += residualValue + workingCapital
    }

    // 计算NPV和IRR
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

    return {
      totalInvestment,
      landCost,
      constructionCost,
      softCost,
      workingCapital,
      annualIncome,
      annualCost,
      npv,
      irr: irr * 100,
      paybackYear: paybackYear || operatingPeriod + constructionPeriod,
      dynamicPaybackYear: dynamicPaybackYear || operatingPeriod + constructionPeriod,
      staticROI: (annualIncome - annualCost) / totalInvestment * 100,
      cashFlows,
      constructionPeriod,
      operatingPeriod,
      discountRate,
      residualRate,
      enableTax,
      landResidual,
      buildingResidual
    }
  }, [formData])

  // 导出PDF
  const exportToPDF = async () => {
    setExporting(true)
    try {
      const dashboard = dashboardRef.current
      if (!dashboard) return

      const canvas = await html2canvas(dashboard, {
        scale: 2,
        backgroundColor: '#0a0e27',
        logging: false,
        useCORS: true
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()

      // 添加标题
      pdf.setFillColor(10, 14, 39)
      pdf.rect(0, 0, pdfWidth, pdfHeight, 'F')

      pdf.setTextColor(255, 255, 255)
      pdf.setFontSize(20)
      pdf.text('投资分析报告', pdfWidth / 2, 15, { align: 'center' })

      pdf.setFontSize(10)
      pdf.setTextColor(150, 150, 150)
      pdf.text(`生成日期: ${new Date().toLocaleDateString('zh-CN')}`, pdfWidth / 2, 22, { align: 'center' })

      // 添加关键指标
      if (analysisData) {
        pdf.setFontSize(12)
        pdf.setTextColor(255, 255, 255)
        const metrics = [
          `总投资额: ${analysisData.totalInvestment.toLocaleString()} 万元`,
          `年均收入: ${analysisData.annualIncome.toLocaleString()} 万元`,
          `内部收益率(IRR): ${analysisData.irr.toFixed(2)}% ${analysisData.enableTax ? '(税后)' : '(税前)'}`,
          `动态投资回收期: ${analysisData.dynamicPaybackYear.toFixed(1)} 年`,
          `净现值(NPV): ${analysisData.npv.toFixed(0)} 万元`,
          `静态投资回报率: ${analysisData.staticROI.toFixed(2)}%`
        ]

        let yPos = 32
        metrics.forEach((metric, index) => {
          pdf.text(metric, 20, yPos + index * 7)
        })
      }

      // 添加图表截图
      const imgWidth = pdfWidth - 20
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      let yOffset = 75
      if (imgHeight > pdfHeight - yOffset - 10) {
        // 如果图片太高，需要分页
        const maxHeight = pdfHeight - yOffset - 10
        pdf.addImage(imgData, 'PNG', 10, yOffset, imgWidth, maxHeight)

        // 添加新页面继续
        pdf.addPage()
        pdf.setFillColor(10, 14, 39)
        pdf.rect(0, 0, pdfWidth, pdfHeight, 'F')
        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight, undefined, undefined, 0, -maxHeight)
      } else {
        pdf.addImage(imgData, 'PNG', 10, yOffset, imgWidth, imgHeight)
      }

      pdf.save('投资分析报告.pdf')
    } catch (error) {
      console.error('PDF导出失败:', error)
      alert('PDF导出失败，请重试')
    } finally {
      setExporting(false)
      setShowExportModal(false)
    }
  }

  // 导出Word
  const exportToWord = async () => {
    setExporting(true)
    try {
      if (!analysisData) {
        alert('请先输入投资参数')
        return
      }

      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              text: '投资分析报告',
              heading: HeadingLevel.TITLE,
              alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `生成日期: ${new Date().toLocaleDateString('zh-CN')}`,
                  size: 20,
                  color: '666666',
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 400 },
            }),

            // 项目概要
            new Paragraph({
              text: '一、项目概要',
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('指标')], width: { size: 30, type: WidthType.PERCENTAGE } }),
                    new TableCell({ children: [new Paragraph('数值')], width: { size: 35, type: WidthType.PERCENTAGE } }),
                    new TableCell({ children: [new Paragraph('单位')], width: { size: 35, type: WidthType.PERCENTAGE } }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('总投资额')] }),
                    new TableCell({ children: [new Paragraph(analysisData.totalInvestment.toLocaleString())] }),
                    new TableCell({ children: [new Paragraph('万元')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('土地成本')] }),
                    new TableCell({ children: [new Paragraph(analysisData.landCost.toLocaleString())] }),
                    new TableCell({ children: [new Paragraph('万元')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('建安成本')] }),
                    new TableCell({ children: [new Paragraph(analysisData.constructionCost.toLocaleString())] }),
                    new TableCell({ children: [new Paragraph('万元')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('软性成本')] }),
                    new TableCell({ children: [new Paragraph(analysisData.softCost.toLocaleString())] }),
                    new TableCell({ children: [new Paragraph('万元')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('流动资金')] }),
                    new TableCell({ children: [new Paragraph(analysisData.workingCapital.toLocaleString())] }),
                    new TableCell({ children: [new Paragraph('万元')] }),
                  ],
                }),
              ],
            }),

            // 财务指标
            new Paragraph({
              text: '二、核心财务指标',
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('指标')] }),
                    new TableCell({ children: [new Paragraph('数值')] }),
                    new TableCell({ children: [new Paragraph('评价')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('内部收益率(IRR)')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.irr.toFixed(2)}% ${analysisData.enableTax ? '(税后)' : '(税前)'}`)] }),
                    new TableCell({ children: [new Paragraph(analysisData.irr > 8 ? '优秀' : analysisData.irr > 5 ? '良好' : '一般')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('净现值(NPV)')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.npv.toFixed(0)} 万元`)] }),
                    new TableCell({ children: [new Paragraph(analysisData.npv > 0 ? '可行' : '不可行')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('动态投资回收期')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.dynamicPaybackYear.toFixed(1)} 年`)] }),
                    new TableCell({ children: [new Paragraph(analysisData.dynamicPaybackYear < 10 ? '较快' : '较长')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('静态投资回报率')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.staticROI.toFixed(2)}%`)] }),
                    new TableCell({ children: [new Paragraph(analysisData.staticROI > 10 ? '优秀' : '一般')] }),
                  ],
                }),
              ],
            }),

            // 运营参数
            new Paragraph({
              text: '三、运营参数',
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('参数')] }),
                    new TableCell({ children: [new Paragraph('数值')] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('建设期')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.constructionPeriod} 年`)] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('运营期')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.operatingPeriod} 年`)] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('年均收入')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.annualIncome.toLocaleString()} 万元`)] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('年均成本')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.annualCost.toLocaleString()} 万元`)] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('折现率')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.discountRate}%`)] }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph('残值率')] }),
                    new TableCell({ children: [new Paragraph(`${analysisData.residualRate}%`)] }),
                  ],
                }),
              ],
            }),

            // 结论
            new Paragraph({
              text: '四、投资建议',
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 200 },
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: analysisData.npv > 0
                    ? `本项目财务可行。净现值为 ${analysisData.npv.toFixed(0)} 万元，内部收益率为 ${analysisData.irr.toFixed(2)}% ${analysisData.enableTax ? '(税后)' : '(税前)'}，动态投资回收期为 ${analysisData.dynamicPaybackYear.toFixed(1)} 年。建议推进项目实施。`
                    : `本项目需要优化。净现值为 ${analysisData.npv.toFixed(0)} 万元，建议重新评估投资规模或收入预期。`,
                  size: 24,
                }),
              ],
            }),

            // 页脚
            new Paragraph({
              children: [
                new TextRun({
                  text: '——— 重庆城市运营业务全景计划平台 ———',
                  size: 18,
                  color: '999999',
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 600 },
            }),
          ],
        }],
      })

      const blob = await Packer.toBlob(doc)
      saveAs(blob, '投资分析报告.docx')
    } catch (error) {
      console.error('Word导出失败:', error)
      alert('Word导出失败，请重试')
    } finally {
      setExporting(false)
      setShowExportModal(false)
    }
  }

  const updateField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  // 加载保存的方案
  const handleLoadProject = (projectFormData) => {
    setFormData(projectFormData)
    setActiveTab('analysis')
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const loadPreset = (preset) => {
    setFormData(preset.data)
  }

  const resetForm = () => {
    setFormData({
      landCost: 0,
      constructionCost: 0,
      softCost: 0,
      workingCapital: 0,
      constructionPeriod: 2,
      operatingPeriod: 15,
      annualIncome: 0,
      incomeGrowthRate: 3,
      annualCost: 0,
      costGrowthRate: 2,
      discountRate: 8,
      residualRate: 30,
      enableTax: false,
      riskLevel: 'regional'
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
      {/* 使用场景说明卡片 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          ...glassStyle,
          padding: '16px 24px',
          marginBottom: 24,
          background: 'rgba(139, 92, 246, 0.08)',
          borderColor: 'rgba(139, 92, 246, 0.2)',
          position: 'relative',
          zIndex: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <TrendingUp size={20} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginBottom: 4 }}>
              💼 投资分析 - 财务可行性决策工具
            </div>
            <div style={{ fontSize: 13, color: theme.textSecondary, lineHeight: 1.5 }}>
              <strong style={{ color: theme.textPrimary }}>使用场景：</strong>
              计算IRR、NPV、投资回收期等核心财务指标，判断项目整体投资价值
              <span style={{ marginLeft: 12, color: theme.gold }}>💡 提示：可导出专业分析报告用于决策汇报</span>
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
        {/* 左侧参数面板 */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{
            width: sidebarCollapsed ? 60 : 340,
            flexShrink: 0,
            transition: 'width 0.3s ease'
          }}
        >
          <div style={{ position: 'sticky', top: 24 }}>
            {/* 标题栏 */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20
            }}>
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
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
                      <Calculator size={18} color="#fff" />
                    </div>
                    投资参数
                  </h2>
                </motion.div>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                style={{
                  ...glassStyle,
                  padding: 10,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Settings size={16} color={theme.textSecondary} />
              </motion.button>
            </div>

            {!sidebarCollapsed && (
              <>
                {/* 项目信息 */}
                <InputGroup title="项目信息" icon={Building2} defaultOpen={true} color={theme.gold}>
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

                {/* 预设方案 */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{
                    fontSize: 11,
                    color: theme.textMuted,
                    marginBottom: 8,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: 1
                  }}>
                    快速方案
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {presets.map((preset) => (
                      <motion.button
                        key={preset.name}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => loadPreset(preset)}
                        style={{
                          flex: 1,
                          padding: '12px 8px',
                          ...glassStyle,
                          cursor: 'pointer',
                          fontSize: 12,
                          color: theme.textSecondary,
                          fontWeight: 500,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 6,
                          transition: 'all 0.3s'
                        }}
                      >
                        <span style={{ fontSize: 20 }}>{preset.icon}</span>
                        <span>{preset.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* 投资成本 */}
                <InputGroup title="投资成本" icon={Building2} defaultOpen={true} color={theme.blue}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <InputField
                      label="土地成本"
                      value={formData.landCost}
                      onChange={(v) => updateField('landCost', v)}
                      unit="万元"
                      placeholder="0"
                    />
                    <InputField
                      label="建安成本"
                      value={formData.constructionCost}
                      onChange={(v) => updateField('constructionCost', v)}
                      unit="万元"
                      placeholder="0"
                    />
                    <InputField
                      label="软性成本"
                      value={formData.softCost}
                      onChange={(v) => updateField('softCost', v)}
                      unit="万元"
                      placeholder="0"
                    />
                    <InputField
                      label="流动资金"
                      value={formData.workingCapital}
                      onChange={(v) => updateField('workingCapital', v)}
                      unit="万元"
                      placeholder="0"
                    />
                  </div>
                </InputGroup>

                {/* 项目周期 */}
                <InputGroup title="项目周期" icon={Clock} defaultOpen={true} color={theme.cyan}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <InputField
                      label="建设期"
                      value={formData.constructionPeriod}
                      onChange={(v) => updateField('constructionPeriod', v)}
                      unit="年"
                      min={1}
                    />
                    <InputField
                      label="运营期"
                      value={formData.operatingPeriod}
                      onChange={(v) => updateField('operatingPeriod', v)}
                      unit="年"
                      min={1}
                    />
                  </div>
                </InputGroup>

                {/* 收入支出 */}
                <InputGroup title="收入与支出" icon={TrendingUp} defaultOpen={true} color="#10b981">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <InputField
                      label="年均收入"
                      value={formData.annualIncome}
                      onChange={(v) => updateField('annualIncome', v)}
                      unit="万元"
                    />
                    <InputField
                      label="收入增长"
                      value={formData.incomeGrowthRate}
                      onChange={(v) => updateField('incomeGrowthRate', v)}
                      unit="%"
                      step={0.5}
                    />
                    <InputField
                      label="年均成本"
                      value={formData.annualCost}
                      onChange={(v) => updateField('annualCost', v)}
                      unit="万元"
                    />
                    <InputField
                      label="成本增长"
                      value={formData.costGrowthRate}
                      onChange={(v) => updateField('costGrowthRate', v)}
                      unit="%"
                      step={0.5}
                    />
                  </div>
                </InputGroup>

                {/* 财务参数 */}
                <InputGroup title="财务参数" icon={Percent} defaultOpen={false} color={theme.gold}>
                  {/* 风险等级选择 */}
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: 12, color: theme.textSecondary, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                      项目风险等级
                    </label>
                    <select
                      value={formData.riskLevel}
                      onChange={(e) => {
                        const level = e.target.value
                        const discountRates = {
                          core: 7.5,
                          regional: 10,
                          community: 11.5,
                          suburban: 13,
                          high: 15
                        }
                        setFormData(prev => ({
                          ...prev,
                          riskLevel: level,
                          discountRate: discountRates[level]
                        }))
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        border: `1px solid ${theme.cardBorder}`,
                        borderRadius: 10,
                        background: 'rgba(255,255,255,0.03)',
                        color: theme.textPrimary,
                        fontSize: 14,
                        outline: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="core">核心商圈 (折现率7.5%)</option>
                      <option value="regional">区域型商业 (折现率10%)</option>
                      <option value="community">社区商业 (折现率11.5%)</option>
                      <option value="suburban">郊区项目 (折现率13%)</option>
                      <option value="high">高风险项目 (折现率15%)</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <InputField
                      label="折现率"
                      value={formData.discountRate}
                      onChange={(v) => updateField('discountRate', v)}
                      unit="%"
                      step={0.5}
                      tooltip="可手动调整，或通过风险等级自动设置"
                    />
                    <InputField
                      label="残值率"
                      value={formData.residualRate}
                      onChange={(v) => updateField('residualRate', v)}
                      unit="%"
                      tooltip="建筑物残值率，土地按100%保值"
                    />
                  </div>

                  {/* 税费计算开关 */}
                  <div style={{
                    marginTop: 12,
                    padding: '12px 14px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    borderRadius: 10,
                    border: '1px solid rgba(245, 158, 11, 0.2)'
                  }}>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      cursor: 'pointer',
                      fontSize: 13,
                      color: theme.textPrimary
                    }}>
                      <input
                        type="checkbox"
                        checked={formData.enableTax}
                        onChange={(e) => updateField('enableTax', e.target.checked)}
                        style={{
                          width: 16,
                          height: 16,
                          cursor: 'pointer'
                        }}
                      />
                      <span style={{ fontWeight: 600 }}>启用税费计算</span>
                      <Info size={12} color={theme.gold} title="包含增值税6%和企业所得税25%，计算税后IRR" />
                    </label>
                    <div style={{
                      fontSize: 11,
                      color: theme.textMuted,
                      marginTop: 6,
                      marginLeft: 26
                    }}>
                      开启后计算税后现金流（增值税6% + 所得税25%）
                    </div>
                  </div>
                </InputGroup>

                {/* 操作按钮 */}
                <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={resetForm}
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
                    onClick={() => setShowExportModal(true)}
                    style={{
                      flex: 1,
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
                    <Download size={14} />
                    导出报告
                  </motion.button>
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* 右侧可视化区域 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ flex: 1, minWidth: 0 }}
          ref={dashboardRef}
        >
          {/* 标签页切换 */}
          <div style={{
            display: 'flex',
            gap: 12,
            marginBottom: 24,
            background: theme.cardBg,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            padding: 8,
            border: `1px solid ${theme.cardBorder}`
          }}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('analysis')}
              style={{
                flex: 1,
                padding: '12px 20px',
                background: activeTab === 'analysis' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                border: 'none',
                borderRadius: 12,
                color: activeTab === 'analysis' ? '#fff' : theme.textSecondary,
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: activeTab === 'analysis' ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none'
              }}
            >
              📊 投资分析
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('comparison')}
              style={{
                flex: 1,
                padding: '12px 20px',
                background: activeTab === 'comparison' ? 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' : 'transparent',
                border: 'none',
                borderRadius: 12,
                color: activeTab === 'comparison' ? '#fff' : theme.textSecondary,
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: activeTab === 'comparison' ? '0 4px 15px rgba(6, 182, 212, 0.4)' : 'none'
              }}
            >
              🔄 方案对比
            </motion.button>
          </div>

          {/* 投资分析标签页 */}
          {activeTab === 'analysis' && (
            <>
              <InvestmentDashboard formData={formData} theme={theme} />

              {/* 敏感性分析 */}
              {analysisData && (
                <div style={{ marginTop: 24 }}>
                  <SensitivityAnalysis
                    baseFormData={formData}
                    theme={theme}
                    analysisData={analysisData}
                  />
                </div>
              )}
            </>
          )}

          {/* 方案对比标签页 */}
          {activeTab === 'comparison' && (
            <ProjectComparison
              theme={theme}
              currentFormData={formData}
              currentAnalysisData={analysisData}
              onLoadProject={handleLoadProject}
            />
          )}
        </motion.div>
      </div>

      {/* 导出模态框 */}
      <AnimatePresence>
        {showExportModal && (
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
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}
            onClick={() => !exporting && setShowExportModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: theme.bgSecondary,
                borderRadius: 24,
                padding: 32,
                width: 420,
                border: `1px solid ${theme.cardBorder}`,
                boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
              }}
            >
              {/* 标题 */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 24
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.textPrimary,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12
                }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: theme.gradientMain,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Download size={20} color="#fff" />
                  </div>
                  导出报告
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => !exporting && setShowExportModal(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: exporting ? 'not-allowed' : 'pointer',
                    padding: 8,
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={20} color={theme.textMuted} />
                </motion.button>
              </div>

              {/* 导出选项 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <motion.button
                  whileHover={{ scale: 1.02, borderColor: '#ef4444' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={exportToPDF}
                  disabled={exporting}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '20px 24px',
                    background: theme.cardBg,
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 16,
                    cursor: exporting ? 'not-allowed' : 'pointer',
                    opacity: exporting ? 0.6 : 1,
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                  }}>
                    <FileType size={24} color="#fff" />
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: theme.textPrimary }}>
                      导出 PDF
                    </div>
                    <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 4 }}>
                      包含完整图表和数据分析
                    </div>
                  </div>
                  {exporting && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <RefreshCw size={20} color={theme.textMuted} />
                    </motion.div>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, borderColor: '#3b82f6' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={exportToWord}
                  disabled={exporting}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '20px 24px',
                    background: theme.cardBg,
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: 16,
                    cursor: exporting ? 'not-allowed' : 'pointer',
                    opacity: exporting ? 0.6 : 1,
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
                  }}>
                    <FileText size={24} color="#fff" />
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: theme.textPrimary }}>
                      导出 Word
                    </div>
                    <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 4 }}>
                      可编辑的表格报告文档
                    </div>
                  </div>
                  {exporting && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <RefreshCw size={20} color={theme.textMuted} />
                    </motion.div>
                  )}
                </motion.button>
              </div>

              {/* 提示信息 */}
              <div style={{
                marginTop: 20,
                padding: '12px 16px',
                background: 'rgba(245, 158, 11, 0.1)',
                borderRadius: 12,
                border: '1px solid rgba(245, 158, 11, 0.2)',
                fontSize: 12,
                color: theme.gold,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <Info size={16} />
                <span>PDF包含可视化图表，Word适合编辑和打印</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default InvestmentModel
