import { useState, useRef } from 'react'
import { Card, Table, InputNumber, Tag, Typography, Row, Col, Input, DatePicker, Button, message, Dropdown } from 'antd'
import { CheckCircle, XCircle, AlertCircle, FileSpreadsheet, RotateCcw, Download } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { Document, Packer, Paragraph, Table as DocxTable, TableRow, TableCell, TextRun, WidthType, AlignmentType, BorderStyle } from 'docx'
import { saveAs } from 'file-saver'
import './ScoringCard.css'

const { Title, Text } = Typography

const initialDimensions = [
  {
    key: '1',
    dimension: '区位条件',
    weight: 25,
    score: null,
    criteria: '10分:核心商圈/地铁上盖  7-9分:次核心/交通便利  4-6分:一般区位  1-3分:偏远'
  },
  {
    key: '2',
    dimension: '业主方资信',
    weight: 20,
    score: null,
    criteria: '10分:央企/国企/上市公司  7-9分:知名民企  4-6分:一般企业  1-3分:资信较差'
  },
  {
    key: '3',
    dimension: '合作条件',
    weight: 20,
    score: null,
    criteria: '10分:条件优厚(免租期长/分成低)  7-9分:条件良好  4-6分:一般  1-3分:苛刻'
  },
  {
    key: '4',
    dimension: '业态匹配度',
    weight: 15,
    score: null,
    criteria: '10分:高度匹配/刚需  7-9分:较匹配  4-6分:一般匹配  1-3分:不匹配'
  },
  {
    key: '5',
    dimension: '竞争格局',
    weight: 10,
    score: null,
    criteria: '10分:无直接竞品  7-9分:竞品较少  4-6分:竞争适中  1-3分:竞争激烈'
  },
  {
    key: '6',
    dimension: '退出机制',
    weight: 10,
    score: null,
    criteria: '10分:灵活退出/低成本  7-9分:退出条件合理  4-6分:退出受限  1-3分:难以退出'
  },
]

function ScoringCard() {
  const [dimensions, setDimensions] = useState(initialDimensions)
  const [projectName, setProjectName] = useState('')
  const [evaluator, setEvaluator] = useState('')
  const [evalDate, setEvalDate] = useState(null)
  const [exporting, setExporting] = useState(false)
  const contentRef = useRef(null)

  const handleScoreChange = (key, value) => {
    setDimensions(prev =>
      prev.map(item =>
        item.key === key ? { ...item, score: value } : item
      )
    )
  }

  const calculateWeightedScore = (score, weight) => {
    if (score === null || score === undefined) return null
    return (score * weight / 100).toFixed(2)
  }

  const totalScore = dimensions.reduce((sum, item) => {
    const weighted = calculateWeightedScore(item.score, item.weight)
    return sum + (weighted ? parseFloat(weighted) : 0)
  }, 0)

  const allScored = dimensions.every(item => item.score !== null && item.score !== undefined)

  const getRecommendation = () => {
    if (!allScored) return { type: 'warning', text: '请完成所有评分', icon: AlertCircle, color: '#faad14' }
    if (totalScore > 7) return { type: 'success', text: '建议跟进', icon: CheckCircle, color: '#52c41a' }
    return { type: 'error', text: '暂不跟进', icon: XCircle, color: '#ff4d4f' }
  }

  const recommendation = getRecommendation()
  const RecommendIcon = recommendation.icon

  const handleReset = () => {
    setDimensions(initialDimensions)
    setProjectName('')
    setEvaluator('')
    setEvalDate(null)
    message.success('已重置')
  }

  const getFileName = () => {
    const name = projectName || '项目判断模型'
    const date = evalDate ? evalDate.format('YYYY-MM-DD') : new Date().toISOString().split('T')[0]
    return `${name}_${date}`
  }

  const exportToPDF = async () => {
    if (!contentRef.current) return
    setExporting(true)
    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`${getFileName()}.pdf`)
      message.success('PDF导出成功')
    } catch (error) {
      message.error('导出失败，请重试')
      console.error(error)
    } finally {
      setExporting(false)
    }
  }

  const exportToWord = async () => {
    setExporting(true)
    try {
      const dateStr = evalDate ? evalDate.format('YYYY-MM-DD') : '-'

      const tableRows = [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '评估维度', bold: true })] })], width: { size: 15, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '权重', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 10, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '得分', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 10, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '加权得分', bold: true })], alignment: AlignmentType.CENTER })], width: { size: 15, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '评分标准说明', bold: true })] })], width: { size: 50, type: WidthType.PERCENTAGE } }),
          ],
        }),
      ]

      dimensions.forEach(item => {
        const weighted = calculateWeightedScore(item.score, item.weight)
        tableRows.push(
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph(item.dimension)] }),
              new TableCell({ children: [new Paragraph({ text: `${item.weight}%`, alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: item.score?.toString() || '-', alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: weighted || '-', alignment: AlignmentType.CENTER })] }),
              new TableCell({ children: [new Paragraph({ text: item.criteria, style: { font: { size: 18 } } })] }),
            ],
          })
        )
      })

      tableRows.push(
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '总分 (>7分建议跟进)', bold: true })] })] }),
            new TableCell({ children: [new Paragraph({ text: '100%', alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ text: '-', alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: allScored ? totalScore.toFixed(2) : '-', bold: true })], alignment: AlignmentType.CENTER })] }),
            new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: recommendation.text, bold: true })] })] }),
          ],
        })
      )

      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              children: [new TextRun({ text: '项目判断模型评估报告', bold: true, size: 36 })],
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
            new DocxTable({
              rows: tableRows,
              width: { size: 100, type: WidthType.PERCENTAGE },
            }),
            new Paragraph({ text: '', spacing: { after: 400 } }),
            new Paragraph({
              children: [new TextRun({ text: '【评分标准】', bold: true })],
            }),
            new Paragraph({
              children: [new TextRun({ text: '每项按1-10分评分：10分=优秀，7-9分=良好，4-6分=一般，1-3分=较差' })],
              spacing: { after: 200 },
            }),
            new Paragraph({
              children: [new TextRun({ text: '【判断标准】', bold: true })],
            }),
            new Paragraph({
              children: [new TextRun({ text: '总分 > 7分 → 建议跟进  |  总分 ≤ 7分 → 暂不跟进或需进一步评估' })],
            }),
          ],
        }],
      })

      const blob = await Packer.toBlob(doc)
      saveAs(blob, `${getFileName()}.docx`)
      message.success('Word导出成功')
    } catch (error) {
      message.error('导出失败，请重试')
      console.error(error)
    } finally {
      setExporting(false)
    }
  }

  const exportMenuItems = [
    { key: 'pdf', label: '导出为 PDF', onClick: exportToPDF },
    { key: 'word', label: '导出为 Word', onClick: exportToWord },
  ]

  const columns = [
    {
      title: '评估维度',
      dataIndex: 'dimension',
      key: 'dimension',
      width: 120,
      render: (text) => <Text className="scoring-dimension-name">{text}</Text>
    },
    {
      title: '权重',
      dataIndex: 'weight',
      key: 'weight',
      width: 80,
      align: 'center',
      render: (weight) => <Tag className="scoring-tag-blue">{weight}%</Tag>
    },
    {
      title: '得分 (1-10)',
      dataIndex: 'score',
      key: 'score',
      width: 120,
      align: 'center',
      render: (score, record) => (
        <InputNumber
          min={1}
          max={10}
          value={score}
          onChange={(value) => handleScoreChange(record.key, value)}
          style={{ width: 80 }}
          placeholder="1-10"
        />
      )
    },
    {
      title: '加权得分',
      key: 'weightedScore',
      width: 100,
      align: 'center',
      render: (_, record) => {
        const weighted = calculateWeightedScore(record.score, record.weight)
        return weighted ? (
          <Text className="scoring-weighted-score">{weighted}</Text>
        ) : (
          <Text className="text-muted">-</Text>
        )
      }
    },
    {
      title: '评分标准说明',
      dataIndex: 'criteria',
      key: 'criteria',
      render: (text) => (
        <Text className="scoring-criteria">{text}</Text>
      )
    },
  ]

  return (
    <div className="scoring-card-container">
      <div className="scoring-header">
        <div className="scoring-title-wrapper">
          <FileSpreadsheet size={28} className="scoring-icon" />
          <div>
            <Title level={3} className="scoring-main-title">项目判断模型</Title>
            <Text className="scoring-subtitle">商业项目前期评估工具包 - 项目筛选评分卡</Text>
          </div>
        </div>
        <Dropdown
          menu={{ items: exportMenuItems }}
          placement="bottomRight"
        >
          <Button className="scoring-button-primary" icon={<Download size={16} />} loading={exporting}>
            导出报告
          </Button>
        </Dropdown>
      </div>

      <div ref={contentRef}>
        <Card className="scoring-card" style={{ marginBottom: 24 }}>
          <Row gutter={24}>
            <Col span={8}>
              <Text className="scoring-input-label">项目名称</Text>
              <Input
                className="scoring-input"
                placeholder="请输入项目名称"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </Col>
            <Col span={8}>
              <Text className="scoring-input-label">评估日期</Text>
              <DatePicker
                style={{ width: '100%' }}
                placeholder="选择日期"
                value={evalDate}
                onChange={setEvalDate}
              />
            </Col>
            <Col span={8}>
              <Text className="scoring-input-label">评估人</Text>
              <Input
                className="scoring-input"
                placeholder="请输入评估人"
                value={evaluator}
                onChange={(e) => setEvaluator(e.target.value)}
              />
            </Col>
          </Row>
        </Card>

        <Card className="scoring-card scoring-table">
          <Table
            columns={columns}
            dataSource={dimensions}
            pagination={false}
            bordered
            summary={() => (
              <Table.Summary fixed>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0}>
                    <Text strong>总分 (&gt;7分建议跟进)</Text>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="center">
                    <Tag className="scoring-tag-gold">100%</Tag>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={2} align="center">
                    <Text className="text-muted">-</Text>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={3} align="center">
                    <Text strong style={{ fontSize: 18, color: recommendation.color }}>
                      {allScored ? totalScore.toFixed(2) : '-'}
                    </Text>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={4}>
                    <div className="scoring-recommendation">
                      <RecommendIcon size={20} color={recommendation.color} />
                      <Text strong style={{ color: recommendation.color }}>
                        {recommendation.text}
                      </Text>
                    </div>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            )}
          />

          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              className="scoring-button-secondary"
              icon={<RotateCcw size={16} />}
              onClick={handleReset}
            >
              重置评分
            </Button>
          </div>
        </Card>

        <Card className="scoring-card scoring-info-card">
          <Row gutter={48}>
            <Col span={12}>
              <Text className="scoring-info-title">评分标准</Text>
              <div className="scoring-info-text">
                每项按1-10分评分：10分=优秀，7-9分=良好，4-6分=一般，1-3分=较差
              </div>
            </Col>
            <Col span={12}>
              <Text className="scoring-info-title">判断标准</Text>
              <div className="scoring-info-text">
                总分 &gt; 7分 → 建议跟进 &nbsp;|&nbsp; 总分 ≤ 7分 → 暂不跟进或需进一步评估
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  )
}

export default ScoringCard
