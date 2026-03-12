import { Handle, Position } from "reactflow";

export default function SkillNode({ data }: any) {
  return (
    <div className="bg-purple-500 text-white rounded-lg px-4 py-3 w-40 text-center shadow-lg">

      <Handle type="target" position={Position.Left} />

      <div className="font-bold">{data.name}</div>
      <div className="text-xs">{data.category}</div>

    </div>
  );
}