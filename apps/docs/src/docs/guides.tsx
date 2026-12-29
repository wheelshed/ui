import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight, FolderDown } from "lucide-react";
import { lazy, type ReactNode, Suspense } from "react";
import { CodeBlock } from "../components/code-block";
import { DemoFrame } from "../components/demo-frame";
import { Install } from "../components/install";
import ink from "../styles/ink.css?raw";
import { CATALOG } from "./catalog";
import { benchHref, catalogHref, drawingHref, projectPath } from "./distribution";
import { exampleCode } from "./examples";
import type { Locale } from "./i18n";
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
  Save
</Button>`;

export function guideContent(
  slug: GuideSlug,
  locale: Locale,
  options: InstallOptions,
  buttonSource: string,
): Guide {
  const zh = locale === "zh";
  const description = GUIDES.find((guide) => guide.slug === slug)!.description[locale];
  const button = exampleCode(buttonSource, options.local);
  const prefix = options.local ? "@/components/ui/" : "@wheelshed/ui/";
  const code = (content: string, filename: string, lang: "tsx" | "css" | "bash" = "tsx") => (
    <CodeBlock code={content} filename={filename} lang={lang} locale={locale} />
  );
  const topic = (id: string, title: string, content: ReactNode) => ({ id, title, content });
  switch (slug) {
    case "introduction":
      return {
        summary: description,
        topics: [
          topic(
            "try",
            zh ? "试用一个组件" : "Try a component",
            <>
              <p>
                {zh
                  ? "点击按钮切换状态，再切到代码页查看完整实现。每个示例都可以重置、复制，粘贴到自己的项目中。"
                  : "Press the button below, then open Code to see how it works. You can reset any example and copy its complete source."}
              </p>
              <DemoFrame locale={locale} options={options} id="button" source={buttonSource} />
            </>,
          ),
          topic(
            "start",
            zh ? "选择安装方式" : "Choose how to install",
            <>
              <p>
                {zh
                  ? "使用 shadcn CLI 将组件源码和样式添加到项目，或安装整个包，按子路径导入。安装方式会自动应用到本站的所有代码示例。"
                  : "Use the shadcn CLI to copy component files and styles into your app, or install the package and import individual modules. Your choice updates the imports in every example."}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="solid" render={<a href={guideHref("installation")} />}>
                  {zh ? "安装指南" : "Installation"}
                  <ArrowRight />
                </Button>
                <Button render={<a href={catalogHref} />}>
                  {zh ? `浏览 ${CATALOG.length} 个组件` : `Browse ${CATALOG.length} components`}
                </Button>
              </div>
            </>,
          ),
          topic(
            "workbench",
            zh ? "组合成完整界面" : "See the components together",
            <>
              <p>
                {zh
                  ? "工作台用数字输入框、滑块和开关控制一张图纸。你可以测试单位换算、试着用键盘旋转图形，再导出等比例的 SVG。"
                  : "The workbench connects a number field, slider and switches to a live drawing. Change units, rotate with the keyboard or export an SVG at physical size."}
              </p>
              <a href={drawingHref} className="text-link">
                {zh ? "打开等宽曲线工作台" : "Open the constant-width workbench"}
              </a>
              <a href={benchHref} className="text-link">
                {zh ? "并排对比组件" : "Compare two components"}
              </a>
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
            zh ? "新建示例项目" : "Try a starter project",
            <>
              <p>
                {zh
                  ? "下载带有 React、TypeScript 和 Tailwind CSS 的 Vite 项目。解压后进入项目目录，用 Node.js 22.13 或更高版本运行下面两条命令。"
                  : "Download a Vite project with React, TypeScript and Tailwind CSS. Unzip it, open the project directory and run these commands with Node.js 22.13 or later."}
              </p>
              <Button
                render={
                  <a
                    href={import.meta.env.BASE_URL + projectPath("button", locale, options.local)}
                    download
                  />
                }
              >
                <FolderDown /> {zh ? "下载按钮示例 (.zip)" : "Download button starter (.zip)"}
              </Button>
              {code(
                `${options.manager} install\n${options.manager} run dev`,
                zh ? "启动开发服务器" : "Start the dev server",
                "bash",
              )}
              <p>
                {zh
                  ? "每个示例都可以单独下载。项目语言和导入方式会跟随当前设置。已有项目可直接继续下一步。"
                  : "Each example has its own download. The project follows your language and import settings. If you already have an app, skip to the next step."}
              </p>
            </>,
          ),
          topic(
            "setup",
            zh ? "准备项目" : "Prepare your project",
            <>
              <p>
                {zh
                  ? "确认全局样式中已引入 Tailwind CSS。如果用 shadcn CLI 安装，先在项目根目录初始化一次，已有 components.json 的项目可以跳过。"
                  : "Make sure your app loads the CSS file that imports Tailwind. For the shadcn CLI, initialize once at the project root. Skip this step if you have a components.json file."}
              </p>
              {options.method === "cli" &&
                code(
                  `${options.run} shadcn@latest init`,
                  zh ? "初始化 shadcn" : "Initialize shadcn",
                  "bash",
                )}
              <p>
                <a
                  className="text-link"
                  href="https://tailwindcss.com/docs/installation/using-vite"
                >
                  {zh ? "配置 Tailwind CSS" : "Set up Tailwind CSS"}
                </a>{" "}
                ·{" "}
                <a className="text-link" href="https://ui.shadcn.com/docs/installation">
                  {zh ? "配置 shadcn" : "Set up shadcn"}
                </a>
              </p>
            </>,
          ),
          topic(
            "install",
            zh ? "添加按钮" : "Add a button",
            <Install
              primary="button"
              source={buttonSource}
              options={options}
              locale={locale}
              inGuide
            />,
          ),
          topic(
            "use",
            zh ? "在页面中使用" : "Use in a page",
            <>
              <p>
                {zh
                  ? "将下面的文件放进项目，并在页面中渲染 ButtonDemo。点击按钮即可切换状态。"
                  : "Save this file and render ButtonDemo on a page. Press the button to toggle its state."}
              </p>
              {code(button, "button-demo.tsx")}
            </>,
          ),
          topic(
            "next",
            "Next.js App Router",
            <>
              <p>
                {zh
                  ? "在根布局里引入全局样式。可以在服务端页面里把 Button 传给 DialogTrigger。需要 useState 或 onClick 时，将这部分交互放进带有「use client」指令的组件。"
                  : "Import your global stylesheet in the root layout. A Server Component can pass Button to DialogTrigger. Keep state and event handlers in a Client Component."}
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
        ${zh ? "项目详情" : "Project details"}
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
                {zh ? "安装 Dialog 及其依赖" : "Install Dialog and its dependencies"}
              </a>
            </>,
          ),
          topic(
            "portals",
            zh ? "浮层与主题" : "Portals and themes",
            <>
              <p>
                {zh
                  ? "对话框和下拉菜单默认挂载在 body 下。给应用根容器创建独立的层叠上下文，并把主题设置在 html 元素上，确保浮层也继承同一组颜色。"
                  : "Dialogs and menus render under the document body. Isolate the app root so portals can layer above it. Apply the theme to the html element so portals inherit the same colors."}
              </p>
              {code("#root {\n  isolation: isolate;\n}", "globals.css", "css")}
              <a className="text-link" href={guideHref("styling")}>
                {zh ? "调整主题" : "Customize the theme"}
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
            zh ? "主题编辑器" : "Theme editor",
            <>
              <p>
                {zh
                  ? "选择强调色和圆角，在浅色与深色预览中试用控件。编辑器会根据纸面和石墨底色分别调整滑轨与焦点色。把生成的 CSS 放在全局样式导入之后。"
                  : "Pick an accent and a corner radius. Try the controls in both previews. Slider fills and focus outlines adjust for contrast on vellum and graphite. Paste the CSS after your global imports."}
              </p>
              <Suspense fallback={<span role="status">{zh ? "载入中…" : "Loading…"}</span>}>
                <ThemeEditor locale={locale} />
              </Suspense>
              <a className="text-link" href={`${REPO}/blob/main/packages/ui/src/styles/tokens.css`}>
                {zh ? "查看全部变量" : "View all tokens"}
              </a>
            </>,
          ),
          topic(
            "ink",
            zh ? "文档站配色" : "Blue ink palette",
            <>
              <p>
                {zh
                  ? "组件库默认使用米白和石墨色。想和本站示例保持一致，请在组件样式之后加载 ink.css。下载的示例项目已包含这份文件。"
                  : "The library ships with vellum and graphite colors. Load ink.css after the component styles to match this site. Downloaded examples already include the file."}
              </p>
              <Button
                render={
                  <a
                    download="ink.css"
                    href={`data:text/css;charset=utf-8,${encodeURIComponent(ink)}`}
                  />
                }
              >
                <FolderDown />
                {zh ? "下载 ink.css" : "Download ink.css"}
              </Button>
              {code(ink, "ink.css", "css")}
            </>,
          ),
          topic(
            "colors",
            zh ? "颜色变量" : "Colors",
            <>
              <p>
                {zh
                  ? "切换页头的主题按钮可以查看深浅两套配色。变量也可以作为 Tailwind 工具类使用，例如 bg-ws-surface、text-ws-muted。"
                  : "Toggle the theme in the header to compare the two palettes. The same tokens work as Tailwind utilities such as bg-ws-surface and text-ws-muted."}
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:grid-cols-3">
                {tokens.map((token) => (
                  <div key={token} className="flex min-w-0 items-center gap-2">
                    <span
                      style={{ backgroundColor: `var(--ws-${token})` }}
                      className="size-7 shrink-0 rounded-ws-sm border border-ws-ink/15"
                    />
                    <code className="min-w-0 wrap-anywhere font-ws-mono text-xs">--ws-{token}</code>
                  </div>
                ))}
              </div>
              <p>
                {zh
                  ? "输入框聚焦时，边框使用 --ws-accent。滑轨填充用 --ws-indicator，与空白轨道拉开对比。键盘焦点轮廓和小字使用对比度更高的 --ws-focus。"
                  : "Focused inputs use --ws-accent for the border. Slider fills use --ws-indicator so they stand out against the track. Keyboard outlines and small text use --ws-focus for higher contrast."}
              </p>
            </>,
          ),
          topic(
            "theme",
            zh ? "切换明暗" : "Light and dark",
            <>
              <p>
                {zh
                  ? "默认跟随系统。要手动指定主题，可在 html 上设置 data-theme，或使用已有的 .dark 和 .light 类。"
                  : "The theme follows the system by default. Set data-theme on the html element or use an existing .dark or .light class."}
              </p>
              {code(
                'document.documentElement.dataset.theme = "dark";\n// ' +
                  (zh ? "恢复跟随系统" : "Return to the system preference") +
                  "\ndelete document.documentElement.dataset.theme;",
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
            zh ? "组合触发器" : "Compose a trigger",
            <>
              <p>
                {zh
                  ? "将按钮传给 DialogTrigger，弹窗会使用这个按钮接收焦点、处理事件，并在关闭后恢复焦点。"
                  : "Pass the button to DialogTrigger. The trigger uses it to handle events and restore focus when the dialog closes."}
              </p>
              {code(
                `import { Button } from "${prefix}button";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "${prefix}dialog";

export function ProjectDetails() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="solid" />}>
        ${zh ? "查看项目" : "View project"}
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
                {zh ? "试用 Dialog" : "Try Dialog"}
              </a>
            </>,
          ),
          topic(
            "link",
            zh ? "渲染链接" : "Render a link",
            <>
              <p>
                {zh
                  ? "传入原生 a 标签时，Button 会保留链接语义。使用路由组件时，请设置 nativeButton={false}，并确保它把 ref 和收到的属性传给链接。"
                  : "A direct anchor keeps link semantics. For a custom router link, set nativeButton={false} and forward the ref and incoming props to the link."}
              </p>
              {code(
                '<Button render={<a href="/projects" />}>\n  ' +
                  (zh ? "项目列表" : "Projects") +
                  "\n</Button>",
                "link.tsx",
              )}
            </>,
          ),
          topic(
            "state",
            zh ? "根据状态调整样式" : "Style by state",
            <>
              <p>
                {zh
                  ? "封装的 Base UI 控件支持传入 className 回调。交互式回调应放在客户端组件内。"
                  : "Wrapped Base UI controls accept className callbacks. Keep functions that inspect state inside a client component."}
              </p>
              {code(override, "button.tsx")}
              <a className="text-link" href="https://base-ui.com/react/handbook/composition">
                {zh ? "Base UI 组合指南" : "Base UI composition guide"}
              </a>
            </>,
          ),
        ],
      };
    case "ai": {
      const resources = [
        ["llms.txt", zh ? "组件索引与导入路径" : "Component index and import paths"],
        [
          "SKILL.md",
          zh
            ? "供编程助手使用的组合规则与示例"
            : "Composition rules and examples for coding agents",
        ],
        [
          "llms-full.txt",
          zh
            ? "所有组件的示例、安装命令和常用属性"
            : "Examples, installation and props for all components",
        ],
        [
          "r/index.json",
          zh ? "兼容 shadcn 的组件与依赖清单" : "Registry items and dependencies for shadcn",
        ],
      ] as const;
      return {
        summary: description,
        topics: [
          topic(
            "files",
            zh ? "机器可读文件" : "Machine-readable files",
            <ul className="divide-y divide-ws-rule">
              {resources.map(([path, description]) => (
                <li
                  key={path}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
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
            zh ? "描述具体任务" : "Describe a task",
            <>
              <p>
                {zh
                  ? "组件页的「复制 Markdown」会包含当前安装方式、代码示例、常用属性和源码链接。搭配实际需求使用，例如为一个提交表单添加验证。"
                  : "Copy Markdown on a component page includes the selected installation, examples, common props and source links. Add it to a specific task, such as validating a form."}
              </p>
              <a className="text-link" href={componentHref("form")}>
                {zh ? "打开 Form 文档" : "Open Form docs"}
              </a>
            </>,
          ),
        ],
      };
    }
  }
}
