import { useCallback } from "react";
import toast from "react-hot-toast";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MarkerType,
} from "reactflow";
import type {
  Node,
  Edge,
  Connection,
  OnNodesChange,
  OnEdgesChange,
} from "reactflow";
import "reactflow/dist/style.css";
import { nodeTypes } from "../nodes/index";
import { nodeConfig } from "../config/nodeConfig";

type CanvasProps = {
  onNodeSelect: (node: Node | null) => void;
  nodes: Node[];
  edges: Edge[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
};

export default function Canvas({
  onNodeSelect,
  nodes,
  edges,
  setNodes,
  setEdges,
  onNodesChange,
  onEdgesChange,
}: CanvasProps) {
  //onDrop:Handles dropping of new node inside reactflow canvas

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      // Get the type of node being dropped (stored in drag data)
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;
      //moving node slightly up and left so mouse is pointing at center of node
      // const position = { x: event.clientX - 100, y: event.clientY - 50 };
  const reactFlowBounds = (event.target as HTMLDivElement).getBoundingClientRect();

    // Calculate position relative to canvas
    const position = {
      x: event.clientX - reactFlowBounds.left - 50, // 50 = half of node width
      y: event.clientY - reactFlowBounds.top - 25,  // 25 = half of node height
    };
      setNodes((nds) => {
        // Get configuration for this node type like default data etc..(so we can manage different type of node creation)
        const config = nodeConfig[type];
        const newNode: Node = {
          id: `${Date.now()}`, //unique id
          type, //node type
          position, //position on canvas
          data: { ...config.defaultData }, //initial data for the node
        };
        return nds.concat(newNode); //updated nodes array
      });
    },
    [setNodes]
  );

  //onDragOver:Handles dragging over the reactflow canvas
  //useCallback used because of stable reference under renders
  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  //onConnect:Handles connecting two nodes with edge
  const onConnect = useCallback(
    (params: Edge | Connection) =>
      setEdges((eds) => {
        // Check if the source node already has an outgoing edge(source node can only have one edge originating from a source handle)
        const hasOutgoing = eds.some((e) => e.source === params.source);
        if (hasOutgoing) {
          // Block adding another edge from the same source
          toast.error("Can only have one edge originating from a source handle");
          return eds; // return existing edges unchanged
        }

        // Otherwise add the edge
        return addEdge(
          {
            ...params,
            type: "bezier",
            markerEnd: { type: MarkerType.ArrowClosed, color: "#555" }, // Arrow points to target
            style: { stroke: "#555" },
          },
          eds
        );
      }),
    [setEdges]
  );
// const onNodesChange: OnNodesChange = (changes) => {
//   setNodes((nds) =>
//     nds.map((node) => {
//       const change = changes.find((c) => c.id === node.id);
//       if (!change) return node;

//       let newNode = { ...node, ...change };

//       // Clamp positions
//       const canvasWidth = window.innerWidth; // or ReactFlow container width
//       const canvasHeight = window.innerHeight; // or ReactFlow container height
//       const nodeWidth = 128; // or dynamically from node style
//       const nodeHeight = 64;

//       newNode.position.x = Math.max(0, Math.min(newNode.position.x, canvasWidth - nodeWidth));
//       newNode.position.y = Math.max(0, Math.min(newNode.position.y, canvasHeight - nodeHeight));

//       return newNode;
//     })
//   );
// };

  return (
    <ReactFlow
      style={{ width: "100%", height: "100%" }}
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onNodeClick={(_, node) => onNodeSelect(node)}
      onPaneClick={() => onNodeSelect(null)}
    >
      <Background />
      <Controls showZoom />
    </ReactFlow>
  );
}
