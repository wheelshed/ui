import { TooltipProvider } from "@wheelshed/ui/tooltip";
import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { CommandSearch } from "./components/command-search";
import { Header } from "./components/navigation";
import { benchHref, catalogHref, homeHref } from "./docs/distribution";
import { usePreference } from "./docs/i18n";
import { resolveRoute } from "./docs/registry";
import { currentAddress, listenForRoutes, updateHead } from "./docs/router";

const Home = lazy(() => import("./components/home"));
const Catalog = lazy(() => import("./components/gallery"));
const Bench = lazy(() => import("./components/bench"));
const Blocks = lazy(() => import("./components/blocks"));
const Docs = lazy(() => import("./components/doc-views"));

export function App() {
  const [theme, setTheme] = usePreference(
    "ws-ui-theme",
    ["light", "dark"] as const,
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );
  const [address, setAddress] = useState(currentAddress);
  const [searching, setSearching] = useState(false);
  const route = resolveRoute(address);
  const { href } = route;
  const anchored = !!(route.section && (route.component || route.guide));
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = "zh-CN";
    updateHead(href);
  }, [theme, href]);
  useEffect(() => {
    function changeRoute() {
      setSearching(false);
      setAddress(currentAddress());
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
    const unlisten = listenForRoutes(changeRoute);
    window.addEventListener("keydown", onKey);
    return () => {
      unlisten();
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  useLayoutEffect(() => {
    if (href && !anchored) window.scrollTo({ top: 0, behavior: "instant" });
  }, [href, anchored]);
  return (
    <TooltipProvider delay={400}>
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          document.getElementById("main")?.focus();
        }}
      >
        跳到正文
      </button>
      <Header
        href={href}
        theme={theme}
        toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        showSearch={() => setSearching(true)}
      />
      <Suspense
        fallback={
          <div className="site-wrap py-12 text-sm text-ws-muted" role="status">
            载入中…
          </div>
        }
      >
        {href === homeHref ? (
          <Home />
        ) : href === catalogHref ? (
          <Catalog />
        ) : route.block ? (
          <Blocks key={route.block.slug} block={route.block} />
        ) : href === benchHref ? (
          <Bench />
        ) : (
          <Docs route={route} />
        )}
      </Suspense>
      <CommandSearch open={searching} onOpenChange={setSearching} />
    </TooltipProvider>
  );
}
