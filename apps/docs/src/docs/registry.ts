import { COMPONENT_SOURCES } from "../generated/sources";
import { DRAFTING_AND_CONTROL_DOCS } from "./docs-drafting-controls";
import { MEASUREMENT_AND_NAV_DOCS } from "./docs-measurement-nav";
import { OVERLAY_AND_SELECT_DOCS } from "./docs-overlays-select";
import { GUIDES } from "./guides";
import type { Locale } from "./i18n";
import type { ComponentDoc, GuideDoc } from "./types";

const ALL_RAW = [
  ...DRAFTING_AND_CONTROL_DOCS,
  ...MEASUREMENT_AND_NAV_DOCS,
  ...OVERLAY_AND_SELECT_DOCS,
];

export const DRAFTING_DOCS: ComponentDoc[] = ALL_RAW.filter((d) => d.section === "drafting").sort(
  (a, b) => a.title.localeCompare(b.title),
);

export const COMPONENT_DOCS: ComponentDoc[] = ALL_RAW.filter(
  (d) => d.section === "components",
).sort((a, b) => a.title.localeCompare(b.title));

export const ALL_COMPONENT_DOCS: ComponentDoc[] = [...DRAFTING_DOCS, ...COMPONENT_DOCS];

export type DocPage = { kind: "guide"; doc: GuideDoc } | { kind: "component"; doc: ComponentDoc };

export const ORDERED_PAGES: DocPage[] = [
  ...GUIDES.map((doc): DocPage => ({ kind: "guide", doc })),
  ...ALL_COMPONENT_DOCS.map((doc): DocPage => ({ kind: "component", doc })),
];

export function findDocPage(route: string): DocPage {
  const clean = route.replace(/^#\/?/, "").replace(/^docs\//, "");
  if (clean.startsWith("components/")) {
    const slug = clean.slice("components/".length);
    const found = ALL_COMPONENT_DOCS.find((d) => d.slug === slug);
    if (found) return { kind: "component", doc: found };
  }
  const guide = GUIDES.find((g) => g.slug === clean);
  if (guide) return { kind: "guide", doc: guide };
  return { kind: "guide", doc: GUIDES[0]! };
}

export function getPageHref(page: DocPage): string {
  return page.kind === "guide" ? `#/docs/${page.doc.slug}` : `#/docs/components/${page.doc.slug}`;
}

export function getPageTitle(page: DocPage, locale: Locale): string {
  if (page.kind === "guide") return page.doc.title[locale];
  return locale === "zh" ? `${page.doc.title} ${page.doc.titleZh}` : page.doc.title;
}

export function buildComponentMarkdown(doc: ComponentDoc, locale: Locale): string {
  const src = COMPONENT_SOURCES[doc.slug];
  const lines = [
    `# ${doc.title}`,
    "",
    doc.description[locale],
    "",
    "## Installation",
    "",
    "```bash",
    `pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/${doc.slug}.json`,
    "```",
    "",
    "## Anatomy",
    "",
    "```tsx",
    doc.anatomy,
    "```",
    "",
    "## Usage",
    "",
    "```tsx",
    doc.heroCode,
    "```",
  ];
  if (src) {
    lines.push(
      "",
      "## Source",
      "",
      `\`${src.repoPath}\``,
      "",
      "```tsx",
      src.source.trimEnd(),
      "```",
    );
  }
  return lines.join("\n");
}
