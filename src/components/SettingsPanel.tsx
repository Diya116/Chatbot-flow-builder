import { useCallback } from "react";
import { SettingPanels } from "../settings";
import type { Node } from "reactflow";

type SettingsPanelProps = {
  node: Node;
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setSelectedNode: React.Dispatch<React.SetStateAction<Node | null>>;
};

// SettingsPanel: Displays settings for the selected node (it changes based on the node type)
const SettingsPanel = ({
  node,
  setNodes,
  setSelectedNode,
}: SettingsPanelProps) => {
  if (!node || !node.type) return null;
  const Panel = SettingPanels[node.type];
  if (!Panel)
    return (
      <p className="p-4 text-gray-400">
        No settings available for this node type.
      </p>
    );

  // Handle changes to node data fields
  const handleChange = useCallback(
    (field: string, value: any) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === node.id ? { ...n, data: { ...n.data, [field]: value } } : n
        )
      );

      // Sync selectedNode 
      setSelectedNode((prev) =>
        prev && prev.id === node.id
          ? { ...prev, data: { ...prev.data, [field]: value } }
          : prev
      );
    },
    [node.id, setNodes, setSelectedNode]
  );

  return <Panel node={node} onChange={handleChange} />;
};

export default SettingsPanel;
