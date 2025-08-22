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
      const position = { x: event.clientX - 100, y: event.clientY - 50 };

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

  return (
    <ReactFlow
      style={{ width: "100%", height: "100vh" }}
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
