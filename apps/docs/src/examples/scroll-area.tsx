import { ScrollArea } from "@wheelshed/ui/scroll-area";

export default function FileList({ zh = false } = {}) {
  return (
    <ScrollArea className="h-44 w-full max-w-64 rounded-ws-md border border-ws-rule bg-ws-surface-raised">
      <ul className="divide-y divide-ws-rule px-3 text-sm" aria-label={zh ? "导出文件" : "Exports"}>
        {Array.from({ length: 24 }, (_, i) => (
          <li key={i} className="flex justify-between py-2.5">
            <span>Frame-{String(i + 1).padStart(2, "0")}.svg</span>
            <span className="text-ws-muted tabular-nums">{(i + 3) * 4} KB</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
