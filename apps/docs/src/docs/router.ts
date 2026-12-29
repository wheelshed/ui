import { absoluteHref, benchHref, drawingHref, homeHref } from "./distribution";
import type { Locale } from "./i18n";
import { pageIndex, pageTitle } from "./pages";
import { aliases, resolveRoute } from "./registry";

const change = "wheelshed:navigate";

/** Rewrite previously published hash URLs in place, preserving links to individual examples. */
export function normalizeAddress() {
  const legacy = location.hash.startsWith("#/");
  const url = legacy
    ? new URL(homeHref + location.hash.slice(2), location.origin)
    : new URL(location.href);
  if (!url.pathname.startsWith(homeHref)) return;
  const path = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  const href = aliases.get(path) ?? path;
  // The original hash route opened the drawing, before the comparison tool existed.
  if (legacy && href === benchHref && !url.search) url.search = new URL(drawingHref, url).search;
  if (!legacy && !pageIndex.has(href)) return;
  url.pathname = href;
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}

export const currentAddress = () => location.pathname + location.search;

export function navigate(href: string, { replace = false } = {}) {
  const url = new URL(href, location.origin);
  if (url.origin !== location.origin || !pageIndex.has(url.pathname)) return;
  if (location.href !== url.href) {
    if (replace) history.replaceState(history.state, "", url);
    else history.pushState(null, "", url);
  }
  window.dispatchEvent(new Event(change));
}

export function listenForRoutes(onRoute: () => void) {
  function update() {
    normalizeAddress();
    onRoute();
  }
  function click(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (
      !(link instanceof HTMLAnchorElement) ||
      link.target ||
      link.hasAttribute("download") ||
      link.hash ||
      link.origin !== location.origin ||
      !pageIndex.has(link.pathname)
    )
      return;
    event.preventDefault();
    if (link.href === location.href) window.scrollTo({ top: 0, behavior: "instant" });
    else navigate(link.href);
  }
  document.addEventListener("click", click);
  window.addEventListener(change, update);
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    document.removeEventListener("click", click);
    window.removeEventListener(change, update);
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

export function updateHead(href: string, locale: Locale) {
  const page = pageIndex.get(href);
  if (!page) {
    document.title =
      locale === "zh" ? "找不到该页面 – Wheel Shed UI" : "Page not found – Wheel Shed UI";
    return;
  }
  document.head.querySelector('meta[name="robots"][content="noindex"]')?.remove();
  document.title = pageTitle(page, locale);
  const url = absoluteHref(href);
  const description = page.description[locale];
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
  const image = document.head.querySelector<HTMLMetaElement>(
    'meta[property="og:image"][data-preview]',
  );
  if (image) {
    image.content = `${url}share.png`;
    document
      .querySelector('meta[property="og:image:alt"]')
      ?.setAttribute("content", pageTitle(page, "en"));
  }
  for (const link of document.head.querySelectorAll('link[rel="alternate"][type="text/markdown"]'))
    link.remove();
  if (resolveRoute(href).component) {
    for (const lang of ["en", "zh"]) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.type = "text/markdown";
      link.hreflang = lang;
      link.href = `${url}${lang === "en" ? "index" : "zh"}.md`;
      document.head.append(link);
    }
  }
}
