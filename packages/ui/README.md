# @wheelshed/ui

精密工业极简风中文 React 19 组件库，基于 [Base UI](https://base-ui.com/react) 与 [Tailwind CSS v4](https://tailwindcss.com/)。

## 安装

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.3.0/wheelshed-ui-0.3.0.tgz
```

在全局 CSS 中引入一次：

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

按需导入组件：

```tsx
import { Button } from "@wheelshed/ui/button";
```

使用图标组件（如 `lucide-react`）时，请按需在业务项目中安装对应依赖。主题默认跟随系统，可在 `html` 上设置 `data-theme="dark"` 或 `data-theme="light"`。

文档与示例：<https://wheelshed.github.io/ui/> · MIT 许可
