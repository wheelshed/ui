import { BLOCKS, blockHref } from "./blocks";
import { CATALOG } from "./catalog";
import { benchHref, catalogHref, homeHref } from "./distribution";
import { PAGES } from "./registry";

export interface PageInfo {
  href: string;
  title: string;
  description: string;
}

export const pages: PageInfo[] = [
  {
    href: homeHref,
    title: "Wheel Shed UI · 精密工业极简中文 React 组件库",
    description:
      "面向中文工具类应用的 React 组件库，基于 Base UI 与 Tailwind CSS v4。试用交互示例、下载独立项目，或通过 shadcn 复制源码。",
  },
  {
    href: catalogHref,
    title: "组件",
    description: `浏览 ${CATALOG.length} 个 React 组件，试用交互示例、复制源码或下载可运行的 Vite 项目。`,
  },
  {
    href: benchHref,
    title: "工作台",
    description: "对比两个 React 组件或两组参数，分享配置，或导出实际尺寸的等宽曲线图纸。",
  },
  ...BLOCKS.map(({ slug, title, description }) => ({ href: blockHref(slug), title, description })),
  ...PAGES,
];

export const pageIndex = new Map(pages.map((page) => [page.href, page]));

export function pageTitle(page: PageInfo) {
  return page.href === homeHref ? page.title : `${page.title} – Wheel Shed UI`;
}
