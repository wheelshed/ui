import { Kbd } from "@wheelshed/ui/kbd";

export default function Shortcut() {
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="me-2">打开搜索</span>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
