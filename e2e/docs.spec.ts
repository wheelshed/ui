import { readFile } from "node:fs/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { strFromU8, unzipSync } from "fflate";
import { CATALOG, displayTitle } from "../apps/docs/src/docs/catalog";
import { componentHref, EXAMPLES } from "../apps/docs/src/docs/registry";
import { expect, test } from "./fixture";

test("every component has a working demo, install command and API reference", async ({ page }) => {
  test.setTimeout(120_000);
  for (const entry of CATALOG) {
    await page.goto(componentHref(entry.slug));
    await expect(page.locator("h1")).toContainText(entry.titleZh);
    await expect(page.locator("h1")).toContainText(entry.title);
    const preview = page.locator(`[data-example="${entry.slug}"] .demo-preview`);
    await expect(preview).toBeVisible();
    await expect(preview).not.toHaveText("载入中…");
    await expect(page.locator("[data-example]")).toHaveCount(
      1 + (EXAMPLES[entry.slug]?.length ?? 0),
    );
    await expect(page.locator(".install pre").first()).toContainText(`/r/${entry.slug}.json`);
    await expect(page.locator(".api-table tbody tr").first()).toBeVisible();
    await expect(page.locator(".sidebar [aria-current]")).toContainText(entry.titleZh);
  }
});

test("search supports shortcut, empty state, CN/EN matching and keyboard navigation", async ({
  page,
}) => {
  await page.goto("#/");
  await expect(page.locator("h1")).toBeVisible();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  const input = dialog.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("doesnotexist");
  await expect(dialog.getByText(/没有找到匹配项/)).toBeVisible();
  await input.fill("滑块");
  await expect(dialog.getByRole("option").first()).toContainText("滑块 Slider");
  await input.press("Enter");
  await expect(page.locator("h1")).toContainText("滑块");
  await expect(dialog).toBeHidden();
  await page.keyboard.press("/");
  await expect(input).toHaveValue("");
  await input.fill("button");
  await input.press("Escape");
  await expect(dialog).toBeHidden();
});

test("the preview retains its state and copied TSX follows the selected install method", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(componentHref("button"));
  const demo = page.locator('[data-example="button"]');
  await demo.getByRole("button", { name: "加入项目" }).click();
  await demo.getByRole("tab", { name: "代码", exact: true }).click();
  await expect(demo.locator("pre")).toContainText("@/components/ui/button");
  await demo.getByLabel("导入方式").selectOption("package");
  await demo.getByRole("button", { name: "复制示例代码" }).click();
  await expect(demo.getByRole("button", { name: "已复制" })).toBeVisible();
  const code = await page.evaluate(() => navigator.clipboard.readText());
  expect(code).toContain("@wheelshed/ui/button");
  expect(code).not.toContain("zh ?");
  expect(code).toBe(await demo.locator("code").textContent());
  await demo.getByRole("tab", { name: "预览", exact: true }).click();
  await expect(demo.getByRole("button", { name: "已加入项目" })).toBeVisible();
  await demo.getByRole("button", { name: "重置示例" }).click();
  await expect(demo.getByRole("button", { name: "加入项目" })).toBeVisible();
  await page.getByLabel("包管理器").selectOption("npm");
  await page.reload();
  await expect(page.locator(".install pre").first()).toContainText("npm install");
  await page.getByRole("button", { name: "复制 Markdown" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("## 样式变体");
});

test("manual installation exposes the complete source dependency tree", async ({ page }) => {
  await page.goto(componentHref("dialog"));
  await page.getByRole("tab", { name: "手动", exact: true }).click();
  const files = page.getByLabel("安装文件");
  await expect(files).toBeVisible();
  const paths = await files.locator("option").allTextContents();
  expect(paths).toEqual(
    expect.arrayContaining([
      "components/ui/dialog.tsx",
      "components/ui/button.tsx",
      "components/ui/spinner.tsx",
      "components/ui/field.tsx",
      "lib/wheelshed.ts",
      "globals.css",
    ]),
  );
  expect(new Set(paths).size).toBe(paths.length);
  await files.selectOption({ label: "globals.css" });
  await expect(page.locator(".install pre").last()).toContainText("--ws-accent");
});

test("gallery filters cleanly and recovers from an empty state", async ({ page }) => {
  await page.goto("#/components");
  await expect(page.locator(".sample")).toHaveCount(CATALOG.length);
  await page.getByRole("button", { name: "表单", exact: true }).click();
  await page.getByLabel("按名称或用途查找组件").fill("下拉选择");
  await expect(page.getByRole("status")).toContainText("没有符合条件");
  await page.getByRole("button", { name: "清除筛选" }).click();
  await page.getByLabel("按名称或用途查找组件").fill("下拉选择");
  await page
    .locator(".sample h3")
    .getByRole("link", {
      name: new RegExp(displayTitle(CATALOG.find((c) => c.slug === "select")!)),
    })
    .click();
  await expect(page.locator("h1")).toContainText("下拉选择");
});

test("mobile links and appearance survive navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("#/");
  await page.getByRole("button", { name: "切换到深色" }).click();
  await page.getByRole("button", { name: "打开菜单" }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /按钮 Button/ })
    .click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toContainText("按钮");
  await page.getByRole("combobox", { name: "本页目录" }).selectOption("ex-loading");
  await expect(page.locator("#ex-loading")).toBeInViewport();
  await expect(page).toHaveURL(/section=ex-loading/);
  await page.reload();
  await expect(page.locator("#ex-loading")).toBeInViewport();
});

for (const [width, colorScheme] of [
  [1360, "light"],
  [320, "dark"],
] as const) {
  test.describe(`${width}px ${colorScheme}`, () => {
    test.use({
      viewport: { width, height: 800 },
      locale: "zh-CN",
      colorScheme,
      reducedMotion: "reduce",
    });
    test("catalog and docs have no WCAG A/AA violations or horizontal page overflow", async ({
      page,
    }) => {
      test.setTimeout(90_000);
      for (const url of [
        "#/",
        "#/components",
        "#/bench",
        "#/blocks/file-table",
        "#/blocks/grid-paper",
        "#/docs/installation",
        "#/docs/styling",
        "#/docs/composition",
        componentHref("button"),
        componentHref("accordion"),
      ]) {
        await page.goto(url);
        await expect(page.locator("main h1")).toBeVisible();
        await expect(page.locator("main")).not.toContainText(/载入中…/);
        await page.evaluate(() => document.fonts.ready);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
          url,
        ).toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          url,
        ).toBeLessThanOrEqual(width);
      }
    });
  });
}

test("long snippets can be reached and scrolled with a keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("#/docs/installation");
  const snippet = page.locator('pre[data-language="tsx"]').first();
  await expect(snippet).toHaveAttribute("tabindex", "0");
  await snippet.locator("..").getByRole("button", { name: "复制代码" }).focus();
  await page.keyboard.press("Tab");
  await expect(snippet).toBeFocused();
  await snippet.press("ArrowRight");
  await expect.poll(() => snippet.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test("the downloaded Vite project contains the visible example in either install mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto(componentHref("button"));
  const example = page.locator('[data-example="button"]');
  await example.getByRole("tab", { name: "代码", exact: true }).click();
  for (const mode of ["source", "package"]) {
    if (mode === "package") {
      await example.getByLabel("导入方式").selectOption("package");
    }
    const link = example.getByRole("link", { name: /下载示例项目/ });
    await expect(link).toHaveAttribute("href", `/ui/projects/${mode}/wheelshed-button.zip`);
    const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
    expect(download.suggestedFilename()).toBe("wheelshed-button.zip");
    const files = unzipSync(await readFile(await download.path()));
    const source = strFromU8(files["wheelshed-button/src/example.tsx"]!);
    expect(source.trimEnd()).toBe(await example.locator("code").textContent());
    expect(source).toContain("加入项目");
    expect(Boolean(files["wheelshed-button/src/components/ui/button.tsx"])).toBe(mode === "source");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      360,
    );
  }
});
