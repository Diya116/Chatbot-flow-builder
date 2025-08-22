import { Handle, Position } from "reactflow";
import { MessageCircle } from "lucide-react";

export const TextNode = ({ data, selected }: { data: any; selected?: boolean }) => {
  return (
    <div
      className={`rounded-md shadow-xl shadow-gray-200 bg-white w-64 h-24 transition 
        ${selected ? "border-2 border-blue-500" : "border border-transparent hover:border-blue-400"}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-teal-100 px-3 py-2 rounded-md">
        <div className="flex items-center gap-2">
          <MessageCircle size={16} className="text-gray-600" />
          <span className="font-medium text-sm">Send Message</span>
        </div>
      </div>

      {/* Body */}
      <div className="px-3 py-2 text-sm text-gray-800">
         {/* Node content, fallback to "Enter text" if data.label is empty */}
        {data.label || "Enter text"}
      </div>

      {/* Handles */}
       {/* Target handle on the left - incoming connections */}
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-gray-500" />

      {/* Source handle on the right - outgoing connections */}
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-gray-500" />
    </div>
  );
};
