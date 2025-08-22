import { useState } from "react";
import { useNodesState, useEdgesState,type Node,type Edge } from "reactflow";
import { Toaster } from "react-hot-toast";
import Canvas from "./components/Canvas";
import NodesPanel from "./components/NodesPanel";
import SettingsPanel from "./components/SettingsPanel";
import SaveChanges from "./components/SaveChanges";

function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node[]>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>([]);
  const [error,setError] = useState<string | null>(null);
  const [message,setMessage] = useState<string | null>(null);
  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
    <header className="relative flex justify-end items-center p-2 pr-20 bg-gray-100">
  {error && (
    <p className="absolute left-1/2 -translate-x-1/2 bg-red-200 text-black font-semibold py-2 px-4 rounded">
      {error}
    </p>
  )}
  {message && (
    <p className="absolute left-1/2 -translate-x-1/2 bg-green-200 text-black font-semibold py-2 px-4 rounded">
      {message}
    </p>
  )}
  <SaveChanges nodes={nodes} edges={edges} setError={setError} setMessage={setMessage} />
</header>

      {/* Main layout */}
      <main className="flex h-[calc(100vh-50px)]">
        <section className="flex-1 relative">
          <Canvas
            onNodeSelect={setSelectedNode}
            nodes={nodes}
            edges={edges}
            setNodes={setNodes}
            setEdges={setEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          />
        </section>
        {/* side panel */}
        <aside className=" border-2 border-gray-200 w-90 ">
          {!selectedNode? (
            <NodesPanel />
          ) : (
            <SettingsPanel node={selectedNode}  setNodes={setNodes}  setSelectedNode={setSelectedNode}/>
          )}
        </aside>
      </main>
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
