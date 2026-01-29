import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Lightbulb,
  Settings,
  TrendingUp,
  Users,
  FileText,
  Wrench,
  Award,
  ChevronRight
} from 'lucide-react'
import '../styles/darkTheme.css'

/**
 * 深色主题示例组件
 * 展示统一配色方案的完整实现
 */
function DarkThemeExample() {
  const [activeNav, setActiveNav] = useState('phase1')

  // 导航菜单配置
  const navItems = [
    { id: 'phase1', label: '前策咨询', icon: Lightbulb, hasNew: false },
    { id: 'phase2', label: '管理咨询', icon: Settings, hasNew: false },
    { id: 'phase3', label: '招商执行', icon: TrendingUp, hasNew: true },
    { id: 'phase4', label: '委托运营', icon: Users, hasNew: false },
  ]

  // 四个阶段卡片配置
  const phases = [
    {
      id: 1,
      title: '前策咨询',
      subtitle: '帮客户"想清楚"',
      icon: <Lightbulb size={20} />,
      description: '区域市场分析、竞品调研、消费者画像研究、商圈能级评估',
      tags: [
        { label: '市场调研报告', type: 'delivery' },
        { label: 'SWOT分析', type: 'tools' },
        { label: '南京微纳园', type: 'cases' }
      ]
    },
    {
      id: 2,
      title: '管理咨询',
      subtitle: '帮客户"做对了"',
      icon: <Settings size={20} />,
      description: '组织架构设计、时间轴规划、预算编制、标准体系输出',
      tags: [
        { label: '业务全景计划', type: 'delivery' },
        { label: '16个核心附件', type: 'tools' },
        { label: '五华数字经济产业园', type: 'cases' }
      ]
    },
    {
      id: 3,
      title: '招商执行',
      subtitle: '帮客户"招来人"',
      icon: <TrendingUp size={20} />,
      description: '招商策略制定、品牌资源对接、招商执行、品牌落位',
      tags: [
        { label: '招商策略方案', type: 'delivery' },
        { label: '品牌库管理', type: 'tools' },
        { label: '合庆里100%招商率', type: 'cases' }
      ]
    },
    {
      id: 4,
      title: '委托运营',
      subtitle: '帮客户"持续赚"',
      icon: <Users size={20} />,
      description: '开业筹备、日常运营、营销推广、租赁管理、经营分析',
      tags: [
        { label: '运营周报/月报', type: 'delivery' },
        { label: '运营管理手册', type: 'tools' },
        { label: '浙里嘉善330万客流', type: 'cases' }
      ]
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      padding: '40px 24px'
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 48, textAlign: 'center' }}
        >
          <h1 className="gradient-text" style={{
            fontSize: 36,
            fontWeight: 800,
            marginBottom: 12,
            letterSpacing: '-0.02em'
          }}>
            城市空间运营管理系统
          </h1>
          <p style={{
            fontSize: 16,
            color: 'var(--text-secondary)',
            margin: 0
          }}>
            统一深色主题配色方案示例
          </p>
        </motion.div>

        {/* 导航按钮示例 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ marginBottom: 48 }}
        >
          <h3 style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 20,
            paddingLeft: 16,
            borderLeft: '4px solid var(--phase-2)',
          }}>
            导航按钮 - 三种状态
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 12
          }}>
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeNav === item.id

              return (
                <button
                  key={item.id}
                  className={`nav-button ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveNav(item.id)}
                >
                  <Icon className="icon" />
                  <span style={{ flex: 1, textAlign: 'left' }}>
                    {item.label}
                  </span>
                  {item.hasNew && <span className="badge-new">NEW</span>}
                  <ChevronRight size={16} style={{ opacity: 0.5 }} />
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* 阶段卡片示例 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: 48 }}
        >
          <h3 style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 20,
            paddingLeft: 16,
            borderLeft: '4px solid var(--phase-3)',
          }}>
            四个业务阶段卡片
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20
          }}>
            {phases.map((phase, index) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`phase-card phase-${phase.id}`}
              >
                <div className="phase-card-title">
                  <div className="phase-card-icon">
                    {phase.icon}
                  </div>
                  {phase.title}
                </div>
                <div className="phase-card-subtitle">{phase.subtitle}</div>
                <div className="phase-card-description">{phase.description}</div>

                {/* 标签 */}
                <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {phase.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`dark-tag tag-${tag.type}`}
                    >
                      {tag.type === 'delivery' && <FileText size={12} />}
                      {tag.type === 'tools' && <Wrench size={12} />}
                      {tag.type === 'cases' && <Award size={12} />}
                      {tag.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 标签示例 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ marginBottom: 48 }}
        >
          <h3 style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 20,
            paddingLeft: 16,
            borderLeft: '4px solid var(--phase-4)',
          }}>
            统一标签样式
          </h3>
          <div className="glass-container" style={{ padding: 24 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500 }}>
                交付物:
              </span>
              <span className="dark-tag tag-delivery">
                <FileText size={12} />
                项目定位报告
              </span>
              <span className="dark-tag tag-delivery">
                <FileText size={12} />
                财务测算模型
              </span>
              <span className="dark-tag tag-delivery">
                <FileText size={12} />
                业态规划建议
              </span>
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              alignItems: 'center',
              marginTop: 16,
              paddingTop: 16,
              borderTop: '1px solid var(--card-border)'
            }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500 }}>
                工具:
              </span>
              <span className="dark-tag tag-tools">
                <Wrench size={12} />
                SWOT分析模板
              </span>
              <span className="dark-tag tag-tools">
                <Wrench size={12} />
                投资回报测算
              </span>
              <span className="dark-tag tag-tools">
                <Wrench size={12} />
                风险判断矩阵
              </span>
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              alignItems: 'center',
              marginTop: 16,
              paddingTop: 16,
              borderTop: '1px solid var(--card-border)'
            }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500 }}>
                案例:
              </span>
              <span className="dark-tag tag-cases">
                <Award size={12} />
                浙里嘉善
              </span>
              <span className="dark-tag tag-cases">
                <Award size={12} />
                虹桥公园
              </span>
              <span className="dark-tag tag-cases">
                <Award size={12} />
                合庆里
              </span>
            </div>
          </div>
        </motion.div>

        {/* 通用卡片示例 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h3 style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 20,
            paddingLeft: 16,
            borderLeft: '4px solid var(--tag-delivery)',
          }}>
            通用深色卡片
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20
          }}>
            <div className="dark-card">
              <div className="dark-card-title">前策咨询服务</div>
              <div className="dark-card-description">
                提供市场调研、项目定位、可行性研究等专业咨询服务，帮助客户从战略层面理清项目方向。
              </div>
              <button style={{
                marginTop: 16,
                padding: '10px 20px',
                background: 'var(--btn-active-bg)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}>
                了解更多
              </button>
            </div>

            <div className="dark-card">
              <div className="dark-card-title">管理咨询服务</div>
              <div className="dark-card-description">
                输出业务全景计划，涵盖组织架构、时间轴、预算及16个核心附件模板，确保项目高质量建成。
              </div>
              <button style={{
                marginTop: 16,
                padding: '10px 20px',
                background: 'var(--btn-active-bg)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}>
                了解更多
              </button>
            </div>

            <div className="dark-card">
              <div className="dark-card-title">招商执行服务</div>
              <div className="dark-card-description">
                从招商策划到品牌落位，提供全流程招商服务，确保项目按时开业，达成招商率目标。
              </div>
              <button style={{
                marginTop: 16,
                padding: '10px 20px',
                background: 'var(--btn-active-bg)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}>
                了解更多
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default DarkThemeExample
