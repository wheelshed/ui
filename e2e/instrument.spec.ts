import { readFile } from "node:fs/promises";
import { drawingHref, homeHref } from "../apps/docs/src/docs/distribution";
import { defaults, drawingQuery, parseDrawing } from "../apps/docs/src/docs/drawing";
import { expect, test } from "./fixture";

test("only valid, non-default drawing settings are shared", () => {
  expect(drawingQuery(defaults)).toBe("");
  expect(parseDrawing("?angle=361&mm=-5&unit=constructor&bounds=null")).toEqual(defaults);
  const edited = {
    ...defaults,
    mm: 38.1,
    unit: "in",
    angle: 359.125,
    construction: false,
  } as const;
  expect(parseDrawing(drawingQuery(edited))).toEqual(edited);
  expect(parseDrawing("?angle=0&mm=72&bounds=0")).toMatchObject({
    angle: 0,
    mm: 72,
    bounds: false,
  });
});

test("turn the drawing, undo a drag and export the same measured profile", async ({ page }) => {
  await page.goto(homeHref);
  const slider = page.getByRole("slider", { name: "Rotation" });
  const handle = page.locator(".wheel-handle");
  await expect(handle).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const rect = (await handle.boundingBox())!;
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  // Mouse coordinates are whole CSS pixels in Firefox and WebKit. Rotate
  // that actual starting point by a quarter turn about the fractional hub.
  const startX = Math.round(x + rect.width / 3);
  const startY = Math.round(y);
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(Math.round(x - (startY - y)), Math.round(y + (startX - x)), { steps: 5 });
  await page.mouse.up();
  await expect(slider).toHaveValue("108");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 50, y);
  await expect(slider).toHaveValue("158");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(slider).toHaveValue("108");

  const width = page.getByRole("textbox", { name: "Width" });
  await width.fill("63");
  await width.press("Enter");
  await expect(page.getByRole("img", { name: /63 mm/ })).toBeVisible();
  await page.getByRole("switch", { name: "Construction" }).click();
  await page.getByRole("switch", { name: "Dimensions" }).click();
  await page.getByRole("link", { name: "Open workbench" }).click();
  await expect(page).toHaveURL(/bench\/\?angle=108&mm=63&construction=0&bounds=0$/);
  await page.reload();
  await expect(slider).toHaveValue("108");
  await expect(width).toHaveValue("63");
  await expect(page.getByRole("switch", { name: "Construction" })).not.toBeChecked();
  await expect(page.getByRole("switch", { name: "Dimensions" })).not.toBeChecked();
  const file = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export SVG" }).click();
  const svg = await readFile(await (await file).path(), "utf8");
  expect(svg).toContain('width="63mm" height="63mm"');
  expect(svg).toContain("rotate(108)");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page).toHaveURL(drawingHref);
});

test("play is opt-in, and manual adjustments stop the turn", async ({ page }) => {
  await page.goto(drawingHref);
  const slider = page.getByRole("slider", { name: "Rotation" });
  await expect(slider).toHaveValue("18");
  await page.getByRole("button", { name: "Play rotation" }).click();
  await expect(page.getByRole("button", { name: "Pause rotation" })).toBeVisible();
  await expect(slider).not.toHaveValue("18");
  await slider.press("End");
  await expect(page.getByRole("button", { name: "Play rotation" })).toBeVisible();
  await expect(page).toHaveURL(/bench\/\?angle=360$/);
  await expect(slider).toHaveValue("360");
});

test.describe("pocket workbench", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });
  test("the parts and group install are a tap from the drawing", async ({ page }) => {
    await page.goto(homeHref);
    const parts = page.getByRole("button", { name: "Built with" });
    const install = page.getByRole("link", { name: "Install all 6" });
    await expect(install).toBeInViewport({ ratio: 1 });
    await expect(parts).toHaveAttribute("aria-expanded", "false");
    for (const target of [parts, install, page.getByRole("button", { name: "Reset geometry" })]) {
      const box = (await target.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
    await parts.tap();
    await expect(parts).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".parts-list [data-part]:visible")).toHaveCount(6);
    await install.tap();
    await expect(page.getByRole("heading", { name: "6 selected" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Copy command" })).toBeInViewport();
  });
  test("unit, dimensions and drawing stay usable on touch", async ({ page }) => {
    await page.goto(homeHref);
    const unit = page.getByRole("combobox", { name: /Unit/ });
    await expect(unit).toBeInViewport();
    await expect(unit).toContainText("mm");
    await unit.tap();
    await page.getByRole("option", { name: "in", exact: true }).tap();
    await page.getByRole("button", { name: "Increase" }).tap();
    await expect(page.getByRole("img", { name: /1.94 in/ })).toBeInViewport();
    await page.getByRole("switch", { name: "Dimensions" }).tap();
    await expect(page.locator(".wheel text")).toHaveCount(0);
    await page.getByRole("button", { name: "Reset geometry" }).tap();
    await expect(page.locator(".wheel text")).toHaveText("48 mm");
    await expect(page.getByRole("link", { name: "Open workbench" })).toHaveAttribute(
      "href",
      drawingHref,
    );
  });
});

test.describe("native touch gestures", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  test("both ways of turning survive a full drag and the surrounding paper scrolls", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Native multi-event touch input requires CDP.");
    await page.goto(homeHref);
    const handle = page.locator(".wheel-handle");
    await expect(handle).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const session = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", x = 0, y = 0) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 7, radiusX: 4, radiusY: 4 }],
      });
    const area = (await handle.boundingBox())!;
    const x = area.x + area.width / 2;
    const y = area.y + area.height / 2;
    const slider = page.getByRole("slider", { name: "Rotation" });
    await touch("touchStart", x, y);
    for (let i = 1; i <= 5; i++) await touch("touchMove", x + i * 12, y);
    await touch("touchEnd");
    await expect(slider).toHaveValue("78");
    await touch("touchStart", x + 60, y);
    for (let i = 1; i <= 8; i++) {
      const angle = (i * Math.PI) / 16;
      await touch("touchMove", x + 60 * Math.cos(angle), y + 60 * Math.sin(angle));
    }
    await touch("touchEnd");
    await expect(slider).toHaveValue("168");
    const paper = (await page.locator(".drawing-field").boundingBox())!;
    const before = await page.evaluate(() => scrollY);
    await touch("touchStart", paper.x + 10, y);
    for (let i = 1; i <= 6; i++) await touch("touchMove", paper.x + 10, y - i * 15);
    await touch("touchEnd");
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 20);
    await expect(slider).toHaveValue("168");
    await session.detach();
  });
});
