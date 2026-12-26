import { Button, StatusDot, Toggle } from "@wheelshed/ui";
import { CodeBlock } from "../components/code-block";
import { DemoFrame } from "../components/demo-frame";
import { t } from "./i18n";
import type { GuideDoc } from "./types";

export const GUIDES: GuideDoc[] = [
  {
    slug: "introduction",
    title: { zh: "介绍", en: "Introduction" },
    description: {
      zh: "基于 @base-ui/react 1.10 构建的瑞士工程图纸与精密工业仪器风格 React 组件库。",
      en: "A Swiss technical drafting and industrial precision React component library built on @base-ui/react 1.10.",
    },
    sections: [
      {
        id: "philosophy",
        title: { zh: "设计原则", en: "Philosophy" },
        content: (locale) => (
          <div className="flex flex-col gap-3 text-[14px] leading-[1.7] text-ws-muted">
            <p className="m-0">
              {locale === "zh"
                ? "Wheel Shed UI 诞生自 Wheel Shed 的鲁洛三角形等宽卡尺实验。它克制地舍弃了泛滥的渐变、重阴影和大圆角，用 1px 结构细线、暖灰纸面 / 石墨暗底、等宽数字（tabular-nums）与严格配额的信号橙，让每个控件都像一台校准过的桌面仪器。"
                : "Wheel Shed UI grew out of the Reuleaux constant-width drafting plate. Rather than generic SaaS gradients and heavy shadows, it relies on 1px structural hairlines, warm vellum and matte obsidian surfaces, tabular monospace numerals, and strictly rationed Signal Orange."}
            </p>
            <ul className="m-0 list-disc space-y-1.5 pl-5">
              <li>
                <strong className="font-medium text-ws-ink">
                  {locale === "zh"
                    ? "40 个 Base UI 原语 + 3 个工程尺规原语"
                    : "40 Base UI Primitives + 3 Drafting Primitives"}
                </strong>
                {locale === "zh"
                  ? "：完整覆盖 @base-ui/react 1.10.0 公开组件，零 Radix 依赖，原生支持 render 组合与可中断 CSS 过渡。"
                  : ": Full coverage of @base-ui/react 1.10.0 with native render prop composition and interruptible CSS transitions."}
              </li>
              <li>
                <strong className="font-medium text-ws-ink">
                  {locale === "zh" ? "双模交付" : "Dual Distribution"}
                </strong>
                {locale === "zh"
                  ? "：既可通过 shadcn 兼容的 Registry 拷贝源码到本地完全掌控，也可直接按子路径引入独立 npm 包。"
                  : ": Copy source files directly via the shadcn-compatible registry or import tree-shakeable subpaths from the npm package."}
              </li>
              <li>
                <strong className="font-medium text-ws-ink">
                  {locale === "zh"
                    ? "信号橙配额与零点击黑框"
                    : "Signal Orange Discipline & Zero Click Outlines"}
                </strong>
                {locale === "zh"
                  ? "：高饱和橙色只保留给 5px 硬件指示灯、游标与聚焦细边；所有按钮鼠标点击不残留浏览器外框，键盘 Tab 时才浮现 1px 精密焦点边。"
                  : ": Signal Orange is reserved for 5px hardware status dots, active indicators, and focus hairlines. Pointer clicks never leave raw browser boxes."}
              </li>
            </ul>
          </div>
        ),
      },
      {
        id: "quick-look",
        title: { zh: "质感速览", en: "Quick Look" },
        content: (locale) => (
          <DemoFrame
            locale={locale}
            minHeight="180px"
            preview={
              <div className="flex flex-wrap items-center gap-2.5">
                <Toggle defaultPressed>Construct</Toggle>
                <Toggle defaultPressed>SFX</Toggle>
                <Button variant="solid">Commit</Button>
                <span className="ml-2 inline-flex items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-label">
                  <StatusDot status="active" />
                  <span>W = 48</span>
                </span>
              </div>
            }
            code={`import { Button, StatusDot, Toggle } from "@wheelshed/ui";

export function QuickLook() {
  return (
    <div className="flex items-center gap-2.5">
      <Toggle defaultPressed>Construct</Toggle>
      <Toggle defaultPressed>SFX</Toggle>
      <Button variant="solid">Commit</Button>
      <StatusDot status="active" />
    </div>
  );
}`}
          />
        ),
      },
    ],
  },
  {
    slug: "installation",
    title: { zh: "安装指南", en: "Installation" },
    description: {
      zh: "支持 shadcn CLI 源码拷贝与直接安装包两种接入方式，均适配 Tailwind CSS v4 与 React 19。",
      en: "Install via the shadcn-compatible source registry or directly as a tree-shakeable package. Built for React 19 and Tailwind CSS v4.",
    },
    sections: [
      {
        id: "cli",
        title: { zh: "方式一：shadcn CLI（推荐）", en: "Option 1: shadcn CLI (Recommended)" },
        content: (locale) => (
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[14px] leading-[1.7] text-ws-muted">
              {locale === "zh"
                ? "对齐 coss ui 与 shadcn/ui 的 Copy-Paste 范式，把设计变量和需要的组件源码直接拉入你的项目目录："
                : "Following the coss ui & shadcn/ui ownership model, copy the tokens and any component source directly into your repository:"}
            </p>
            <CodeBlock
              locale={locale}
              lang="bash"
              filename="terminal"
              code={`# 1. Install design tokens & utils
pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/tokens.json
pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/utils.json

# 2. Add any component
pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/button.json`}
            />
          </div>
        ),
      },
      {
        id: "package",
        title: { zh: "方式二：安装组件包", en: "Option 2: Package Install" },
        content: (locale) => (
          <div className="flex flex-col gap-3">
            <CodeBlock
              locale={locale}
              lang="bash"
              filename="terminal"
              code="pnpm add @wheelshed/ui @base-ui/react"
            />
            <CodeBlock
              locale={locale}
              lang="css"
              filename="src/index.css"
              code={`@import "tailwindcss";
@import "@wheelshed/ui/styles.css";`}
            />
          </div>
        ),
      },
    ],
  },
  {
    slug: "styling",
    title: { zh: "样式与设计变量", en: "Styling & Tokens" },
    description: {
      zh: "所有浅色暖纸与深色石墨表面均由一组语义 CSS Custom Properties 驱动，并通过 Tailwind v4 @theme inline 暴露。",
      en: "All light vellum and dark obsidian surfaces are driven by semantic CSS custom properties exposed via Tailwind v4 @theme inline.",
    },
    sections: [
      {
        id: "palette",
        title: { zh: "色彩体系", en: "Color Palette" },
        content: (locale) => {
          const swatches = [
            {
              token: "--ws-bg",
              light: "#f2f0e9",
              dark: "#141413",
              role: { zh: "图纸主底色", en: "Canvas paper" },
            },
            {
              token: "--ws-surface",
              light: "#eae7de",
              dark: "#1b1b19",
              role: { zh: "次级面板 / 悬停底", en: "Subtle surface" },
            },
            {
              token: "--ws-surface-raised",
              light: "#f7f5ef",
              dark: "#22221f",
              role: { zh: "浮层 / 对话框表面", en: "Popup & dialog surface" },
            },
            {
              token: "--ws-ink",
              light: "#201f1d",
              dark: "#e5e3db",
              role: { zh: "主墨色 / 主字色", en: "Primary ink" },
            },
            {
              token: "--ws-muted",
              light: "#69665f",
              dark: "#8d8a82",
              role: { zh: "次级文案", en: "Secondary copy" },
            },
            {
              token: "--ws-accent",
              light: "#ff4d00",
              dark: "#ff5a14",
              role: { zh: "信号橙（限状态灯与焦点）", en: "Signal Orange (rationed)" },
            },
            {
              token: "--ws-danger",
              light: "#c9311a",
              dark: "#e5482e",
              role: { zh: "朱红警示", en: "Destructive / fault" },
            },
            {
              token: "--ws-success",
              light: "#2d6a4f",
              dark: "#52b788",
              role: { zh: "氧化绿正常态", en: "Nominal / success" },
            },
          ];
          return (
            <div className="overflow-hidden rounded-ws-md border border-ws-rule">
              <table className="w-full border-collapse text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-ws-rule bg-ws-surface/55 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
                    <th className="px-3 py-2 font-medium">Token</th>
                    <th className="px-3 py-2 font-medium">Light / Dark</th>
                    <th className="px-3 py-2 font-medium">{locale === "zh" ? "用途" : "Role"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ws-rule">
                  {swatches.map((s) => (
                    <tr key={s.token}>
                      <td className="px-3 py-2.5 font-ws-mono text-[11.5px] text-ws-ink">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="inline-block size-3 rounded-[2px] border border-ws-rule-strong"
                            style={{ backgroundColor: `var(${s.token})` }}
                          />
                          {s.token}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-ws-mono text-[11px] text-ws-muted tabular-nums">
                        {s.light} / {s.dark}
                      </td>
                      <td className="px-3 py-2.5 text-ws-muted">{t(s.role, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        },
      },
      {
        id: "theming",
        title: { zh: "浅 / 深色切换机制", en: "Light & Dark Switching" },
        content: (locale) => (
          <CodeBlock
            locale={locale}
            lang="tsx"
            filename="theme.ts"
            code={`// Follows prefers-color-scheme automatically; override via data-theme or .dark
document.documentElement.dataset.theme = "dark";  // or "light"`}
          />
        ),
      },
    ],
  },
  {
    slug: "composition",
    title: { zh: "Base UI 组合规范", en: "Base UI Composition" },
    description: {
      zh: "使用 Base UI 原生 render 属性替换底层 DOM 标签，而不是 Radix UI 时代的 asChild。",
      en: "Use Base UI's native render prop to compose elements and custom components instead of Radix's legacy asChild.",
    },
    sections: [
      {
        id: "render-prop",
        title: { zh: "render 属性替代 asChild", en: "The render Prop" },
        content: (locale) => (
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[14px] leading-[1.7] text-ws-muted">
              {locale === "zh"
                ? "所有触发器（DialogTrigger、PopoverTrigger、MenuTrigger、Button 等）都原生支持传入 JSX 元素或函数给 render 属性，Base UI 会自动合并 ref、事件处理器与 ARIA 状态："
                : "All triggers and primitives accept a React element or render callback via the render prop. Base UI merges refs, event handlers, and ARIA attributes automatically:"}
            </p>
            <CodeBlock
              locale={locale}
              lang="tsx"
              filename="composition.tsx"
              code={`import { Button } from "@wheelshed/ui/button";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "@wheelshed/ui/dialog";

// Render a Button as an anchor link
<Button render={<a href="/spec" />}>Read Spec</Button>

// Compose a DialogTrigger with Wheel Shed Button
<Dialog>
  <DialogTrigger render={<Button variant="solid" />}>
    Open Dialog
  </DialogTrigger>
  <DialogPopup>
    <DialogTitle>Tolerance Sheet</DialogTitle>
  </DialogPopup>
</Dialog>`}
            />
          </div>
        ),
      },
      {
        id: "transitions",
        title: { zh: "可中断 CSS 状态过渡", en: "Interruptible CSS Transitions" },
        content: (locale) => (
          <CodeBlock
            locale={locale}
            lang="css"
            filename="popup-motion.css"
            code={`/* Base UI keeps popups mounted until exit transition ends */
[data-slot="popover-popup"] {
  transform-origin: var(--transform-origin);
  transition: transform 150ms var(--ws-ease-out), opacity 150ms var(--ws-ease-out);
}
[data-slot="popover-popup"][data-starting-style],
[data-slot="popover-popup"][data-ending-style] {
  opacity: 0;
  transform: scale(0.96);
}`}
          />
        ),
      },
    ],
  },
  {
    slug: "ai",
    title: { zh: "AI 与 llms.txt", en: "AI & llms.txt" },
    description: {
      zh: "参考 coss ui 提供标准化的 llms.txt、SKILL.md 与静态 JSON Registry，便于 AI 编程助手准确调用。",
      en: "Ships standardized llms.txt, SKILL.md, and static JSON registry endpoints so AI coding assistants generate accurate Base UI code.",
    },
    sections: [
      {
        id: "endpoints",
        title: { zh: "静态索引地址", en: "Static Endpoints" },
        content: (locale) => (
          <div className="flex flex-col gap-3">
            <CodeBlock
              locale={locale}
              lang="bash"
              filename="endpoints"
              code={`# Full component map for LLMs
https://wheelshed.github.io/ui/llms.txt

# Agent skill instructions (render prop & design discipline)
https://wheelshed.github.io/ui/SKILL.md

# shadcn-compatible registry index & per-component JSON
https://wheelshed.github.io/ui/r/index.json
https://wheelshed.github.io/ui/r/button.json`}
            />
          </div>
        ),
      },
    ],
  },
];
