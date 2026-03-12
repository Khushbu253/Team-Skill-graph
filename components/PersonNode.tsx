import { Handle, Position } from "reactflow";

export default function PersonNode({ data }: any) {
  return (
    <div className="bg-blue-500 text-white rounded-full px-4 py-3 w-40 text-center shadow-lg">
      
      <Handle type="source" position={Position.Right} />

      <div className="font-bold">{data.name}</div>
      <div className="text-xs">{data.role}</div>

    </div>
  );
}