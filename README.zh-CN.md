# Wheel Shed UI

面向工具类应用的 React 组件库，基于 [Base UI](https://base-ui.com/react) 和 [Tailwind CSS v4](https://tailwindcss.com/) 构建。

[文档](https://wheelshed.github.io/ui/docs/introduction/) · [51 个组件](https://wheelshed.github.io/ui/components/) · [组合示例](https://wheelshed.github.io/ui/blocks/file-table/) · [工作台](https://wheelshed.github.io/ui/bench/) · [English](README.md)

[![Wheel Shed UI 首页的等宽曲线制图工具和可排序文件表格](apps/docs/public/preview.png)](https://wheelshed.github.io/ui/)

## 试用

[下载中文按钮示例](https://wheelshed.github.io/ui/projects/zh/source/wheelshed-button.zip)。解压后进入项目目录，在 Node.js 22.13 或更新版本中依次执行 `npm install` 和 `npm run dev`。文档中每个示例都能单独下载成 Vite 项目。

- [重命名项目](https://wheelshed.github.io/ui/docs/components/dialog/)，按 Escape 取消，观察焦点如何回到触发按钮。
- [按关键词选择技能](https://wheelshed.github.io/ui/docs/components/combobox/?section=ex-multiple)，添加或移除多个标签。
- [选择价格区间](https://wheelshed.github.io/ui/docs/components/slider/?section=ex-range)，试试用键盘分别调节两个滑块。
- [编辑主题](https://wheelshed.github.io/ui/docs/styling/)，同时预览明暗效果，复制 CSS 或分享主题链接。
- [调整文件表格宽度](https://wheelshed.github.io/ui/blocks/file-table/)。在桌面预览工具栏点开量尺，按 Home 键查看 320 px 下的布局，筛选条件会保留。
- [并排试用两个组件](https://wheelshed.github.io/ui/bench/?compare=slider%2Cnumber-field)，调整参数、分享配置、一起安装。
- [旋转勒洛三角形](https://wheelshed.github.io/ui/bench/?tool=drawing)，切换单位并导出保留实际尺寸的 SVG。

通过页头的语言按钮切换中英文。每个示例的代码都来自页面里的实际演示，导入路径会跟着安装方式变化。

## 复制组件源码

在已配置 Tailwind CSS v4 和 [shadcn](https://ui.shadcn.com/docs/installation) 的 React 19 项目中执行

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/button.json
```

命令会添加组件、依赖、共享样式和 `lib/wheelshed.ts`。如果项目中已有同名组件，请先核对文件差异。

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

[文件表格](https://wheelshed.github.io/ui/blocks/file-table/)支持搜索、排序、多选和 CSV 导出。[制图纸](https://wheelshed.github.io/ui/blocks/grid-paper/)可以设置纸张、间距和方向，下载带实际尺寸的 SVG。下面两条命令可以分别安装中文版本及对应依赖。

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/file-table-zh.json
npx shadcn@latest add https://wheelshed.github.io/ui/r/grid-paper-zh.json
```

```tsx
import FileTable from "@/components/file-table-zh";

export function Drawings() {
  return <FileTable files={[{ id: "01", name: "装配图.pdf", bytes: 242000, revision: "A.01" }]} />;
}
```

## 安装整包

[v0.2.0](https://github.com/wheelshed/ui/releases/tag/v0.2.0) 默认使用羊皮纸和石墨配色，控件圆角为 2 px，面板为 4 px。用过自定义强调色的项目可以重新[生成主题 CSS](https://wheelshed.github.io/ui/docs/styling/?section=override)，补上用于滑轨和选中标记的 `--ws-indicator`。

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.2.0/wheelshed-ui-0.2.0.tgz
```

在全局样式中引入一次

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

在组件中按需导入

```tsx
import { Button } from "@wheelshed/ui/button";
```

主题默认跟随系统，也可以在 html 元素上设置 `data-theme="dark"`。参见[主题与样式](https://wheelshed.github.io/ui/docs/styling/)和[组件组合](https://wheelshed.github.io/ui/docs/composition/)。

[贡献指南](CONTRIBUTING.md) · [反馈问题](https://github.com/wheelshed/ui/issues) · [MIT 许可](LICENSE)
