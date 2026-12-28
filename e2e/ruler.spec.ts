import { blockHref } from "../apps/docs/src/docs/blocks";
import { componentHref } from "../apps/docs/src/docs/registry";
import { expect, test } from "./fixture";

test("the ruler measures the live container and keeps the example state", async ({ page }) => {
  await page.goto(blockHref("file-table"));
  const panel = page.locator('[data-example="file-table"]');
  const search = panel.getByRole("searchbox");
  const toggle = panel.getByRole("button", { name: "Resize preview" });
  const grip = panel.getByRole("slider", { name: "Preview width" });
  const stage = panel.locator(".demo-preview");
  const revision = panel.getByRole("columnheader", { name: "Revision" });
  await search.fill("pdf");
  await expect(revision).toBeVisible();
  await expect(grip).toHaveCount(0);
  await toggle.click();
  await expect(grip).toBeFocused();
  const ruler = (await panel.locator(".preview-ruler").boundingBox())!;
  await page.mouse.click(ruler.x + 385, ruler.y + 18);
  await expect(grip).toHaveValue("385");
  await expect(stage).toHaveCSS("width", "385px");
  await grip.press("ArrowLeft");
  await expect(toggle).toContainText("384 px");
  await grip.press("Home");
  await expect(stage).toHaveCSS("width", "320px");
  await expect(revision).toBeHidden();
  expect(await stage.evaluate((el) => el.scrollWidth)).toBe(320);
  await panel.getByRole("tab", { name: "Code", exact: true }).click();
  await expect(toggle).toBeHidden();
  await panel.getByRole("tab", { name: "Preview", exact: true }).click();
  await expect(stage).toHaveCSS("width", "320px");
  await expect(search).toHaveValue("pdf");
  await grip.press("End");
  await expect(revision).toBeVisible();
  await grip.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(grip).toHaveCount(0);
  await expect(search).toHaveValue("pdf");
});

test("the ruler is optional on layouts and leaves small screens and single controls alone", async ({
  page,
}) => {
  const toggle = page.getByRole("button", { name: "Resize preview" });
  await page.goto(componentHref("form"));
  await toggle.click();
  await page.getByRole("slider", { name: "Preview width" }).press("Home");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(toggle).toHaveCount(0);
  await expect(page.locator(".preview-ruler")).toHaveCount(0);
  await page.setViewportSize({ width: 1360, height: 900 });
  await expect(toggle).toBeVisible();
  await page.getByRole("button", { name: "Reset example" }).first().click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await page.goto(componentHref("button"));
  await expect(page.locator('[data-example="button"]')).toBeVisible();
  await expect(toggle).toHaveCount(0);
});
