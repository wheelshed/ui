# Wheel Shed UI

精密极简中文 React 组件库，基于 [Base UI](https://base-ui.com/react) 与 [Tailwind CSS v4](https://tailwindcss.com/)。

[文档](https://wheelshed.github.io/ui/docs/introduction/) · [51 个组件](https://wheelshed.github.io/ui/components/) · [组合示例](https://wheelshed.github.io/ui/blocks/file-table/) · [工作台](https://wheelshed.github.io/ui/bench/)

[![Wheel Shed UI](apps/docs/public/preview.png)](https://wheelshed.github.io/ui/)

## 复制源码

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/button.json
```

```tsx
import { Button } from "@/components/ui/button";
```

## 安装整包

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.4.0/wheelshed-ui-0.4.0.tgz
```

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

```tsx
import { Button } from "@wheelshed/ui/button";
```

默认跟随系统明暗主题，可在 `html` 上设置 `data-theme="dark"` 或 `data-theme="light"`。

[贡献指南](CONTRIBUTING.md) · [反馈问题](https://github.com/wheelshed/ui/issues) · [MIT](LICENSE)
