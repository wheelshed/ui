import { TooltipProvider } from "@wheelshed/ui/tooltip";
import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { CommandSearch } from "./components/command-search";
import { Header } from "./components/navigation";
import { usePreference } from "./docs/i18n";
import { PAGES, resolveRoute } from "./docs/registry";

const Home = lazy(() => import("./components/home"));
const Catalog = lazy(() => import("./components/gallery"));
const Bench = lazy(() => import("./components/bench"));
const Blocks = lazy(() => import("./components/blocks"));
const Docs = lazy(() => import("./components/doc-views"));

export function App() {
  const [locale, setLocale] = usePreference(
    "ws-ui-locale",
    ["en", "zh"] as const,
    navigator.language.startsWith("zh") ? "zh" : "en",
  );
  const [theme, setTheme] = usePreference(
    "ws-ui-theme",
    ["light", "dark"] as const,
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );
  const [hash, setHash] = useState(location.hash);
  const [searching, setSearching] = useState(false);
  const route = resolveRoute(hash);
  const { href } = route;
  const zh = locale === "zh";
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = zh ? "zh-CN" : "en";
    const page =
      route.block?.title[locale] ??
      PAGES.find((p) => p.href === href)?.title[locale] ??
      (href === "#/bench"
        ? zh
          ? "工作台"
          : "Workbench"
        : href === "#/components"
          ? zh
            ? "组件"
            : "Components"
          : null);
    document.title = page
      ? `${page} – Wheel Shed UI`
      : zh
        ? "Wheel Shed UI · 基于 Base UI 的 React 组件库"
        : "Wheel Shed UI · React components built on Base UI";
  }, [theme, locale, href, zh, route.block]);
  useEffect(() => {
    function changeRoute() {
      setSearching(false);
      setHash(location.hash);
    }
    function onKey(event: KeyboardEvent) {
      if (event.isComposing || event.repeat) return;
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash =
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !(
          event.target instanceof Element &&
          event.target.closest("input, textarea, [contenteditable], [role=dialog]")
        );
      if (shortcut || slash) {
        event.preventDefault();
        setSearching((current) => !current);
      }
    }
    window.addEventListener("hashchange", changeRoute);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", changeRoute);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  useLayoutEffect(() => {
    if (href) window.scrollTo({ top: 0, behavior: "instant" });
  }, [href]);
  return (
    <TooltipProvider delay={400}>
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          document.getElementById("main")?.focus();
        }}
      >
        {zh ? "跳到正文" : "Skip to content"}
      </button>
      <Header
        href={href}
        locale={locale}
        theme={theme}
        toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        toggleLocale={() => setLocale(zh ? "en" : "zh")}
        showSearch={() => setSearching(true)}
      />
      <Suspense
        fallback={
          <div className="site-wrap py-12 text-sm text-ws-muted" role="status">
            {zh ? "载入中…" : "Loading…"}
          </div>
        }
      >
        {href === "#/" ? (
          <Home locale={locale} />
        ) : href === "#/components" ? (
          <Catalog locale={locale} />
        ) : route.block ? (
          <Blocks key={route.block.slug} block={route.block} locale={locale} />
        ) : href === "#/bench" ? (
          <Bench locale={locale} />
        ) : (
          <Docs locale={locale} route={route} />
        )}
      </Suspense>
      <CommandSearch open={searching} onOpenChange={setSearching} locale={locale} />
    </TooltipProvider>
  );
}
