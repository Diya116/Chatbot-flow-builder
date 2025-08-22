import { availableNodes } from "../config/availableNodes"; //list of available nodes
// NodesPanel: Displays draggable node types for the React Flow canvas
export default function NodesPanel() {
  // onDragStart: Triggered when user starts dragging a node from the panel
  // Sets the dataTransfer data so React Flow knows which node type is being dragged
  const onDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: string
  ) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };
  return (
    // Container for all available nodes
    <div className="p-4 flex flex-wrap gap-2">
      {availableNodes.map((node) => (
        <div
          draggable
          onDragStart={(e) => onDragStart(e, node.type)}
          className="p-2 bg-white cursor-grab w-40 h-20 border-1 border-blue-800 text-blue-800 flex flex-col justify-center items-center gap-2 rounded-md font-semibold"
        >
          <node.icon className="inline-block mr-2" />
          {node.label}
        </div>
      ))}
    </div>
  );
}
