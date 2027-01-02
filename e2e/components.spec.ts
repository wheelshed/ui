import { readFile } from "node:fs/promises";
import { componentHref } from "../apps/docs/src/docs/registry";
import { expect, test } from "./fixture";

test("dialog cancels with Escape, restores focus and submits edited values", async ({ page }) => {
  await page.goto(componentHref("dialog"));
  const trigger = page.getByRole("button", { name: "重命名 Atlas" });
  await trigger.click();
  const input = page.getByRole("textbox", { name: "项目名称" });
  await expect(input).toBeFocused();
  await input.fill("Draft");
  await input.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await expect(input).toHaveValue("Atlas");
  await input.fill("  ");
  await expect(page.getByRole("button", { name: "保存", exact: true })).toBeDisabled();
  await input.fill("Birch");
  await input.press("Enter");
  await expect(page.getByRole("button", { name: "重命名 Birch" })).toBeFocused();
});

test("confirming an alert and restoring the draft are separate actions", async ({ page }) => {
  await page.goto(componentHref("alert-dialog"));
  await page.getByRole("button", { name: "删除草稿" }).click();
  const modal = page.getByRole("alertdialog");
  await expect(modal).toBeVisible();
  await expect(modal.getByRole("button", { name: "取消" })).toBeFocused();
  await modal.getByRole("button", { name: "删除", exact: true }).click();
  await expect(page.getByText("草稿已删除")).toBeVisible();
  await page.getByRole("button", { name: "恢复草稿" }).click();
  await expect(page.getByText("Proposal.md", { exact: true })).toBeVisible();
});

test("form reports errors before accepting a valid value", async ({ page }) => {
  await page.goto(componentHref("form"));
  const input = page.getByRole("textbox", { name: "项目名称" });
  await input.fill("a");
  await page.getByRole("button", { name: "提交", exact: true }).click();
  await expect(page.getByText("请至少输入 3 个字符。")).toBeVisible();
  await input.fill("Circle");
  await input.press("Enter");
  await expect(page.getByText("已提交 Circle")).toBeVisible();
});

test("combobox filters by text, accepts keyboard input and removes a chip", async ({ page }) => {
  await page.goto(componentHref("combobox"));
  const input = page.getByRole("combobox", { name: "框架", exact: true });
  await input.fill("react");
  await expect(page.getByRole("option")).toHaveCount(1);
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue("React Router");
  const many = page.locator('[data-example="combobox-multiple"]');
  await many.getByRole("button", { name: "移除 CSS" }).click();
  await expect(many.getByRole("button", { name: "移除 CSS" })).toHaveCount(0);
  await expect(many.getByRole("button", { name: "移除 React" })).toBeVisible();
});

test("keyboard selection and menu checkboxes keep their state", async ({ page }) => {
  await page.goto(componentHref("select"));
  const priority = page.getByRole("combobox", { name: /优先级/ });
  await priority.click();
  await expect(page.getByRole("option", { name: "中" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "紧急" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(priority).toContainText("紧急");
  await page.goto(componentHref("menu"));
  const trigger = page.getByRole("button", { name: "视图选项" });
  await trigger.press("Enter");
  const grid = page.getByRole("menuitemcheckbox", { name: "网格" });
  await expect(grid).toBeChecked();
  await grid.click();
  await expect(grid).not.toBeChecked();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(grid).not.toBeChecked();
});

test("a toast action undoes its corresponding change", async ({ page }) => {
  await page.goto(componentHref("toast"));
  const archive = page.getByRole("button", { name: "归档项目" });
  await archive.click();
  await expect(page.getByRole("button", { name: "恢复项目" })).toBeVisible();
  await page.getByRole("button", { name: "撤销" }).click();
  await expect(archive).toBeVisible();
  await expect(page.getByText("已归档项目")).toBeHidden();
});

test("the range slider preserves the gap between thumbs and supports a vertical scale", async ({
  page,
}) => {
  await page.goto(componentHref("slider"));
  const min = page.getByRole("slider", { name: "最低价" });
  await min.press("ArrowRight");
  await expect(min).toHaveValue("21");
  const max = page.getByRole("slider", { name: "最高价" });
  await expect(max).toHaveValue("75");
  const vertical = page.locator('[data-example="slider-vertical"]').getByRole("slider");
  await vertical.press("ArrowUp");
  await expect(vertical).toHaveValue("71");
});

test("the workbench converts units and exports a physical-size SVG", async ({ page }) => {
  await page.goto("#/bench");
  await page.getByRole("combobox", { name: /单位/ }).click();
  await page.getByRole("option", { name: "cm" }).click();
  await expect(page.getByRole("img", { name: /4.8 cm/ })).toBeVisible();
  await page.getByRole("button", { name: "增加" }).click();
  await expect(page.getByRole("img", { name: /4.9 cm/ })).toBeVisible();
  const slider = page.getByRole("slider");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("19");
  const file = page.waitForEvent("download");
  await page.getByRole("button", { name: "导出 SVG" }).click();
  const download = await file;
  expect(download.suggestedFilename()).toBe("reuleaux.svg");
  const svg = await readFile(await download.path(), "utf8");
  expect(svg).toContain('width="49mm" height="49mm"');
  expect(svg).toContain("rotate(19)");
  await page.getByRole("button", { name: "重置", exact: true }).click();
  await expect(page.getByRole("img", { name: /48 mm/ })).toBeVisible();
});

test("the home scale carries its reading to the workbench and its SVG export", async ({ page }) => {
  await page.goto("#/");
  const scale = page.getByRole("slider", { name: "旋转角度" });
  await expect(scale).toHaveValue("18");
  await scale.press("End");
  await scale.press("ArrowLeft");
  await expect(scale).toHaveValue("359");
  await page.getByRole("link", { name: "打开工作台" }).click();
  await expect(page).toHaveURL(/bench\/\?angle=359$/);
  await expect(page.locator(".bench-control").getByRole("slider")).toHaveValue("359");
  await page.reload();
  await expect(page.locator(".bench-control").getByRole("slider")).toHaveValue("359");
  const file = page.waitForEvent("download");
  await page.getByRole("button", { name: "导出 SVG" }).click();
  expect(await readFile(await (await file).path(), "utf8")).toContain("rotate(359)");
  await page.getByRole("button", { name: "重置", exact: true }).click();
  await expect(page.getByRole("slider")).toHaveValue("18");
});
