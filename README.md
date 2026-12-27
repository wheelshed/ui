# Wheel Shed UI

React components for building tools. Built with [Base UI](https://base-ui.com/react) and [Tailwind CSS v4](https://tailwindcss.com/).

[Documentation](https://wheelshed.github.io/ui/#/docs/introduction) · [51 components](https://wheelshed.github.io/ui/#/components) · [Workbench](https://wheelshed.github.io/ui/#/bench) · [简体中文](README.zh-CN.md)

[![Wheel Shed UI showing the constant-width drawing and live component examples](apps/docs/public/preview.png)](https://wheelshed.github.io/ui/)

## Try it

- [Rename a project](https://wheelshed.github.io/ui/#/docs/components/dialog) with a controlled dialog. Cancel with Escape and check where focus returns.
- [Filter and tag skills](https://wheelshed.github.io/ui/#/docs/components/combobox?section=ex-multiple) with a multi-select combobox.
- [Set a price range](https://wheelshed.github.io/ui/#/docs/components/slider?section=ex-range) with two individually named thumbs.
- [Rotate a Reuleaux triangle](https://wheelshed.github.io/ui/#/bench), change units and export the drawing as a physical-size SVG.

The docs run the examples you copy. Pick an installation method and the code samples use the corresponding imports. Choose English or 简体中文 in the header.

## Copy a component

In a React 19 project with Tailwind CSS v4 and [shadcn initialized](https://ui.shadcn.com/docs/installation), run

```sh
npx shadcn@latest add https://wheelshed.github.io/ui/r/button.json
```

The registry adds the source, dependencies, shared styles and a class helper in `lib/wheelshed.ts`. Review changes if your project already has a button at the same path.

```tsx
import { Button } from "@/components/ui/button";

export function ProjectsLink() {
  return (
    <Button variant="solid" render={<a href="/projects" />}>
      Projects
    </Button>
  );
}
```

## Install the package

The [v0.1.0 release](https://github.com/wheelshed/ui/releases/tag/v0.1.0) includes a package archive.

```sh
npm install https://github.com/wheelshed/ui/releases/download/v0.1.0/wheelshed-ui-0.1.0.tgz
```

Import the styles once in your global CSS.

```css
@import "tailwindcss";
@import "@wheelshed/ui/styles.css";
```

Import a component from its own module.

```tsx
import { Button } from "@wheelshed/ui/button";
```

For dark mode, follow the system preference or set `data-theme="dark"` on the document root. See [theming](https://wheelshed.github.io/ui/#/docs/styling) and [composition](https://wheelshed.github.io/ui/#/docs/composition).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development, the registry generator and release checks. [Open an issue](https://github.com/wheelshed/ui/issues) with a small reproduction if a component gets in your way.

## Acknowledgments

Thanks to [Base UI](https://github.com/mui/base-ui) for the interaction primitives. We studied [coss ui](https://github.com/cosscom/ui), [9ui](https://github.com/borabaloglu/9ui), [shadcn/ui](https://github.com/shadcn-ui/ui) and [Appica UI](https://github.com/appica-dev/appica-ui) while designing the documentation and source distribution.

[MIT](LICENSE) · The documentation uses [Figtree](apps/docs/public/fonts/OFL.txt) under the SIL Open Font License.
