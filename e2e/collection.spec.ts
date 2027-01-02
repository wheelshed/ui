import { readCollection } from "../apps/docs/src/docs/collection";
import { catalogHref, drawingHref, SITE } from "../apps/docs/src/docs/distribution";
import { expect, test } from "./fixture";

test("an install link accepts only known component ids, once each", () => {
  const parsed = readCollection(
    "?parts=slider,unknown,slider,dialog,../bad,button%20other&group=constructor",
  );
  expect(parsed.selected).toEqual(["slider", "dialog"]);
  expect(parsed.group).toBe("");
});

test("open the instrument's parts, edit the selection, change manager and copy", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (value: string) => document.body.setAttribute("data-last-copy", value),
      },
    });
  });
  await page.goto(drawingHref);
  await page.getByRole("link", { name: "安装这 6 个" }).click();
  const command = page.getByRole("region", { name: "shadcn 命令" });
  const ids = ["number-field", "select", "slider", "switch", "drafting-canvas", "ruler-frame"];
  const urls = (parts: string[]) => parts.map((id) => `${SITE}r/${id}.json`).join(" ");
  const first = `pnpm dlx shadcn@latest add ${urls(ids)}`;
  await expect(command).toHaveText(first);
  expect(await command.textContent()).toEqual(first);
  const visible = command.locator("b");
  await expect(visible.first()).toHaveText("number-field.json");
  await command.press("Control+a");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(first);
  await page.getByRole("button", { name: "显示完整地址" }).click();
  await expect(page.getByRole("button", { name: "缩短地址" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  expect(await command.textContent()).toEqual(first);
  await command.press("Control+a");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(first);
  const rows = page.locator(".picker-list li");
  await expect(rows.first()).toContainText("数字输入框");
  await expect(rows.nth(5)).toContainText("标尺框");
  await page.getByRole("button", { name: "表单", exact: true }).click();
  await page.getByRole("checkbox", { name: "输入框", exact: true }).press("Space");
  await page.getByRole("button", { name: "移除滑块", exact: true }).click();
  await page.getByRole("combobox", { name: "包管理器" }).selectOption("npm");
  const expected = `npx shadcn@latest add ${urls(["input", ...ids.filter((id) => id !== "slider")])}`;
  await expect(command).toHaveText(expected);
  expect(await command.textContent()).toBe(expected);
  await page.getByRole("button", { name: "复制命令" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-last-copy", expected);
  await page.reload();
  await expect(command).toHaveText(expected);
  await page.getByRole("tab", { name: "预览" }).click();
  await page.getByLabel("按名称或用途查找组件").fill("#09");
  await expect(page.locator(".sample")).toHaveCount(1);
  await page
    .locator(".sample h3")
    .getByRole("link", { name: /数字输入框/ })
    .click();
  await expect(page.locator("h1")).toContainText("数字输入框");
  await page.goBack();
  await expect(page.getByLabel("按名称或用途查找组件")).toHaveValue("#09");
  await page.getByRole("tab", { name: "安装 (6)" }).click();
  await expect(command).toHaveText(expected);
  await page.getByRole("button", { name: "清空", exact: true }).click();
  await expect(command).toHaveCount(0);
});

test("the catalogue button example is a local counter and never starts an install", async ({
  page,
}) => {
  await page.goto(catalogHref);
  const sample = page.locator('[data-component="button"]');
  const count = sample.getByRole("button", { name: /计数/ });
  const reset = sample.getByRole("button", { name: "重置" });
  await expect(reset).toBeDisabled();
  await count.press("Space");
  await expect(count).toHaveAccessibleName("计数 1");
  await reset.click();
  await expect(count).toHaveAccessibleName("计数 0");
  await expect(page).toHaveURL(catalogHref);
});

test("the compact filter selects a whole group and retains other choices", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(catalogHref);
  await page.getByRole("combobox", { name: "分类" }).selectOption("drafting");
  await page.getByRole("tab", { name: "安装" }).click();
  await page.getByRole("checkbox", { name: "选择全部 3 项" }).check();
  await page.getByRole("combobox", { name: "分类" }).selectOption("controls");
  await page.getByRole("checkbox", { name: "按钮", exact: true }).check();
  await expect(page.getByRole("checkbox", { name: "选择全部 4 项" })).toHaveAttribute(
    "aria-checked",
    "mixed",
  );
  await page.getByRole("checkbox", { name: "选择全部 4 项" }).click();
  await expect(page.getByRole("heading", { name: "已选 7 项" })).toBeVisible();
  await page.getByRole("checkbox", { name: "选择全部 4 项" }).click();
  await expect(page.getByRole("heading", { name: "已选 3 项" })).toBeVisible();
  await page.getByRole("button", { name: "详情" }).click();
  await expect(page.getByRole("region", { name: "shadcn 命令" })).toHaveText(/ruler-frame\.json/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
