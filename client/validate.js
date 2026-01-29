import { panoramaNodes as nodes, panoramaEdges as edges } from './src/data/panorama.js';

console.log('Total nodes:', nodes.length);
console.log('Total edges:', edges.length);

// 检查每个边的source和target是否存在对应的节点
const nodeIds = new Set(nodes.map(n => n.id));
console.log('Node IDs:', Array.from(nodeIds));

const invalidEdges = edges.filter(e => !nodeIds.has(e.source) || !nodeIds.has(e.target));

console.log('\nInvalid edges:', invalidEdges.length);
if (invalidEdges.length > 0) {
  invalidEdges.forEach(e => {
    console.log('  Edge:', e.id, ':', e.source, '->', e.target);
    if (!nodeIds.has(e.source)) console.log('    ❌ Missing source:', e.source);
    if (!nodeIds.has(e.target)) console.log('    ❌ Missing target:', e.target);
  });
}

// 检查节点是否有必需字段
console.log('\nChecking node structure...');
let hasIssues = false;
nodes.forEach((n, i) => {
  if (!n.id) { console.log('Node', i, 'missing id'); hasIssues = true; }
  if (!n.type) { console.log('Node', i, 'missing type'); hasIssues = true; }
  if (!n.position) { console.log('Node', i, 'missing position'); hasIssues = true; }
  if (!n.data) { console.log('Node', i, 'missing data'); hasIssues = true; }
});

if (!hasIssues) {
  console.log('✅ All nodes have required fields');
}

console.log('\nValidation complete!');
