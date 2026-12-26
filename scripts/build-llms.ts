import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const REGISTRY_INDEX = path.join(ROOT, "apps/docs/public/r/index.json");
const OUT_DIR = path.join(ROOT, "apps/docs/public");

interface IndexItem {
  name: string;
  type: string;
  title: string;
  description: string;
}

const registry = JSON.parse(fs.readFileSync(REGISTRY_INDEX, "utf8")) as {
  items: IndexItem[];
};
const uiItems = registry.items.filter((i) => i.type === "registry:ui");

const llmsTxt = `# Wheel Shed UI (@wheelshed/ui)

> Industrial precision & Swiss technical drafting React component library built on @base-ui/react@1.10.0.

## Key Rules
- Built on Base UI (\`@base-ui/react\`), NOT Radix UI.
- Use Base UI's \`render\` prop for composition (e.g. \`<DialogTrigger render={<Button />}>Open</DialogTrigger>\`). Never use Radix \`asChild\`.
- Styled with Tailwind CSS v4 + CSS custom property tokens (\`--ws-bg\`, \`--ws-ink\`, \`--ws-accent\`).
- Strictly ration Signal Orange (\`--ws-accent\`) to 5px status dots, slider/tab/radio precision indicators, and focus/hover 1px hairline borders.
- Import tokens once: \`import "@wheelshed/ui/styles.css";\`

## Installation
- npm package: \`pnpm add @wheelshed/ui @base-ui/react\`
- Registry copy-paste: \`npx shadcn@latest add https://wheelshed.github.io/ui/r/{name}.json\`

## Components (${uiItems.length})
${uiItems.map((item) => `- \`${item.name}\` (\`@wheelshed/ui/${item.name}\`) — ${item.description}`).join("\n")}
`;

const skillMd = `---
name: wheelshed-ui
description: Use @wheelshed/ui (industrial Swiss drafting React components built on @base-ui/react) cleanly without Radix asChild mismatches.
---

# Wheel Shed UI Usage Guide

## Imports & Styling
\`\`\`tsx
import "@wheelshed/ui/styles.css";
import { Button } from "@wheelshed/ui/button";
import { Dialog, DialogPopup, DialogTrigger, DialogTitle } from "@wheelshed/ui/dialog";
\`\`\`

## Base UI Composition (Use \`render\`, Never \`asChild\`)
\`\`\`tsx
<Dialog>
  <DialogTrigger render={<Button variant="default" dot="active" />}>
    Inspect Spec
  </DialogTrigger>
  <DialogPopup>
    <DialogTitle>Tolerance Calibration</DialogTitle>
  </DialogPopup>
</Dialog>
\`\`\`

## Design Discipline
- Preserve 1px hairline borders, 2px/4px tight architectural radii, and \`tabular-nums\` on numeric readouts.
- Keep hardware toggles (\`Toggle\`, \`Button\` with \`dot\`) consistent in height (28px desktop / 26px mobile) and border color; express active state via the 5px Signal Orange status dot.
- Available subpaths (${uiItems.length}): ${uiItems.map((i) => `\`${i.name}\``).join(", ")}.
`;

fs.writeFileSync(path.join(OUT_DIR, "llms.txt"), llmsTxt);
fs.writeFileSync(path.join(OUT_DIR, "SKILL.md"), skillMd);
console.log(`Built llms.txt & SKILL.md (${uiItems.length} components) -> ${OUT_DIR}`);
