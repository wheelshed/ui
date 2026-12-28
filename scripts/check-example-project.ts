import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { strFromU8, unzipSync } from "fflate";
import ts from "typescript";
import { PACKAGE_SPEC, projectPath } from "../apps/docs/src/docs/distribution";
import type { Locale } from "../apps/docs/src/docs/i18n";

export function checkExampleProject(
  docs: string,
  id: string,
  locale: Locale,
  local: boolean,
  expected: string,
) {
  const url = projectPath(id, locale, local);
  const files = unzipSync(fs.readFileSync(path.join(docs, "dist", url)));
  const prefix = `wheelshed-${id}/`;
  const get = (file: string) => {
    const bytes = files[prefix + file];
    assert.ok(bytes, `${url} is missing ${file}`);
    return strFromU8(bytes);
  };
  const manifest = JSON.parse(get("package.json"));
  const deps = { ...manifest.dependencies, ...manifest.devDependencies };
  assert.equal(manifest.private, true);
  assert.equal(deps["@wheelshed/ui"], local ? undefined : PACKAGE_SPEC);
  assert.equal(get("src/example.tsx"), expected);
  assert.equal(get("src/ink.css"), fs.readFileSync(path.join(docs, "src/styles/ink.css"), "utf8"));
  assert.match(get("src/main.tsx"), /import "\.\/index\.css";\s+import "\.\/ink\.css";/);
  assert.match(get("src/index.css"), local ? /--ws-ink:/ : /@import "@wheelshed\/ui\/styles.css"/);
  assert.ok(get("index.html").includes(locale === "zh" ? 'lang="zh-CN"' : 'lang="en"'));
  assert.ok(get("index.html").includes('href="/favicon.svg"'));
  assert.match(get("public/favicon.svg"), /^<svg /);
  for (const file of ["LICENSE", "tsconfig.json", "src/main.tsx", "vite.config.ts", "README.md"])
    get(file);
  if (local) get("components.json");

  for (const [file, data] of Object.entries(files)) {
    assert.ok(file.startsWith(prefix) && !file.includes("..") && !file.includes("\\"), file);
    if (!/\.tsx?$/.test(file)) continue;
    const imports = ts.preProcessFile(strFromU8(data), true, true).importedFiles;
    for (const { fileName } of imports) {
      if (fileName.startsWith("node:")) continue;
      if (fileName.startsWith("@/") || fileName.startsWith(".")) {
        const base = fileName.startsWith("@/")
          ? `${prefix}src/${fileName.slice(2)}`
          : path.posix.join(path.posix.dirname(file), fileName);
        assert.ok(
          ["", ".ts", ".tsx"].some((ext) => !!files[base + ext]),
          `${url} needs ${base} for ${file}`,
        );
      } else {
        const pkg = fileName
          .split("/")
          .slice(0, fileName.startsWith("@") ? 2 : 1)
          .join("/");
        assert.ok(deps[pkg], `${url} needs ${pkg} for ${file}`);
      }
    }
  }
}
