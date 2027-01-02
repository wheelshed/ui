import { CATALOG } from "../apps/docs/src/docs/catalog";
import { pairHref, readPair } from "../apps/docs/src/docs/comparison";
import { benchHref, drawingHref, homeHref } from "../apps/docs/src/docs/distribution";
import { expect, test } from "./fixture";

test("comparison links keep only public ids and supported values for each side", () => {
  expect(pairHref(readPair("?compare=bad,unknown&1.disabled=null"))).toBe(benchHref);
  expect(
    readPair("?compare=button,button&0.size=lg&1.variant=link&0.loading=on&1.size=xxxl").map(
      (s) => s.settings,
    ),
  ).toEqual([{ size: "lg" }, { variant: "link" }]);
});

test("compare two sets of props, share, reload, and install the pair", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => (document.body.dataset.link = text) },
    });
  });
  await page.goto(homeHref);
  await page.getByRole("link", { name: "工作台", exact: true }).click();
  const first = page.getByRole("combobox", { name: "第一个组件" });
  const second = page.getByRole("combobox", { name: "第二个组件" });
  await expect(first).toHaveValue("select");
  await expect(second).toHaveValue("combobox");
  await expect(first.locator("option")).toHaveCount(CATALOG.length);
  await page.getByRole("button", { name: "操作", exact: true }).click();
  await second.selectOption("button");
  const left = page.getByRole("article", { name: "第一个组件" });
  const right = page.getByRole("article", { name: "第二个组件" });
  await left.getByRole("button", { name: "lg", exact: true }).click();
  await right.getByLabel("样式").selectOption("destructive");
  await right.getByRole("switch", { name: "禁用" }).press("Space");
  await expect(left.getByRole("button", { name: "加入项目" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("button", { name: "加入项目" })).toBeDisabled();
  await page.getByRole("button", { name: "复制对比链接", exact: true }).click();
  await expect(page.locator("body")).toHaveAttribute("data-link", page.url());
  const url = page.url();
  await page.goto(benchHref);
  await expect(first).toHaveValue("select");
  await expect(second).toHaveValue("combobox");
  await page.goto(url);
  await expect(left.getByRole("button", { name: "加入项目" })).toBeEnabled();
  await expect(left.getByRole("button", { name: "加入项目" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("button", { name: "加入项目" })).toBeDisabled();
  await expect(right.getByLabel("样式")).toHaveValue("destructive");
  await expect(page.getByRole("link", { name: "安装组件", exact: true })).toHaveAttribute(
    "href",
    /parts=button$/,
  );
  await second.selectOption("slider");
  await expect(left.getByRole("button", { name: "加入项目" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("slider", { name: "不透明度" })).toBeEnabled();
  await page.getByRole("link", { name: "一起安装" }).click();
  await expect(page.getByRole("heading", { name: "已选 2 项" })).toBeVisible();
  await expect(page.locator(".picker-code")).toHaveText(/button\.json .*slider\.json/);
  await page.goBack();
  await page.getByRole("link", { name: "制图", exact: true }).click();
  await expect(page).toHaveURL(drawingHref);
  const rotation = page.getByRole("slider", { name: "旋转角度" });
  await expect(rotation).toHaveValue("18");
  await rotation.press("ArrowRight");
  await expect(page).toHaveURL(/\?angle=19$/);
  const current = page.getByRole("link", { name: "制图", exact: true });
  expect(await current.evaluate((link) => (link as HTMLAnchorElement).href)).toBe(page.url());
  await current.click();
  await expect(rotation).toHaveValue("19");
  await expect(page).toHaveURL(/\?angle=19$/);
});

test("a compact comparison can change numeric controls and follow each docs link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(benchHref);
  await page.getByRole("button", { name: "数字", exact: true }).click();
  const first = page.getByRole("article", { name: "第一个组件" });
  const second = page.getByRole("article", { name: "第二个组件" });
  await first.getByRole("button", { name: "8", exact: true }).click();
  const slider = first.getByRole("slider");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("72");
  await second.getByRole("button", { name: "10", exact: true }).click();
  await second.getByRole("button", { name: "增加" }).click();
  await expect(second.getByRole("textbox")).toHaveValue("58");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await second.getByRole("link", { name: "文档" }).click();
  await expect(page.locator("h1")).toContainText("数字输入框");
});

test("the default pair shows real controls, full JSX and keyboard filtering", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => (document.body.dataset.snippet = text) },
    });
  });
  await page.goto(benchHref);
  const left = page.getByRole("article", { name: "第一个组件" });
  const right = page.getByRole("article", { name: "第二个组件" });
  await expect(left.locator(".example-usage code")).toContainText("<Select ");
  const snippet = right.locator(".example-usage code");
  await expect(snippet).toContainText("<Combobox");
  await right.getByRole("switch", { name: "高亮首个匹配项" }).click();
  await expect(snippet).toContainText("<Combobox autoHighlight");
  await right.getByRole("button", { name: "复制 JSX 片段" }).click();
  const priority = left.getByRole("combobox", { name: /优先级/ });
  const before = await priority.boundingBox();
  await right.getByRole("button", { name: "展开 JSX" }).click();
  await expect(snippet).toContainText("<ComboboxItem");
  expect((await priority.boundingBox())?.y).toEqual(before?.y);
  expect(await page.locator("body").getAttribute("data-snippet")).toEqual(
    await snippet.textContent(),
  );
  await right.getByRole("button", { name: "收起 JSX" }).click();
  const input = right.getByRole("combobox", { name: "框架" });
  await input.fill("vi");
  await expect(page.getByRole("option", { name: "Vite" })).toHaveAttribute("data-highlighted", "");
  await input.press("Enter");
  await expect(input).toHaveValue("Vite");
  await right.getByRole("switch", { name: "禁用" }).click();
  await expect(input).toBeDisabled();
  await expect(page).toHaveURL(/1.autoHighlight=true&1.disabled=true/);
  await page.reload();
  await expect(input).toBeDisabled();
  await right.getByRole("tab", { name: "代码" }).click();
  await expect(right.locator("pre")).toContainText("autoHighlight = true");
  await expect(right.locator("pre")).toContainText("disabled = true");
});
