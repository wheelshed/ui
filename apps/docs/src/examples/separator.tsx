import { Separator } from "@wheelshed/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-64 space-y-3 text-sm">
      <p className="font-medium">Wheel Shed UI</p>
      <Separator />
      <div className="flex h-4 items-center gap-3 text-ws-muted">
        <span>组件</span>
        <Separator orientation="vertical" />
        <span>示例</span>
      </div>
    </div>
  );
}
