// 业务全景图节点和边数据
export const panoramaNodes = [
  // 阶段节点 - 统一蓝色系渐变
  {
    id: 'stage-1',
    type: 'stage',
    position: { x: 100, y: 50 },
    data: { label: '策划咨询', color: '#4A90E2', subtitle: '帮客户"想清楚"' }
  },
  {
    id: 'stage-2',
    type: 'stage',
    position: { x: 350, y: 50 },
    data: { label: '管理咨询', color: '#357ABD', subtitle: '帮客户"做对了"' }
  },
  {
    id: 'stage-3',
    type: 'stage',
    position: { x: 600, y: 50 },
    data: { label: '招商管理', color: '#2C5F96', subtitle: '帮客户"招来人"' }
  },
  {
    id: 'stage-4',
    type: 'stage',
    position: { x: 850, y: 50 },
    data: { label: '委托经营', color: '#1E4470', subtitle: '帮客户"持续赚"' }
  },

  // ========== 策划咨询阶段任务 ==========
  {
    id: 'task-1-1',
    type: 'task',
    position: { x: 50, y: 150 },
    data: {
      label: '市场调研',
      description: '区域市场分析、竞品调研、消费者画像研究、商圈能级评估',
      deliverables: ['市场调研报告', '竞品分析表', '消费者画像'],
      tools: ['SWOT分析模板', '市场调研问卷', '竞品评估表'],
      cases: ['南京微纳园', '沈阳兴华街', '东安湖公园'],
      relatedKb: ['kb-011', 'kb-013']
    }
  },
  {
    id: 'task-1-2',
    type: 'task',
    position: { x: 50, y: 270 },
    data: {
      label: '项目定位',
      description: '商业定位策划、功能组合设计、目标客群分析、差异化定位',
      deliverables: ['项目定位报告', '商业模式设计', '业态规划建议'],
      tools: ['定位报告模板', '业态配比表', '客群画像模板'],
      cases: ['虹桥公园', '驿马河公园', '咸阳湖'],
      relatedKb: ['kb-011'],
      relatedModel: ['model-001']
    }
  },
  {
    id: 'task-1-3',
    type: 'task',
    position: { x: 50, y: 390 },
    data: {
      label: '可行性研究',
      description: '财务测算、投资回报分析、风险评估、开发运营计划',
      deliverables: ['可行性研究报告', '财务测算模型Excel', '风险评估报告'],
      tools: ['投资回报测算模型', '风险判断矩阵', '现金流预测表'],
      cases: ['南京微纳园', '浙里嘉善'],
      relatedKb: ['kb-011', 'kb-014'],
      relatedModel: ['model-001', 'model-005']
    }
  },
  {
    id: 'task-1-4',
    type: 'task',
    position: { x: 50, y: 510 },
    data: {
      label: '规划布局',
      description: '空间规划建议、功能分区、动线设计、业态落位',
      deliverables: ['空间规划方案', '业态落位图', '动线设计图'],
      tools: ['规划设计标准', '业态落位模板', '动线优化指引'],
      cases: ['虹桥公园27个点位', '东安湖22个点位'],
      relatedKb: ['kb-003'],
      relatedModel: ['model-002']
    }
  },
  {
    id: 'task-1-5',
    type: 'task',
    position: { x: 50, y: 630 },
    data: {
      label: '方案输出',
      description: '整合所有研究成果，输出《项目整体定位与空间运营规划方案》',
      deliverables: ['项目整体定位方案（80-120页）', '汇报PPT', '财务测算模型'],
      tools: ['方案模板', '汇报PPT模板'],
      duration: '6-9周',
      relatedKb: ['kb-011']
    }
  },

  // ========== 管理咨询阶段任务 ==========
  {
    id: 'task-2-1',
    type: 'task',
    position: { x: 300, y: 150 },
    data: {
      label: '业务全景计划',
      description: '组织架构设计、时间轴规划、预算编制、标准体系输出',
      deliverables: ['业务全景计划（含16个附件）', '组织架构图', '时间轴计划', '预算表'],
      tools: ['16个核心附件模板', '组织架构模板', '时间轴模板', '预算模板'],
      attachments: [
        { name: '附件1-项目组织架构明细及上人计划模板', path: '/attachments/附件1-《项目组织架构明细及上人计划》模板.xlsx' },
        { name: '附件4-资管预算模板', path: '/attachments/附件4-资管预算模板.xlsx' }
      ],
      cases: ['五华数字经济产业园', '咸阳湖'],
      relatedKb: ['kb-012', 'kb-015'],
      relatedModel: ['model-006']
    }
  },
  {
    id: 'task-2-2',
    type: 'task',
    position: { x: 300, y: 270 },
    data: {
      label: '设计审核',
      description: '设计图纸审核、运营需求提资、功能前置需求输出',
      deliverables: ['设计审核报告', '运营需求提资清单', '设计优化建议'],
      tools: ['设计审核清单', '运营需求标准', '图纸审核模板'],
      attachments: [
        { name: '附件2-业态落位图模板', path: '/attachments/附件2-业态落位图模板.pdf' }
      ],
      cases: ['浙里嘉善外摆空间规制', '咸阳湖提资改造'],
      relatedKb: ['kb-016', 'kb-017']
    }
  },
  {
    id: 'task-2-3',
    type: 'task',
    position: { x: 300, y: 390 },
    data: {
      label: '施工巡检',
      description: '施工过程巡检、质量把控、问题跟踪闭环',
      deliverables: ['施工巡检报告', '问题清单', '整改跟踪表'],
      tools: ['巡检清单', '质量验收标准', '问题跟踪表'],
      cases: ['五华数字经济产业园'],
      relatedKb: ['kb-017', 'kb-018']
    }
  },
  {
    id: 'task-2-4',
    type: 'task',
    position: { x: 300, y: 510 },
    data: {
      label: '交付管理',
      description: '项目交付标准制定、交付验收、移交清单管理',
      deliverables: ['交付验收报告', '移交清单', '交付标准'],
      tools: ['交付验收清单', '移交标准', '验收模板'],
      relatedKb: ['kb-018', 'kb-019']
    }
  },
  {
    id: 'task-2-5',
    type: 'task',
    position: { x: 300, y: 630 },
    data: {
      label: '合作模式研究',
      description: '轻资产合作模式设计、合同框架搭建、风险边界界定',
      deliverables: ['合作模式方案', '合同框架', '风险边界清单'],
      tools: ['合作模式模板库', '合同模板', '风险评估表'],
      cases: ['浙里嘉善', '五华产业园'],
      relatedKb: ['kb-020'],
      relatedModel: ['model-007']
    }
  },

  // ========== 招商管理阶段任务 ==========
  {
    id: 'task-3-1',
    type: 'task',
    position: { x: 550, y: 150 },
    data: {
      label: '招商策划',
      description: '招商策略制定、招商政策设计、招商节奏规划、招商手册编制',
      deliverables: ['招商策略方案', '招商手册', '招商政策', '招商时间表'],
      tools: ['招商策略模板', '招商手册模板', '政策设计工具'],
      attachments: [
        { name: '附件11-招商自查报告', path: '/attachments/附件11-招商自查报告.docx' }
      ],
      cases: ['合庆里4个月100%招商率', '浙里嘉善50天开业'],
      relatedKb: ['kb-001', 'kb-021'],
      relatedModel: ['model-003', 'model-008']
    }
  },
  {
    id: 'task-3-2',
    type: 'task',
    position: { x: 550, y: 270 },
    data: {
      label: '品牌资源对接',
      description: '品牌库建立、资源机会池管理、意向品牌筛选评估',
      deliverables: ['品牌库', '资源机会池', '品牌评估报告'],
      tools: ['品牌库管理表', '品牌评估矩阵', '资源对接流程'],
      attachments: [
        { name: '附件10-租户基础信息表', path: '/attachments/附件10-租户基础信息表.xls' }
      ],
      cases: ['浙里嘉善50%首店率', '虹桥公园27个点位'],
      relatedKb: ['kb-022'],
      relatedModel: ['model-003']
    }
  },
  {
    id: 'task-3-3',
    type: 'task',
    position: { x: 550, y: 390 },
    data: {
      label: '招商管理',
      description: '品牌洽谈、条件协商、报价回价、报店流程、签约执行',
      deliverables: ['谈判记录', '报店请示（含6个附件）', '签约合同'],
      tools: ['谈判工具包', '报店请示模板', '合同模板库'],
      cases: ['东安湖22个点位', '犀浦体育公园98%招商率'],
      relatedKb: ['kb-001', 'kb-023'],
      relatedModel: ['model-002']
    }
  },
  {
    id: 'task-3-4',
    type: 'task',
    position: { x: 550, y: 510 },
    data: {
      label: '品牌落位',
      description: '业态落位优化、品牌组合调整、CAD图纸制作',
      deliverables: ['品牌落位图（CAD+PPT）', '业态组合表', '租金分解表'],
      tools: ['CAD制图标准', '落位优化工具', '租金测算表'],
      attachments: [
        { name: '附件2-业态落位图模板', path: '/attachments/附件2-业态落位图模板.pdf' },
        { name: '附件3-租金分解方案模板', path: '/attachments/附件3-租金分解方案模板.xls' }
      ],
      cases: ['合庆里28个新品牌', '咸阳湖半年12间'],
      relatedKb: ['kb-002', 'kb-003']
    }
  },
  {
    id: 'task-3-5',
    type: 'task',
    position: { x: 550, y: 630 },
    data: {
      label: '招商管理',
      description: '招商进度管理、品质把控、文档管理、招商周报月报',
      deliverables: ['招商周报/月报', '招商自查报告', '进度管理表'],
      tools: ['进度管理模板', '周报月报模板', '自查报告模板'],
      relatedKb: ['kb-002', 'kb-024']
    }
  },

  // ========== 委托经营阶段任务 ==========
  {
    id: 'task-4-1',
    type: 'task',
    position: { x: 800, y: 150 },
    data: {
      label: '开业筹备',
      description: '团队组建、租户装修管理、开业条件检查、开业活动策划',
      deliverables: ['开业筹备方案', '开业活动方案', '开业检查清单'],
      tools: ['开业筹备清单', '装修验收表', '开业条件检查表'],
      attachments: [
        { name: '附件7-租户开业倒排计划管控一览表', path: '/attachments/附件7-租户开业倒排计划管控一览表.xls' },
        { name: '附件13-开业营运条件联合检查', path: '/attachments/附件13-开业营运条件联合检查.xlsx' },
        { name: '附件14-租户发票准备检查确认表', path: '/attachments/附件14-租户发票准备检查确认表.xlsx' },
        { name: '附件15-商铺装修验收表', path: '/attachments/附件15-商铺装修验收表.xlsx' }
      ],
      cases: ['浙里嘉善50天开业', '合庆里开业'],
      relatedKb: ['kb-005', 'kb-006', 'kb-025']
    }
  },
  {
    id: 'task-4-2',
    type: 'task',
    position: { x: 800, y: 270 },
    data: {
      label: '日常运营',
      description: '租户关系管理、现场巡检、安全管理、设施设备维护',
      deliverables: ['运营周报/月报', '巡检记录', '问题处理记录'],
      tools: ['运营管理手册', '巡检清单', '应急预案'],
      attachments: [
        { name: '附件8-多经点位规划', path: '/attachments/附件8-多经点位规划.pptx' },
        { name: '附件9-多经点位规划表', path: '/attachments/附件9-多经点位规划表.xlsx' }
      ],
      cases: ['犀浦体育公园招商+物业一体化', '龙港图书馆'],
      relatedKb: ['kb-007', 'kb-008', 'kb-009']
    }
  },
  {
    id: 'task-4-3',
    type: 'task',
    position: { x: 800, y: 390 },
    data: {
      label: '营销推广',
      description: '年度营销计划、活动策划执行、品牌传播、IP打造',
      deliverables: ['年度营销计划', '活动方案', '传播效果报告'],
      tools: ['营销计划模板', '活动策划模板', '传播效果评估表'],
      attachments: [
        { name: '附件5-年度推广计划表（预算）', path: '/attachments/附件5-年度推广计划表（预算）.xlsx' },
        { name: '附件6-年度推广方案铺排计划书', path: '/attachments/附件6-年度推广方案铺排计划书.xlsx' },
        { name: '附件12-营销大纲及排期模板', path: '/attachments/附件12-营销大纲及排期模板.xlsx' },
        { name: '附件16-租户活动收集', path: '/attachments/附件16-租户活动收集.xlsx' }
      ],
      cases: ['虹桥公园1500万曝光', '科幻馆70场商业活动', '东安湖3000万人次'],
      relatedKb: ['kb-026', 'kb-027'],
      relatedModel: ['model-009']
    }
  },
  {
    id: 'task-4-4',
    type: 'task',
    position: { x: 800, y: 510 },
    data: {
      label: '租赁管理',
      description: '租约管理、租金收缴、租户退租、合同续签',
      deliverables: ['租金收缴台账', '租约管理表', '续约方案'],
      tools: ['租金管理系统', '租约管理模板', '续约评估表'],
      cases: ['虹桥公园200万租金', '犀浦体育公园800万租金'],
      relatedKb: ['kb-028'],
      relatedModel: ['model-010']
    }
  },
  {
    id: 'task-4-5',
    type: 'task',
    position: { x: 800, y: 630 },
    data: {
      label: '经营分析',
      description: '客流分析、销售分析、租金收缴、坪效分析、经营优化',
      deliverables: ['经营分析报告', '坪效分析表', '优化建议'],
      tools: ['经营分析模板', '数据看板', 'BI分析工具'],
      cases: ['浙里嘉善330万客流6600万销售', '东安湖6000万营业额', '深圳湾体育中心1300场赛事'],
      relatedKb: ['kb-004', 'kb-029'],
      relatedModel: ['model-004', 'model-011']
    }
  },
  {
    id: 'task-4-6',
    type: 'task',
    position: { x: 800, y: 750 },
    data: {
      label: '持续优化',
      description: '项目复盘总结、问题改进、标准迭代、能力沉淀',
      deliverables: ['年度总结报告', '优化方案', '案例复盘'],
      tools: ['复盘模板', '改进计划表', '经验萃取工具'],
      relatedKb: ['kb-030']
    }
  },
]

export const panoramaEdges = [
  // 阶段连接
  { id: 'e-stage-1-2', source: 'stage-1', target: 'stage-2', type: 'smoothstep', animated: true, style: { strokeWidth: 3, stroke: '#1890ff' } },
  { id: 'e-stage-2-3', source: 'stage-2', target: 'stage-3', type: 'smoothstep', animated: true, style: { strokeWidth: 3, stroke: '#722ed1' } },
  { id: 'e-stage-3-4', source: 'stage-3', target: 'stage-4', type: 'smoothstep', animated: true, style: { strokeWidth: 3, stroke: '#52c41a' } },

  // 前策咨询内部流程
  { id: 'e-1-1-2', source: 'task-1-1', target: 'task-1-2', type: 'smoothstep' },
  { id: 'e-1-2-3', source: 'task-1-2', target: 'task-1-3', type: 'smoothstep' },
  { id: 'e-1-3-4', source: 'task-1-3', target: 'task-1-4', type: 'smoothstep' },
  { id: 'e-1-4-5', source: 'task-1-4', target: 'task-1-5', type: 'smoothstep' },

  // 管理咨询内部流程
  { id: 'e-2-1-2', source: 'task-2-1', target: 'task-2-2', type: 'smoothstep' },
  { id: 'e-2-2-3', source: 'task-2-2', target: 'task-2-3', type: 'smoothstep' },
  { id: 'e-2-3-4', source: 'task-2-3', target: 'task-2-4', type: 'smoothstep' },
  { id: 'e-2-4-5', source: 'task-2-4', target: 'task-2-5', type: 'smoothstep' },

  // 招商执行内部流程
  { id: 'e-3-1-2', source: 'task-3-1', target: 'task-3-2', type: 'smoothstep' },
  { id: 'e-3-2-3', source: 'task-3-2', target: 'task-3-3', type: 'smoothstep' },
  { id: 'e-3-3-4', source: 'task-3-3', target: 'task-3-4', type: 'smoothstep' },
  { id: 'e-3-4-5', source: 'task-3-4', target: 'task-3-5', type: 'smoothstep' },

  // 委托运营内部流程
  { id: 'e-4-1-2', source: 'task-4-1', target: 'task-4-2', type: 'smoothstep' },
  { id: 'e-4-2-3', source: 'task-4-2', target: 'task-4-3', type: 'smoothstep' },
  { id: 'e-4-3-4', source: 'task-4-3', target: 'task-4-4', type: 'smoothstep' },
  { id: 'e-4-4-5', source: 'task-4-4', target: 'task-4-5', type: 'smoothstep' },
  { id: 'e-4-5-6', source: 'task-4-5', target: 'task-4-6', type: 'smoothstep' },

  // 跨阶段连接
  { id: 'e-1-5-2-1', source: 'task-1-5', target: 'task-2-1', type: 'smoothstep', style: { stroke: '#1890ff', strokeDasharray: '5,5' } },
  { id: 'e-2-5-3-1', source: 'task-2-5', target: 'task-3-1', type: 'smoothstep', style: { stroke: '#722ed1', strokeDasharray: '5,5' } },
  { id: 'e-3-5-4-1', source: 'task-3-5', target: 'task-4-1', type: 'smoothstep', style: { stroke: '#52c41a', strokeDasharray: '5,5' } },
]

// 全景计划模板清单（16个核心附件）
export const panoramaTemplates = [
  // 策划咨询工具
  { id: 't-01', name: '市场调研报告模板', category: '策划咨询', file: '策划-附件1', description: '区域市场分析、竞品调研模板' },
  { id: 't-02', name: '项目定位方案模板', category: '策划咨询', file: '策划-附件2', description: '商业定位、业态规划方案模板' },
  { id: 't-03', name: '财务测算模型', category: '策划咨询', file: '策划-附件3', description: 'Excel投资回报测算模型' },
  { id: 't-04', name: '业态落位图模板', category: '策划咨询', file: '策划-附件4', description: 'CAD业态规划图模板' },
  { id: 't-05', name: 'SWOT分析模板', category: '策划咨询', file: '策划-附件5', description: '项目优劣势分析工具' },

  // 管理咨询工具（16个核心附件）
  { id: 't-06', name: '项目组织架构明细及上人计划', category: '管理咨询', file: '管咨-附件1', description: '团队组织架构与人员配置' },
  { id: 't-07', name: '业务全景计划时间轴', category: '管理咨询', file: '管咨-附件2', description: '项目全周期时间节点规划' },
  { id: 't-08', name: '资管预算模板', category: '管理咨询', file: '管咨-附件3', description: '项目预算编制模板' },
  { id: 't-09', name: '设计审核清单', category: '管理咨询', file: '管咨-附件4', description: '设计图纸审核要点清单' },
  { id: 't-10', name: '运营需求提资清单', category: '管理咨询', file: '管咨-附件5', description: '运营功能前置需求清单' },
  { id: 't-11', name: '施工巡检报告模板', category: '管理咨询', file: '管咨-附件6', description: '施工过程巡检记录模板' },
  { id: 't-12', name: '交付验收清单', category: '管理咨询', file: '管咨-附件7', description: '项目交付验收标准清单' },
  { id: 't-13', name: '合作模式方案模板', category: '管理咨询', file: '管咨-附件8', description: '轻资产合作模式设计模板' },

  // 招商执行工具
  { id: 't-14', name: '招商策略方案模板', category: '招商管理', file: '招商-附件1', description: '招商策略、政策、节奏规划' },
  { id: 't-15', name: '招商手册模板', category: '招商管理', file: '招商-附件2', description: '项目招商手册标准模板' },
  { id: 't-16', name: '品牌库管理表', category: '招商管理', file: '招商-附件3', description: '品牌资源库管理工具' },
  { id: 't-17', name: '品牌评估矩阵', category: '招商管理', file: '招商-附件4', description: '品牌筛选评估工具' },
  { id: 't-18', name: '租金分解方案模板', category: '招商管理', file: '招商-附件5', description: '租金测算与分解模板' },
  { id: 't-19', name: '报店请示模板（含6个附件）', category: '招商管理', file: '招商-附件6', description: '报店请示标准模板及附件' },
  { id: 't-20', name: '招商合同模板库', category: '招商管理', file: '招商-附件7', description: '各类招商合同模板库' },
  { id: 't-21', name: '租户基础信息表', category: '招商管理', file: '招商-附件8', description: '租户信息登记表' },
  { id: 't-22', name: '招商周报/月报模板', category: '招商管理', file: '招商-附件9', description: '招商进度汇报模板' },
  { id: 't-23', name: '招商自查报告', category: '招商管理', file: '招商-附件10', description: '招商阶段性自查模板' },

  // 运营管理工具
  { id: 't-24', name: '开业筹备方案模板', category: '委托经营', file: '运营-附件1', description: '开业筹备全流程方案' },
  { id: 't-25', name: '租户开业倒排计划管控一览表', category: '委托经营', file: '运营-附件2', description: '租户开业进度管控表' },
  { id: 't-26', name: '开业营运条件联合检查', category: '委托经营', file: '运营-附件3', description: '开业条件检查清单' },
  { id: 't-27', name: '商铺装修验收表', category: '委托经营', file: '运营-附件4', description: '租户装修验收标准' },
  { id: 't-28', name: '租户发票准备检查确认表', category: '委托经营', file: '运营-附件5', description: '开业发票准备清单' },
  { id: 't-29', name: '年度推广计划表', category: '委托经营', file: '运营-附件6', description: '年度营销推广计划' },
  { id: 't-30', name: '年度推广方案铺排计划书', category: '委托经营', file: '运营-附件7', description: '营销活动排期计划' },
  { id: 't-31', name: '营销大纲及排期模板', category: '委托经营', file: '运营-附件8', description: '营销活动策划大纲' },
  { id: 't-32', name: '租户活动收集', category: '委托经营', file: '运营-附件9', description: '租户活动信息收集表' },
  { id: 't-33', name: '多经点位规划', category: '委托经营', file: '运营-附件10', description: '多种经营点位规划方案' },
  { id: 't-34', name: '多经点位规划表', category: '委托经营', file: '运营-附件11', description: '多经点位明细表' },
  { id: 't-35', name: '运营周报/月报模板', category: '委托经营', file: '运营-附件12', description: '日常运营汇报模板' },
  { id: 't-36', name: '租金收缴台账', category: '委托经营', file: '运营-附件13', description: '租金管理台账' },
  { id: 't-37', name: '经营分析报告模板', category: '委托经营', file: '运营-附件14', description: '经营数据分析报告模板' },
  { id: 't-38', name: '项目年度总结报告模板', category: '委托经营', file: '运营-附件15', description: '年度运营总结模板' },
]

// 标准体系文件清单
export const standardFiles = {
  '策划咨询标准': [
    '市场调研工作指引',
    '项目定位工作指引',
    '可行性研究工作指引',
    '财务测算标准',
    '业态规划标准',
  ],
  '管理咨询标准': [
    '业务全景计划编制指引',
    '组织架构设计标准',
    '设计审核工作指引',
    '运营需求提资标准',
    '施工巡检工作指引',
    '交付验收标准',
    '合作模式设计指引',
  ],
  '招商管理标准': [
    '招商策划工作指引',
    '品牌资源管理标准',
    '招商谈判工作指引',
    '报店流程标准',
    '合同审批标准',
    '招商进度管理标准',
  ],
  '日常运营标准': [
    '开业筹备工作指引',
    '租户拜访工作指引',
    '客户投诉处理工作指引',
    '客户报事工作指引',
    '物品管理工作指引',
    '证照办理工作指引',
    '空置单元管理工作指引',
  ],
  '工程管理标准': [
    '设施设备综合管理指引',
    '工程设备合规化管理工作指引',
    '计量器具管理工作指引',
    '设备机房管理工作指引',
    '工程维修管理工作指引',
    '供配电系统运行管理指引',
    '供配电系统维保管理指引',
    '电梯系统运行管理指引',
    '电梯系统维保管理指引',
    '消防系统运行管理指引',
    '消防系统维保管理指引',
  ],
  '客户服务标准': [
    '租户服务标准',
    '投诉处理标准',
    '满意度调查标准',
    '租户活动管理标准',
  ],
  '营销推广标准': [
    '年度营销计划编制指引',
    '活动策划工作指引',
    '品牌传播工作指引',
    'IP打造工作指引',
    '传播效果评估标准',
  ],
  '租赁管理标准': [
    '租约管理标准',
    '租金收缴管理标准',
    '退租管理流程',
    '续约管理标准',
  ],
  '经营分析标准': [
    '客流统计标准',
    '销售数据分析标准',
    '坪效分析标准',
    '经营优化工作指引',
  ],
  '安保管理标准': [
    '秩序维护工作指引',
    '消防安全管理指引',
    '应急预案管理指引',
  ],
  '环境管理标准': [
    '保洁服务管理指引',
    '绿化养护管理指引',
    '垃圾分类管理指引',
  ],
}

// 典型案例数据库
export const typicalCases = {
  '商业街区': [
    {
      name: '浙里嘉善',
      type: '商业街区',
      data: '50天开业，50%首店率，330万客流，6600万销售',
      services: ['策划咨询', '管理咨询', '招商管理', '委托经营'],
    },
    {
      name: '合庆里',
      type: '商业街区',
      data: '4个月招商率100%，28个新品牌，获政府100万资金',
      services: ['招商管理', '委托经营'],
    },
  ],
  '城市公园': [
    {
      name: '虹桥公园',
      type: '城市公园',
      data: '27个点位，200万租金，1500万曝光，深圳顶流',
      services: ['策划咨询', '招商管理', '委托经营'],
    },
    {
      name: '东安湖',
      type: '城市公园',
      data: '22个点位，3000万人次，6000万营业额',
      services: ['策划咨询', '招商管理', '委托经营'],
    },
    {
      name: '犀浦体育公园',
      type: '城市公园',
      data: '98%招商率，800万租金+370万物业，招商+物业一体化',
      services: ['招商管理', '委托经营'],
    },
    {
      name: '咸阳湖',
      type: '城市公园',
      data: '半年12间，提资改造',
      services: ['策划咨询', '管理咨询', '招商管理'],
    },
    {
      name: '驿马河公园',
      type: '城市公园',
      services: ['策划咨询'],
    },
  ],
  '公共场馆': [
    {
      name: '科幻馆',
      type: '公共场馆',
      data: '100万客流，70场商业活动，1000万营收',
      services: ['委托经营'],
    },
    {
      name: '龙港图书馆',
      type: '公共场馆',
      data: '18万人次，425场活动',
      services: ['委托经营'],
    },
    {
      name: '深圳湾体育中心',
      type: '公共场馆',
      data: '1300场赛事，1600场商演',
      services: ['委托经营'],
    },
  ],
  '产业园区': [
    {
      name: 'IC产业园',
      type: '产业园区',
      services: ['策划咨询'],
    },
    {
      name: '南京微纳园',
      type: '产业园区',
      services: ['策划咨询'],
    },
    {
      name: '五华数字经济产业园',
      type: '产业园区',
      services: ['管理咨询'],
    },
  ],
  '城市更新': [
    {
      name: '沈阳兴华街',
      type: '城市更新',
      services: ['策划咨询'],
    },
  ],
}
