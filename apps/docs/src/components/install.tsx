import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";
import { lazy, Suspense } from "react";
import type { Locale } from "../docs/i18n";
import { commands, cssImports, type InstallOptions, managers, methods } from "../docs/install";
import { guideHref } from "../docs/registry";
import { CodeBlock } from "./code-block";

const Manual = lazy(() => import("./manual"));

export function Install({
  locale,
  source,
  options,
  primary,
  inGuide = false,
  block = false,
}: {
  locale: Locale;
  source: string;
  options: InstallOptions;
  primary: string;
  inGuide?: boolean;
  block?: boolean;
}) {
  const zh = locale === "zh";
  const { manager, setManager, method, setMethod, add } = options;
  const info = commands(source, options, primary, block);
  const labels = {
    cli: "shadcn CLI",
    package: zh ? "整包" : "Package",
    manual: zh ? "手动" : "Manual",
  };
  return (
    <Tabs
      value={method}
      onValueChange={(value) => {
        if (value) setMethod(value as typeof method);
      }}
      className="install"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 border-b border-ws-rule">
        <TabsList
          aria-label={zh ? "安装方式" : "Installation method"}
          className="data-[orientation=horizontal]:border-b-0"
        >
          {methods.map((id) => (
            <TabsTab key={id} value={id} className="px-2 sm:px-3">
              {labels[id]}
            </TabsTab>
          ))}
        </TabsList>
        <select
          className="h-8 rounded px-1 text-sm font-medium text-ws-muted hover:text-ws-ink"
          aria-label={zh ? "包管理器" : "Package manager"}
          value={manager}
          onChange={(e) => setManager(e.target.value as typeof manager)}
        >
          {managers.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <TabsPanel value="cli">
        <p className="note mb-4">
          {block
            ? zh
              ? "通过 shadcn 一次添加示例、依赖组件和样式。"
              : "Install the block, its components and styles in your shadcn project."
            : zh
              ? "在已初始化 shadcn 的项目中添加本页示例和样式所需的依赖。"
              : "Run in your shadcn project to add these components and their styles."}{" "}
          {!inGuide && (
            <a className="text-link" href={guideHref("installation")}>
              {zh ? "环境配置" : "Project setup"}
            </a>
          )}
        </p>
        <CodeBlock
          lang="bash"
          locale={locale}
          code={info.cli}
          filename={zh ? "添加到项目" : "Add to project"}
        />
      </TabsPanel>
      <TabsPanel value="package">
        <div className="grid min-w-0 gap-4">
          <CodeBlock
            lang="bash"
            locale={locale}
            code={info.package}
            filename={zh ? "安装依赖" : "Install dependencies"}
          />
          <p className="note">
            {zh
              ? "在全局样式中引入一次。组件样式会自动参与 Tailwind CSS v4 的扫描。"
              : "Import both stylesheets once. The package registers its components with Tailwind CSS v4."}
          </p>
          <CodeBlock lang="css" locale={locale} code={cssImports} filename="globals.css" />
        </div>
      </TabsPanel>
      <TabsPanel value="manual">
        <Suspense fallback={<span role="status">{zh ? "载入中…" : "Loading…"}</span>}>
          <Manual
            key={primary}
            locale={locale}
            names={info.deps.join(" ")}
            icons={info.icons}
            add={add}
          />
        </Suspense>
      </TabsPanel>
      <a
        className="text-link mt-3 self-start text-[13px]"
        href={`${guideHref("styling")}?section=ink`}
      >
        {zh ? "使用文档站配色" : "Use the docs color palette"}
      </a>
    </Tabs>
  );
}
