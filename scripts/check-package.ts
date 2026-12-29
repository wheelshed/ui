import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { BLOCKS, blockId, blockUsage } from "../apps/docs/src/docs/blocks";
import { CATALOG } from "../apps/docs/src/docs/catalog";
import { controls } from "../apps/docs/src/docs/controls";
import { PACKAGE_SPEC, RELEASE, REPO } from "../apps/docs/src/docs/distribution";
import { reference } from "../apps/docs/src/docs/reference";
import { EXAMPLES } from "../apps/docs/src/docs/registry";
import { usage } from "../apps/docs/src/docs/usage";
import { checkExampleProject } from "./check-example-project.ts";
import { localizeExample } from "./localize-example.ts";

const root = path.resolve(import.meta.dirname, "..");
const library = path.join(root, "packages/ui");
const docs = path.join(root, "apps/docs");
const registry = path.join(docs, "public/r");
const examples = path.join(docs, "src/examples");
const read = (file: string) => fs.readFileSync(file, "utf8");
const pkg = JSON.parse(read(path.join(library, "package.json")));
const [pack] = JSON.parse(
  execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], {
    cwd: library,
    encoding: "utf8",
  }),
);
const shipped = new Set<string>(pack.files.map(({ path }: { path: string }) => path));
const tag = `v${pkg.version}`;
assert.equal(RELEASE, `${REPO}/releases/tag/${tag}`);
assert.equal(PACKAGE_SPEC, `${REPO}/releases/download/${tag}/${pack.filename}`);
for (const file of ["README.md", "README.zh-CN.md", "packages/ui/README.md"]) {
  assert.ok(
    read(path.join(root, file)).includes(`npm install ${PACKAGE_SPEC}`),
    `Stale package install command in ${file}`,
  );
}
const check = (file: string) =>
  assert.ok(shipped.has(file.replace(/^\.\//, "")), `Missing package file: ${file}`);
for (const target of Object.values<string | Record<string, string>>(pkg.exports)) {
  for (const file of typeof target === "string" ? [target] : Object.values(target)) check(file);
}
for (const file of [
  "LICENSE",
  "README.md",
  "dist/styles/tokens.css",
  "dist/styles/base.css",
  "dist/lib/cn.mjs",
])
  check(file);
for (const file of shipped) assert.doesNotMatch(file, /(__tests__|\.test\.|\.env|\.npmrc)/);
const all = JSON.parse(read(path.join(registry, "index.json"))).items as { name: string }[];
const names = new Set(all.map((item) => item.name));
const slugs = CATALOG.map((item) => item.slug);
const blockIds = BLOCKS.flatMap(({ slug }) => [blockId(slug, "en"), blockId(slug, "zh")]);
assert.deepEqual(names, new Set([...slugs, ...blockIds, "tokens", "utils"]));
assert.equal(names.size, all.length);
assert.deepEqual(new Set(Object.keys(reference)), new Set(slugs));
const ids = slugs.flatMap((slug) => [
  slug,
  ...(EXAMPLES[slug] ?? []).map((ex) => `${slug}-${ex.id}`),
]);
assert.deepEqual(
  new Set(fs.readdirSync(examples).filter((f) => f.endsWith(".tsx"))),
  new Set(ids.map((id) => `${id}.tsx`)),
);
for (const { slug, group } of CATALOG) {
  const entry = pkg.exports[`./${slug}`];
  const src = read(
    path.join(library, "src/components", group === "drafting" ? "drafting" : "", `${slug}.tsx`),
  );
  if (src.startsWith('"use client"')) {
    assert.ok(
      read(path.join(library, entry.import)).startsWith('"use client"'),
      `Lost client directive in ${slug}`,
    );
  }
}

// Type-check exactly the snippets displayed to a reader, with either distribution.
const dir = fs.mkdtempSync(path.join(library, ".examples-"));
try {
  const files: string[] = [];
  const write = (name: string, source: string) => {
    const target = path.resolve(dir, name);
    assert.ok(target.startsWith(dir + path.sep));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, source);
    files.push(target);
  };
  for (const name of names) {
    const item = JSON.parse(read(path.join(registry, `${name}.json`)));
    const deps = new Set<string>();
    for (const url of item.registryDependencies ?? []) {
      const dep = path.basename(new URL(url).pathname, ".json");
      assert.ok(names.has(dep), `Missing registry dependency for ${name}: ${dep}`);
      deps.add(dep);
    }
    for (const file of item.files ?? []) {
      for (const { fileName } of ts.preProcessFile(file.content, true, true).importedFiles) {
        if (!fileName.startsWith("@/")) continue;
        const dep = fileName === "@/lib/wheelshed" ? "utils" : path.basename(fileName);
        assert.ok(deps.has(dep), `Undeclared registry dependency for ${name}: ${dep}`);
      }
      write(file.path, file.content);
    }
  }
  for (const { slug } of BLOCKS) {
    for (const locale of ["en", "zh"] as const) {
      write(`usage/${locale}/${slug}.tsx`, blockUsage(slug, locale));
    }
  }
  for (const id of [...ids, ...BLOCKS.map((block) => block.slug)]) {
    const isBlock = blockIds.includes(id);
    const source = read(path.join(docs, "src", isBlock ? "blocks" : "examples", `${id}.tsx`));
    for (const locale of ["en", "zh"] as const) {
      const localized = await localizeExample(source, locale);
      // Check every interactive prop choice in the same import scope as its example.
      const variants =
        controls[id]?.flatMap(({ prop, values }) =>
          (values ?? [true, false]).map((value) => usage(id, { [prop]: value }, locale)),
        ) ?? [];
      const baseUsage = usage(id, {}, locale);
      if (baseUsage) variants.push(baseUsage);
      const checked = [
        localized,
        ...Array.from(new Set(variants), (jsx) => {
          assert.ok(jsx.startsWith("<"), `Missing public JSX for ${id}`);
          return `void (${jsx});`;
        }),
      ].join("\n");
      write(`package/${locale}/${id}.tsx`, checked);
      const local = localized.replaceAll("@wheelshed/ui/", "@/components/ui/");
      checkExampleProject(docs, id, locale, true, local);
      checkExampleProject(docs, id, locale, false, localized);
      if (isBlock) {
        const name = blockId(id, locale);
        assert.equal(read(path.join(dir, "components", `${name}.tsx`)), local);
      } else {
        write(
          `registry/${locale}/${id}.tsx`,
          checked.replaceAll("@wheelshed/ui/", "@/components/ui/"),
        );
      }
    }
  }
  const program = ts.createProgram(files, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    types: ["react", "react-dom"],
    typeRoots: [path.join(library, "node_modules/@types")],
    paths: { "@/*": [path.join(dir, "*")] },
    strict: true,
    noEmit: true,
    skipLibCheck: true,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length)
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(diagnostics.slice(0, 10), {
        getCanonicalFileName: (name) => name,
        getCurrentDirectory: () => root,
        getNewLine: () => "\n",
      }),
    );
  console.log(
    `Verified ${pkg.name}@${pkg.version} (${pack.size} bytes), ${slugs.length} components, ${ids.length} examples and ${BLOCKS.length} blocks in both languages and install modes, including ${(ids.length + BLOCKS.length) * 4} downloadable projects.`,
  );
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
