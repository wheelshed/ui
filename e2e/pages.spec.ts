import { absoluteHref, catalogHref, homeHref } from "../apps/docs/src/docs/distribution";
import { pages } from "../apps/docs/src/docs/pages";
import { componentHref, guideHref } from "../apps/docs/src/docs/registry";
import { expect, test } from "./fixture";

test("legacy links, direct links, history and heading links address the same section", async ({
  page,
}) => {
  await page.goto("#/docs/components/combobox?section=ex-multiple");
  const current = componentHref("combobox");
  await expect(page).toHaveURL(`${current}?section=ex-multiple`);
  const section = page.locator("#ex-multiple");
  await expect(section).toBeInViewport();
  await page.reload();
  await expect(section).toBeInViewport();
  await page.locator(".sidebar").getByRole("link", { name: "Installation" }).click();
  await expect(page).toHaveURL(guideHref("installation"));
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    absoluteHref(guideHref("installation")),
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Installation – Wheel Shed UI",
  );
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(`${current}?section=ex-multiple`);
  await expect(section).toBeInViewport();
  await expect(page.locator('link[rel="alternate"][hreflang="zh"]')).toHaveAttribute(
    "href",
    `${absoluteHref(current)}zh.md`,
  );
  await page.goForward();
  await expect(page.locator("h1")).toHaveText("Installation");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Components" })
    .click();
  await expect(page).toHaveURL(catalogHref);
});

test("the sitemap lists every canonical page and each path serves page-specific metadata", async ({
  request,
}) => {
  const sitemap = await request.get(`${homeHref}sitemap.xml`);
  expect(sitemap.ok()).toBeTruthy();
  const content = await sitemap.text();
  expect(content.match(/<loc>/g)).toHaveLength(pages.length);
  for (const page of pages) {
    const url = absoluteHref(page.href);
    expect(content).toContain(`<loc>${url}</loc>`);
    const response = await request.get(page.href);
    expect(response.status(), url).toBe(200);
    const html = await response.text();
    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(html).toContain(`property="og:url" content="${url}"`);
    expect(html).toContain(`<title>${page.title.en}`);
    expect(html).not.toContain('href="./favicon');
    expect(html).toContain(`property="og:image" data-preview content="${url}share.png"`);
    const image = await request.get(`${page.href}share.png`);
    expect(image.headers()["content-type"]).toContain("image/png");
    const png = await image.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});

test.describe("static reading", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
  test("source, usage, props and starter links work without client scripts", async ({
    page,
    request,
  }) => {
    await page.goto(catalogHref);
    await page.getByRole("link", { name: "Dialog", exact: true }).click();
    await expect(page.locator("h1")).toHaveText("Dialog");
    await expect(page.locator("pre").first()).toContainText("/r/dialog.json");
    await expect(page.locator("pre").last()).toContainText("DialogTrigger");
    await expect(page.locator("dl")).toContainText("onOpenChange");
    const [zip] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "download the Vite project" }).click(),
    ]);
    expect(zip.suggestedFilename()).toBe("wheelshed-dialog.zip");
    for (const lang of ["index", "zh"]) {
      const md = await request.get(`${componentHref("dialog")}${lang}.md`);
      const text = await md.text();
      expect(text).toContain("DialogTrigger");
      expect(text).toContain(lang === "zh" ? "## 常用属性" : "## Common props");
    }
    expect(await page.locator("html").evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(360);
  });
});
