import { ReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Card, Typography } from 'antd'

const { Title } = Typography

// 简单的测试数据
const testNodes = [
  {
    id: '1',
    type: 'default',
    position: { x: 100, y: 100 },
    data: { label: '前策咨询' }
  },
  {
    id: '2',
    type: 'default',
    position: { x: 300, y: 100 },
    data: { label: '管理咨询' }
  },
  {
    id: '3',
    type: 'default',
    position: { x: 500, y: 100 },
    data: { label: '招商执行' }
  },
  {
    id: '4',
    type: 'default',
    position: { x: 700, y: 100 },
    data: { label: '委托运营' }
  },
]

const testEdges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e3-4', source: '3', target: '4' },
]

function PanoramaTest() {
  console.log('PanoramaTest rendering...')

  return (
    <div style={{ padding: 20 }}>
      <Title level={4}>业务全景图测试页面</Title>
      <Card>
        <div style={{ width: '100%', height: 400, border: '1px solid #ccc' }}>
          <ReactFlow
            nodes={testNodes}
            edges={testEdges}
            fitView
          />
        </div>
      </Card>
      <div style={{ marginTop: 20 }}>
        <p>如果看到上面的流程图，说明React Flow正常工作</p>
        <p>节点数量: {testNodes.length}</p>
        <p>边数量: {testEdges.length}</p>
      </div>
    </div>
  )
}

export default PanoramaTest
