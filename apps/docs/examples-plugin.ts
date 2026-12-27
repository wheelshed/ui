import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tsImport } from "tsx/esm/api";
import type { Plugin } from "vite";
import { createProjectBuilder } from "../../scripts/example-project.ts";
import { localizeExample } from "../../scripts/localize-example.ts";
import { projectPath } from "./src/docs/distribution.ts";
import type { BiText } from "./src/docs/i18n";

const root = fileURLToPath(new URL("../../", import.meta.url));
const docs = path.join(root, "apps/docs");
const sources = async (file: string) => {
  const source = await readFile(file, "utf8");
  const [en, zh] = await Promise.all([
    localizeExample(source, "en"),
    localizeExample(source, "zh"),
  ]);
  return { en, zh };
};

export function examplesPlugin(): Plugin {
  const project = createProjectBuilder(root);
  const examples = new Map<string, BiText>();
  return {
    name: "wheelshed:examples",
    enforce: "pre",
    async load(id) {
      const [file, query] = id.split("?");
      if (!file?.endsWith(".tsx") || !query?.includes("example-source")) return;
      const localized = await sources(file);
      examples.set(path.basename(file, ".tsx"), localized);
      return `export default ${JSON.stringify(localized)}`;
    },
    async writeBundle({ dir }) {
      if (!dir || !examples.size) return;
      // Native Vite config loading can strip TypeScript but cannot parse JSX.
      const { writePages }: typeof import("./static-pages.tsx") = await tsImport(
        "./static-pages.tsx",
        import.meta.url,
      );
      await writePages(dir, examples);
      for (const locale of ["en", "zh"] as const) {
        for (const local of [true, false]) {
          const dest = path.dirname(path.join(dir, projectPath("example", locale, local)));
          await mkdir(dest, { recursive: true });
          for (const [id, localized] of examples) {
            const zip = project(id, localized[locale], locale, local);
            await writeFile(path.join(dir, projectPath(id, locale, local)), zip);
          }
        }
      }
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (!url?.startsWith(server.config.base)) return next();
        const route = url.slice(server.config.base.length);
        const match = /^projects\/(zh|en)\/(source|package)\/wheelshed-([a-z0-9-]+)\.zip$/.exec(
          route,
        );
        if (!match) return next();
        const [, lang, mode, id] = match;
        const locale = lang === "zh" ? "zh" : "en";
        const file = ["examples", "blocks"]
          .map((folder) => path.join(docs, "src", folder, `${id}.tsx`))
          .find(existsSync);
        if (!file || !id) {
          res.statusCode = 404;
          res.end();
          return;
        }
        try {
          const localized = await sources(file);
          const zip = project(id, localized[locale], locale, mode === "source");
          res.setHeader("Content-Type", "application/zip");
          res.setHeader("Content-Disposition", `attachment; filename="wheelshed-${id}.zip"`);
          res.end(zip);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}
