import iconSources from "../generated/icon-sources.json";
import { PACKAGE_SPEC } from "./distribution";
import { exampleDeps } from "./example-code";
import { usePreference } from "./i18n";
import { SITE } from "./registry";

export const managers = ["pnpm", "npm", "yarn", "bun"] as const;
export const methods = ["cli", "package", "manual"] as const;
export const cssImports = '@import "tailwindcss";\n@import "@wheelshed/ui/styles.css";';
const binaries = {
  pnpm: { run: "pnpm dlx", add: "pnpm add" },
  npm: { run: "npx", add: "npm install" },
  yarn: { run: "yarn dlx", add: "yarn add" },
  bun: { run: "bunx", add: "bun add" },
};

export function useInstall() {
  const [manager, setManager] = usePreference("ws-ui-manager", managers, "pnpm");
  const [method, setMethod] = usePreference("ws-ui-method", methods, "cli");
  return {
    manager,
    setManager,
    method,
    setMethod,
    local: method !== "package",
    ...binaries[manager],
  };
}

export type InstallOptions = ReturnType<typeof useInstall>;

export function addComponents(run: string, slugs: string[]) {
  return `${run} shadcn@latest add ${slugs.map((id) => `${SITE}r/${id}.json`).join(" ")}`;
}

export function commands(
  source: string,
  options: Pick<InstallOptions, "add" | "run">,
  primary: string,
  block = false,
) {
  const deps = block ? [primary] : [...new Set([primary, ...exampleDeps(source)])];
  const icons = source.includes('from "lucide-react"');
  const addIcons = !block && icons && !deps.some((id) => iconSources.includes(id));
  return {
    deps,
    icons,
    package: `${options.add} ${PACKAGE_SPEC}${icons ? " lucide-react" : ""}`,
    cli: `${addIcons ? `${options.add} lucide-react\n` : ""}${addComponents(options.run, deps)}`,
  };
}
