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
  const hex = page.getByRole("textbox", { name: "十六进制颜色" });
  const field = editor.locator(".ws-control").filter({ has: hex });
  await editor.getByRole("radio", { name: "钴蓝" }).click();
  await expect(hex).toHaveValue("#2563eb");
  await editor.getByRole("radio", { name: "钴蓝" }).press("ArrowRight");
  await expect(hex).toHaveValue("#0f766e");
  await hex.fill("abcdef");
  await expect(field).toHaveCSS("border-color", "rgb(229, 77, 31)");
  await hex.press("Enter");
  await expect(hex).toHaveValue("#abcdef");
  await hex.fill("#zz");
  await expect(hex).toHaveAttribute("aria-invalid", "true");
  await expect(hex).toHaveAccessibleDescription("请输入六位十六进制颜色值。");
  await expect(field).toHaveCSS("border-color", "rgb(198, 40, 57)");
  await hex.press("Escape");
  await expect(hex).toHaveValue("#abcdef");
  await expect(hex).toHaveAccessibleDescription("");
  const corner = editor.getByRole("slider", { name: "圆角" });
  await corner.press("ArrowRight");
  const dark = editor.getByRole("region", { name: "深色预览" });
  const light = editor.getByRole("region", { name: "浅色预览" });
  await expect(dark).toHaveCSS("background-color", "rgb(17, 17, 16)");
  await expect(light).toHaveCSS("background-color", "rgb(250, 249, 246)");
  await page.getByRole("button", { name: "切换到深色" }).click();
  await expect(light.getByRole("textbox")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(dark.getByRole("textbox")).toHaveCSS("background-color", "rgb(33, 33, 30)");
  await expect(dark.getByRole("textbox")).toHaveCSS("border-radius", "7px");
  await dark.getByRole("textbox").fill("草图");
  await expect(light.getByRole("textbox")).toHaveValue("草图");
  await light.getByRole("slider").press("ArrowRight");
  await expect(dark.getByRole("slider")).toHaveValue("65");
  await editor.getByRole("button", { name: "复制代码", exact: true }).click();
  const css = makeTheme("#abcdef", 7).css;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(css);
  await editor.getByRole("button", { name: "复制主题链接" }).click();
  const expected = `${absoluteHref(guideHref("styling"))}?section=override&accent=abcdef&radius=7`;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
  await page.goto(`${guideHref("styling")}?section=override&accent=abcdef&radius=7`);
  await expect(editor.locator("pre")).toHaveText(css);
  await expect(corner).toHaveValue("7");
  await editor.getByRole("button", { name: "重置" }).click();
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
    defaultTheme.accent,
    "#f05414",
    "#75ff32",
    "#040080",
  ]) {
    const { light, dark, variables } = makeTheme(color, 0);
    expect(contrast(light, "#ffffff")).toBeGreaterThanOrEqual(3);
    expect(contrast(dark, "#21211e")).toBeGreaterThanOrEqual(3);
    const fill = variables["--ws-indicator"].match(/#[\da-f]{6}/g)!;
    expect(contrast(fill[0]!, "#e6e4de")).toBeGreaterThanOrEqual(3);
    expect(contrast(fill[1]!, "#272724")).toBeGreaterThanOrEqual(3);
    const focus = variables["--ws-focus"].match(/#[\da-f]{6}/g)!;
    expect(contrast(focus[0]!, "#f3f2ee")).toBeGreaterThanOrEqual(4.5);
    expect(contrast(focus[1]!, "#21211e")).toBeGreaterThanOrEqual(4.5);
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
