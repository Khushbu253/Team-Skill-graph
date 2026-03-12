import dagre from "dagre";

const g = new dagre.graphlib.Graph();
g.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 200;
const nodeHeight = 80;

export function getLayoutedElements(nodes: any[], edges: any[]) {

g.setGraph({ rankdir: "LR" });

nodes.forEach((node) => {
g.setNode(node.id, { width: nodeWidth, height: nodeHeight });
});

edges.forEach((edge) => {
g.setEdge(edge.source, edge.target);
});

dagre.layout(g);

const layoutedNodes = nodes.map((node) => {
const nodeWithPosition = g.node(node.id);

return {
...node,
position: {
x: nodeWithPosition.x,
y: nodeWithPosition.y
}
};
});

return { nodes: layoutedNodes, edges };
}