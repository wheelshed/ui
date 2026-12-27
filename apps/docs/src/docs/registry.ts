import { BLOCKS, blockHref } from "./blocks";
import { CATALOG, type Entry, GROUPS } from "./catalog";
import { benchHref, catalogHref, homeHref, REPO } from "./distribution";
import type { BiText, Locale } from "./i18n";

export { REPO, SITE } from "./distribution";
export const GUIDES = [
  {
    slug: "introduction",
    description: {
      en: "Wheel Shed UI is a React component library for building tools. Base UI handles interaction and keyboard navigation. Tailwind CSS gives you control over the styling.",
      zh: "Wheel Shed UI 是为工具类应用设计的 React 组件库。用 Base UI 处理交互和键盘操作，用 Tailwind CSS 调整样式。",
    },
    title: { en: "Introduction", zh: "介绍" },
  },
  {
    slug: "installation",
    description: {
      en: "Try a runnable example or add a button to an existing React 19 project with Tailwind CSS v4.",
      zh: "下载一个可以直接运行的示例，或将 Button 添加到已有的 React 19 和 Tailwind CSS v4 项目。",
    },
    title: { en: "Installation", zh: "安装" },
  },
  {
    slug: "styling",
    description: {
      en: "Customize colors and corners, compare light and dark modes, then copy the CSS or share your theme.",
      zh: "自定义组件颜色和圆角，比较浅色与深色效果。将 CSS 复制到项目，或把主题链接分享给同事。",
    },
    title: { en: "Theming", zh: "主题与样式" },
  },
  {
    slug: "composition",
    description: {
      en: "Compose triggers, buttons and links through Base UI’s render prop. This keeps each action on a single interactive element.",
      zh: "使用 Base UI 的 render 属性组合触发器、按钮和链接，避免嵌套多个可交互元素。",
    },
    title: { en: "Composition", zh: "组件组合" },
  },
  {
    slug: "ai",
    description: {
      en: "Give your coding assistant the import convention, source and current example for each component.",
      zh: "给编程助手提供项目所用的导入方式、组件源码和当前示例，减少对接口的猜测。",
    },
    title: { en: "For AI agents", zh: "AI 助手" },
  },
] as const;

export const componentHref = (slug: string) => `${homeHref}docs/components/${slug}/`;
export const guideHref = (slug: string) => `${homeHref}docs/${slug}/`;
export const NAV = [
  { slug: "docs", href: guideHref("introduction"), title: { en: "Docs", zh: "文档" } },
  { slug: "components", href: catalogHref, title: { en: "Components", zh: "组件" } },
  { slug: "blocks", href: blockHref(BLOCKS[0].slug), title: { en: "Blocks", zh: "组合示例" } },
  { slug: "bench", href: benchHref, title: { en: "Workbench", zh: "工作台" } },
] as const;

export const sourceHref = (entry: Entry) =>
  `${REPO}/blob/main/packages/ui/src/components/${entry.group === "drafting" ? "drafting/" : ""}${entry.slug}.tsx`;

export const PAGES = [
  ...GUIDES.map(({ slug, title, description }) => ({ href: guideHref(slug), title, description })),
  ...CATALOG.map(({ slug, title, titleZh, description }) => ({
    description,
    href: componentHref(slug),
    title: { en: title, zh: `${title} · ${titleZh}` },
  })),
];

export const SECTIONS = Object.entries(GROUPS).map(([id, title]) => ({
  id,
  title,
  entries: CATALOG.filter((entry) => entry.group === id),
}));

export const aliases = new Map([
  [`${homeHref}docs/`, guideHref("introduction")],
  [`${homeHref}blocks/`, blockHref(BLOCKS[0].slug)],
]);

export function resolveRoute(address: string) {
  const [pathname, section] = address.split("?");
  const path = pathname?.endsWith("/") ? pathname : `${pathname}/`;
  const href = aliases.get(path) ?? path;
  return {
    href,
    section: new URLSearchParams(section).get("section"),
    block: BLOCKS.find(({ slug }) => blockHref(slug) === href),
    component: CATALOG.find(({ slug }) => componentHref(slug) === href),
    guide: GUIDES.find(({ slug }) => guideHref(slug) === href),
  };
}

export function normalize(text: string) {
  return text.toLowerCase().replace(/[\s_-]+/g, "");
}

export function matches(entry: Entry, query: string) {
  return [entry.slug, entry.title, entry.titleZh, entry.description.en, entry.description.zh].some(
    (text) => normalize(text).includes(normalize(query)),
  );
}

export interface SearchResult {
  href: string;
  title: BiText;
  section: BiText;
  keywords: string[];
}
const intro = { en: "Getting started", zh: "入门" };
const SEARCH: SearchResult[] = [
  ...NAV.filter(({ slug }) => slug === "components" || slug === "bench").map(({ href, title }) => ({
    href,
    title,
    section: { en: "Pages", zh: "页面" },
    keywords: [],
  })),
  ...GUIDES.map(({ slug, title }) => ({
    href: guideHref(slug),
    title,
    section: intro,
    keywords: [
      slug,
      ...(slug === "styling"
        ? ["Theme editor", "CSS", "主题编辑器", "强调色", "圆角"]
        : slug === "installation"
          ? ["Next.js", "NextJS", "Vite", "Tailwind CSS"]
          : []),
    ],
  })),
  ...BLOCKS.map(({ slug, title, description }) => ({
    href: blockHref(slug),
    title,
    section: { en: "Blocks", zh: "组合示例" },
    keywords: [
      slug,
      title.zh,
      description.zh,
      description.en,
      slug === "grid-paper" ? "SVG" : "CSV",
      "blocks",
      "组合示例",
    ],
  })),
  ...CATALOG.map((doc) => ({
    href: componentHref(doc.slug),
    title: { en: doc.title, zh: `${doc.title} · ${doc.titleZh}` },
    section: GROUPS[doc.group],
    keywords: [doc.slug, doc.titleZh, doc.description.zh, doc.description.en],
  })),
];

export function searchDocs(query: string, locale: Locale) {
  const term = normalize(query);
  if (!term) return SEARCH;
  const scored = SEARCH.map((item) => {
    const names = [
      item.title.en,
      item.title.zh,
      item.title[locale],
      ...item.keywords.slice(0, 2),
    ].map(normalize);
    const score = names.includes(term)
      ? 0
      : names.some((n) => n.startsWith(term))
        ? 1
        : names.some((n) => n.includes(term))
          ? 2
          : item.keywords.some((k) => normalize(k).includes(term))
            ? 3
            : 4;
    return { item, score };
  });
  return scored
    .filter(({ score }) => score < 4)
    .sort((a, b) => a.score - b.score)
    .map(({ item }) => item);
}

export const EXAMPLES: Record<string, Array<{ id: string; title: BiText }>> = {
  button: [
    { id: "variants", title: { en: "Variants", zh: "样式变体" } },
    { id: "sizes", title: { en: "Sizes and icons", zh: "尺寸与图标" } },
    { id: "loading", title: { en: "Loading", zh: "加载状态" } },
    { id: "link", title: { en: "Link", zh: "作为链接" } },
    { id: "status", title: { en: "Status indicator", zh: "状态指示" } },
  ],
  checkbox: [{ id: "states", title: { en: "Mixed and disabled", zh: "半选与禁用" } }],
  combobox: [{ id: "multiple", title: { en: "Multiple selection", zh: "多选标签" } }],
  dialog: [{ id: "scroll", title: { en: "Scrollable content", zh: "滚动内容" } }],
  drawer: [{ id: "bottom", title: { en: "Bottom sheet", zh: "底部面板" } }],
  input: [
    { id: "sizes", title: { en: "Sizes", zh: "尺寸" } },
    { id: "states", title: { en: "Read-only, disabled and invalid", zh: "只读、禁用与校验错误" } },
  ],
  menu: [{ id: "submenu", title: { en: "Submenu", zh: "子菜单" } }],
  progress: [{ id: "indeterminate", title: { en: "Indeterminate", zh: "未知进度" } }],
  select: [
    { id: "groups", title: { en: "Grouped options", zh: "分组选项" } },
    { id: "multiple", title: { en: "Multiple selection", zh: "多选" } },
  ],
  slider: [
    { id: "range", title: { en: "Range", zh: "区间选择" } },
    { id: "vertical", title: { en: "Vertical", zh: "垂直方向" } },
  ],
  tabs: [{ id: "vertical", title: { en: "Vertical", zh: "垂直方向" } }],
  "toggle-group": [{ id: "multiple", title: { en: "Multiple selection", zh: "多选" } }],
};
