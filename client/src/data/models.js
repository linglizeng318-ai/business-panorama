export const calculationModels = [
  {
    id: 'model-001',
    name: '投资回报率测算',
    category: '前策',
    description: '专业投资分析：计算项目NPV、IRR、投资回收期，支持税费计算和敏感性分析',
    inputs: [
      { key: 'landCost', label: '土地成本', type: 'number', unit: '万元', placeholder: '土地获取成本' },
      { key: 'constructionCost', label: '建安成本', type: 'number', unit: '万元', placeholder: '建筑安装成本' },
      { key: 'softCost', label: '软性成本', type: 'number', unit: '万元', placeholder: '设计、报批、营销等', defaultValue: 0 },
      { key: 'workingCapital', label: '流动资金', type: 'number', unit: '万元', placeholder: '运营初期流动资金', defaultValue: 0 },
      { key: 'constructionPeriod', label: '建设期', type: 'number', unit: '年', placeholder: '建设周期', defaultValue: 2 },
      { key: 'operatingPeriod', label: '运营期', type: 'number', unit: '年', placeholder: '运营测算周期', defaultValue: 15 },
      { key: 'annualIncome', label: '年均收入', type: 'number', unit: '万元', placeholder: '稳定期年均收入' },
      { key: 'incomeGrowthRate', label: '收入增长率', type: 'number', unit: '%', placeholder: '年均增长率', defaultValue: 3 },
      { key: 'annualCost', label: '年均成本', type: 'number', unit: '万元', placeholder: '运营成本(不含折旧)' },
      { key: 'costGrowthRate', label: '成本增长率', type: 'number', unit: '%', placeholder: '年均增长率', defaultValue: 2 },
      { key: 'discountRate', label: '折现率', type: 'number', unit: '%', placeholder: '资金成本率', defaultValue: 10 },
      { key: 'residualRate', label: '建筑残值率', type: 'number', unit: '%', placeholder: '建筑物残值比例', defaultValue: 30 },
      { key: 'enableTax', label: '启用税费', type: 'checkbox', placeholder: '计算税后现金流', defaultValue: false },
    ],
    calculate: (values) => {
      const { landCost, constructionCost, softCost, workingCapital, constructionPeriod, operatingPeriod,
              annualIncome, incomeGrowthRate, annualCost, costGrowthRate, discountRate, residualRate, enableTax = false } = values

      const totalInvestment = landCost + constructionCost + softCost + workingCapital
      const r = discountRate / 100
      const VAT_RATE = 0.06  // 增值税率6%
      const INCOME_TAX_RATE = 0.25  // 企业所得税率25%

      // 折旧计算
      const annualDepreciation = (constructionCost + softCost) / operatingPeriod

      // 计算各年现金流
      const cashFlows = []
      // 建设期投资（假设均匀投入）
      const annualInvestment = totalInvestment / constructionPeriod
      for (let i = 0; i < constructionPeriod; i++) {
        cashFlows.push(-annualInvestment)
      }

      // 运营期现金流
      let cumulativeCashFlow = -totalInvestment
      let paybackYear = null
      let discountedCumulative = -totalInvestment
      let dynamicPaybackYear = null

      for (let i = 0; i < operatingPeriod; i++) {
        const income = annualIncome * Math.pow(1 + incomeGrowthRate / 100, i)
        const cost = annualCost * Math.pow(1 + costGrowthRate / 100, i)

        let netCashFlow
        if (enableTax) {
          // 启用税费计算
          const vat = income * VAT_RATE
          const taxableIncome = income - vat - cost - annualDepreciation
          const incomeTax = Math.max(0, taxableIncome * INCOME_TAX_RATE)
          netCashFlow = income - vat - cost - incomeTax
        } else {
          // 税前计算
          netCashFlow = income - cost
        }

        cashFlows.push(netCashFlow)

        cumulativeCashFlow += netCashFlow
        if (paybackYear === null && cumulativeCashFlow >= 0) {
          paybackYear = constructionPeriod + i + 1 - (cumulativeCashFlow / netCashFlow)
        }
      }

      // 残值计算（土地保值100%，建筑物按残值率）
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

      // 计算IRR（使用二分法）
      const calculateNPV = (rate) => {
        let result = 0
        for (let i = 0; i < cashFlows.length; i++) {
          result += cashFlows[i] / Math.pow(1 + rate, i + 1)
        }
        return result
      }

      let irrLow = -0.5, irrHigh = 1.0
      let irr = 0
      for (let iter = 0; iter < 100; iter++) {
        irr = (irrLow + irrHigh) / 2
        const npvTest = calculateNPV(irr)
        if (Math.abs(npvTest) < 0.01) break
        if (npvTest > 0) irrLow = irr
        else irrHigh = irr
      }

      // 静态投资回报率
      const avgProfit = annualIncome - annualCost
      const staticROI = (avgProfit / totalInvestment * 100)

      // 年均现金流
      const avgCashFlow = cashFlows.slice(constructionPeriod).reduce((a, b) => a + b, 0) / operatingPeriod

      return {
        results: [
          { label: '总投资额', value: totalInvestment.toFixed(0), unit: '万元' },
          { label: `净现值(NPV)`, value: npv.toFixed(0), unit: '万元' },
          { label: `内部收益率(IRR)`, value: (irr * 100).toFixed(2) + (enableTax ? ' (税后)' : ' (税前)'), unit: '%' },
          { label: '静态投资回报率', value: staticROI.toFixed(2), unit: '%' },
          { label: '静态投资回收期', value: paybackYear ? paybackYear.toFixed(1) : '>'+operatingPeriod, unit: '年' },
          { label: '动态投资回收期', value: dynamicPaybackYear ? dynamicPaybackYear.toFixed(1) : '>'+operatingPeriod, unit: '年' },
          { label: '年均净现金流', value: avgCashFlow.toFixed(0), unit: '万元' },
          { label: '土地残值', value: landResidual.toFixed(0), unit: '万元' },
          { label: '建筑残值', value: buildingResidual.toFixed(0), unit: '万元' },
        ],
        chartData: {
          type: 'line',
          title: '现金流量曲线',
          data: cashFlows.map((cf, i) => ({
            name: i < constructionPeriod ? `建设第${i+1}年` : `运营第${i-constructionPeriod+1}年`,
            value: parseFloat(cf.toFixed(0)),
            cumulative: cashFlows.slice(0, i + 1).reduce((a, b) => a + b, 0)
          }))
        }
      }
    }
  },
  {
    id: 'model-002',
    name: '租金收益测算',
    category: '招商',
    description: '专业租金测算：支持递增租金、免租期、提成租金、物业费等多维度测算',
    inputs: [
      { key: 'area', label: '可租面积', type: 'number', unit: '㎡', placeholder: '请输入可租赁面积' },
      { key: 'baseRent', label: '基础租金', type: 'number', unit: '元/㎡/月', placeholder: '首年月租金单价' },
      { key: 'rentIncreaseRate', label: '年递增率', type: 'number', unit: '%', placeholder: '租金年递增比例', defaultValue: 5 },
      { key: 'rentFreeMonths', label: '免租期', type: 'number', unit: '月', placeholder: '免租月数', defaultValue: 2 },
      { key: 'occupancyRate', label: '出租率', type: 'number', unit: '%', placeholder: '预期出租率', defaultValue: 95 },
      { key: 'years', label: '租期', type: 'number', unit: '年', placeholder: '租赁年限', defaultValue: 3 },
      { key: 'commissionRate', label: '提成租金比例', type: 'number', unit: '%', placeholder: '按销售额提成', defaultValue: 0 },
      { key: 'estimatedSales', label: '预估年销售额', type: 'number', unit: '万元', placeholder: '用于计算提成租金', defaultValue: 0 },
      { key: 'propertyFee', label: '物业管理费', type: 'number', unit: '元/㎡/月', placeholder: '物业费单价', defaultValue: 30 },
      { key: 'promotionFee', label: '推广费', type: 'number', unit: '元/㎡/月', placeholder: '推广费单价', defaultValue: 5 },
    ],
    calculate: (values) => {
      const { area, baseRent, rentIncreaseRate, rentFreeMonths, occupancyRate, years,
              commissionRate, estimatedSales, propertyFee, promotionFee } = values

      const effectiveArea = area * (occupancyRate / 100)

      // 计算各年租金
      const yearlyData = []
      let totalFixedRent = 0
      let totalCommission = 0
      let totalPropertyFee = 0
      let totalPromotionFee = 0

      for (let y = 0; y < years; y++) {
        const yearRent = baseRent * Math.pow(1 + rentIncreaseRate / 100, y)
        let effectiveMonths = 12
        if (y === 0) effectiveMonths = Math.max(0, 12 - rentFreeMonths)

        const fixedRent = effectiveArea * yearRent * effectiveMonths
        const commissionRent = estimatedSales * 10000 * (commissionRate / 100) * Math.pow(1.05, y)
        const propFee = effectiveArea * propertyFee * 12
        const promoFee = effectiveArea * promotionFee * 12

        totalFixedRent += fixedRent
        totalCommission += commissionRent
        totalPropertyFee += propFee
        totalPromotionFee += promoFee

        yearlyData.push({
          year: y + 1,
          fixedRent: fixedRent / 10000,
          commissionRent: commissionRent / 10000,
          propertyFee: propFee / 10000,
          total: (fixedRent + commissionRent + propFee + promoFee) / 10000
        })
      }

      const totalRevenue = totalFixedRent + totalCommission + totalPropertyFee + totalPromotionFee
      const avgMonthlyRent = totalFixedRent / (years * 12) / effectiveArea
      const effectiveRent = totalRevenue / (years * 12) / effectiveArea

      // 免租期损失
      const rentFreeLoss = effectiveArea * baseRent * rentFreeMonths

      return {
        results: [
          { label: '有效租赁面积', value: effectiveArea.toFixed(0), unit: '㎡' },
          { label: '固定租金总额', value: (totalFixedRent / 10000).toFixed(2), unit: '万元' },
          { label: '提成租金总额', value: (totalCommission / 10000).toFixed(2), unit: '万元' },
          { label: '物业费总额', value: (totalPropertyFee / 10000).toFixed(2), unit: '万元' },
          { label: '综合收益总额', value: (totalRevenue / 10000).toFixed(2), unit: '万元' },
          { label: '免租期损失', value: (rentFreeLoss / 10000).toFixed(2), unit: '万元' },
          { label: '平均月租金单价', value: avgMonthlyRent.toFixed(1), unit: '元/㎡' },
          { label: '综合月收益单价', value: effectiveRent.toFixed(1), unit: '元/㎡' },
        ],
        chartData: {
          type: 'stackedBar',
          title: '年度收益构成',
          data: yearlyData.map(d => ({
            name: `第${d.year}年`,
            fixedRent: parseFloat(d.fixedRent.toFixed(2)),
            commissionRent: parseFloat(d.commissionRent.toFixed(2)),
            propertyFee: parseFloat(d.propertyFee.toFixed(2)),
          }))
        }
      }
    }
  },
  {
    id: 'model-003',
    name: '品牌评估模型',
    category: '招商',
    description: '8维度专业品牌评估：品牌力、匹配度、经营能力、风险评估全覆盖',
    inputs: [
      { key: 'brandAwareness', label: '品牌知名度', type: 'number', unit: '分', placeholder: '市场认知度(1-100)', defaultValue: 70 },
      { key: 'brandReputation', label: '品牌口碑', type: 'number', unit: '分', placeholder: '消费者评价(1-100)', defaultValue: 75 },
      { key: 'categoryFit', label: '业态匹配度', type: 'number', unit: '分', placeholder: '与项目定位契合度(1-100)', defaultValue: 80 },
      { key: 'targetCustomerFit', label: '客群匹配度', type: 'number', unit: '分', placeholder: '目标客群重合度(1-100)', defaultValue: 75 },
      { key: 'rentCapacity', label: '承租能力', type: 'number', unit: '分', placeholder: '租金支付能力(1-100)', defaultValue: 75 },
      { key: 'operatingStability', label: '经营稳定性', type: 'number', unit: '分', placeholder: '历史经营表现(1-100)', defaultValue: 70 },
      { key: 'trafficContribution', label: '引流能力', type: 'number', unit: '分', placeholder: '客流贡献预估(1-100)', defaultValue: 85 },
      { key: 'brandGrowth', label: '发展潜力', type: 'number', unit: '分', placeholder: '品牌成长性(1-100)', defaultValue: 80 },
      { key: 'supplyChain', label: '供应链能力', type: 'number', unit: '分', placeholder: '供应链管理水平(1-100)', defaultValue: 70 },
      { key: 'innovation', label: '创新能力', type: 'number', unit: '分', placeholder: '产品/服务创新(1-100)', defaultValue: 75 },
      { key: 'contractCompliance', label: '履约能力', type: 'number', unit: '分', placeholder: '合同执行信用(1-100)', defaultValue: 80 },
      { key: 'riskTolerance', label: '抗风险能力', type: 'number', unit: '分', placeholder: '应对市场波动能力(1-100)', defaultValue: 70 },
    ],
    calculate: (values) => {
      const { brandAwareness, brandReputation, categoryFit, targetCustomerFit, rentCapacity,
              operatingStability, trafficContribution, brandGrowth, supplyChain, innovation,
              contractCompliance, riskTolerance } = values

      // 四大维度及权重
      const dimensions = {
        brandPower: {
          name: '品牌力',
          weight: 0.25,
          score: brandAwareness * 0.4 + brandReputation * 0.3 + brandGrowth * 0.3
        },
        matching: {
          name: '匹配度',
          weight: 0.25,
          score: categoryFit * 0.5 + targetCustomerFit * 0.5
        },
        operatingCapability: {
          name: '经营能力',
          weight: 0.30,
          score: rentCapacity * 0.25 + operatingStability * 0.25 + trafficContribution * 0.25 + supplyChain * 0.15 + innovation * 0.10
        },
        riskAssessment: {
          name: '风险评估',
          weight: 0.20,
          score: contractCompliance * 0.5 + riskTolerance * 0.5
        }
      }

      const totalScore = Object.values(dimensions).reduce((sum, dim) =>
        sum + dim.score * dim.weight, 0
      )

      // 评级与建议
      let grade, recommendation, priority
      if (totalScore >= 85) {
        grade = 'S级'
        recommendation = '战略级品牌，强烈建议引进，可给予优惠政策'
        priority = '最高优先级'
      } else if (totalScore >= 75) {
        grade = 'A级'
        recommendation = '优质品牌，建议优先引进'
        priority = '高优先级'
      } else if (totalScore >= 65) {
        grade = 'B级'
        recommendation = '良好品牌，可正常商务条件引进'
        priority = '正常优先级'
      } else if (totalScore >= 55) {
        grade = 'C级'
        recommendation = '一般品牌，需审慎评估，建议提高租金条件'
        priority = '低优先级'
      } else {
        grade = 'D级'
        recommendation = '暂不建议引进，风险较高'
        priority = '不推荐'
      }

      // 识别短板
      const dimScores = Object.values(dimensions).map(d => ({ name: d.name, score: d.score }))
      const weakest = dimScores.reduce((min, d) => d.score < min.score ? d : min)
      const strongest = dimScores.reduce((max, d) => d.score > max.score ? d : max)

      return {
        results: [
          { label: '综合评分', value: totalScore.toFixed(1), unit: '分' },
          { label: '品牌评级', value: grade, unit: '' },
          { label: '引进优先级', value: priority, unit: '' },
          { label: '品牌力得分', value: dimensions.brandPower.score.toFixed(1), unit: '分' },
          { label: '匹配度得分', value: dimensions.matching.score.toFixed(1), unit: '分' },
          { label: '经营能力得分', value: dimensions.operatingCapability.score.toFixed(1), unit: '分' },
          { label: '风险评估得分', value: dimensions.riskAssessment.score.toFixed(1), unit: '分' },
          { label: '核心优势', value: strongest.name, unit: '' },
          { label: '待提升维度', value: weakest.name, unit: '' },
          { label: '评估建议', value: recommendation, unit: '' },
        ],
        chartData: {
          type: 'radar',
          data: [
            { name: '品牌知名度', value: brandAwareness, max: 100 },
            { name: '品牌口碑', value: brandReputation, max: 100 },
            { name: '业态匹配度', value: categoryFit, max: 100 },
            { name: '客群匹配度', value: targetCustomerFit, max: 100 },
            { name: '承租能力', value: rentCapacity, max: 100 },
            { name: '经营稳定性', value: operatingStability, max: 100 },
            { name: '引流能力', value: trafficContribution, max: 100 },
            { name: '发展潜力', value: brandGrowth, max: 100 },
            { name: '供应链能力', value: supplyChain, max: 100 },
            { name: '创新能力', value: innovation, max: 100 },
            { name: '履约能力', value: contractCompliance, max: 100 },
            { name: '抗风险能力', value: riskTolerance, max: 100 },
          ]
        }
      }
    }
  },
  {
    id: 'model-004',
    name: '坪效分析模型',
    category: '运营',
    description: '多维度坪效分析：销售坪效、客流坪效、租金坪效综合评估',
    inputs: [
      { key: 'monthlySales', label: '月销售额', type: 'number', unit: '万元', placeholder: '请输入月销售额' },
      { key: 'storeArea', label: '店铺面积', type: 'number', unit: '㎡', placeholder: '请输入店铺面积' },
      { key: 'monthlyTraffic', label: '月客流量', type: 'number', unit: '人次', placeholder: '进店客流' },
      { key: 'transactionCount', label: '月成交笔数', type: 'number', unit: '笔', placeholder: '成交订单数' },
      { key: 'monthlyRent', label: '月租金', type: 'number', unit: '元', placeholder: '月租金支出' },
      { key: 'memberSales', label: '会员销售额', type: 'number', unit: '万元', placeholder: '会员贡献销售', defaultValue: 0 },
      { key: 'industryAvg', label: '行业平均坪效', type: 'number', unit: '元/㎡/月', placeholder: '行业基准值', defaultValue: 2000 },
      { key: 'lastMonthSales', label: '上月销售额', type: 'number', unit: '万元', placeholder: '用于计算环比', defaultValue: 0 },
      { key: 'lastYearSales', label: '去年同期销售', type: 'number', unit: '万元', placeholder: '用于计算同比', defaultValue: 0 },
    ],
    calculate: (values) => {
      const { monthlySales, storeArea, monthlyTraffic, transactionCount, monthlyRent,
              memberSales, industryAvg, lastMonthSales, lastYearSales } = values

      // 基础坪效指标
      const salesEfficiency = (monthlySales * 10000 / storeArea)
      const efficiencyRatio = (salesEfficiency / industryAvg * 100)

      // 客流指标
      const trafficEfficiency = monthlyTraffic / storeArea
      const conversionRate = transactionCount / monthlyTraffic * 100
      const avgTransaction = monthlySales * 10000 / transactionCount

      // 租金指标
      const rentEfficiency = monthlyRent / storeArea
      const rentToSalesRatio = monthlyRent / (monthlySales * 10000) * 100

      // 会员指标
      const memberRatio = memberSales / monthlySales * 100

      // 增长指标
      const momGrowth = lastMonthSales > 0 ? ((monthlySales - lastMonthSales) / lastMonthSales * 100) : null
      const yoyGrowth = lastYearSales > 0 ? ((monthlySales - lastYearSales) / lastYearSales * 100) : null

      // 综合评级
      let rating, suggestion
      const scores = {
        efficiency: efficiencyRatio >= 120 ? 30 : efficiencyRatio >= 100 ? 25 : efficiencyRatio >= 80 ? 15 : 5,
        conversion: conversionRate >= 30 ? 25 : conversionRate >= 20 ? 20 : conversionRate >= 10 ? 10 : 5,
        rentRatio: rentToSalesRatio <= 15 ? 25 : rentToSalesRatio <= 20 ? 20 : rentToSalesRatio <= 25 ? 10 : 5,
        member: memberRatio >= 50 ? 20 : memberRatio >= 30 ? 15 : memberRatio >= 15 ? 10 : 5
      }
      const totalScore = Object.values(scores).reduce((a, b) => a + b, 0)

      if (totalScore >= 85) { rating = 'A级 (优秀)'; suggestion = '经营状况优秀，建议续约并可考虑扩大面积' }
      else if (totalScore >= 70) { rating = 'B级 (良好)'; suggestion = '经营状况良好，建议正常续约' }
      else if (totalScore >= 55) { rating = 'C级 (一般)'; suggestion = '经营状况一般，需关注并提供运营支持' }
      else { rating = 'D级 (预警)'; suggestion = '经营状况欠佳，需重点帮扶或考虑调整' }

      return {
        results: [
          { label: '销售坪效', value: salesEfficiency.toFixed(0), unit: '元/㎡' },
          { label: '坪效指数', value: efficiencyRatio.toFixed(1), unit: '%' },
          { label: '客流坪效', value: trafficEfficiency.toFixed(1), unit: '人/㎡' },
          { label: '成交转化率', value: conversionRate.toFixed(1), unit: '%' },
          { label: '客单价', value: avgTransaction.toFixed(0), unit: '元' },
          { label: '租金坪效', value: rentEfficiency.toFixed(1), unit: '元/㎡' },
          { label: '租售比', value: rentToSalesRatio.toFixed(1), unit: '%' },
          { label: '会员贡献率', value: memberRatio.toFixed(1), unit: '%' },
          { label: '环比增长', value: momGrowth !== null ? momGrowth.toFixed(1) : '-', unit: '%' },
          { label: '同比增长', value: yoyGrowth !== null ? yoyGrowth.toFixed(1) : '-', unit: '%' },
          { label: '综合评级', value: rating, unit: '' },
          { label: '运营建议', value: suggestion, unit: '' },
        ],
        chartData: {
          type: 'gauge',
          data: [{ name: '坪效指数', value: parseFloat(efficiencyRatio.toFixed(1)) }]
        }
      }
    }
  },
  {
    id: 'model-005',
    name: '项目可行性综合测算',
    category: '前策',
    description: '全面可行性分析：市场、财务、风险三维度综合评估',
    inputs: [
      { key: 'totalArea', label: '项目总面积', type: 'number', unit: '㎡', placeholder: '总建筑面积' },
      { key: 'commercialArea', label: '商业面积', type: 'number', unit: '㎡', placeholder: '可经营面积' },
      { key: 'totalInvestment', label: '总投资额', type: 'number', unit: '万元', placeholder: '项目总投资' },
      { key: 'avgRent', label: '预期平均租金', type: 'number', unit: '元/㎡/月', placeholder: '综合租金单价' },
      { key: 'occupancyTarget', label: '目标出租率', type: 'number', unit: '%', placeholder: '稳定期出租率', defaultValue: 92 },
      { key: 'operatingCostRatio', label: '运营成本率', type: 'number', unit: '%', placeholder: '占收入比例', defaultValue: 35 },
      { key: 'marketDemandScore', label: '市场需求评分', type: 'number', unit: '分', placeholder: '市场调研得分(1-100)', defaultValue: 75 },
      { key: 'competitionScore', label: '竞争环境评分', type: 'number', unit: '分', placeholder: '竞争压力评估(1-100)', defaultValue: 70 },
      { key: 'locationScore', label: '区位条件评分', type: 'number', unit: '分', placeholder: '交通/配套(1-100)', defaultValue: 80 },
      { key: 'policyRiskScore', label: '政策风险评分', type: 'number', unit: '分', placeholder: '政策环境(1-100)', defaultValue: 75 },
      { key: 'economicRiskScore', label: '经济风险评分', type: 'number', unit: '分', placeholder: '经济环境(1-100)', defaultValue: 70 },
    ],
    calculate: (values) => {
      const { totalArea, commercialArea, totalInvestment, avgRent, occupancyTarget,
              operatingCostRatio, marketDemandScore, competitionScore, locationScore,
              policyRiskScore, economicRiskScore } = values

      // 财务测算
      const annualRentalIncome = commercialArea * avgRent * 12 * (occupancyTarget / 100) / 10000
      const operatingCost = annualRentalIncome * (operatingCostRatio / 100)
      const netOperatingIncome = annualRentalIncome - operatingCost
      const capRate = (netOperatingIncome / totalInvestment * 100)
      const simplePayback = totalInvestment / netOperatingIncome

      // 效率指标
      const investmentPerSqm = totalInvestment * 10000 / totalArea
      const commercialRatio = commercialArea / totalArea * 100

      // 市场维度评分 (40%)
      const marketScore = marketDemandScore * 0.4 + competitionScore * 0.3 + locationScore * 0.3

      // 财务维度评分 (40%)
      let financialScore = 50
      if (capRate >= 8) financialScore = 90
      else if (capRate >= 6) financialScore = 75
      else if (capRate >= 4) financialScore = 60
      else if (capRate >= 2) financialScore = 40
      else financialScore = 20

      // 风险维度评分 (20%)
      const riskScore = policyRiskScore * 0.5 + economicRiskScore * 0.5

      // 综合评分
      const totalScore = marketScore * 0.4 + financialScore * 0.4 + riskScore * 0.2

      let feasibility, decision
      if (totalScore >= 80) { feasibility = '高度可行'; decision = '建议立项推进' }
      else if (totalScore >= 65) { feasibility = '基本可行'; decision = '建议优化后推进' }
      else if (totalScore >= 50) { feasibility = '条件性可行'; decision = '需解决关键问题后再议' }
      else { feasibility = '不建议推进'; decision = '风险过高，建议放弃或重大调整' }

      return {
        results: [
          { label: '年租金收入', value: annualRentalIncome.toFixed(0), unit: '万元' },
          { label: '净运营收入(NOI)', value: netOperatingIncome.toFixed(0), unit: '万元' },
          { label: '资本化率(Cap Rate)', value: capRate.toFixed(2), unit: '%' },
          { label: '静态回收期', value: simplePayback.toFixed(1), unit: '年' },
          { label: '单方投资', value: investmentPerSqm.toFixed(0), unit: '元/㎡' },
          { label: '商业面积占比', value: commercialRatio.toFixed(1), unit: '%' },
          { label: '市场维度得分', value: marketScore.toFixed(1), unit: '分' },
          { label: '财务维度得分', value: financialScore.toFixed(1), unit: '分' },
          { label: '风险维度得分', value: riskScore.toFixed(1), unit: '分' },
          { label: '综合可行性评分', value: totalScore.toFixed(1), unit: '分' },
          { label: '可行性结论', value: feasibility, unit: '' },
          { label: '决策建议', value: decision, unit: '' },
        ],
        chartData: {
          type: 'radar',
          data: [
            { name: '市场需求', value: marketDemandScore, max: 100 },
            { name: '竞争环境', value: competitionScore, max: 100 },
            { name: '区位条件', value: locationScore, max: 100 },
            { name: '财务回报', value: financialScore, max: 100 },
            { name: '政策环境', value: policyRiskScore, max: 100 },
            { name: '经济环境', value: economicRiskScore, max: 100 },
          ]
        }
      }
    }
  },
  {
    id: 'model-006',
    name: '商户经营健康度评估',
    category: '运营',
    description: '商户健康诊断：经营、财务、服务、发展四维度综合体检',
    inputs: [
      { key: 'salesAchievement', label: '销售达成率', type: 'number', unit: '%', placeholder: '实际/目标销售', defaultValue: 100 },
      { key: 'salesGrowth', label: '销售同比增长', type: 'number', unit: '%', placeholder: '较去年同期', defaultValue: 10 },
      { key: 'grossMargin', label: '毛利率', type: 'number', unit: '%', placeholder: '毛利/销售额', defaultValue: 40 },
      { key: 'inventoryTurnover', label: '库存周转天数', type: 'number', unit: '天', placeholder: '库存周转效率', defaultValue: 30 },
      { key: 'rentPaymentRate', label: '租金支付率', type: 'number', unit: '%', placeholder: '按时支付比例', defaultValue: 100 },
      { key: 'customerSatisfaction', label: '顾客满意度', type: 'number', unit: '分', placeholder: '顾客评分(1-100)', defaultValue: 85 },
      { key: 'complaintRate', label: '投诉率', type: 'number', unit: '‰', placeholder: '投诉数/客流', defaultValue: 1 },
      { key: 'repeatCustomerRate', label: '复购率', type: 'number', unit: '%', placeholder: '回头客比例', defaultValue: 30 },
      { key: 'staffStability', label: '员工稳定性', type: 'number', unit: '%', placeholder: '员工留存率', defaultValue: 80 },
      { key: 'complianceScore', label: '合规经营评分', type: 'number', unit: '分', placeholder: '规章制度遵守', defaultValue: 90 },
      { key: 'innovationIndex', label: '创新活跃度', type: 'number', unit: '分', placeholder: '新品/活动频率', defaultValue: 70 },
      { key: 'brandActivity', label: '品牌活动参与', type: 'number', unit: '分', placeholder: '配合度评估', defaultValue: 80 },
    ],
    calculate: (values) => {
      const { salesAchievement, salesGrowth, grossMargin, inventoryTurnover, rentPaymentRate,
              customerSatisfaction, complaintRate, repeatCustomerRate, staffStability,
              complianceScore, innovationIndex, brandActivity } = values

      // 经营维度 (30%)
      const salesScore = Math.min(100, salesAchievement)
      const growthScore = Math.min(100, Math.max(0, 50 + salesGrowth * 2))
      const marginScore = Math.min(100, grossMargin * 2)
      const inventoryScore = Math.max(0, 100 - inventoryTurnover)
      const operatingDim = (salesScore * 0.35 + growthScore * 0.25 + marginScore * 0.2 + inventoryScore * 0.2)

      // 财务维度 (25%)
      const rentScore = rentPaymentRate
      const financialDim = rentScore

      // 服务维度 (25%)
      const satisfactionScore = customerSatisfaction
      const complaintScore = Math.max(0, 100 - complaintRate * 20)
      const repeatScore = Math.min(100, repeatCustomerRate * 2)
      const serviceDim = (satisfactionScore * 0.4 + complaintScore * 0.3 + repeatScore * 0.3)

      // 发展维度 (20%)
      const developDim = (staffStability * 0.25 + complianceScore * 0.25 + innovationIndex * 0.25 + brandActivity * 0.25)

      // 综合健康度
      const healthScore = operatingDim * 0.30 + financialDim * 0.25 + serviceDim * 0.25 + developDim * 0.20

      let healthLevel, action
      if (healthScore >= 85) { healthLevel = '健康'; action = '保持现状，树立标杆' }
      else if (healthScore >= 70) { healthLevel = '良好'; action = '持续关注，优化支持' }
      else if (healthScore >= 55) { healthLevel = '亚健康'; action = '重点帮扶，制定改进计划' }
      else { healthLevel = '预警'; action = '紧急干预，评估是否调整' }

      // 找出问题维度
      const dims = [
        { name: '经营', score: operatingDim },
        { name: '财务', score: financialDim },
        { name: '服务', score: serviceDim },
        { name: '发展', score: developDim }
      ]
      const weakest = dims.reduce((min, d) => d.score < min.score ? d : min)

      return {
        results: [
          { label: '综合健康度', value: healthScore.toFixed(1), unit: '分' },
          { label: '健康等级', value: healthLevel, unit: '' },
          { label: '经营维度', value: operatingDim.toFixed(1), unit: '分' },
          { label: '财务维度', value: financialDim.toFixed(1), unit: '分' },
          { label: '服务维度', value: serviceDim.toFixed(1), unit: '分' },
          { label: '发展维度', value: developDim.toFixed(1), unit: '分' },
          { label: '薄弱环节', value: weakest.name + '维度', unit: '' },
          { label: '管理建议', value: action, unit: '' },
        ],
        chartData: {
          type: 'radar',
          data: [
            { name: '销售达成', value: salesScore, max: 100 },
            { name: '销售增长', value: growthScore, max: 100 },
            { name: '毛利水平', value: marginScore, max: 100 },
            { name: '库存周转', value: inventoryScore, max: 100 },
            { name: '租金履约', value: rentScore, max: 100 },
            { name: '顾客满意', value: satisfactionScore, max: 100 },
            { name: '服务质量', value: complaintScore, max: 100 },
            { name: '顾客忠诚', value: repeatScore, max: 100 },
            { name: '员工稳定', value: staffStability, max: 100 },
            { name: '合规经营', value: complianceScore, max: 100 },
            { name: '创新活力', value: innovationIndex, max: 100 },
            { name: '品牌配合', value: brandActivity, max: 100 },
          ]
        }
      }
    }
  },
  {
    id: 'model-007',
    name: '业态组合优化模型',
    category: '招商',
    description: '业态规划分析：评估当前业态配比合理性，提供优化建议',
    inputs: [
      { key: 'totalArea', label: '总商业面积', type: 'number', unit: '㎡', placeholder: '可招商总面积' },
      { key: 'retailArea', label: '零售业态面积', type: 'number', unit: '㎡', placeholder: '零售类面积' },
      { key: 'cateringArea', label: '餐饮业态面积', type: 'number', unit: '㎡', placeholder: '餐饮类面积' },
      { key: 'entertainmentArea', label: '娱乐业态面积', type: 'number', unit: '㎡', placeholder: '娱乐/体验类面积' },
      { key: 'serviceArea', label: '服务业态面积', type: 'number', unit: '㎡', placeholder: '服务/配套类面积' },
      { key: 'retailRent', label: '零售平均租金', type: 'number', unit: '元/㎡/月', placeholder: '零售类租金', defaultValue: 200 },
      { key: 'cateringRent', label: '餐饮平均租金', type: 'number', unit: '元/㎡/月', placeholder: '餐饮类租金', defaultValue: 150 },
      { key: 'entertainmentRent', label: '娱乐平均租金', type: 'number', unit: '元/㎡/月', placeholder: '娱乐类租金', defaultValue: 80 },
      { key: 'serviceRent', label: '服务平均租金', type: 'number', unit: '元/㎡/月', placeholder: '服务类租金', defaultValue: 100 },
      { key: 'projectType', label: '项目类型', type: 'number', unit: '', placeholder: '1=社区型 2=区域型 3=城市级', defaultValue: 2 },
    ],
    calculate: (values) => {
      const { totalArea, retailArea, cateringArea, entertainmentArea, serviceArea,
              retailRent, cateringRent, entertainmentRent, serviceRent, projectType } = values

      // 计算当前配比
      const currentRatios = {
        retail: retailArea / totalArea * 100,
        catering: cateringArea / totalArea * 100,
        entertainment: entertainmentArea / totalArea * 100,
        service: serviceArea / totalArea * 100
      }

      // 理想配比（根据项目类型）
      const idealRatios = {
        1: { retail: 40, catering: 30, entertainment: 15, service: 15 }, // 社区型
        2: { retail: 45, catering: 25, entertainment: 20, service: 10 }, // 区域型
        3: { retail: 50, catering: 20, entertainment: 22, service: 8 }   // 城市级
      }[projectType] || { retail: 45, catering: 25, entertainment: 20, service: 10 }

      // 计算偏差度
      const deviations = {
        retail: Math.abs(currentRatios.retail - idealRatios.retail),
        catering: Math.abs(currentRatios.catering - idealRatios.catering),
        entertainment: Math.abs(currentRatios.entertainment - idealRatios.entertainment),
        service: Math.abs(currentRatios.service - idealRatios.service)
      }
      const avgDeviation = (deviations.retail + deviations.catering + deviations.entertainment + deviations.service) / 4

      // 计算租金收益
      const monthlyRent = retailArea * retailRent + cateringArea * cateringRent +
                          entertainmentArea * entertainmentRent + serviceArea * serviceRent
      const avgRentPrice = monthlyRent / totalArea

      // 计算优化后预期租金
      const optimizedArea = {
        retail: totalArea * idealRatios.retail / 100,
        catering: totalArea * idealRatios.catering / 100,
        entertainment: totalArea * idealRatios.entertainment / 100,
        service: totalArea * idealRatios.service / 100
      }
      const optimizedRent = optimizedArea.retail * retailRent + optimizedArea.catering * cateringRent +
                           optimizedArea.entertainment * entertainmentRent + optimizedArea.service * serviceRent
      const rentDiff = (optimizedRent - monthlyRent) / 10000

      // 业态均衡度评分
      const balanceScore = Math.max(0, 100 - avgDeviation * 3)

      let evaluation, suggestion
      if (balanceScore >= 80) { evaluation = '配比合理'; suggestion = '业态结构健康，保持现状' }
      else if (balanceScore >= 60) { evaluation = '基本合理'; suggestion = '可适度优化，重点调整偏差较大业态' }
      else { evaluation = '需要优化'; suggestion = '业态配比失衡，建议全面调整招商策略' }

      // 具体调整建议
      const adjustments = []
      if (currentRatios.retail - idealRatios.retail > 5) adjustments.push('减少零售面积')
      if (currentRatios.retail - idealRatios.retail < -5) adjustments.push('增加零售面积')
      if (currentRatios.catering - idealRatios.catering > 5) adjustments.push('减少餐饮面积')
      if (currentRatios.catering - idealRatios.catering < -5) adjustments.push('增加餐饮面积')
      if (currentRatios.entertainment - idealRatios.entertainment < -5) adjustments.push('增加体验业态')

      return {
        results: [
          { label: '零售占比', value: currentRatios.retail.toFixed(1), unit: '%' },
          { label: '餐饮占比', value: currentRatios.catering.toFixed(1), unit: '%' },
          { label: '娱乐占比', value: currentRatios.entertainment.toFixed(1), unit: '%' },
          { label: '服务占比', value: currentRatios.service.toFixed(1), unit: '%' },
          { label: '月租金总额', value: (monthlyRent / 10000).toFixed(2), unit: '万元' },
          { label: '平均租金单价', value: avgRentPrice.toFixed(1), unit: '元/㎡' },
          { label: '业态均衡度', value: balanceScore.toFixed(1), unit: '分' },
          { label: '配比评估', value: evaluation, unit: '' },
          { label: '优化后月租金差异', value: rentDiff >= 0 ? '+' + rentDiff.toFixed(2) : rentDiff.toFixed(2), unit: '万元' },
          { label: '优化建议', value: adjustments.length > 0 ? adjustments.join('、') : '无需调整', unit: '' },
        ],
        chartData: {
          type: 'pie',
          title: '业态面积构成',
          data: [
            { name: '零售', value: retailArea },
            { name: '餐饮', value: cateringArea },
            { name: '娱乐', value: entertainmentArea },
            { name: '服务', value: serviceArea },
          ]
        }
      }
    }
  },
  {
    id: 'model-008',
    name: '租户风险评估模型',
    category: '招商',
    description: '租户信用风险评估：财务风险、经营风险、合规风险综合预警',
    inputs: [
      { key: 'registeredCapital', label: '注册资本', type: 'number', unit: '万元', placeholder: '企业注册资本' },
      { key: 'operatingYears', label: '成立年限', type: 'number', unit: '年', placeholder: '企业经营年限' },
      { key: 'storeCount', label: '门店数量', type: 'number', unit: '家', placeholder: '全国门店规模' },
      { key: 'annualRevenue', label: '年营业额', type: 'number', unit: '万元', placeholder: '上年度营业收入' },
      { key: 'assetLiabilityRatio', label: '资产负债率', type: 'number', unit: '%', placeholder: '负债/资产', defaultValue: 50 },
      { key: 'currentRatio', label: '流动比率', type: 'number', unit: '', placeholder: '流动资产/流动负债', defaultValue: 1.5 },
      { key: 'creditScore', label: '征信评分', type: 'number', unit: '分', placeholder: '企业征信(1-100)', defaultValue: 80 },
      { key: 'legalDisputes', label: '法律纠纷数', type: 'number', unit: '件', placeholder: '未结法律纠纷', defaultValue: 0 },
      { key: 'taxCompliance', label: '纳税信用等级', type: 'number', unit: '', placeholder: '1=A 2=B 3=C 4=D', defaultValue: 1 },
      { key: 'industryRisk', label: '行业风险等级', type: 'number', unit: '', placeholder: '1=低 2=中 3=高', defaultValue: 2 },
      { key: 'guaranteeAmount', label: '担保金额', type: 'number', unit: '万元', placeholder: '押金+保证金', defaultValue: 0 },
      { key: 'monthlyRent', label: '月租金', type: 'number', unit: '万元', placeholder: '月租金金额' },
    ],
    calculate: (values) => {
      const { registeredCapital, operatingYears, storeCount, annualRevenue, assetLiabilityRatio,
              currentRatio, creditScore, legalDisputes, taxCompliance, industryRisk,
              guaranteeAmount, monthlyRent } = values

      // 企业规模评分 (25%)
      const capitalScore = Math.min(100, registeredCapital / 10)
      const yearsScore = Math.min(100, operatingYears * 10)
      const scaleScore = Math.min(100, storeCount * 5)
      const revenueScore = Math.min(100, annualRevenue / 100)
      const sizeScore = (capitalScore * 0.3 + yearsScore * 0.3 + scaleScore * 0.2 + revenueScore * 0.2)

      // 财务风险评分 (30%)
      const debtScore = Math.max(0, 100 - assetLiabilityRatio)
      const liquidityScore = Math.min(100, currentRatio * 40)
      const financialScore = debtScore * 0.5 + liquidityScore * 0.5

      // 信用风险评分 (25%)
      const disputeScore = Math.max(0, 100 - legalDisputes * 15)
      const taxScore = { 1: 100, 2: 80, 3: 50, 4: 20 }[taxCompliance] || 50
      const creditDimScore = (creditScore * 0.5 + disputeScore * 0.3 + taxScore * 0.2)

      // 行业风险评分 (20%)
      const industryScore = { 1: 90, 2: 70, 3: 40 }[industryRisk] || 70

      // 综合风险评分 (分数越高风险越低)
      const riskScore = sizeScore * 0.25 + financialScore * 0.30 + creditDimScore * 0.25 + industryScore * 0.20

      // 风险等级
      let riskLevel, riskColor, decision
      if (riskScore >= 80) { riskLevel = '低风险'; riskColor = 'green'; decision = '可正常签约' }
      else if (riskScore >= 60) { riskLevel = '中低风险'; riskColor = 'blue'; decision = '可签约，建议增加担保' }
      else if (riskScore >= 40) { riskLevel = '中高风险'; riskColor = 'orange'; decision = '需加强担保或缩短租期' }
      else { riskLevel = '高风险'; riskColor = 'red'; decision = '建议拒绝或要求特殊担保' }

      // 担保覆盖月数
      const guaranteeCoverage = monthlyRent > 0 ? guaranteeAmount / monthlyRent : 0
      const suggestedGuarantee = monthlyRent * (riskScore >= 80 ? 3 : riskScore >= 60 ? 6 : 9)

      return {
        results: [
          { label: '综合风险评分', value: riskScore.toFixed(1), unit: '分' },
          { label: '风险等级', value: riskLevel, unit: '' },
          { label: '企业规模得分', value: sizeScore.toFixed(1), unit: '分' },
          { label: '财务健康得分', value: financialScore.toFixed(1), unit: '分' },
          { label: '信用状况得分', value: creditDimScore.toFixed(1), unit: '分' },
          { label: '行业风险得分', value: industryScore.toFixed(1), unit: '分' },
          { label: '担保覆盖月数', value: guaranteeCoverage.toFixed(1), unit: '月' },
          { label: '建议担保金额', value: suggestedGuarantee.toFixed(0), unit: '万元' },
          { label: '签约建议', value: decision, unit: '' },
        ],
        chartData: {
          type: 'gauge',
          title: '风险评分',
          data: [{ name: '风险评分', value: parseFloat(riskScore.toFixed(1)) }]
        }
      }
    }
  }
]
