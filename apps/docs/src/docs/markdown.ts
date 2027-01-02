import { displayTitle, type Entry } from "./catalog";
import { absoluteHref, SITE } from "./distribution";
import { exampleCode } from "./example-code";
import { commands, cssImports, type InstallOptions } from "./install";
import type { Prop } from "./reference";
import { componentHref, EXAMPLES, sourceHref } from "./registry";

export function baseHref(entry: Entry) {
  return entry.baseUiSlug ? `https://base-ui.com/react/components/${entry.baseUiSlug}` : null;
}

export function markdown(
  entry: Entry,
  sources: string[],
  options: Pick<InstallOptions, "add" | "run" | "method" | "local">,
  props: Prop[],
) {
  const href = baseHref(entry);
  const info = commands(sources.join("\n"), options, entry.slug);
  const snippet = (lang: string, code: string) =>
    [`\`\`\`${lang}`, code.trimEnd(), "```"].join("\n");
  const previews = [{ id: "preview", title: "示例" }, ...(EXAMPLES[entry.slug] ?? [])];
  return [
    `# ${displayTitle(entry)}`,
    entry.description,
    absoluteHref(componentHref(entry.slug)),
    "## 安装",
    ...(options.method === "package"
      ? [snippet("sh", info.package), snippet("css", cssImports)]
      : options.method === "cli"
        ? [snippet("sh", info.cli), ...(info.icons ? ["示例图标依赖 lucide-react。"] : [])]
        : [
            "手动复制以下清单中的文件和注册依赖。",
            ...info.deps.map((name) => `${SITE}r/${name}.json`),
          ]),
    ...previews.flatMap((ex, i) => [
      `## ${ex.title}`,
      snippet("tsx", exampleCode(sources[i]!, options.local)),
    ]),
    "## 常用属性",
    props
      .map(
        (row) =>
          `- \`${row.name}\` · \`${row.type}\`${row.initial ? `（默认 ${row.initial}）` : ""} — ${row.help}`,
      )
      .join("\n"),
    `[GitHub](${sourceHref(entry)})`,
    ...(href ? [`[Base UI](${href})`] : []),
  ].join("\n\n");
}
