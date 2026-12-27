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
  const hex = editor.getByRole("textbox", { name: "Hex color" });
  await editor.getByRole("radio", { name: "Blue" }).click();
  await expect(hex).toHaveValue("#2760d8");
  await editor.getByRole("radio", { name: "Blue" }).press("ArrowRight");
  await expect(hex).toHaveValue("#008379");
  await hex.fill("abcdef");
  await hex.press("Enter");
  await expect(hex).toHaveValue("#abcdef");
  await hex.fill("#zz");
  await expect(hex).toHaveAttribute("aria-invalid", "true");
  await hex.press("Escape");
  await expect(hex).toHaveValue("#abcdef");
  const corner = editor.getByRole("slider", { name: "Corner radius" });
  await corner.press("ArrowRight");
  const dark = editor.getByRole("region", { name: "Dark preview" });
  const light = editor.getByRole("region", { name: "Light preview" });
  await expect(dark).toHaveCSS("background-color", "rgb(41, 41, 40)");
  await expect(light).toHaveCSS("background-color", "rgb(243, 243, 241)");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(light.getByRole("textbox")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(dark.getByRole("textbox")).toHaveCSS("background-color", "rgb(32, 32, 31)");
  await expect(dark.getByRole("textbox")).toHaveCSS("border-radius", "7px");
  await dark.getByRole("textbox").fill("Blueprint");
  await expect(light.getByRole("textbox")).toHaveValue("Blueprint");
  await light.getByRole("slider").press("ArrowRight");
  await expect(dark.getByRole("slider")).toHaveValue("65");
  await editor.getByRole("button", { name: "Copy code", exact: true }).click();
  const css = makeTheme("#abcdef", 7).css;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(css);
  await editor.getByRole("button", { name: "Copy theme link" }).click();
  const expected = `${absoluteHref(guideHref("styling"))}?section=override&accent=abcdef&radius=7`;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
  await page.goto(`${guideHref("styling")}?section=override&accent=abcdef&radius=7`);
  await expect(editor.locator("pre")).toHaveText(css);
  await expect(corner).toHaveValue("7");
  await editor.getByRole("button", { name: "Reset" }).click();
  await expect(hex).toHaveValue(defaultTheme.accent);
  await expect(corner).toHaveValue("6");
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
    "#f05414",
    "#75ff32",
    "#040080",
  ]) {
    const { light, dark, variables } = makeTheme(color, 0);
    expect(contrast(light, "#e4e4e0")).toBeGreaterThanOrEqual(3);
    expect(contrast(dark, "#373735")).toBeGreaterThanOrEqual(3);
    const focus = variables["--ws-focus"].match(/#[\da-f]{6}/g)!;
    expect(contrast(focus[0]!, "#f3f3f1")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(focus[1]!, "#292928")).toBeGreaterThanOrEqual(4.5);
    expect(variables["--ws-radius-md"]).toBe("0px");
  }
});
