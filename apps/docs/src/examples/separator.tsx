import { Separator } from "@wheelshed/ui/separator";

export default function SeparatorDemo({ zh = false } = {}) {
  return (
    <div className="w-full max-w-64 space-y-3 text-sm">
      <p className="font-medium">Wheel Shed UI</p>
      <Separator />
      <div className="flex h-4 items-center gap-3 text-ws-muted">
        <span>{zh ? "组件" : "Components"}</span>
        <Separator orientation="vertical" />
        <span>{zh ? "示例" : "Examples"}</span>
      </div>
    </div>
  );
}
