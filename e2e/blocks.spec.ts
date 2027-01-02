import { readFile } from "node:fs/promises";
import type { Page } from "@playwright/test";
import { blockHref } from "../apps/docs/src/docs/blocks";
import { homeHref } from "../apps/docs/src/docs/distribution";
import { expect, test } from "./fixture";

async function download(page: Page, name: RegExp) {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name }).click(),
  ]);
  return {
    filename: download.suggestedFilename(),
    content: await readFile(await download.path(), "utf8"),
  };
}

test("the file table block exports the filtered selection and shows its working source", async ({
  page,
}) => {
  await page.goto(homeHref);
  await page
    .getByRole("navigation", { name: "更多入口" })
    .getByRole("link", { name: "组合示例" })
    .click();
  await expect(page).toHaveURL(blockHref("file-table"));
  await page.getByRole("searchbox", { name: "搜索文件" }).fill(".svg");
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await page.getByRole("button", { name: "大小", exact: true }).click();
  await page.getByRole("checkbox", { name: "选择 Cam profile.svg" }).check();
  const csv = await download(page, /导出 CSV/);
  expect(csv.content.trim()).toBe('Name,Revision,Bytes\r\n"Cam profile.svg","B.02",18600');
  await page.getByRole("tab", { name: "代码", exact: true }).click();
  await expect(page.locator(".example pre")).toContainText("function FileTable");
});

test("sorting, filtering and mixed selection determine what the file table exports", async ({
  page,
}) => {
  await page.goto("#/blocks");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("文件表格");
  const all = page.getByRole("checkbox", { name: "选择所有可见文件" });
  const rows = page.locator("tbody tr");
  await page.getByRole("button", { name: "大小", exact: true }).click();
  await expect(page.getByRole("columnheader", { name: "大小" })).toHaveAttribute(
    "aria-sort",
    "descending",
  );
  await expect(rows.first()).toContainText("Exploded view.png");
  await page.getByRole("checkbox", { name: "选择 Assembly.pdf" }).click();
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await page.getByRole("checkbox", { name: "选择 Exploded view.png" }).click();
  const csv = await download(page, /导出 CSV/);
  expect(csv.filename).toBe("project-files.csv");
  expect(csv.content.trim().split("\r\n")).toEqual([
    "Name,Revision,Bytes",
    '"Exploded view.png","C.01",2710000',
    '"Assembly.pdf","C.03",1486200',
  ]);
  await page.getByRole("combobox", { name: "文件格式" }).click();
  await page.getByRole("option", { name: "SVG" }).click();
  await expect(all).not.toBeChecked();
  await expect(rows).toHaveCount(2);
  const filtered = await download(page, /导出 CSV/);
  expect(filtered.content.trim().split("\r\n")).toEqual([
    "Name,Revision,Bytes",
    '"Base plate.svg","A.02",32100',
    '"Cam profile.svg","B.02",18600',
  ]);
  await all.click();
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(3);
  await page.getByRole("button", { name: "取消选择" }).click();
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(0);
  const search = page.getByRole("searchbox", { name: "搜索文件" });
  await search.fill("  CAM ");
  await expect(rows).toHaveCount(1);
  await search.fill("missing");
  await expect(page.getByRole("button", { name: "导出 CSV" })).toBeDisabled();
  await page.getByRole("button", { name: "清除筛选" }).click();
  await expect(rows).toHaveCount(6);
  await page.getByRole("button", { name: "重置示例" }).click();
  await expect(rows.first()).toContainText("Assembly.pdf");
});

test("grid paper downloads use printed dimensions, orientation and spacing", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("#/blocks/grid-paper");
  const svg = page.getByRole("img", { name: "纸张预览" });
  await expect(svg).toHaveAttribute("width", "210mm");
  await expect(svg.locator("path")).toHaveCSS("vector-effect", "non-scaling-stroke");
  await page.getByRole("combobox", { name: "纸张尺寸" }).click();
  await page.getByRole("option", { name: "A5" }).click();
  await page.getByRole("switch", { name: "横向" }).click();
  await page.getByRole("button", { name: "点阵" }).click();
  await page.getByRole("slider", { name: "间距" }).press("ArrowRight");
  const { filename, content } = await download(page, /下载 SVG/);
  expect(filename).toBe("A5-dots-6mm.svg");
  expect(content).toContain('width="210mm" height="148mm" viewBox="0 0 210 148"');
  expect(content).toContain("M15 14h0M21 14h0");
  expect(content).toContain('stroke-linecap="round"');
  expect(content).not.toMatch(/vector-effect|style=|class=/);
  await page.getByRole("switch", { name: "留白 10 mm" }).click();
  await page.getByRole("button", { name: "横线" }).click();
  const lines = await download(page, /下载 SVG/);
  expect(lines.content).toContain('d="M0 2H210M0 8H210');
  expect(lines.content).toContain('stroke-width="0.23"');
});

test("block source, imports and installation follow method", async ({ page }) => {
  await page.goto("#/blocks/file-table");
  await expect(page.locator(".install pre")).toContainText(
    "shadcn@latest add https://wheelshed.github.io/ui/r/file-table.json",
  );
  await page.getByRole("tab", { name: "代码", exact: true }).click();
  const src = page.locator(".example pre");
  await expect(src).toContainText('from "@/components/ui/table"');
  await expect(src).toContainText("files?: readonly ProjectFile[]");
  await page.getByLabel("导入方式").selectOption("package");
  await expect(src).toContainText('from "@wheelshed/ui/table"');
  await expect(page.locator(".install pre").first()).toContainText("lucide-react");
  await page.getByRole("tab", { name: "手动" }).click();
  const files = page.getByLabel("安装文件");
  await expect(files.locator("option").first()).toHaveText("components/file-table.tsx");
  await page.getByRole("link", { name: "制图纸" }).click();
  await page.getByRole("tab", { name: "shadcn CLI" }).click();
  await expect(page.locator(".install pre")).toContainText("grid-paper.json");
  await page.getByRole("tab", { name: "手动" }).click();
  await expect(files.locator("option").first()).toHaveText("components/grid-paper.tsx");
});
