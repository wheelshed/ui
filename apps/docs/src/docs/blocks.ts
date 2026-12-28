import { homeHref } from "./distribution";

export const BLOCKS = [
  {
    slug: "file-table",
    title: { en: "File table", zh: "文件表格" },
    description: {
      en: "Filter project files and sort by name or size. Export selected rows to CSV, or leave them unchecked to export all visible files.",
      zh: "搜索、筛选文件，按大小排序。导出 CSV 时只含所选行，未勾选则导出全部可见行。",
    },
  },
  {
    slug: "grid-paper",
    title: { en: "Grid paper", zh: "制图纸" },
    description: {
      en: "Create a printable sheet with a grid, dots or ruled lines. Print the SVG at 100% to preserve the spacing in millimeters.",
      zh: "选择方格、点阵或横线，下载 SVG。按 100% 比例打印可保留实际的毫米间距。",
    },
  },
] as const;
export type Block = (typeof BLOCKS)[number];
export const blockHref = (slug: string) => `${homeHref}blocks/${slug}/`;
export const blockId = (slug: string, locale: "en" | "zh") =>
  locale === "zh" ? `${slug}-zh` : slug;

export function blockUsage(slug: Block["slug"], locale: "en" | "zh") {
  const id = blockId(slug, locale);
  if (slug === "file-table")
    return `import FileTable, { type ProjectFile } from "@/components/${id}";

const files: ProjectFile[] = [
  { id: "01", name: "${locale === "zh" ? "装配图" : "Assembly"}.pdf", bytes: 242000, revision: "A.01" },
  { id: "02", name: "${locale === "zh" ? "侧视图" : "Elevation"}.svg", bytes: 3800, revision: "B.02" },
];

export default function Drawings() {
  return <FileTable files={files} />;
}`;
  return `import GridPaper from "@/components/${id}";

export default function PrintLayout() {
  return <GridPaper />;
}`;
}
