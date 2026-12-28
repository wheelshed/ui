import fs from "node:fs";
import path from "node:path";
import { strToU8, zipSync } from "fflate";
import { PACKAGE_SPEC } from "../apps/docs/src/docs/distribution.ts";
import { exampleCode, exampleDeps } from "../apps/docs/src/docs/example-code.ts";
import type { Locale } from "../apps/docs/src/docs/i18n";

interface RegistryItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; content: string }[];
}

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
const bootstrap = `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Example from "./example";
import "./index.css";
import "./ink.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl items-center justify-center p-4 sm:p-10">
      <Example />
    </main>
  </StrictMode>,
);
`;

const viteConfig = `import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
`;

const tsconfig = {
  compilerOptions: {
    target: "ES2022",
    lib: ["DOM", "DOM.Iterable", "ES2022"],
    module: "ESNext",
    moduleResolution: "Bundler",
    jsx: "react-jsx",
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    paths: { "@/*": ["./src/*"] },
    types: ["vite/client", "node"],
  },
  include: ["src", "vite.config.ts"],
};

const components = {
  $schema: "https://ui.shadcn.com/schema.json",
  style: "base-nova",
  rsc: false,
  tsx: true,
  tailwind: {
    config: "",
    css: "src/index.css",
    baseColor: "neutral",
    cssVariables: true,
    prefix: "",
  },
  iconLibrary: "lucide",
  aliases: {
    components: "@/components",
    utils: "@/lib/utils",
    ui: "@/components/ui",
    lib: "@/lib",
    hooks: "@/hooks",
  },
};

// Build the base archives on the server. Resolve versions from the workspace lock.
export function createProjectBuilder(root: string) {
  const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
  const resolveVersion = (name: string) => {
    for (const folder of ["apps/docs", "packages/ui", "."]) {
      const file = path.join(folder, "node_modules", name, "package.json");
      if (fs.existsSync(path.join(root, file))) return JSON.parse(read(file)).version as string;
    }
    throw new Error(`Unresolved project dependency: ${name}`);
  };
  const versions = (names: Iterable<string>) =>
    Object.fromEntries([...names].sort().map((name) => [name, resolveVersion(name)]));
  const devDependencies = versions([
    "@tailwindcss/vite",
    "@types/node",
    "@types/react",
    "@types/react-dom",
    "@vitejs/plugin-react",
    "tailwindcss",
    "typescript",
    "vite",
  ]);
  const license = read("LICENSE");
  const favicon = read("apps/docs/public/favicon.svg");
  const palette = read("apps/docs/src/styles/ink.css");
  return (id: string, source: string, locale: Locale, local: boolean) => {
    const zh = locale === "zh";
    const name = `wheelshed-${id}`;
    const modules = new Set(["react", "react-dom"]);
    if (source.includes('from "lucide-react"')) modules.add("lucide-react");
    const files: Record<string, string> = {
      LICENSE: license,
      ".gitignore": "node_modules/\ndist/\n*.local\n",
      "public/favicon.svg": favicon,
      "src/example.tsx": exampleCode(source, local),
      "src/main.tsx": bootstrap,
      "src/ink.css": palette,
      "tsconfig.json": json(tsconfig),
      "vite.config.ts": viteConfig,
      "index.html": `<!doctype html>
<html lang="${zh ? "zh-CN" : "en"}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>${id} · Wheel Shed UI</title>
  </head>
  <body class="ws-root">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
    };
    const seen = new Set<string>();
    function include(slug: string) {
      if (slug === "tokens" || seen.has(slug)) return;
      if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid component: ${slug}`);
      seen.add(slug);
      const item: RegistryItem = JSON.parse(read(`apps/docs/public/r/${slug}.json`));
      for (const file of item.files ?? []) {
        if (!/^(components|lib)\/[a-z0-9/-]+\.tsx?$/.test(file.path))
          throw new Error(`Unexpected path: ${file.path}`);
        files[`src/${file.path}`] = file.content;
      }
      for (const dep of item.dependencies ?? []) modules.add(dep.replace(/@[^@/]+$/, ""));
      for (const url of item.registryDependencies ?? [])
        include(path.basename(new URL(url).pathname, ".json"));
    }
    const css = ['@import "tailwindcss";'];
    if (local) {
      for (const slug of exampleDeps(source)) include(slug);
      files["components.json"] = json(components);
      css.push(read("packages/ui/src/styles/tokens.css"), read("packages/ui/src/styles/base.css"));
    } else {
      css.push('@import "@wheelshed/ui/styles.css";');
    }
    css.push("#root {\n  isolation: isolate;\n}\n");
    files["src/index.css"] = css.join("\n");
    files["package.json"] = json({
      name,
      private: true,
      version: "0.0.0",
      type: "module",
      scripts: { dev: "vite", build: "tsc --noEmit && vite build", preview: "vite preview" },
      dependencies: { ...versions(modules), ...(!local && { "@wheelshed/ui": PACKAGE_SPEC }) },
      devDependencies,
    });
    files["README.md"] = [
      `# Wheel Shed UI · ${id}`,
      zh
        ? "在这个目录中用 Node.js 22.13 或更新版本运行"
        : "Run these commands here with Node.js 22.13 or later.",
      "```sh\nnpm install\nnpm run dev\n```",
      zh
        ? "打开终端显示的地址。编辑 `src/example.tsx` 调整示例，运行 `npm run build` 检查类型并构建。"
        : "Open the URL printed by Vite. Edit `src/example.tsx` and run `npm run build` to type-check and build.",
      local
        ? zh
          ? "组件源码位于 `src/components/ui`，主题在 `src/index.css`。"
          : "Find the component sources in `src/components/ui` and the theme in `src/index.css`."
        : zh
          ? "示例使用 `@wheelshed/ui` 整包，在 `src/index.css` 中加载样式。"
          : "This project uses the `@wheelshed/ui` package and loads its styles in `src/index.css`.",
      zh
        ? "示例用的是文档站的蓝墨配色。删除 `src/main.tsx` 里对 `./ink.css` 的导入即可恢复组件库默认配色。"
        : "This example uses the documentation site's blue ink palette. Remove the `./ink.css` import in `src/main.tsx` to restore the default colors.",
      "[Wheel Shed UI](https://wheelshed.github.io/ui/) · [MIT](LICENSE)\n",
    ].join("\n\n");

    return zipSync(
      Object.fromEntries(
        Object.entries(files).map(([file, text]) => [`${name}/${file}`, strToU8(text)]),
      ),
      { level: 6, mtime: new Date(2000, 0, 1) },
    );
  };
}
