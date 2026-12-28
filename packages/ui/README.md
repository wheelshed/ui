# @wheelshed/ui

React 19 components for forms, overlays and data-rich interfaces. Built with Base UI and Tailwind CSS v4.

[Documentation](https://wheelshed.github.io/ui/) · [Component gallery](https://wheelshed.github.io/ui/components/) · [Source](https://github.com/wheelshed/ui)

## Install

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.2.0/wheelshed-ui-0.2.0.tgz
```

Import the styles once in your Tailwind v4 stylesheet. The package registers its own component directory for class detection.

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

## Compose a dialog

```tsx
import { Button } from "@wheelshed/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@wheelshed/ui/dialog";

export function ProjectDetails() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="solid" />}>Project details</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Atlas</DialogTitle>
        <DialogDescription>Three drawings ready to export.</DialogDescription>
      </DialogPopup>
    </Dialog>
  );
}
```

Set `data-theme="light"` or `data-theme="dark"` on the document root to override the system theme. The default theme uses vellum and graphite surfaces, orange focus rings and 2 px control corners. [Edit a theme](https://wheelshed.github.io/ui/docs/styling/?section=override) and paste the generated variables after the imports to customize the library.

See [installation](https://wheelshed.github.io/ui/docs/installation/) for the shadcn registry and [theming](https://wheelshed.github.io/ui/docs/styling/) for the token list.

[MIT](https://github.com/wheelshed/ui/blob/main/LICENSE)
