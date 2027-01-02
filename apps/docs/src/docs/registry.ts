import { BLOCKS, blockHref } from "./blocks";
import { CATALOG, displayTitle, type Entry, GROUPS } from "./catalog";
import { benchHref, catalogHref, homeHref, REPO } from "./distribution";

export { REPO, SITE } from "./distribution";

export const GUIDES = [
  {
    slug: "introduction",
    title: "介绍",
    description:
      "Wheel Shed UI 是面向中文工具类应用的 React 组件库。用 Base UI 处理交互与键盘操作，用 Tailwind CSS 定制样式。",
  },
  {
    slug: "installation",
    title: "安装",
    description:
      "下载可直接运行的示例项目，或将按钮组件添加到现有的 React 19 + Tailwind CSS v4 项目。",
  },
  {
    slug: "styling",
    title: "主题与样式",
    description: "自定义强调色与圆角，实时对比浅色与深色效果，复制 CSS 或分享主题链接。",
  },
  {
    slug: "composition",
    title: "组件组合",
    description: "通过 Base UI 的 render 属性组合触发器、按钮与链接，避免嵌套多个可交互元素。",
  },
  {
    slug: "ai",
    title: "AI 助手",
    description: "为编程助手提供项目所用的导入路径、组件源码与当前示例，减少对接口的猜测。",
  },
] as const;

export const componentHref = (slug: string) => `${homeHref}docs/components/${slug}/`;
export const guideHref = (slug: string) => `${homeHref}docs/${slug}/`;
export const NAV = [
  { slug: "docs", href: guideHref("introduction"), title: "文档" },
  { slug: "components", href: catalogHref, title: "组件" },
  { slug: "blocks", href: blockHref(BLOCKS[0].slug), title: "组合示例" },
  { slug: "bench", href: benchHref, title: "工作台" },
] as const;

export const sourceHref = (entry: Entry) =>
  `${REPO}/blob/main/packages/ui/src/components/${entry.group === "drafting" ? "drafting/" : ""}${entry.slug}.tsx`;

export const PAGES = [
  ...GUIDES.map(({ slug, title, description }) => ({ href: guideHref(slug), title, description })),
  ...CATALOG.map((entry) => ({
    description: entry.description,
    href: componentHref(entry.slug),
    title: displayTitle(entry),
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
  return [entry.slug, entry.title, entry.titleZh, entry.description].some((text) =>
    normalize(text).includes(normalize(query)),
  );
}

export interface SearchResult {
  href: string;
  title: string;
  section: string;
  keywords: string[];
}

const SEARCH: SearchResult[] = [
  ...NAV.filter(({ slug }) => slug === "components" || slug === "bench").map(({ href, title }) => ({
    href,
    title,
    section: "页面",
    keywords: [],
  })),
  ...GUIDES.map(({ slug, title }) => ({
    href: guideHref(slug),
    title,
    section: "入门",
    keywords: [
      slug,
      ...(slug === "styling"
        ? ["主题编辑器", "CSS", "强调色", "圆角"]
        : slug === "installation"
          ? ["Next.js", "Vite", "Tailwind CSS"]
          : []),
    ],
  })),
  ...BLOCKS.map(({ slug, title, description }) => ({
    href: blockHref(slug),
    title,
    section: "组合示例",
    keywords: [slug, title, description, slug === "grid-paper" ? "SVG" : "CSV", "组合示例"],
  })),
  ...CATALOG.map((doc) => ({
    href: componentHref(doc.slug),
    title: displayTitle(doc),
    section: GROUPS[doc.group],
    keywords: [doc.slug, doc.title, doc.titleZh, doc.description],
  })),
];

export function searchDocs(query: string) {
  const term = normalize(query);
  if (!term) return SEARCH;
  const scored = SEARCH.map((item) => {
    const names = [item.title, ...item.keywords.slice(0, 3)].map(normalize);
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

export const EXAMPLES: Record<string, Array<{ id: string; title: string }>> = {
  button: [
    { id: "variants", title: "样式变体" },
    { id: "sizes", title: "尺寸与图标" },
    { id: "loading", title: "加载状态" },
    { id: "link", title: "作为链接" },
    { id: "status", title: "状态指示" },
  ],
  checkbox: [{ id: "states", title: "半选与禁用" }],
  combobox: [{ id: "multiple", title: "多选标签" }],
  dialog: [{ id: "scroll", title: "滚动内容" }],
  drawer: [{ id: "bottom", title: "底部面板" }],
  input: [
    { id: "sizes", title: "尺寸" },
    { id: "states", title: "只读、禁用与校验错误" },
  ],
  menu: [{ id: "submenu", title: "子菜单" }],
  progress: [{ id: "indeterminate", title: "未知进度" }],
  select: [
    { id: "groups", title: "分组选项" },
    { id: "multiple", title: "多选" },
  ],
  slider: [
    { id: "range", title: "区间选择" },
    { id: "vertical", title: "垂直方向" },
  ],
  tabs: [{ id: "vertical", title: "垂直方向" }],
  "toggle-group": [{ id: "multiple", title: "多选" }],
};
