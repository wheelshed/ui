import type { Entry } from "./catalog";
import { absoluteHref, SITE } from "./distribution";
import { exampleCode } from "./example-code";
import type { Locale } from "./i18n";
import { commands, cssImports, type InstallOptions } from "./install";
import type { Prop } from "./reference";
import { componentHref, EXAMPLES, sourceHref } from "./registry";

export function baseHref(entry: Entry) {
  return entry.baseUiSlug ? `https://base-ui.com/react/components/${entry.baseUiSlug}` : null;
}

export function markdown(
  entry: Entry,
  locale: Locale,
  sources: string[],
  options: Pick<InstallOptions, "add" | "run" | "method" | "local">,
  props: Prop[],
) {
  const zh = locale === "zh";
  const href = baseHref(entry);
  const info = commands(sources.join("\n"), options, entry.slug);
  const snippet = (lang: string, code: string) =>
    [`\`\`\`${lang}`, code.trimEnd(), "```"].join("\n");
  const previews = [
    { id: "preview", title: { zh: "示例", en: "Example" } },
    ...(EXAMPLES[entry.slug] ?? []),
  ];
  return [
    `# ${entry.title}${zh ? ` · ${entry.titleZh}` : ""}`,
    entry.description[locale],
    absoluteHref(componentHref(entry.slug)),
    zh ? "## 安装" : "## Installation",
    ...(options.method === "package"
      ? [snippet("sh", info.package), snippet("css", cssImports)]
      : options.method === "cli"
        ? [
            snippet("sh", info.cli),
            ...(info.icons
              ? [zh ? "示例图标依赖 lucide-react。" : "The examples use lucide-react icons."]
              : []),
          ]
        : [
            zh
              ? "手动复制以下清单中的文件和注册依赖。"
              : "Copy the files and registry dependencies in the following manifests.",
            ...info.deps.map((name) => `${SITE}r/${name}.json`),
          ]),
    ...previews.flatMap((ex, i) => [
      `## ${ex.title[locale]}`,
      snippet("tsx", exampleCode(sources[i]!, options.local)),
    ]),
    zh ? "## 常用属性" : "## Common props",
    props
      .map(
        (row) =>
          "- `" +
          row.name +
          "` · `" +
          row.type +
          "`" +
          (row.initial ? (zh ? "（默认 " : " (default ") + row.initial + (zh ? "）" : ")") : "") +
          " — " +
          row.help[locale],
      )
      .join("\n"),
    `[GitHub](${sourceHref(entry)})`,
    ...(href ? [`[Base UI](${href})`] : []),
  ].join("\n\n");
}
