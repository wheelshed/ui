import fs from "node:fs";
import path from "node:path";
import postcss, { type Container } from "postcss";
import ts from "typescript";
import { BLOCKS } from "../apps/docs/src/docs/blocks";
import { CATALOG, displayTitle } from "../apps/docs/src/docs/catalog";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "packages/ui/src");
const out = path.join(root, "apps/docs/public/r");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "packages/ui/package.json"), "utf8"));
const base = process.env.REGISTRY_URL ?? new URL("r/", pkg.homepage).href;
const url = (name: string) => new URL(`${name}.json`, base).href;
const read = (file: string) => fs.readFileSync(path.join(src, file), "utf8");
const schema = "https://ui.shadcn.com/schema/registry-item.json";

type FileType = "registry:component" | "registry:lib" | "registry:ui";
interface Item {
  name: string;
  type: FileType | "registry:style" | "registry:block";
  title: string;
  description: string;
  files?: { path: string; type: FileType; content: string }[];
  dependencies?: string[];
  registryDependencies?: string[];
  css?: Rules;
  cssVars?: { theme: Rules };
}
interface Rules {
  [key: string]: Rules | string;
}

function rules(container: Container): Rules {
  const result: Rules = {};
  for (const node of container.nodes ?? []) {
    if (node.type === "decl") {
      result[node.prop] = node.value + (node.important ? " !important" : "");
    } else if (node.type === "atrule" || node.type === "rule") {
      const key = node.type === "rule" ? node.selector : `@${node.name} ${node.params}`;
      result[key] = rules(node);
    }
  }
  return result;
}

const css = rules(postcss.parse([read("styles/tokens.css"), read("styles/base.css")].join("\n")));
const { "@theme inline": theme, ...styles } = css;
if (!theme || typeof theme === "string") throw new Error("Missing Tailwind theme");
const tokens: Item = {
  name: "tokens",
  type: "registry:style",
  title: "Wheel Shed 主题",
  description: "适用于 Tailwind CSS v4 的精密工业极简配色、字体栈与基础控件样式。",
  cssVars: { theme: Object.fromEntries(Object.entries(theme).map(([k, v]) => [k.slice(2), v])) },
  css: styles,
};

const utils: Item = {
  name: "utils",
  type: "registry:lib",
  title: "Wheel Shed 类名合并",
  description: "合并 Tailwind 工具类与 Base UI 状态回调。",
  dependencies: ["clsx", "tailwind-merge"],
  files: [{ path: "lib/wheelshed.ts", type: "registry:lib", content: read("lib/cn.ts") }],
};

const paths = new Map<string, string>();
for (const file of fs.readdirSync(path.join(src, "components"), {
  recursive: true,
  encoding: "utf8",
})) {
  if (!file.endsWith(".tsx") || file.endsWith(".test.tsx")) continue;
  const name = path.basename(file, ".tsx");
  paths.set(name, path.join("components", file));
}
if (paths.size !== CATALOG.length || new Set(CATALOG.map((c) => c.slug)).size !== CATALOG.length) {
  throw new Error("The UI sources and component catalog do not match");
}

const iconSources: string[] = [];
const components = CATALOG.map((entry): Item => {
  const { slug: name, description } = entry;
  const file = paths.get(name);
  if (!file || !pkg.exports[`./${name}`]) throw new Error(`Missing source or export for ${name}`);
  let content = read(file);
  const deps = new Set<string>();
  const local = new Set(["tokens"]);
  for (const { fileName: specifier } of ts.preProcessFile(content, true, true).importedFiles) {
    if (specifier.startsWith(".")) {
      const shared = specifier.endsWith("/lib/cn");
      const slug = shared ? "utils" : path.basename(specifier);
      if (!shared && !paths.has(slug)) throw new Error(`Unknown import ${specifier}`);
      local.add(slug);
      content = content.replaceAll(
        `"${specifier}"`,
        shared ? '"@/lib/wheelshed"' : `"@/components/ui/${slug}"`,
      );
    } else if (specifier !== "react" && specifier !== "react-dom") {
      const dep = specifier
        .split("/")
        .slice(0, specifier.startsWith("@") ? 2 : 1)
        .join("/");
      if (!pkg.dependencies[dep]) throw new Error(`Missing package dependency ${dep}`);
      deps.add(dep === "@base-ui/react" ? `${dep}@${pkg.dependencies[dep]}` : dep);
    }
  }
  if (deps.has("lucide-react")) iconSources.push(name);
  return {
    name,
    type: "registry:ui",
    title: displayTitle(entry),
    description,
    ...(deps.size && { dependencies: [...deps].sort() }),
    registryDependencies: [...local].sort().map(url),
    files: [{ path: `components/ui/${name}.tsx`, type: "registry:ui", content }],
  };
});

fs.mkdirSync(out, { recursive: true });
const write = (name: string, data: unknown) =>
  fs.writeFileSync(path.join(out, `${name}.json`), `${JSON.stringify(data, null, 2)}\n`);

const blocks: Item[] = [];
for (const { slug, title, description } of BLOCKS) {
  const source = fs.readFileSync(path.join(root, "apps/docs/src/blocks", `${slug}.tsx`), "utf8");
  const deps = new Set<string>();
  const registry = new Set<string>();
  for (const { fileName } of ts.preProcessFile(source, true, true).importedFiles) {
    if (fileName.startsWith("@wheelshed/ui/")) {
      const component = path.basename(fileName);
      if (!paths.has(component)) throw new Error(`Missing block dependency ${fileName}`);
      registry.add(component);
    } else if (fileName !== "react" && fileName !== "react-dom") {
      if (!pkg.dependencies[fileName]) throw new Error(`Unknown block import ${fileName}`);
      deps.add(fileName);
    }
  }
  blocks.push({
    name: slug,
    type: "registry:block",
    title,
    description,
    dependencies: [...deps].sort(),
    registryDependencies: [...registry].sort().map(url),
    files: [
      {
        path: `components/${slug}.tsx`,
        type: "registry:component",
        content: source.replaceAll("@wheelshed/ui/", "@/components/ui/"),
      },
    ],
  });
}

// 清理旧的 -zh 后缀注册表清单。
for (const stale of ["file-table-zh.json", "grid-paper-zh.json"]) {
  fs.rmSync(path.join(out, stale), { force: true });
}

const items = [tokens, utils, ...components, ...blocks];
for (const item of items) write(item.name, { $schema: schema, ...item });
const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "wheelshed-ui",
  homepage: pkg.homepage,
  items: items.map(({ files, css: _css, cssVars: _cssVars, ...item }) => ({
    ...item,
    ...(files && { files: files.map(({ content: _content, ...file }) => file) }),
  })),
};
write("index", index);

const generated = path.resolve(root, "apps/docs/src/generated");
fs.mkdirSync(generated, { recursive: true });
const providers = new Set(iconSources);
for (let count = -1; count !== providers.size; ) {
  count = providers.size;
  for (const item of components) {
    if (item.registryDependencies?.some((dep) => providers.has(path.basename(dep, ".json"))))
      providers.add(item.name);
  }
}
fs.writeFileSync(
  path.join(generated, "icon-sources.json"),
  `${JSON.stringify([...providers].sort(), null, 2)}\n`,
);
console.log(`Built ${components.length} components, ${BLOCKS.length} blocks, theme and utilities`);
