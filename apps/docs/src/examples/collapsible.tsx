import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@wheelshed/ui/collapsible";

export default function FileInfo() {
  return (
    <Collapsible className="max-w-60">
      <CollapsibleTrigger>文件详情</CollapsibleTrigger>
      <CollapsiblePanel>
        <dl className="mt-3 grid grid-cols-2 gap-2 rounded-ws-sm bg-ws-surface p-3 tabular-nums">
          <dt>格式</dt>
          <dd>SVG</dd>
          <dt>尺寸</dt>
          <dd>800 × 600</dd>
          <dt>大小</dt>
          <dd>32 KB</dd>
        </dl>
      </CollapsiblePanel>
    </Collapsible>
  );
}
