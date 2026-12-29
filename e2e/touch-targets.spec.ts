import type { Page } from "@playwright/test";
import { benchHref, catalogHref } from "../apps/docs/src/docs/distribution";
import { componentHref } from "../apps/docs/src/docs/registry";
import { expect, test } from "./fixture";

test.use({ viewport: { width: 320, height: 844 }, hasTouch: true, reducedMotion: "reduce" });

async function checkTargets(page: Page, selector: string) {
  const sizes = await page.locator(selector).evaluateAll((elements) =>
    elements.flatMap((el) => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return [];
      return [{ name: el.getAttribute("aria-label") ?? el.textContent, width, height }];
    }),
  );
  expect(sizes.length).toBeGreaterThan(0);
  expect(sizes.filter(({ width, height }) => Math.min(width, height) < 44)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width,
  );
}

const demoTools =
  '.example-toolbar button, .example-controls .setting, .example-controls select, .example-controls [data-slot="toggle"], .example-usage button';

test("narrow docs expose the first command and keep the preview and install tools tappable", async ({
  page,
}) => {
  await page.goto(componentHref("button"));
  const cli = page.locator(".install pre").first();
  await expect(cli).toContainText("shadcn@latest add");
  await page.evaluate(() => document.fonts.ready);
  await checkTargets(
    page,
    `.site-header button, .doc-actions a, .doc-actions button, .install button, .install select, ${demoTools}`,
  );
  const firstLine = await cli.evaluate((element) => {
    const css = getComputedStyle(element);
    return (
      element.getBoundingClientRect().top +
      Number.parseFloat(css.paddingTop) +
      Number.parseFloat(css.lineHeight)
    );
  });
  expect(firstLine).toBeLessThan(844);
  await page.locator('.example-controls [data-slot="toggle"]').first().tap();
  await expect(page.locator(".example-usage code").first()).toContainText('size="sm"');
});

test("the mobile command stays available after scrolling and can expand in place", async ({
  page,
}) => {
  await page.goto(`${catalogHref}?view=install&parts=button,slider`);
  const details = page.getByRole("button", { name: /Details/ });
  await expect(details).toContainText("pnpm dlx shadcn@latest add");
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(details).toBeInViewport({ ratio: 1 });
  await details.tap();
  const command = page.getByRole("region", { name: "shadcn command" });
  await expect(command).toBeInViewport();
  await expect(command).toHaveText(/button\.json .*slider\.json/);
  await checkTargets(
    page,
    ".catalogue-tabs button, .compact-filter select, .picker-heading button, .picker-terminal :is(button, select), .picked-parts button",
  );
  await page.getByRole("button", { name: "Show full URLs" }).tap();
  await expect(command).toContainText("https://wheelshed.github.io/ui/r/button.json");
  await details.tap();
  await expect(command).toBeHidden();
});

test("the four-step control fits the compact and tablet comparison panes", async ({ page }) => {
  await page.goto(`${benchHref}?compare=slider,number-field`);
  await expect(page.locator(".example-controls")).toHaveCount(2);
  for (const width of [320, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await checkTargets(page, `.compare-tools :is(button, a), .compare-name select, ${demoTools}`);
    const overflow = await page
      .locator(".example-controls")
      .evaluateAll((els) => els.map((el) => el.scrollWidth - el.clientWidth));
    expect(overflow).toEqual([0, 0]);
  }
});
