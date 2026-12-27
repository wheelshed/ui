import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { examplesPlugin } from "./examples-plugin.ts";

const source = fileURLToPath(new URL("../../packages/ui/src/", import.meta.url));

export default defineConfig(({ command }) => ({
  base: "/ui/",
  plugins: [react(), tailwindcss(), examplesPlugin()],
  resolve: {
    // Watch component sources during development. Production uses the packed entry points.
    alias:
      command === "serve"
        ? [
            { find: /^@wheelshed\/ui$/, replacement: `${source}index.ts` },
            { find: "@wheelshed/ui/styles.css", replacement: `${source}styles/index.css` },
            {
              find: /^@wheelshed\/ui\/(drafting-canvas|ruler-frame|status-dot)$/,
              replacement: `${source}components/drafting/$1.tsx`,
            },
            { find: /^@wheelshed\/ui\/([\w-]+)$/, replacement: `${source}components/$1.tsx` },
          ]
        : [],
    dedupe: ["react", "react-dom", "@base-ui/react"],
  },
  build: { outDir: "dist", sourcemap: false },
}));
