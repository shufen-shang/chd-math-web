// js/graph.js
var chart = echarts.init(document.getElementById('graph'));

var rawData = {
  name: '数学分析',
  children: [
    { name: '第一章 极限与连续', children: [
      { name: '函数', children: [{ name: '函数定义', isLeaf: true, link: 'pages/demo.html?id=func' }] },
      { name: '极限', children: [{ name: '极限性质', isLeaf: true, link: 'pages/demo.html?id=limit' }] }
    ]},
    { name: '第二章 微分学', children: [
      { name: '导数', children: [{ name: '求导法则', isLeaf: true, link: 'pages/demo.html?id=deriv' }] },
      { name: '中值定理', children: [{ name: '罗尔定理', isLeaf: true, link: 'pages/demo.html?id=roll' }] }
    ]}
  ]
};

var nodes = [], links = [];
function traverse(node, parent) {
  nodes.push({ 
    id: node.name, 
    name: node.name, 
    category: parent ? (parent === '数学分析' ? 1 : 2) : 0, 
    link: node.link,
    collapsed: false
  });
  if (parent) links.push({ source: parent, target: node.name });
  if (node.children) node.children.forEach(c => traverse(c, node.name));
}

traverse(rawData, null);

var option = {
  tooltip: { trigger: 'item', formatter: '{b}' },
  legend: { data: ['中心','章节','小节/知识点'], top: 10 },
  series: [{
    type: 'graph',
    layout: 'force',
    data: nodes,
    links: links,
    categories: [{name:'中心'}, {name:'章节'}, {name:'小节/知识点'}],
    roam: true,
    scaleLimit: { min: 0.5, max: 3 },
    draggable: true,
    force: { repulsion: 400, edgeLength: [100, 180], gravity: 0.08 },
    label: { show: true, position: 'right', fontSize: 12 },
    lineStyle: { color: 'source', curveness: 0.05 },
    emphasis: { focus: 'adjacency' }
  }]
};

chart.setOption(option);

document.getElementById('graph').addEventListener('wheel', function(e) {
  e.preventDefault(); 
}, { passive: false });

// 统一使用新标签页跳转网页
chart.on('click', function(params) {
  if (params.data.link) {
    window.open(params.data.link, '_blank'); // 改为新标签跳转
  } else {
    console.log('点击了节点：', params.name);
  }
});

window.addEventListener('resize', () => chart.resize());