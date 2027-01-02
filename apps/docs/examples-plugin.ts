import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tsImport } from "tsx/esm/api";
import type { Plugin } from "vite";
import { createProjectBuilder } from "../../scripts/example-project.ts";
import { projectPath } from "./src/docs/distribution.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const docs = path.join(root, "apps/docs");

export function examplesPlugin(): Plugin {
  const project = createProjectBuilder(root);
  const examples = new Map<string, string>();
  return {
    name: "wheelshed:examples",
    enforce: "pre",
    async load(id) {
      const [file, query] = id.split("?");
      if (!file?.endsWith(".tsx") || !query?.includes("example-source")) return;
      const source = await readFile(file, "utf8");
      examples.set(path.basename(file, ".tsx"), source);
      return `export default ${JSON.stringify(source)}`;
    },
    async writeBundle({ dir }) {
      if (!dir || !examples.size) return;
      const { writePages }: typeof import("./static-pages.tsx") = await tsImport(
        "./static-pages.tsx",
        import.meta.url,
      );
      await writePages(dir, examples);
      for (const local of [true, false]) {
        const dest = path.dirname(path.join(dir, projectPath("example", local)));
        await mkdir(dest, { recursive: true });
        for (const [id, source] of examples) {
          const zip = project(id, source, local);
          await writeFile(path.join(dir, projectPath(id, local)), zip);
        }
      }
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (!url?.startsWith(server.config.base)) return next();
        const route = url.slice(server.config.base.length);
        const match = /^projects\/(source|package)\/wheelshed-([a-z0-9-]+)\.zip$/.exec(route);
        if (!match) return next();
        const [, mode, id] = match;
        const file = ["examples", "blocks"]
          .map((folder) => path.join(docs, "src", folder, `${id}.tsx`))
          .find(existsSync);
        if (!file || !id) {
          res.statusCode = 404;
          res.end();
          return;
        }
        try {
          const source = await readFile(file, "utf8");
          const zip = project(id, source, mode === "source");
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
