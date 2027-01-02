# Wheel Shed UI

精密工业极简风中文 React 组件库，基于 [Base UI](https://base-ui.com/react) 与 [Tailwind CSS v4](https://tailwindcss.com/) 构建。

[文档](https://wheelshed.github.io/ui/docs/introduction/) · [51 个组件](https://wheelshed.github.io/ui/components/) · [组合示例](https://wheelshed.github.io/ui/blocks/file-table/) · [工作台](https://wheelshed.github.io/ui/bench/)

[![Wheel Shed UI 首页预览](apps/docs/public/preview.png)](https://wheelshed.github.io/ui/)

## 设计语言

默认采用微暖纸白（`#faf9f6`）与暖炭黑（`#111110`）双色表面，搭配同心圆角（控件 `6px`、面板 `10px`）、多层中性阴影与克制的信号朱橙（`#e54d1f`）指示点。西文字体优先保障数字与代码对齐，中文使用系统无衬线字体栈并优化行高、字距与断行规则。

## 快速试用

[下载按钮示例项目](https://wheelshed.github.io/ui/projects/source/wheelshed-button.zip)。解压后进入目录，在 Node.js 22.13 或更高版本中运行 `npm install` 和 `npm run dev`。文档中每个示例都可以单独下载为可运行的 Vite 项目。

- [重命名项目](https://wheelshed.github.io/ui/docs/components/dialog/)，按 Escape 取消并观察焦点如何回到触发按钮。
- [按关键词多选技能](https://wheelshed.github.io/ui/docs/components/combobox/?section=ex-multiple)，添加或移除标签。
- [选择价格区间](https://wheelshed.github.io/ui/docs/components/slider/?section=ex-range)，用键盘分别调节两个滑块。
- [自定义主题](https://wheelshed.github.io/ui/docs/styling/)，实时预览明暗效果，复制 CSS 或分享主题链接。
- [调整文件表格宽度](https://wheelshed.github.io/ui/blocks/file-table/)，在桌面端打开量尺，按 Home 键查看 320 px 布局。
- [并排对比两个组件](https://wheelshed.github.io/ui/bench/?compare=slider%2Cnumber-field)，调整参数、分享链接并一起安装。
- [旋转勒洛三角形](https://wheelshed.github.io/ui/bench/?tool=drawing)，切换单位并导出实际尺寸的 SVG。

## 复制组件源码

在已配置 Tailwind CSS v4 与 [shadcn](https://ui.shadcn.com/docs/installation) 的 React 19 项目中执行：

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/button.json
```

命令会添加组件源码、依赖、共享样式以及 `lib/wheelshed.ts`。

```tsx
import { Button } from "@/components/ui/button";

export function ProjectsLink() {
  return (
    <Button variant="solid" render={<a href="/projects" />}>
      项目列表
    </Button>
  );
}
```

## 添加组合示例

[文件表格](https://wheelshed.github.io/ui/blocks/file-table/)支持搜索、排序、多选和 CSV 导出。[制图纸](https://wheelshed.github.io/ui/blocks/grid-paper/)可调整纸张、间距与方向，并导出实际毫米尺寸的 SVG。

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/file-table.json
npx shadcn@latest add https://wheelshed.github.io/ui/r/grid-paper.json
```

```tsx
import FileTable from "@/components/file-table";

export function Drawings() {
  return <FileTable files={[{ id: "01", name: "装配图.pdf", bytes: 242000, revision: "A.01" }]} />;
}
```

## 安装整包

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.2.0/wheelshed-ui-0.2.0.tgz
```

在全局样式中引入一次：

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

按需导入组件：

```tsx
import { Button } from "@wheelshed/ui/button";
```

主题默认跟随系统，也可以在 `html` 元素上设置 `data-theme="dark"` 或 `data-theme="light"`。详见[主题与样式](https://wheelshed.github.io/ui/docs/styling/)与[组件组合](https://wheelshed.github.io/ui/docs/composition/)。

[贡献指南](CONTRIBUTING.md) · [反馈问题](https://github.com/wheelshed/ui/issues) · [MIT 许可](LICENSE)
