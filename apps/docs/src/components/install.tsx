import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";
import { lazy, Suspense } from "react";
import { commands, cssImports, type InstallOptions, methods } from "../docs/install";
import { guideHref } from "../docs/registry";
import { CodeBlock } from "./code-block";
import { ManagerSelect } from "./manager-select";

const Manual = lazy(() => import("./manual"));

export function Install({
  source,
  options,
  primary,
  inGuide = false,
  block = false,
}: {
  source: string;
  options: InstallOptions;
  primary: string;
  inGuide?: boolean;
  block?: boolean;
}) {
  const { manager, setManager, method, setMethod, add } = options;
  const info = commands(source, options, primary, block);
  const labels = {
    cli: "shadcn CLI",
    package: "整包",
    manual: "手动",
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
        <TabsList aria-label="安装方式" className="data-[orientation=horizontal]:border-b-0">
          {methods.map((id) => (
            <TabsTab key={id} value={id} className="px-2 sm:px-3">
              {labels[id]}
            </TabsTab>
          ))}
        </TabsList>
        <ManagerSelect manager={manager} setManager={setManager} />
      </div>
      <TabsPanel value="cli">
        <CodeBlock lang="bash" code={info.cli} filename="添加到项目" />
        <p className="note mt-3">
          {block
            ? "通过 shadcn 一次添加示例、依赖组件与样式。"
            : "在已初始化 shadcn 的项目中添加本页示例与样式所需的依赖。"}{" "}
          {!inGuide && (
            <a className="text-link" href={guideHref("installation")}>
              环境配置
            </a>
          )}
        </p>
      </TabsPanel>
      <TabsPanel value="package">
        <div className="grid min-w-0 gap-4">
          <CodeBlock lang="bash" code={info.package} filename="安装依赖" />
          <p className="note">在全局样式中引入一次，组件样式会自动参与 Tailwind CSS v4 的扫描。</p>
          <CodeBlock lang="css" code={cssImports} filename="globals.css" />
        </div>
      </TabsPanel>
      <TabsPanel value="manual">
        <Suspense fallback={<span role="status">载入中…</span>}>
          <Manual key={primary} names={info.deps.join(" ")} icons={info.icons} add={add} />
        </Suspense>
      </TabsPanel>
    </Tabs>
  );
}
