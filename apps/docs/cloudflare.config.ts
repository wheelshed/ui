import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "wheelshed-ui",
    compatibilityDate: "2026-12-26",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
