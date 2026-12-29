import { Button } from "@wheelshed/ui/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";
import { ChevronDown, CodeXml, Eye, RotateCcw, Ruler } from "lucide-react";
import { type CSSProperties, useId, useState } from "react";
import { configure, controls, type Settings } from "../docs/controls";
import { projectPath } from "../docs/distribution";
import { exampleCode } from "../docs/examples";
import type { Locale } from "../docs/i18n";
import type { InstallOptions } from "../docs/install";
import { usage } from "../docs/usage";
import { CodeBlock } from "./code-block";
import { CopyButton } from "./copy";
import { ExampleControls } from "./example-controls";
import { LiveExample } from "./live-example";
import { Hint } from "./navigation";
import { PreviewRuler, usePreviewWidth } from "./preview-ruler";
import { ProjectDownload } from "./project-download";

function UsageSnippet({ jsx, locale }: { jsx: string; locale: Locale }) {
  const zh = locale === "zh";
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const lines = jsx.split("\n");
  const folded = lines.length > 3 && !expanded;
  const visible = folded ? lines.slice(0, 2).join("\n") : jsx;
  return (
    <div className="example-usage">
      <code id={id} data-folded={folded || undefined}>
        {visible.split(/("[^"]*"|[{]\w+[}]|<\/?\w+)/g).map((part, index) => {
          if (part.startsWith("<")) return <strong key={index}>{part}</strong>;
          if (part.startsWith('"') || part.startsWith("{")) return <b key={index}>{part}</b>;
          return part;
        })}
      </code>
      <div className="snippet-actions">
        {lines.length > 3 && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={
              expanded ? (zh ? "收起 JSX" : "Collapse JSX") : zh ? "展开 JSX" : "Expand JSX"
            }
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            <ChevronDown />
          </Button>
        )}
        <CopyButton
          key={jsx}
          locale={locale}
          text={jsx}
          label={zh ? "复制 JSX 片段" : "Copy JSX snippet"}
        />
      </div>
    </div>
  );
}

export function DemoFrame({
  id,
  source,
  locale,
  options,
  controlState,
}: {
  id: string;
  source: string;
  locale: Locale;
  options: InstallOptions;
  controlState?: [Settings, (next: Settings) => void];
}) {
  const [revision, setRevision] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const size = usePreviewWidth(id);
  const zh = locale === "zh";
  const measure = zh ? "调整预览宽度" : "Resize preview";
  const fields = controls[id] ?? [];
  const localState = useState<Settings>({});
  const [settings, setSettings] = controlState ?? localState;
  const original = exampleCode(source, options.local);
  const code = configure(original, fields, settings);
  const jsx = usage(id, settings, locale);
  const url = import.meta.env.BASE_URL + projectPath(id, locale, options.local);
  const reset = zh ? "重置示例" : "Reset example";
  return (
    <Tabs
      className="example"
      defaultValue="preview"
      data-example={id}
      onValueChange={(v) => setShowCode(v === "code")}
    >
      <div className="example-toolbar">
        <TabsList
          aria-label={zh ? "示例视图" : "Example view"}
          className="data-[orientation=horizontal]:border-b-0"
        >
          <TabsTab value="preview" className="h-11 gap-1.5 px-2 sm:px-3">
            <Eye className="size-3.5 hidden sm:block" />
            {zh ? "预览" : "Preview"}
          </TabsTab>
          <TabsTab value="code" className="h-11 gap-1.5 px-2 sm:px-3">
            <CodeXml className="size-3.5 hidden sm:block" />
            {zh ? "代码" : "Code"}
          </TabsTab>
        </TabsList>
        <div className="example-actions">
          {!showCode && size.available && (
            <Hint label={measure}>
              <Button
                ref={size.trigger}
                aria-label={measure}
                aria-pressed={size.active}
                size={size.active ? "sm" : "icon-sm"}
                variant="ghost"
                className="aria-pressed:bg-ws-surface"
                onClick={size.toggle}
              >
                <Ruler className="size-3.5" />
                {size.active && (
                  <span className="font-ws-mono text-xs tabular-nums">{size.value} px</span>
                )}
              </Button>
            </Hint>
          )}
          {showCode ? (
            <select
              className="h-7 rounded px-1 text-xs font-medium hover:text-ws-ink"
              value={options.local ? "local" : "package"}
              onChange={(e) => options.setMethod(e.target.value === "local" ? "cli" : "package")}
              aria-label={zh ? "导入方式" : "Import from"}
            >
              <option value="local">{zh ? "本地源码" : "Local files"}</option>
              <option value="package">{zh ? "整包" : "Package"}</option>
            </select>
          ) : (
            <Hint label={reset}>
              <Button
                aria-label={reset}
                size="icon-sm"
                variant="ghost"
                onClick={() => {
                  setRevision((r) => r + 1);
                  size.setWidth(null);
                  setSettings({});
                }}
              >
                <RotateCcw className="size-3.5" />
              </Button>
            </Hint>
          )}
          <ProjectDownload
            url={url}
            id={id}
            locale={locale}
            edited={original === code ? undefined : code}
          />
          <CopyButton
            key={code}
            locale={locale}
            text={code}
            showLabel
            compactLabel={zh ? "复制" : "Copy"}
            label={zh ? "复制示例代码" : "Copy example code"}
          />
        </div>
      </div>
      <TabsPanel value="preview" keepMounted className="example-stage border-t border-ws-rule pt-0">
        <div
          ref={size.ref}
          className="preview-viewport"
          data-measuring={size.active || undefined}
          style={
            size.active ? ({ "--preview-width": `${size.value}px` } as CSSProperties) : undefined
          }
        >
          {size.active && <PreviewRuler locale={locale} size={size} />}
          <div key="stage" className="demo-preview">
            <LiveExample
              key={`${revision}:${settings.defaultChecked}`}
              id={id}
              locale={locale}
              settings={settings}
            />
          </div>
        </div>
        {fields.length > 0 && (
          <ExampleControls
            fields={fields}
            values={settings}
            onChange={setSettings}
            locale={locale}
          />
        )}
        {jsx && !showCode && <UsageSnippet jsx={jsx} locale={locale} />}
      </TabsPanel>
      <TabsPanel value="code" className="min-w-0 overflow-hidden border-t border-ws-rule pt-0">
        <CodeBlock code={code} bare locale={locale} />
      </TabsPanel>
    </Tabs>
  );
}
