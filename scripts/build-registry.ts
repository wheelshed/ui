import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const UI_SRC = path.join(ROOT, "packages/ui/src");
const OUT_DIR = path.join(ROOT, "apps/docs/public/r");

fs.mkdirSync(OUT_DIR, { recursive: true });

interface RegistryFile {
  path: string;
  type: "registry:ui" | "registry:lib" | "registry:style";
  content: string;
}

interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:ui" | "registry:lib" | "registry:style";
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryFile[];
}

function collectComponentFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectComponentFiles(full));
    } else if (entry.name.endsWith(".tsx") && !entry.name.endsWith(".test.tsx")) {
      results.push(full);
    }
  }
  return results.sort();
}

function toTitle(slug: string): string {
  return slug
    .split("-")
    .map((p) => (p === "otp" ? "OTP" : p.charAt(0).toUpperCase() + p.slice(1)))
    .join(" ");
}

function detectDeps(code: string): { deps: string[]; regDeps: string[] } {
  const deps = new Set<string>();
  const regDeps = new Set<string>();

  if (code.includes("@base-ui/react")) deps.add("@base-ui/react");
  if (code.includes("class-variance-authority")) deps.add("class-variance-authority");
  if (code.includes("lucide-react")) deps.add("lucide-react");
  if (code.includes("/lib/cn")) regDeps.add("utils");
  if (code.includes("status-dot")) regDeps.add("status-dot");

  return { deps: [...deps].sort(), regDeps: [...regDeps].sort() };
}

function rewriteImportsForRegistry(code: string): string {
  return code
    .replaceAll('"../../lib/cn"', '"@/lib/utils"')
    .replaceAll('"../lib/cn"', '"@/lib/utils"')
    .replaceAll('"./drafting/status-dot"', '"@/components/ui/status-dot"');
}

const items: RegistryItem[] = [];

// 1. Styles / Tokens item
const tokensCss = fs.readFileSync(path.join(UI_SRC, "styles/tokens.css"), "utf8");
const baseCss = fs.readFileSync(path.join(UI_SRC, "styles/base.css"), "utf8");
const stylesItem: RegistryItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "tokens",
  type: "registry:style",
  title: "Wheel Shed Drafting Tokens",
  description:
    "Vellum light & obsidian graphite dark design tokens with Tailwind v4 @theme inline.",
  files: [
    { path: "styles/wheelshed-tokens.css", type: "registry:style", content: tokensCss },
    { path: "styles/wheelshed-base.css", type: "registry:style", content: baseCss },
  ],
};
items.push(stylesItem);

// 2. Utils item
const cnCode = fs.readFileSync(path.join(UI_SRC, "lib/cn.ts"), "utf8");
const utilsItem: RegistryItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "utils",
  type: "registry:lib",
  title: "ClassName Utility",
  description: "clsx + tailwind-merge helper.",
  dependencies: ["clsx", "tailwind-merge"],
  files: [{ path: "lib/utils.ts", type: "registry:lib", content: cnCode }],
};
items.push(utilsItem);

// 3. All UI components
const files = collectComponentFiles(path.join(UI_SRC, "components"));
for (const file of files) {
  const slug = path.basename(file, ".tsx");
  const raw = fs.readFileSync(file, "utf8");
  const { deps, regDeps } = detectDeps(raw);
  const rewritten = rewriteImportsForRegistry(raw);

  const item: RegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    type: "registry:ui",
    title: toTitle(slug),
    description: `Wheel Shed industrial drafting ${toTitle(slug)} primitive built on Base UI.`,
    ...(deps.length > 0 ? { dependencies: deps } : {}),
    ...(regDeps.length > 0 ? { registryDependencies: regDeps } : {}),
    files: [
      {
        path: `components/ui/${slug}.tsx`,
        type: "registry:ui",
        content: rewritten,
      },
    ],
  };

  items.push(item);
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.json`), `${JSON.stringify(item, null, 2)}\n`);
}

fs.writeFileSync(path.join(OUT_DIR, "tokens.json"), `${JSON.stringify(stylesItem, null, 2)}\n`);
fs.writeFileSync(path.join(OUT_DIR, "utils.json"), `${JSON.stringify(utilsItem, null, 2)}\n`);

const indexDoc = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "wheelshed-ui",
  homepage: "https://wheelshed.github.io/ui/",
  items: items.map(({ $schema: _s, files: _f, ...meta }) => meta),
};
fs.writeFileSync(path.join(OUT_DIR, "index.json"), `${JSON.stringify(indexDoc, null, 2)}\n`);

console.log(`Built shadcn registry: ${items.length} items -> ${OUT_DIR}`);
