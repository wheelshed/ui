import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@wheelshed/ui/collapsible";

export default function FileInfo({ zh = false } = {}) {
  return (
    <Collapsible className="max-w-60">
      <CollapsibleTrigger>{zh ? "文件详情" : "File information"}</CollapsibleTrigger>
      <CollapsiblePanel>
        <dl className="mt-3 grid grid-cols-2 gap-2 rounded-ws-sm bg-ws-surface p-3 tabular-nums">
          <dt>{zh ? "格式" : "Format"}</dt>
          <dd>SVG</dd>
          <dt>{zh ? "尺寸" : "Dimensions"}</dt>
          <dd>800 × 600</dd>
          <dt>{zh ? "大小" : "Size"}</dt>
          <dd>32 KB</dd>
        </dl>
      </CollapsiblePanel>
    </Collapsible>
  );
}
