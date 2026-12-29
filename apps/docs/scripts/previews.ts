import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Page } from "@playwright/test";
import { preview } from "vite";
import { absoluteHref, benchHref, homeHref } from "../src/docs/distribution";
import { type PageInfo, pages } from "../src/docs/pages";
import { resolveRoute } from "../src/docs/registry";

const root = fileURLToPath(new URL("../", import.meta.url));
const dest = path.join(root, "dist");
const styles = await readFile(path.join(root, "scripts/previews.css"), "utf8");
const overlays = new Set([
  "alert-dialog",
  "autocomplete",
  "context-menu",
  "preview-card",
  "tooltip",
  "dialog",
  "drawer",
  "popover",
  "menu",
  "toast",
  "select",
]);
const demos: Record<string, string> = {
  button: "button-variants",
  combobox: "combobox-multiple",
  slider: "slider-range",
};

async function capture(page: Page, base: string, info: PageInfo) {
  const { component, block, guide } = resolveRoute(info.href);
  const theme = guide?.slug === "styling";
  const comparison = info.href === benchHref;
  const entry = component ?? block;
  const slug = entry?.slug ?? "";
  const selector = comparison
    ? ".compare-stages .demo-preview"
    : theme
      ? "[data-theme-editor] > div:first-child"
      : entry
        ? `[data-example="${demos[slug] ?? slug}"] .demo-preview`
        : ".specimen .wheel";
  await page.goto(new URL(entry || theme || comparison ? info.href : homeHref, base).href, {
    waitUntil: "domcontentloaded",
  });
  const example = page.locator(selector).first();
  await example.waitFor({ state: "visible" });
  if (comparison) {
    await page.locator(`${selector} [data-slot="select-trigger"]`).waitFor();
    await page.locator(`${selector} [data-slot="combobox-input"]`).waitFor();
  }
  await page.waitForFunction((selector) => {
    const target = document.querySelector(selector);
    return (
      target &&
      !target.textContent?.includes("Loading…") &&
      (target.childElementCount > 0 || target instanceof SVGElement)
    );
  }, selector);
  let sample = selector;
  if (overlays.has(slug)) {
    if (slug === "context-menu")
      await example.getByText("Right-click or long press").click({ button: "right" });
    else if (slug === "tooltip" || slug === "preview-card")
      await example.locator("button,a").first().hover();
    else if (slug === "autocomplete") await example.locator("input").first().fill("B");
    else await example.locator('button,[role="combobox"]').first().click();
    sample = slug === "toast" ? '[data-slot="toast"]' : `[data-slot="${slug}-popup"]`;
    await page.locator(sample).first().waitFor({ state: "visible" });
  }
  if (slug === "collapsible") {
    await example.getByRole("button").click();
    await example.locator("dl").waitFor();
  }
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: styles });
  await page.evaluate(
    ({ sample, title, description, address, width, scale, overlay, trigger, home, comparison }) => {
      const source = document.querySelector(sample)!;
      const art = document.createElement("div");
      art.id = "share";
      const { make } = {
        make(parent: HTMLElement, kind: string, className: string, text?: string) {
          const el = document.createElement(kind);
          el.className = className;
          if (text) el.textContent = text;
          parent.append(el);
          return el;
        },
      };
      const left = make(art, "div", "label");
      left.append(document.querySelector(".site-header .brand")!.cloneNode(true));
      const heading = make(left, "h1", "", title);
      if (home) heading.className = "home-title";
      const caption = make(left, "p", "", description);
      make(left, "div", "address", address);
      const board = make(art, "div", "board");
      // The wheel already has registration marks inside the drawing.
      if (!(source instanceof SVGElement)) {
        for (let i = 0; i < 4; i++) make(board, "i", "mark");
      }
      const center = make(board, "div", "sample-root");
      center.style.width = `${width}px`;
      if (comparison) {
        center.classList.add("comparison");
        for (const preview of document.querySelectorAll(sample)) {
          for (const child of preview.children) center.append(child.cloneNode(true));
        }
      } else if (overlay || source instanceof SVGElement) center.append(source.cloneNode(true));
      else for (const child of source.children) center.append(child.cloneNode(true));
      if (trigger) {
        center.classList.add("floating");
        center.append(document.querySelector(trigger)!.cloneNode(true));
      }
      document.body.append(art);
      for (
        let size = Number.parseFloat(getComputedStyle(heading).fontSize) - 1;
        size >= 44 &&
        (heading.scrollWidth > heading.clientWidth ||
          heading.offsetHeight + caption.offsetHeight > 318);
        size--
      ) {
        heading.style.fontSize = `${size}px`;
      }
      const bounds = Array.from(center.children)
        .map((child) => child.getBoundingClientRect())
        .filter((b) => b.width > 1 && b.height > 1);
      const w = Math.max(...bounds.map((b) => b.right)) - Math.min(...bounds.map((b) => b.left));
      const h = Math.max(...bounds.map((b) => b.bottom)) - Math.min(...bounds.map((b) => b.top));
      if (!w || !h || !Number.isFinite(w)) throw new Error(`Empty preview for ${title}`);
      center.style.transform = `scale(${Math.min(504 / w, 482 / h, scale)})`;
      if (
        heading.scrollWidth > heading.clientWidth ||
        heading.offsetHeight + caption.offsetHeight > 348
      )
        throw new Error(`Long label for ${title}`);
    },
    {
      sample,
      comparison,
      home: info.href === homeHref,
      title: info.href === homeHref ? "Tools for making tools." : info.title.en,
      description:
        info.href === homeHref
          ? "Open-source React components built with Base UI and Tailwind CSS."
          : info.description.en,
      address: component
        ? `@wheelshed/ui/${slug}`
        : info.href === homeHref
          ? "wheelshed.github.io/ui"
          : `wheelshed.github.io${info.href.slice(0, -1)}`,
      width: theme ? 640 : block ? 760 : entry || comparison ? 368 : 486,
      scale: block ? 0.665 : entry || comparison ? 2.15 : 1.03,
      overlay: !!theme || overlays.has(slug),
      trigger:
        slug === "tooltip"
          ? `${selector} button`
          : slug === "autocomplete"
            ? `${selector} [data-slot="autocomplete-input-group"]`
            : null,
    },
  );
  const folder = path.join(dest, info.href.slice(homeHref.length));
  await page.screenshot({
    path: path.join(folder, "share.png"),
    clip: { x: 0, y: 0, width: 1200, height: 630 },
    animations: "disabled",
  });
  const index = path.join(folder, "index.html");
  const html = await readFile(index, "utf8");
  const updated = html
    .replace(
      /<meta property="og:image" [^>]*>/,
      `<meta property="og:image" data-preview content="${absoluteHref(info.href)}share.png" />`,
    )
    .replace(
      /<meta property="og:image:alt" [^>]*>/,
      `<meta property="og:image:alt" content="${info.href === homeHref ? "Wheel Shed UI" : `${info.title.en} · Wheel Shed UI`}" />`,
    );
  await writeFile(index, updated);
}

const server = await preview({
  configFile: false,
  root,
  base: homeHref,
  logLevel: "error",
  preview: { host: "127.0.0.1", port: 0 },
});
try {
  const base = server.resolvedUrls?.local[0];
  if (!base) throw new Error("Could not start the preview server");
  const browser = await chromium.launch({
    args: ["--mute-audio"],
    channel: existsSync("/Applications/Google Chrome.app") ? "chrome" : undefined,
  });
  try {
    const pending = pages.slice();
    const failures: string[] = [];
    const worker = async () => {
      const page = await browser.newPage({
        viewport: { width: 1200, height: 630 },
        locale: "en",
        colorScheme: "light",
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(8500);
      await page.addInitScript(() => {
        if ("speechSynthesis" in window) speechSynthesis.speak = () => {};
      });
      for (let info = pending.shift(); info; info = pending.shift()) {
        try {
          await capture(page, base, info);
        } catch (error) {
          console.error(info.href, String(error).slice(0, 140));
          failures.push(`${info.href} ${String(error).slice(0, 300)}`);
        }
      }
    };
    await Promise.all(Array.from({ length: 3 }, worker));
    if (failures.length) throw new Error(failures.join("\n"));
    console.log(`Captured ${pages.length} social images from the production site`);
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
