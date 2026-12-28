---
name: wheelshed-ui
description: Build React interfaces with Wheel Shed UI and Base UI composition.
---

# Wheel Shed UI

> React 19 components built on Base UI and Tailwind CSS v4.

## Installation

- Install with `pnpm add https://github.com/wheelshed/ui/releases/download/v0.2.0/wheelshed-ui-0.2.0.tgz`. Import `tailwindcss` then `@wheelshed/ui/styles.css` in your global CSS.
- To own the source in an initialized shadcn project, run `pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/button.json` and import from `@/components/ui/button`.
- Use `render={<Button />}` on triggers. Use `nativeButton={false}` when a custom component renders a non-button element.


## Example

```tsx
import { Button } from "@wheelshed/ui/button";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "@wheelshed/ui/dialog";

export function Details() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>View details</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Project details</DialogTitle>
      </DialogPopup>
    </Dialog>
  );
}
```

- Keep labels associated with each control. Use Field, FieldLabel, FieldError and a named input for form validation.
- Expose a name for icon-only buttons and use DialogTitle in each dialog.
- Use `data-theme="light"` or `data-theme="dark"` on the document root so portal content inherits the same theme.
- See [the component index](https://wheelshed.github.io/ui/llms.txt) and [source registry](https://wheelshed.github.io/ui/r/index.json).
