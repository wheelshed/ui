import { StatusDot } from "@wheelshed/ui/status-dot";

export default function StatusIndicators() {
  return (
    <div className="flex flex-wrap justify-center gap-5 text-sm">
      <span className="inline-flex items-center gap-2">
        <StatusDot status="active" />
        运行中
      </span>
      <span className="inline-flex items-center gap-2">
        <StatusDot status="success" />
        已完成
      </span>
      <span className="inline-flex items-center gap-2">
        <StatusDot status="danger" />
        失败
      </span>
    </div>
  );
}
