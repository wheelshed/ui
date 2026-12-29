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
  await page.getByRole("link", { name: "Workbench", exact: true }).click();
  const first = page.getByRole("combobox", { name: "First component" });
  const second = page.getByRole("combobox", { name: "Second component" });
  await expect(first).toHaveValue("select");
  await expect(second).toHaveValue("combobox");
  await expect(first.locator("option")).toHaveCount(CATALOG.length);
  await page.getByRole("button", { name: "Actions", exact: true }).click();
  await second.selectOption("button");
  const left = page.getByRole("article", { name: "First component" });
  const right = page.getByRole("article", { name: "Second component" });
  await left.getByRole("button", { name: "lg", exact: true }).click();
  await right.getByLabel("Variant").selectOption("destructive");
  await right.getByRole("switch", { name: "Disabled" }).press("Space");
  await expect(left.getByRole("button", { name: "Add to project" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("button", { name: "Add to project" })).toBeDisabled();
  await page.getByRole("button", { name: "Copy link", exact: true }).click();
  await expect(page.locator("body")).toHaveAttribute("data-link", page.url());
  const url = page.url();
  await page.goto(benchHref);
  await expect(first).toHaveValue("select");
  await expect(second).toHaveValue("combobox");
  await page.goto(url);
  await expect(left.getByRole("button", { name: "Add to project" })).toBeEnabled();
  await expect(left.getByRole("button", { name: "Add to project" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("button", { name: "Add to project" })).toBeDisabled();
  await expect(right.getByLabel("Variant")).toHaveValue("destructive");
  await expect(page.getByRole("link", { name: "Install", exact: true })).toHaveAttribute(
    "href",
    /parts=button$/,
  );
  await second.selectOption("slider");
  await expect(left.getByRole("button", { name: "Add to project" })).toHaveCSS("height", "40px");
  await expect(right.getByRole("slider", { name: "Opacity" })).toBeEnabled();
  await page.getByRole("link", { name: "Install both" }).click();
  await expect(page.getByRole("heading", { name: "2 selected" })).toBeVisible();
  await expect(page.locator(".picker-code")).toHaveText(/button\.json .*slider\.json/);
  await page.goBack();
  await page.getByRole("link", { name: "Drawing", exact: true }).click();
  await expect(page).toHaveURL(drawingHref);
  const rotation = page.getByRole("slider", { name: "Rotation" });
  await expect(rotation).toHaveValue("18");
  await rotation.press("ArrowRight");
  await expect(page).toHaveURL(/\?angle=19$/);
  const current = page.getByRole("link", { name: "Drawing", exact: true });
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
  await page.getByRole("button", { name: "Numbers", exact: true }).click();
  const first = page.getByRole("article", { name: "First component" });
  const second = page.getByRole("article", { name: "Second component" });
  await first.getByRole("button", { name: "8", exact: true }).click();
  const slider = first.getByRole("slider");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("72");
  await second.getByRole("button", { name: "10", exact: true }).click();
  await second.getByRole("button", { name: "Increase" }).click();
  await expect(second.getByRole("textbox")).toHaveValue("58");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await second.getByRole("link", { name: "Docs" }).click();
  await expect(page.locator("h1")).toHaveText("Number Field");
});

test("the default pair shows real controls, full JSX and keyboard filtering", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => (document.body.dataset.snippet = text) },
    });
  });
  await page.goto(benchHref);
  const left = page.getByRole("article", { name: "First component" });
  const right = page.getByRole("article", { name: "Second component" });
  await expect(left.locator(".example-usage code")).toContainText("<Select ");
  const snippet = right.locator(".example-usage code");
  await expect(snippet).toContainText("<Combobox");
  await right.getByRole("switch", { name: "Highlight first match" }).click();
  await expect(snippet).toContainText("<Combobox autoHighlight");
  await right.getByRole("button", { name: "Copy JSX snippet" }).click();
  const priority = left.getByRole("combobox", { name: /Priority/ });
  const before = await priority.boundingBox();
  await right.getByRole("button", { name: "Expand JSX" }).click();
  await expect(snippet).toContainText("<ComboboxItem");
  expect((await priority.boundingBox())?.y).toEqual(before?.y);
  expect(await page.locator("body").getAttribute("data-snippet")).toEqual(
    await snippet.textContent(),
  );
  await right.getByRole("button", { name: "Collapse JSX" }).click();
  const input = right.getByRole("combobox", { name: "Framework" });
  await input.fill("vi");
  await expect(page.getByRole("option", { name: "Vite" })).toHaveAttribute("data-highlighted", "");
  await input.press("Enter");
  await expect(input).toHaveValue("Vite");
  await right.getByRole("switch", { name: "Disabled" }).click();
  await expect(input).toBeDisabled();
  await expect(page).toHaveURL(/1.autoHighlight=true&1.disabled=true/);
  await page.reload();
  await expect(input).toBeDisabled();
  await right.getByRole("tab", { name: "Code" }).click();
  await expect(right.locator("pre")).toContainText("autoHighlight = true");
  await expect(right.locator("pre")).toContainText("disabled = true");
});
