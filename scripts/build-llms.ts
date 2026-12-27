import fs from "node:fs";
import path from "node:path";
import { BLOCKS } from "../apps/docs/src/docs/blocks";
import { CATALOG } from "../apps/docs/src/docs/catalog";
import { PACKAGE_SPEC, SITE } from "../apps/docs/src/docs/distribution";

const out = path.resolve(import.meta.dirname, "../apps/docs/public");
const home = SITE;
const lines = [
  "# Wheel Shed UI",
  "",
  "> React 19 components built on Base UI and Tailwind CSS v4.",
  "",
  "## Installation",
  "",
  `- Install with \`pnpm add ${PACKAGE_SPEC}\`. Import \`tailwindcss\` then \`@wheelshed/ui/styles.css\` in your global CSS.`,
  "- To own the source in an initialized shadcn project, run `pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/button.json` and import from `@/components/ui/button`.",
  "- Use `render={<Button />}` on triggers. Use `nativeButton={false}` when a custom component renders a non-button element.",
  "",
  `- [Complete Markdown reference](${home}llms-full.txt). Each component also has an English \`index.md\` and a Chinese \`zh.md\` at its documentation URL.`,
  "",
  "## Blocks",
  "",
  ...BLOCKS.map(
    ({ slug, title, description }) =>
      `- [${title.en}](${home}r/${slug}.json) — ${description.en} Default import from \`@/components/${slug}\`. For Chinese, install \`${slug}-zh.json\` instead.`,
  ),
  "",
  "## Components",
  "",
  ...CATALOG.map(
    ({ slug, title, description }) =>
      `- [${title}](${home}r/${slug}.json) — ${description.en} Import from \`@wheelshed/ui/${slug}\`. [Docs](${home}docs/components/${slug}/index.md).`,
  ),
];
const skill = `---
name: wheelshed-ui
description: Build React interfaces with Wheel Shed UI and Base UI composition.
---

${lines.slice(0, 10).join("\n")}

## Example

\`\`\`tsx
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
\`\`\`

- Keep labels associated with each control. Use Field, FieldLabel, FieldError and a named input for form validation.
- Expose a name for icon-only buttons and use DialogTitle in each dialog.
- Use \`data-theme="light"\` or \`data-theme="dark"\` on the document root so portal content inherits the same theme.
- See [the component index](${home}llms.txt) and [source registry](${home}r/index.json).
`;
fs.writeFileSync(path.join(out, "llms.txt"), `${lines.join("\n")}\n`);
fs.writeFileSync(path.join(out, "SKILL.md"), skill);
