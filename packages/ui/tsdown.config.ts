import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/components/**/*.tsx", "!**/*.test.tsx"],
  format: ["esm"],
  dts: true,
  clean: true,
  unbundle: true,
  sourcemap: true,
  copy: [{ from: "src/styles", to: "dist" }],
  deps: {
    onlyBundle: false,
    neverBundle: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "@base-ui/react",
      /^@base-ui\/react\/.+/,
      "lucide-react",
      "clsx",
      "tailwind-merge",
      "class-variance-authority",
    ],
  },
});
