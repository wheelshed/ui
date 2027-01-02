import { homeHref } from "./distribution";

export const BLOCKS = [
  {
    slug: "file-table",
    title: "文件表格",
    description: "搜索、筛选、排序并导出 CSV。",
  },
  {
    slug: "grid-paper",
    title: "制图纸",
    description: "自定义网格样式与毫米间距，导出 SVG。",
  },
] as const;

export type Block = (typeof BLOCKS)[number];
export const blockHref = (slug: string) => `${homeHref}blocks/${slug}/`;

export function blockUsage(slug: Block["slug"]) {
  if (slug === "file-table")
    return `import FileTable, { type ProjectFile } from "@/components/file-table";

const files: ProjectFile[] = [
  { id: "01", name: "装配图.pdf", bytes: 242000, revision: "A.01" },
  { id: "02", name: "侧视图.svg", bytes: 3800, revision: "B.02" },
];

export default function Drawings() {
  return <FileTable files={files} />;
}`;
  return `import GridPaper from "@/components/grid-paper";

export default function PrintLayout() {
  return <GridPaper />;
}`;
}
