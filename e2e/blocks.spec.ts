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

test("the home file table exports the filtered selection and opens its working source", async ({
  page,
}) => {
  await page.goto(homeHref);
  await page.getByRole("searchbox", { name: "Search files" }).fill(".svg");
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await page.getByRole("button", { name: "Size", exact: true }).click();
  await page.getByRole("checkbox", { name: "Select Cam profile.svg" }).check();
  const csv = await download(page, /Export CSV/);
  expect(csv.content.trim()).toBe('Name,Revision,Bytes\r\n"Cam profile.svg","B.02",18600');
  await page.getByRole("link", { name: "Source and install" }).click();
  await expect(page).toHaveURL(blockHref("file-table"));
  await page.getByRole("tab", { name: "Code", exact: true }).click();
  await expect(page.locator(".example pre")).toContainText("function FileTable");
});

test("sorting, filtering and mixed selection determine what the file table exports", async ({
  page,
}) => {
  await page.goto("#/blocks");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("File table");
  const all = page.getByRole("checkbox", { name: "Select all visible files" });
  const rows = page.locator("tbody tr");
  await page.getByRole("button", { name: "Size", exact: true }).click();
  await expect(page.getByRole("columnheader", { name: "Size" })).toHaveAttribute(
    "aria-sort",
    "descending",
  );
  await expect(rows.first()).toContainText("Exploded view.png");
  await page.getByRole("checkbox", { name: "Select Assembly.pdf" }).click();
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await page.getByRole("checkbox", { name: "Select Exploded view.png" }).click();
  const csv = await download(page, /Export CSV/);
  expect(csv.filename).toBe("project-files.csv");
  expect(csv.content.trim().split("\r\n")).toEqual([
    "Name,Revision,Bytes",
    '"Exploded view.png","C.01",2710000',
    '"Assembly.pdf","C.03",1486200',
  ]);
  await page.getByRole("combobox", { name: "File type" }).click();
  await page.getByRole("option", { name: "SVG" }).click();
  await expect(all).not.toBeChecked();
  await expect(rows).toHaveCount(2);
  const filtered = await download(page, /Export CSV/);
  expect(filtered.content.trim().split("\r\n")).toEqual([
    "Name,Revision,Bytes",
    '"Base plate.svg","A.02",32100',
    '"Cam profile.svg","B.02",18600',
  ]);
  await all.click();
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(3);
  await page.getByRole("button", { name: "Deselect all" }).click();
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(0);
  const search = page.getByRole("searchbox", { name: "Search files" });
  await search.fill("  CAM ");
  await expect(rows).toHaveCount(1);
  await search.fill("missing");
  await expect(page.getByRole("button", { name: "Export CSV" })).toBeDisabled();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(rows).toHaveCount(6);
  await page.getByRole("button", { name: "Reset example" }).click();
  await expect(rows.first()).toContainText("Assembly.pdf");
});

test("grid paper downloads use printed dimensions, orientation and spacing", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("#/blocks/grid-paper");
  const svg = page.getByRole("img", { name: "Paper preview" });
  await expect(svg).toHaveAttribute("width", "210mm");
  await expect(svg.locator("path")).toHaveCSS("vector-effect", "non-scaling-stroke");
  await page.getByRole("combobox", { name: "Paper size" }).click();
  await page.getByRole("option", { name: "A5" }).click();
  await page.getByRole("switch", { name: "Landscape" }).click();
  await page.getByRole("button", { name: "Dots" }).click();
  await page.getByRole("slider", { name: "Spacing" }).press("ArrowRight");
  const { filename, content } = await download(page, /Download SVG/);
  expect(filename).toBe("A5-dots-6mm.svg");
  expect(content).toContain('width="210mm" height="148mm" viewBox="0 0 210 148"');
  expect(content).toContain("M15 14h0M21 14h0");
  expect(content).toContain('stroke-linecap="round"');
  expect(content).not.toMatch(/vector-effect|style=|class=/);
  await page.getByRole("switch", { name: "10 mm margins" }).click();
  await page.getByRole("button", { name: "Lines" }).click();
  const lines = await download(page, /Download SVG/);
  expect(lines.content).toContain('d="M0 2H210M0 8H210');
  expect(lines.content).toContain('stroke-width="0.23"');
});

test("block source, imports and installation follow language and method", async ({ page }) => {
  await page.goto("#/blocks/file-table");
  await expect(page.locator(".install pre")).toContainText(
    "shadcn@latest add https://wheelshed.github.io/ui/r/file-table.json",
  );
  await page.getByRole("tab", { name: "Code", exact: true }).click();
  const src = page.locator(".example pre");
  await expect(src).toContainText('from "@/components/ui/table"');
  await expect(src).toContainText("files?: readonly ProjectFile[]");
  await page.getByLabel("Import from").selectOption("package");
  await expect(src).toContainText('from "@wheelshed/ui/table"');
  await expect(page.locator(".install pre").first()).toContainText("lucide-react");
  await page.getByRole("button", { name: /切换到简体中文/ }).click();
  await expect(src).toContainText("导出 CSV");
  await page.getByRole("tab", { name: "手动" }).click();
  const files = page.getByLabel("安装文件");
  await expect(files.locator("option").first()).toHaveText("components/file-table-zh.tsx");
  await page.getByRole("link", { name: "制图纸" }).click();
  await page.getByRole("tab", { name: "shadcn CLI" }).click();
  await expect(page.locator(".install pre")).toContainText("grid-paper-zh.json");
  await page.getByRole("tab", { name: "手动" }).click();
  await expect(files.locator("option").first()).toHaveText("components/grid-paper-zh.tsx");
});
