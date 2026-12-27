import { Kbd } from "@wheelshed/ui/kbd";

export default function Shortcut({ zh = false } = {}) {
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="me-2">{zh ? "打开搜索" : "Open search"}</span>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}
