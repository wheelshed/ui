import { BLOCKS, blockHref } from "./blocks";
import { CATALOG } from "./catalog";
import { benchHref, catalogHref, homeHref } from "./distribution";
import type { BiText, Locale } from "./i18n";
import { PAGES } from "./registry";

export interface PageInfo {
  href: string;
  title: BiText;
  description: BiText;
}

export const pages: PageInfo[] = [
  {
    href: homeHref,
    title: {
      en: "Wheel Shed UI · React components built on Base UI",
      zh: "Wheel Shed UI · 基于 Base UI 的 React 组件库",
    },
    description: {
      en: "React components for building tools. Try live examples, download a starter or copy source with shadcn. Built with Base UI and Tailwind CSS v4.",
      zh: "为工具类应用打造的 React 组件库，基于 Base UI 和 Tailwind CSS v4。试用交互示例、下载项目或按需复制源码。",
    },
  },
  {
    href: catalogHref,
    title: { en: "Components", zh: "组件" },
    description: {
      en: `Browse ${CATALOG.length} React components. Try the live previews, copy the source or download a working Vite project.`,
      zh: `浏览 ${CATALOG.length} 个 React 组件，试用交互示例、复制源码或下载可运行的 Vite 项目。`,
    },
  },
  {
    href: benchHref,
    title: { en: "Workbench", zh: "工作台" },
    description: {
      en: "Compare two React components or two sets of props, share a setup, or export a constant-width drawing as SVG.",
      zh: "对比两个 React 组件或两组参数，分享配置，或导出实际尺寸的等宽曲线图纸。",
    },
  },
  ...BLOCKS.map(({ slug, title, description }) => ({ href: blockHref(slug), title, description })),
  ...PAGES,
];

export const pageIndex = new Map(pages.map((page) => [page.href, page]));

export function pageTitle(page: PageInfo, locale: Locale) {
  return page.href === homeHref ? page.title[locale] : `${page.title[locale]} – Wheel Shed UI`;
}
