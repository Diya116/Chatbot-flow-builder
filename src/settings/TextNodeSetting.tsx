import { ArrowLeft } from "lucide-react";
import type { Node } from "reactflow";

type TextNodeSettingProps = {
  node: Node;
  onChange: (field: string, value: any) => void;
};
// TextNodeSetting: Panel component to edit properties of a TextNode
const TextNodeSetting = ({ node, onChange }: TextNodeSettingProps) => {
  if (!node) return null;
  return (
    <div>
      {/* Header */}
      <div className="relative text-gray-500 text-lg flex items-center border-b border-gray-300 py-3">
        <ArrowLeft className="h-5 w-5" />
        <h3 className="absolute left-1/2 -translate-x-1/2 font-semibold mb-2 py-1 text-center">
          Message
        </h3>
      </div>

      {/* Body */}
      <div className="pt-4 px-3 border-b border-gray-300 pb-4">
        <p className="text-gray-400 pb-3">Text</p>
        <textarea
          value={node.data.label || ""}
          className="w-full p-2 border rounded border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          onChange={(e) => onChange("label", e.target.value)}
        />
      </div>
    </div>
  );
};

export default TextNodeSetting;
