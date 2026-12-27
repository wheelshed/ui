import { StatusDot } from "@wheelshed/ui/status-dot";

export default function StatusIndicators({ zh = false } = {}) {
  return (
    <div className="flex flex-wrap justify-center gap-5 text-sm">
      <span className="inline-flex items-center gap-2">
        <StatusDot status="active" />
        {zh ? "运行中" : "Running"}
      </span>
      <span className="inline-flex items-center gap-2">
        <StatusDot status="success" />
        {zh ? "已完成" : "Done"}
      </span>
      <span className="inline-flex items-center gap-2">
        <StatusDot status="danger" />
        {zh ? "失败" : "Failed"}
      </span>
    </div>
  );
}
