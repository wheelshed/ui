import fs from "node:fs";
import path from "node:path";
import { BLOCKS } from "../apps/docs/src/docs/blocks";
import { CATALOG, displayTitle } from "../apps/docs/src/docs/catalog";
import { PACKAGE_SPEC, SITE } from "../apps/docs/src/docs/distribution";

const out = path.resolve(import.meta.dirname, "../apps/docs/public");
const home = SITE;
const lines = [
  "# Wheel Shed UI",
  "",
  "> 精密工业极简风中文 React 19 组件库，基于 Base UI 与 Tailwind CSS v4。",
  "",
  "## 安装",
  "",
  `- 整包安装：运行 \`pnpm add ${PACKAGE_SPEC}\`，并在全局样式中依次引入 \`tailwindcss\` 与 \`@wheelshed/ui/styles.css\`。`,
  "- 复制源码：在已初始化 shadcn 的项目中运行 `pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/button.json`，然后从 `@/components/ui/button` 导入。",
  "- 使用 `render={<Button />}` 组合触发器；当自定义组件渲染非按钮元素时设置 `nativeButton={false}`。",
  "",
  `- [完整 Markdown 参考](${home}llms-full.txt)。每个组件文档地址下也提供 \`index.md\`。`,
  "",
  "## 组合示例",
  "",
  ...BLOCKS.map(
    ({ slug, title, description }) =>
      `- [${title}](${home}r/${slug}.json) — ${description} 默认导入路径 \`@/components/${slug}\`。`,
  ),
  "",
  "## 组件列表",
  "",
  ...CATALOG.map(
    (entry) =>
      `- [${displayTitle(entry)}](${home}r/${entry.slug}.json) — ${entry.description} 导入路径 \`@wheelshed/ui/${entry.slug}\`。[文档](${home}docs/components/${entry.slug}/index.md)。`,
  ),
];
const skill = `---
name: wheelshed-ui
description: 使用 Wheel Shed UI 和 Base UI 组合构建中文 React 界面。
---

${lines.slice(0, 10).join("\n")}

## 示例

\`\`\`tsx
import { Button } from "@wheelshed/ui/button";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "@wheelshed/ui/dialog";

export function Details() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>查看详情</DialogTrigger>
      <DialogPopup>
        <DialogTitle>项目详情</DialogTitle>
      </DialogPopup>
    </Dialog>
  );
}
\`\`\`

- 确保每个控件都关联可见标签；表单校验使用 Field、FieldLabel、FieldError 与具名输入框。
- 纯图标按钮提供 aria-label，对话框内提供 DialogTitle。
- 在 html 根节点设置 \`data-theme="light"\` 或 \`data-theme="dark"\`，确保浮层继承相同主题。
- 参考 [组件索引](${home}llms.txt) 和 [源码清单](${home}r/index.json)。
`;
fs.writeFileSync(path.join(out, "llms.txt"), `${lines.join("\n")}\n`);
fs.writeFileSync(path.join(out, "SKILL.md"), skill);
