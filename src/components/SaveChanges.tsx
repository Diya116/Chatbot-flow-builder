import {type Node, type Edge } from "reactflow";
import { useCallback } from "react";

type SaveChangesProps = {
  nodes: Node[];
  edges: Edge[];
  setError: (msg: string | null) => void;
  setMessage: (msg: string | null) => void;
};

const SaveChanges = ({ nodes, edges, setError, setMessage }: SaveChangesProps) => {

    // clearMessage: Clears a message after a given delay (default 3 seconds)
  const clearMessage = useCallback((setter: (msg: string | null) => void, delay = 3000) => {
    setTimeout(() => setter(null), delay);
  }, []);

  // validateFlow: Checks if all nodes are connected before saving if nodes are more than one
  const validateFlow = useCallback((): boolean => {
    if (nodes.length <= 1) return true;

    for (const node of nodes) {
      // Check if node is connected as source or target in any edge
      const connected = edges.some(edge => edge.source === node.id || edge.target === node.id);
      if (!connected) {
        setError(`Cannot save flow`);
        clearMessage(setError);
        return false;
      }
    }

    return true;
  }, [nodes, edges, setError, clearMessage]);

  // handleSave: Triggered when user clicks "Save Changes" button
  const handleSave = () => {
    if (validateFlow()) {
      setMessage("Changes saved successfully");
      clearMessage(setMessage);
    }
  };

  return (
    <div>
      <button
        className="border border-blue-800 px-6 py-1 rounded-md font-semibold text-blue-800 cursor-pointer hover:bg-blue-800 hover:text-white transition-colors duration-300"
        onClick={handleSave}
      >
        Save Changes
      </button>
    </div>
  );
};

export default SaveChanges;

