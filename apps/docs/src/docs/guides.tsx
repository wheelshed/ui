import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight, FolderDown } from "lucide-react";
import { lazy, type ReactNode } from "react";
import { CodeBlock } from "../components/code-block";
import { DemoFrame } from "../components/demo-frame";
import { Install } from "../components/install";
import { CATALOG } from "./catalog";
import { benchHref, catalogHref, drawingHref, projectPath } from "./distribution";
import { exampleCode } from "./examples";
import type { InstallOptions } from "./install";
import { componentHref, GUIDES, guideHref, REPO, SITE } from "./registry";

type GuideSlug = (typeof GUIDES)[number]["slug"];
export interface Topic {
  id: string;
  title: string;
  content: ReactNode;
}
interface Guide {
  summary: string;
  topics: Topic[];
}

const tokens = [
  "bg",
  "surface",
  "surface-raised",
  "ink",
  "muted",
  "rule",
  "accent",
  "indicator",
  "focus",
  "success",
  "warning",
  "danger",
];
const ThemeEditor = lazy(() => import("../components/theme-editor"));
const override = `<Button
  variant="solid"
  className={(state) => state.disabled ? "opacity-60" : "rounded-full"}
>
  保存
</Button>`;

export function guideContent(
  slug: GuideSlug,
  options: InstallOptions,
  buttonSource: string,
): Guide {
  const description = GUIDES.find((guide) => guide.slug === slug)!.description;
  const button = exampleCode(buttonSource, options.local);
  const prefix = options.local ? "@/components/ui/" : "@wheelshed/ui/";
  const code = (content: string, filename: string, lang: "tsx" | "css" | "bash" = "tsx") => (
    <CodeBlock code={content} filename={filename} lang={lang} />
  );
  const topic = (id: string, title: string, content: ReactNode) => ({ id, title, content });
  switch (slug) {
    case "introduction":
      return {
        summary: description,
        topics: [
          topic(
            "try",
            "试用一个组件",
            <>
              <p>
                点击按钮切换状态，再切到代码页查看完整实现。每个示例都可以重置、复制，直接粘贴到项目中。
              </p>
              <DemoFrame options={options} id="button" source={buttonSource} />
            </>,
          ),
          topic(
            "start",
            "选择安装方式",
            <>
              <p>
                使用 shadcn CLI
                将组件源码与样式添加到项目，或安装整包按子路径导入。所选方式会自动同步到本站全部代码示例。
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="solid" render={<a href={guideHref("installation")} />}>
                  安装指南
                  <ArrowRight />
                </Button>
                <Button render={<a href={catalogHref} />}>浏览 {CATALOG.length} 个组件</Button>
              </div>
            </>,
          ),
          topic(
            "workbench",
            "组合成完整界面",
            <>
              <p>
                工作台用数字输入框、滑块和开关控制一张图纸。你可以测试单位换算、用键盘旋转图形，再导出实际尺寸的
                SVG。
              </p>
              <div className="flex flex-wrap gap-4">
                <a href={drawingHref} className="text-link">
                  打开等宽曲线工作台
                </a>
                <a href={benchHref} className="text-link">
                  并排对比组件
                </a>
              </div>
            </>,
          ),
        ],
      };
    case "installation":
      return {
        summary: description,
        topics: [
          topic(
            "starter",
            "新建示例项目",
            <>
              <p>
                下载包含 React、TypeScript 与 Tailwind CSS 的 Vite 项目。解压后进入目录，在 Node.js
                22.13 或更高版本中运行下面两条命令。
              </p>
              <Button
                render={
                  <a
                    href={import.meta.env.BASE_URL + projectPath("button", options.local)}
                    download
                  />
                }
              >
                <FolderDown /> 下载按钮示例 (.zip)
              </Button>
              {code(
                `${options.manager} install\n${options.manager} run dev`,
                "启动开发服务器",
                "bash",
              )}
              <p>每个示例都可以单独下载，导入方式跟随当前设置。已有项目可直接跳到下一步。</p>
            </>,
          ),
          topic(
            "setup",
            "准备项目",
            <>
              <p>
                确认全局样式中已引入 Tailwind CSS。使用 shadcn CLI
                安装时，先在项目根目录初始化一次；已有 <code>components.json</code> 的项目可以跳过。
              </p>
              {options.method === "cli" &&
                code(`${options.run} shadcn@latest init`, "初始化 shadcn", "bash")}
              <p>
                <a
                  className="text-link"
                  href="https://tailwindcss.com/docs/installation/using-vite"
                >
                  配置 Tailwind CSS
                </a>{" "}
                ·{" "}
                <a className="text-link" href="https://ui.shadcn.com/docs/installation">
                  配置 shadcn
                </a>
              </p>
            </>,
          ),
          topic(
            "install",
            "添加按钮",
            <Install primary="button" source={buttonSource} options={options} inGuide />,
          ),
          topic(
            "use",
            "在页面中使用",
            <>
              <p>将下面的文件放进项目，并在页面中渲染 ButtonDemo，点击按钮即可切换状态。</p>
              {code(button, "button-demo.tsx")}
            </>,
          ),
          topic(
            "next",
            "Next.js App Router",
            <>
              <p>
                在根布局中引入全局样式。可以在服务端组件里把 Button 传给 DialogTrigger；需要
                useState 或 onClick 时，将交互部分拆进带有 “use client” 指令的客户端组件。
              </p>
              {code(
                `import { Button } from "${prefix}button";
import {
  Dialog,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "${prefix}dialog";

export default function Page() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="solid" />}>
        项目详情
      </DialogTrigger>
      <DialogPopup>
        <DialogTitle>Atlas</DialogTitle>
      </DialogPopup>
    </Dialog>
  );
}`,
                "app/page.tsx",
              )}
              <a className="text-link" href={componentHref("dialog")}>
                安装对话框 Dialog 及其依赖
              </a>
            </>,
          ),
          topic(
            "portals",
            "浮层与主题",
            <>
              <p>
                对话框和下拉菜单默认挂载在 body 下。给应用根容器创建独立层叠上下文，并把主题设置在
                html 元素上，确保浮层继承同一组颜色。
              </p>
              {code("#root {\n  isolation: isolate;\n}", "globals.css", "css")}
              <a className="text-link" href={guideHref("styling")}>
                调整主题
              </a>
            </>,
          ),
        ],
      };
    case "styling":
      return {
        summary: description,
        topics: [
          topic(
            "override",
            "主题编辑器",
            <>
              <p>
                选择强调色和圆角，实时对比浅色与深色效果。编辑器会自动校准滑轨与焦点色在浮层、轨道上的对比度。把生成的
                CSS 放在全局样式导入之后即可覆盖默认值。
              </p>
              <ThemeEditor />
              <a className="text-link" href={`${REPO}/blob/main/packages/ui/src/styles/tokens.css`}>
                查看全部变量
              </a>
            </>,
          ),
          topic(
            "colors",
            "颜色变量",
            <>
              <p>
                切换页头的主题按钮可预览深浅两套配色。默认采用微暖纸白与暖炭黑，搭配信号朱橙作为唯一强调色。所有变量都可以作为
                Tailwind 工具类使用，例如 <code>bg-ws-surface</code>、<code>text-ws-muted</code>。
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
                {tokens.map((token) => (
                  <div key={token} className="flex min-w-0 items-center gap-2">
                    <span
                      style={{ backgroundColor: `var(--ws-${token})` }}
                      className="size-7 shrink-0 rounded-ws-sm border border-ws-ink/10"
                    />
                    <code className="min-w-0 wrap-anywhere font-ws-mono text-xs">--ws-{token}</code>
                  </div>
                ))}
              </div>
              <p>
                聚焦输入框时边框使用 <code>--ws-accent</code>，滑轨填充使用{" "}
                <code>--ws-indicator</code>，键盘焦点轮廓与提示小字使用对比度更高的{" "}
                <code>--ws-focus</code>。
              </p>
            </>,
          ),
          topic(
            "theme",
            "切换明暗",
            <>
              <p>
                默认跟随系统。要手动指定主题，可在 html 元素上设置 <code>data-theme</code>，或使用{" "}
                <code>.dark</code> / <code>.light</code> 类名。
              </p>
              {code(
                'document.documentElement.dataset.theme = "dark";\n// 恢复跟随系统\ndelete document.documentElement.dataset.theme;',
                "theme.ts",
              )}
            </>,
          ),
        ],
      };
    case "composition":
      return {
        summary: description,
        topics: [
          topic(
            "trigger",
            "组合触发器",
            <>
              <p>
                将按钮传给 DialogTrigger，弹窗会使用这个按钮接收焦点、处理事件，并在关闭后恢复焦点。
              </p>
              {code(
                `import { Button } from "${prefix}button";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "${prefix}dialog";

export function ProjectDetails() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="solid" />}>
        查看项目
      </DialogTrigger>
      <DialogPopup>
        <DialogTitle>Atlas</DialogTitle>
      </DialogPopup>
    </Dialog>
  );
}`,
                "project-details.tsx",
              )}
              <a className="text-link" href={componentHref("dialog")}>
                试用对话框 Dialog
              </a>
            </>,
          ),
          topic(
            "link",
            "渲染链接",
            <>
              <p>
                传入原生 a 标签时，Button 会保留链接语义。使用路由组件时设置{" "}
                <code>nativeButton=&#123;false&#125;</code>，并确保它把 ref 和属性转发给链接。
              </p>
              {code('<Button render={<a href="/projects" />}>\n  项目列表\n</Button>', "link.tsx")}
            </>,
          ),
          topic(
            "state",
            "根据状态调整样式",
            <>
              <p>封装的 Base UI 控件支持传入 className 回调。交互式回调应放在客户端组件内。</p>
              {code(override, "button.tsx")}
              <a className="text-link" href="https://base-ui.com/react/handbook/composition">
                Base UI 组合指南
              </a>
            </>,
          ),
        ],
      };
    case "ai": {
      const resources = [
        ["llms.txt", "组件索引与导入路径"],
        ["SKILL.md", "供编程助手使用的组合规则与示例"],
        ["llms-full.txt", "所有组件的示例、安装命令和常用属性"],
        ["r/index.json", "兼容 shadcn 的组件与依赖清单"],
      ] as const;
      return {
        summary: description,
        topics: [
          topic(
            "files",
            "机器可读文件",
            <ul className="grid gap-1">
              {resources.map(([path, description]) => (
                <li
                  key={path}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-ws-sm px-2.5 py-2.5 text-sm hover:bg-ws-surface/70"
                >
                  <a
                    className="text-link inline-flex items-center gap-1.5 font-ws-mono"
                    href={SITE + path}
                  >
                    {path}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <span className="text-ws-muted">{description}</span>
                </li>
              ))}
            </ul>,
          ),
          topic(
            "task",
            "描述具体任务",
            <>
              <p>
                组件页的“复制
                Markdown”会包含当前安装方式、代码示例、常用属性与源码链接。搭配具体需求使用，例如为一个提交表单添加校验。
              </p>
              <a className="text-link" href={componentHref("form")}>
                打开表单 Form 文档
              </a>
            </>,
          ),
        ],
      };
    }
  }
}
