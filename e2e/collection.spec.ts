import { readCollection } from "../apps/docs/src/docs/collection";
import { catalogHref, homeHref, SITE } from "../apps/docs/src/docs/distribution";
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
  await page.goto(homeHref);
  await page.getByRole("link", { name: "Install all 6" }).click();
  const command = page.getByRole("region", { name: "shadcn command" });
  const ids = ["number-field", "select", "slider", "switch", "drafting-canvas", "ruler-frame"];
  const urls = (parts: string[]) => parts.map((id) => `${SITE}r/${id}.json`).join(" ");
  const first = `pnpm dlx shadcn@latest add ${urls(ids)}`;
  await expect(command).toHaveText(first);
  expect(await command.textContent()).toEqual(first);
  const visible = command.locator("b");
  await expect(visible.first()).toHaveText("number-field.json");
  await command.press("Control+a");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(first);
  await page.getByRole("button", { name: "Show full URLs" }).click();
  await expect(page.getByRole("button", { name: "Shorten URLs" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  expect(await command.textContent()).toEqual(first);
  await command.press("Control+a");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(first);
  const rows = page.locator(".picker-list li");
  await expect(rows.first()).toContainText("Number Field");
  await expect(rows.nth(5)).toContainText("Ruler Frame");
  await page.getByRole("button", { name: "Forms", exact: true }).click();
  await page.getByRole("checkbox", { name: "Input", exact: true }).press("Space");
  await page.getByRole("button", { name: "Remove Slider", exact: true }).click();
  await page.getByRole("combobox", { name: "Package manager" }).selectOption("npm");
  const expected = `npx shadcn@latest add ${urls(["input", ...ids.filter((id) => id !== "slider")])}`;
  await expect(command).toHaveText(expected);
  expect(await command.textContent()).toBe(expected);
  await page.getByRole("button", { name: "Copy command" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-last-copy", expected);
  await page.reload();
  await expect(command).toHaveText(expected);
  await page.getByRole("tab", { name: "Examples" }).click();
  await page.getByLabel("Filter by name or use").fill("#09");
  await expect(page.locator(".sample")).toHaveCount(1);
  await page.locator(".sample h3").getByRole("link", { name: "Number Field" }).click();
  await expect(page.locator("h1")).toHaveText("Number Field");
  await page.goBack();
  await expect(page.getByLabel("Filter by name or use")).toHaveValue("#09");
  await page.getByRole("tab", { name: "Install (6)" }).click();
  await expect(command).toHaveText(expected);
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(command).toHaveCount(0);
});

test("the catalogue button example is a local counter and never starts an install", async ({
  page,
}) => {
  await page.goto(catalogHref);
  const sample = page.locator('[data-component="button"]');
  const count = sample.getByRole("button", { name: /Count/ });
  const reset = sample.getByRole("button", { name: "Reset" });
  await expect(reset).toBeDisabled();
  await count.press("Space");
  await expect(count).toHaveAccessibleName("Count 1");
  await reset.click();
  await expect(count).toHaveAccessibleName("Count 0");
  await expect(page).toHaveURL(catalogHref);
});

test("the compact filter selects a whole group and retains other choices", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(catalogHref);
  await page.getByRole("combobox", { name: "Category" }).selectOption("drafting");
  await page.getByRole("tab", { name: "Install" }).click();
  await page.getByRole("checkbox", { name: "Select all 3" }).check();
  await page.getByRole("combobox", { name: "Category" }).selectOption("controls");
  await page.getByRole("checkbox", { name: "Button", exact: true }).check();
  await expect(page.getByRole("checkbox", { name: "Select all 4" })).toHaveAttribute(
    "aria-checked",
    "mixed",
  );
  await page.getByRole("checkbox", { name: "Select all 4" }).click();
  await expect(page.getByRole("heading", { name: "7 selected" })).toBeVisible();
  await page.getByRole("checkbox", { name: "Select all 4" }).click();
  await expect(page.getByRole("heading", { name: "3 selected" })).toBeVisible();
  await page.getByRole("button", { name: "Details" }).click();
  await expect(page.getByRole("region", { name: "shadcn command" })).toHaveText(
    /ruler-frame\.json/,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
