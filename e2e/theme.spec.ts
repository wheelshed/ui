import { readFile } from "node:fs/promises";
import { absoluteHref } from "../apps/docs/src/docs/distribution";
import { guideHref } from "../apps/docs/src/docs/registry";
import { contrast, defaultTheme, makeTheme, parseTheme } from "../apps/docs/src/docs/theme";
import { expect, test } from "./fixture";

test("a shared theme restores the preview, generated CSS and interactive controls", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(guideHref("styling"));
  const editor = page.locator("[data-theme-editor]");
  const hex = page.getByRole("textbox", { name: "Hex color" });
  const field = editor.locator(".ws-control").filter({ has: hex });
  await editor.getByRole("radio", { name: "Blue" }).click();
  await expect(hex).toHaveValue("#2760d8");
  await editor.getByRole("radio", { name: "Blue" }).press("ArrowRight");
  await expect(hex).toHaveValue("#008379");
  await hex.fill("abcdef");
  await expect(field).toHaveCSS("border-color", "rgb(255, 77, 0)");
  await hex.press("Enter");
  await expect(hex).toHaveValue("#abcdef");
  await hex.fill("#zz");
  await expect(hex).toHaveAttribute("aria-invalid", "true");
  await expect(hex).toHaveAccessibleDescription("Enter six hex digits.");
  await expect(field).toHaveCSS("border-color", "rgb(172, 35, 53)");
  await hex.press("Escape");
  await expect(hex).toHaveValue("#abcdef");
  await expect(hex).toHaveAccessibleDescription("");
  const corner = editor.getByRole("slider", { name: "Corner radius" });
  await corner.press("ArrowRight");
  const dark = editor.getByRole("region", { name: "Dark preview" });
  const light = editor.getByRole("region", { name: "Light preview" });
  await expect(dark).toHaveCSS("background-color", "rgb(20, 20, 19)");
  await expect(light).toHaveCSS("background-color", "rgb(242, 240, 233)");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(light.getByRole("textbox")).toHaveCSS("background-color", "rgb(247, 245, 239)");
  await expect(dark.getByRole("textbox")).toHaveCSS("background-color", "rgb(35, 35, 32)");
  await expect(dark.getByRole("textbox")).toHaveCSS("border-radius", "3px");
  await dark.getByRole("textbox").fill("Blueprint");
  await expect(light.getByRole("textbox")).toHaveValue("Blueprint");
  await light.getByRole("slider").press("ArrowRight");
  await expect(dark.getByRole("slider")).toHaveValue("65");
  await editor.getByRole("button", { name: "Copy code", exact: true }).click();
  const css = makeTheme("#abcdef", 3).css;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(css);
  await editor.getByRole("button", { name: "Copy theme link" }).click();
  const expected = `${absoluteHref(guideHref("styling"))}?section=override&accent=abcdef&radius=3`;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
  await page.goto(`${guideHref("styling")}?section=override&accent=abcdef&radius=3`);
  await expect(editor.locator("pre")).toHaveText(css);
  await expect(corner).toHaveValue("3");
  await editor.getByRole("button", { name: "Reset" }).click();
  await expect(hex).toHaveValue(defaultTheme.accent);
  await expect(corner).toHaveValue("2");
});

test("theme parameters reject invalid colors and cannot escape the allowed radius range", () => {
  expect(parseTheme("?accent=not-a-color&radius=17")).toEqual(defaultTheme);
  expect(parseTheme("?accent=000000&radius=0")).toEqual({ accent: "#000000", radius: 0 });
  expect(contrast("#000000", "#ffffff")).toBe(21);
  for (const color of [
    "#000000",
    "#ffffff",
    "#cccccc",
    "#333333",
    defaultTheme.accent,
    "#f05414",
    "#75ff32",
    "#040080",
  ]) {
    const { light, dark, variables } = makeTheme(color, 0);
    expect(contrast(light, "#f7f5ef")).toBeGreaterThanOrEqual(3);
    expect(contrast(dark, "#232320")).toBeGreaterThanOrEqual(3);
    const fill = variables["--ws-indicator"].match(/#[\da-f]{6}/g)!;
    expect(contrast(fill[0]!, "#d6d3ca")).toBeGreaterThanOrEqual(3);
    expect(contrast(fill[1]!, "#383833")).toBeGreaterThanOrEqual(3);
    const focus = variables["--ws-focus"].match(/#[\da-f]{6}/g)!;
    expect(contrast(focus[0]!, "#eae7de")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(focus[1]!, "#232320")).toBeGreaterThanOrEqual(4.5);
    expect(variables["--ws-radius-md"]).toBe("0px");
  }
});

test("reset reproduces the shipped palette in the library and the source registry", async () => {
  const pkg = await readFile("packages/ui/dist/styles/tokens.css", "utf8");
  const registry = JSON.parse(await readFile("apps/docs/dist/r/tokens.json", "utf8"));
  const { variables } = makeTheme(defaultTheme.accent, defaultTheme.radius);
  for (const [name, value] of Object.entries(variables)) {
    expect(pkg).toContain(`${name}: ${value};`);
    expect(registry.css[":root"][name]).toBe(value);
  }
});

test("a project can opt into the same ink palette as a live example", async ({ page }) => {
  await page.goto(guideHref("installation"));
  await page.getByRole("link", { name: "Use the docs color palette" }).first().click();
  await expect(page).toHaveURL(/docs\/styling\/\?section=ink$/);
  const palette = page.getByRole("heading", { name: "Blue ink palette" });
  await expect(page.locator("[data-theme-editor]")).toBeAttached();
  await expect(palette).toBeInViewport();
  // The same jump must land correctly with both guides already in memory.
  await page.goBack();
  await page.getByRole("link", { name: "Use the docs color palette" }).first().click();
  await expect(palette).toBeInViewport();
  const file = await readFile("apps/docs/src/styles/ink.css", "utf8");
  const link = page.getByRole("link", { name: "Download ink.css" });
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  expect(download.suggestedFilename()).toBe("ink.css");
  expect(await readFile(await download.path(), "utf8")).toBe(file);
});
