import { useState, useRef } from 'react'
import { Download, FileText, RotateCcw, Cloud, Check } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { Document, Packer, Paragraph, Table as DocxTable, TableRow, TableCell, TextRun, WidthType, AlignmentType } from 'docx'
import { saveAs } from 'file-saver'
import { saveToServer } from '../utils/exportService'

const ProjectEvaluationScorecard = () => {
  const [scores, setScores] = useState({
    regional: 7,
    owner: 7,
    business: 7,
    cooperation: 7,
    competition: 7
  })
  const [projectName, setProjectName] = useState('')
  const [evaluator, setEvaluator] = useState('')
  const [evalDate, setEvalDate] = useState('')
  const [exporting, setExporting] = useState(false)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [saveStatus, setSaveStatus] = useState(null) // null | 'saving' | 'success' | 'error'
  const contentRef = useRef(null)

  const dimensions = [
    {
      id: 'regional',
      name: '区域综合条件',
      nameEn: 'Regional Conditions',
      weight: 30,
      description: '结合项目所在城市及片区的发展阶段、客群基础、商业成熟度及政策环境，对区域是否具备支撑商业运营的基本条件进行综合判断。'
    },
    {
      id: 'owner',
      name: '业主方资信',
      nameEn: 'Owner Credibility',
      weight: 20,
      description: '基于业主资金实力、决策机制、履约记录及合作稳定性，对其作为长期合作方的可靠性进行评估。'
    },
    {
      id: 'business',
      name: '商务匹配度',
      nameEn: 'Business Matching',
      weight: 20,
      description: '结合项目体量、业态类型及复杂程度，与我方现有能力、经验及战略方向的匹配程度进行判断。'
    },
    {
      id: 'cooperation',
      name: '合作条件',
      nameEn: 'Cooperation Terms',
      weight: 15,
      description: '从收费模式、投入强度、合同周期及退出机制等方面，对项目投入产出合理性进行综合评估。'
    },
    {
      id: 'competition',
      name: '竞争格局',
      nameEn: 'Competition Landscape',
      weight: 15,
      description: '结合区域内潜在或既有竞争对手情况，以及我方差异化优势，对项目推进的竞争可行性进行判断。'
    }
  ]

  const handleScoreChange = (id, value) => {
    setScores(prev => ({ ...prev, [id]: parseFloat(value) }))
  }

  const calculateWeightedScore = () => {
    return dimensions.reduce((total, dim) => {
      return total + (scores[dim.id] * dim.weight / 100)
    }, 0)
  }

  const totalScore = calculateWeightedScore()
  const recommendation = totalScore >= 7.0 ? '建议跟进' : '不进入深度阶段'
  const recommendationColor = totalScore >= 7.0 ? '#22c55e' : '#ef4444'

  const getScoreColor = (score) => {
    if (score >= 8) return '#22c55e'
    if (score >= 7) return '#eab308'
    if (score >= 5) return '#f97316'
    return '#ef4444'
  }

  const getBarWidth = (score) => `${score * 10}%`

  const getFileName = () => {
    const name = projectName || '项目前期评估'
    const date = evalDate || new Date().toISOString().split('T')[0]
    return `${name}_${date}`
  }

  const handleReset = () => {
    setScores({
      regional: 7,
      owner: 7,
      business: 7,
      cooperation: 7,
      competition: 7
    })
    setProjectName('')
    setEvaluator('')
    setEvalDate('')
  }

  const exportToPDF = async () => {
    if (!contentRef.current) return
    setExporting(true)
    setShowExportMenu(false)
    setSaveStatus('saving')
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#0f172a'
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)

      const fileName = `${getFileName()}.pdf`
      const pdfBlob = pdf.output('blob')

      // 本地下载
      saveAs(pdfBlob, fileName)

      // 保存到服务器
      try {
        await saveToServer({
          blob: pdfBlob,
          fileName,
          fileType: 'pdf',
          projectName,
          evaluator,
          evalDate,
          modelType: 'evaluation',
          metadata: {
            totalScore: totalScore.toFixed(2),
            recommendation,
            scores
          }
        })
        setSaveStatus('success')
        setTimeout(() => setSaveStatus(null), 3000)
      } catch (serverError) {
        console.warn('保存到服务器失败，文件已本地下载:', serverError)
        setSaveStatus('error')
        setTimeout(() => setSaveStatus(null), 3000)
      }
    } catch (error) {
      console.error('PDF导出失败:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus(null), 3000)
    } finally {
      setExporting(false)
    }
  }

  const exportToWord = async () => {
    setExporting(true)
    setShowExportMenu(false)
    try {
      const dateStr = evalDate || new Date().toISOString().split('T')[0]

      const tableRows = [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '评估维度', bold: true })] })], width: { size: 20, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '权重', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 10, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '得分', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 10, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '加权得分', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 15, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '维度说明', bold: true })] })], width: { size: 45, type: WidthType.PERCENTAGE } }),
          ],
        }),
      ]

      dimensions.forEach(dim => {
        const weighted = (scores[dim.id] * dim.weight / 100).toFixed(2)
        tableRows.push(
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph(dim.name)] }),
              new TableCell({ children: [new Paragraph({ text: `${dim.weight}%`, alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: scores[dim.id].toFixed(1), alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: weighted, alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: dim.description })] }),
            ],
          })
        )
      })

      tableRows.push(
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '综合评分', bold: true })] })] }),
            new TableCell({ children: [new Paragraph({ text: '100%', alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ text: '-', alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: totalScore.toFixed(2), bold: true })], alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: recommendation, bold: true })] })] }),
          ],
        })
      )

      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              children: [new TextRun({ text: '项目前期评估评分卡', bold: true, size: 36 })],
              alignment: AlignmentType.CENTER,
              spacing: { after: 400 },
            }),
            new Paragraph({
              children: [new TextRun({ text: `项目名称：${projectName || '-'}`, size: 24 })],
              spacing: { after: 200 },
            }),
            new Paragraph({
              children: [new TextRun({ text: `评估日期：${dateStr}    评估人：${evaluator || '-'}`, size: 24 })],
              spacing: { after: 400 },
            }),
            new Paragraph({
              children: [new TextRun({ text: '【模型定位】', bold: true })],
              spacing: { after: 100 },
            }),
            new Paragraph({
              children: [new TextRun({ text: '前期评估模型以"是否值得继续投入资源"为核心判断目标，通过区域条件、业主资信、商务匹配度、合作条件及竞争格局五个关键维度，对项目进行结构化量化评估，并结合权重与评分结果形成明确的推进或止步建议。' })],
              spacing: { after: 400 },
            }),
            new DocxTable({
              rows: tableRows,
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),
            new Paragraph({ text: '', spacing: { after: 400 } }),
            new Paragraph({
              children: [new TextRun({ text: '【评分标准】', bold: true })],
            }),
            new Paragraph({
              children: [new TextRun({ text: '≥7.0 分：建议跟进  |  <7.0 分：不进入深度阶段' })],
            }),
          ],
        }],
      })

      const blob = await Packer.toBlob(doc)
      const fileName = `${getFileName()}.docx`

      // 本地下载
      saveAs(blob, fileName)

      // 保存到服务器
      try {
        await saveToServer({
          blob,
          fileName,
          fileType: 'docx',
          projectName,
          evaluator,
          evalDate,
          modelType: 'evaluation',
          metadata: {
            totalScore: totalScore.toFixed(2),
            recommendation,
            scores
          }
        })
        setSaveStatus('success')
        setTimeout(() => setSaveStatus(null), 3000)
      } catch (serverError) {
        console.warn('保存到服务器失败，文件已本地下载:', serverError)
        setSaveStatus('error')
        setTimeout(() => setSaveStatus(null), 3000)
      }
    } catch (error) {
      console.error('Word导出失败:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus(null), 3000)
    } finally {
      setExporting(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    background: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid rgba(71, 85, 105, 0.5)',
    borderRadius: 8,
    color: '#fff',
    fontSize: 14,
    outline: 'none',
    transition: 'all 0.3s'
  }

  const labelStyle = {
    display: 'block',
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 6,
    fontWeight: 500
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      padding: 32
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* 使用场景说明卡片 */}
        <div style={{
          padding: '16px 24px',
          marginBottom: 24,
          background: 'rgba(245, 158, 11, 0.08)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: 16
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Check size={20} color="#fff" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
                ✅ 前期评估 - 项目定性判断工具
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5 }}>
                <strong style={{ color: '#fff' }}>使用场景：</strong>
                快速评估项目可行性，通过五大维度打分判断是否值得深入推进
                <span style={{ marginLeft: 12, color: '#f59e0b' }}>💡 提示：评分≥7.0建议进入"测算模型"和"投资分析"阶段</span>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8
          }}>
            <h1 style={{
              fontSize: 28,
              fontWeight: 700,
              color: '#fff',
              margin: 0
            }}>
              项目前期评估评分卡
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                onClick={handleReset}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 16px',
                  background: 'rgba(71, 85, 105, 0.3)',
                  border: '1px solid rgba(71, 85, 105, 0.5)',
                  borderRadius: 8,
                  color: '#94a3b8',
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                <RotateCcw size={16} />
                重置
              </button>
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  disabled={exporting}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 16px',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: exporting ? 'not-allowed' : 'pointer',
                    opacity: exporting ? 0.7 : 1,
                    transition: 'all 0.3s'
                  }}
                >
                  {saveStatus === 'success' ? <Check size={16} /> : <Download size={16} />}
                  {exporting ? '导出中...' : saveStatus === 'success' ? '已保存' : '导出报告'}
                </button>
                {showExportMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 8,
                    background: '#1e293b',
                    border: '1px solid rgba(71, 85, 105, 0.5)',
                    borderRadius: 8,
                    overflow: 'hidden',
                    zIndex: 100,
                    minWidth: 150
                  }}>
                    <button
                      onClick={exportToPDF}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        width: '100%',
                        padding: '10px 16px',
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        fontSize: 14,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'rgba(245, 158, 11, 0.2)'}
                      onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    >
                      <FileText size={16} color="#ef4444" />
                      导出为 PDF
                    </button>
                    <button
                      onClick={exportToWord}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        width: '100%',
                        padding: '10px 16px',
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        fontSize: 14,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'rgba(245, 158, 11, 0.2)'}
                      onMouseLeave={(e) => e.target.style.background = 'transparent'}
                    >
                      <FileText size={16} color="#3b82f6" />
                      导出为 Word
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div style={{
            height: 4,
            background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 50%, transparent 100%)',
            borderRadius: 2
          }} />
        </div>

        <div ref={contentRef}>
          {/* Project Info */}
          <div style={{
            background: 'rgba(30, 41, 59, 0.5)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(71, 85, 105, 0.5)',
            borderRadius: 16,
            padding: 24,
            marginBottom: 24
          }}>
            <h2 style={{
              color: '#f59e0b',
              fontWeight: 600,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 16
            }}>
              <span style={{
                width: 4,
                height: 20,
                background: '#f59e0b',
                borderRadius: 2
              }} />
              项目信息
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20
            }}>
              <div>
                <label style={labelStyle}>项目名称</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="请输入项目名称"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f59e0b'
                    e.target.style.boxShadow = '0 0 0 2px rgba(245, 158, 11, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(71, 85, 105, 0.5)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>
              <div>
                <label style={labelStyle}>评估日期</label>
                <input
                  type="date"
                  value={evalDate}
                  onChange={(e) => setEvalDate(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f59e0b'
                    e.target.style.boxShadow = '0 0 0 2px rgba(245, 158, 11, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(71, 85, 105, 0.5)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>
              <div>
                <label style={labelStyle}>评估人</label>
                <input
                  type="text"
                  value={evaluator}
                  onChange={(e) => setEvaluator(e.target.value)}
                  placeholder="请输入评估人"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f59e0b'
                    e.target.style.boxShadow = '0 0 0 2px rgba(245, 158, 11, 0.2)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(71, 85, 105, 0.5)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Model Description */}
          <div style={{
            background: 'rgba(30, 41, 59, 0.5)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(71, 85, 105, 0.5)',
            borderRadius: 16,
            padding: 24,
            marginBottom: 32
          }}>
            <h2 style={{
              color: '#f59e0b',
              fontWeight: 600,
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 16
            }}>
              <span style={{
                width: 4,
                height: 20,
                background: '#f59e0b',
                borderRadius: 2
              }} />
              模型定位
            </h2>
            <p style={{
              color: '#cbd5e1',
              fontSize: 14,
              lineHeight: 1.6,
              margin: 0
            }}>
              前期评估模型以"是否值得继续投入资源"为核心判断目标，通过区域条件、业主资信、商务匹配度、合作条件及竞争格局五个关键维度，对项目进行结构化量化评估，并结合权重与评分结果形成明确的推进或止步建议。
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: 32
          }}>
            {/* Scoring Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {dimensions.map((dim) => (
                <div
                  key={dim.id}
                  style={{
                    background: 'rgba(30, 41, 59, 0.5)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(71, 85, 105, 0.5)',
                    borderRadius: 12,
                    padding: 20,
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: 12
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        marginBottom: 4
                      }}>
                        <h3 style={{
                          color: '#fff',
                          fontWeight: 600,
                          fontSize: 18,
                          margin: 0
                        }}>
                          {dim.name}
                        </h3>
                        <span style={{
                          fontSize: 12,
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: 1
                        }}>
                          {dim.nameEn}
                        </span>
                      </div>
                      <p style={{
                        color: '#94a3b8',
                        fontSize: 12,
                        lineHeight: 1.5,
                        margin: 0,
                        paddingRight: 16
                      }}>
                        {dim.description}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginLeft: 16
                    }}>
                      <span style={{
                        padding: '4px 12px',
                        background: 'rgba(245, 158, 11, 0.2)',
                        color: '#f59e0b',
                        borderRadius: 16,
                        fontSize: 14,
                        fontWeight: 600
                      }}>
                        权重 {dim.weight}%
                      </span>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16
                  }}>
                    <div style={{
                      flex: 1,
                      height: 12,
                      background: '#334155',
                      borderRadius: 6,
                      overflow: 'hidden'
                    }}>
                      <div
                        style={{
                          height: '100%',
                          borderRadius: 6,
                          transition: 'all 0.5s ease-out',
                          width: getBarWidth(scores[dim.id]),
                          backgroundColor: getScoreColor(scores[dim.id])
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.5"
                      value={scores[dim.id]}
                      onChange={(e) => handleScoreChange(dim.id, e.target.value)}
                      style={{
                        width: 120,
                        accentColor: '#f59e0b'
                      }}
                    />
                    <div
                      style={{
                        width: 60,
                        textAlign: 'center',
                        padding: '8px 0',
                        borderRadius: 8,
                        fontWeight: 700,
                        fontSize: 20,
                        color: getScoreColor(scores[dim.id])
                      }}
                    >
                      {scores[dim.id].toFixed(1)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Result Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Total Score Card */}
              <div style={{
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                border: '1px solid rgba(71, 85, 105, 0.5)',
                borderRadius: 16,
                padding: 24,
                textAlign: 'center'
              }}>
                <h3 style={{
                  color: '#94a3b8',
                  fontSize: 14,
                  marginBottom: 16,
                  textTransform: 'uppercase',
                  letterSpacing: 1
                }}>
                  综合评分 Total Score
                </h3>
                <div style={{
                  position: 'relative',
                  width: 160,
                  height: 160,
                  margin: '0 auto 16px'
                }}>
                  <svg
                    width="160"
                    height="160"
                    style={{ transform: 'rotate(-90deg)' }}
                  >
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="12"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke={recommendationColor}
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${totalScore * 44} 440`}
                      style={{ transition: 'all 0.7s ease-out' }}
                    />
                  </svg>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span
                      style={{
                        fontSize: 36,
                        fontWeight: 700,
                        color: recommendationColor
                      }}
                    >
                      {totalScore.toFixed(2)}
                    </span>
                    <span style={{
                      color: '#64748b',
                      fontSize: 12
                    }}>
                      /10.00
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 16px',
                    borderRadius: 20,
                    fontSize: 14,
                    fontWeight: 600,
                    backgroundColor: `${recommendationColor}20`,
                    color: recommendationColor
                  }}
                >
                  <span style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: recommendationColor
                  }} />
                  {recommendation}
                </div>
              </div>

              {/* Score Breakdown */}
              <div style={{
                background: 'rgba(30, 41, 59, 0.5)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(71, 85, 105, 0.5)',
                borderRadius: 16,
                padding: 24
              }}>
                <h3 style={{
                  color: '#94a3b8',
                  fontSize: 14,
                  marginBottom: 16,
                  textTransform: 'uppercase',
                  letterSpacing: 1
                }}>
                  得分明细
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {dimensions.map((dim) => (
                    <div
                      key={dim.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: 14
                      }}
                    >
                      <span style={{ color: '#94a3b8' }}>{dim.name}</span>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}>
                        <span style={{ color: '#64748b' }}>
                          {scores[dim.id]} × {dim.weight}%
                        </span>
                        <span style={{
                          color: '#fff',
                          fontWeight: 600,
                          width: 48,
                          textAlign: 'right'
                        }}>
                          {(scores[dim.id] * dim.weight / 100).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div style={{
                    borderTop: '1px solid rgba(71, 85, 105, 0.5)',
                    paddingTop: 12,
                    marginTop: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <span style={{
                      color: '#fff',
                      fontWeight: 600
                    }}>
                      合计
                    </span>
                    <span style={{
                      color: '#f59e0b',
                      fontWeight: 700,
                      fontSize: 18
                    }}>
                      {totalScore.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div style={{
                background: 'rgba(30, 41, 59, 0.5)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(71, 85, 105, 0.5)',
                borderRadius: 16,
                padding: 24
              }}>
                <h3 style={{
                  color: '#94a3b8',
                  fontSize: 14,
                  marginBottom: 16,
                  textTransform: 'uppercase',
                  letterSpacing: 1
                }}>
                  评分标准
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: 14
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12
                  }}>
                    <span style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: '#22c55e'
                    }} />
                    <span style={{ color: '#cbd5e1' }}>≥7.0 分：建议跟进</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12
                  }}>
                    <span style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: '#ef4444'
                    }} />
                    <span style={{ color: '#cbd5e1' }}>&lt;7.0 分：不进入深度阶段</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="gridTemplateColumns: 2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

export default ProjectEvaluationScorecard
