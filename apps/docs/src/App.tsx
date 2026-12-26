import {
  Button,
  DraftingCanvas,
  Input,
  RulerFrame,
  Separator,
  ToastList,
  ToastProvider,
  ToastViewport,
  Toggle,
} from "@wheelshed/ui";
import { useEffect, useState } from "react";
import { InstrumentBench } from "./components/bench";
import { ComponentCatalog } from "./components/catalog";

function getInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function DocsShell() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [showRulers, setShowRulers] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("ws-ui-theme", theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const content = (
    <div className="mx-auto flex min-h-svh w-full max-w-[1120px] flex-col px-5 pt-6 pb-16 sm:px-8">
      {/* Top Industrial Header */}
      <header className="flex items-center justify-between gap-4 border-b border-ws-rule pb-5">
        <div className="flex min-w-0 items-baseline gap-3">
          <a
            href="#top"
            className="inline-flex shrink-0 items-baseline whitespace-nowrap text-ws-ink no-underline outline-none focus-visible:text-ws-accent"
          >
            <span className="font-ws-sans text-[22px] font-bold tracking-[-0.04em]">
              Wheel Shed
            </span>
            <span
              aria-hidden="true"
              className="ml-[5px] inline-block size-[5px] shrink-0 rounded-full bg-ws-accent"
            />
          </a>
          <span className="truncate font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label">
            UI<span className="hidden sm:inline"> · BASE UI 1.10 · 43 PRIMITIVES</span>
          </span>
        </div>

        <div
          className="flex shrink-0 items-center gap-2"
          role="toolbar"
          aria-label="Sheet controls"
        >
          <Toggle
            className="hidden sm:inline-flex"
            pressed={showRulers}
            onPressedChange={setShowRulers}
          >
            Rulers
          </Toggle>
          <Button
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label="Toggle light / dark theme"
          >
            <svg className="size-[11px]" viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 6 1 A 5 5 0 0 0 6 11 Z" fill="currentColor" />
            </svg>
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </Button>
        </div>
      </header>

      {/* Hero Title */}
      <section className="py-10 sm:py-12">
        <h1 className="m-0 max-w-[780px] text-balance font-ws-sans text-[clamp(28px,4.4vw,40px)] leading-[1.1] font-bold tracking-[-0.04em] text-ws-ink">
          Industrial precision primitives, built on Base UI.
        </h1>
        <p className="mt-3 mb-0 max-w-[580px] text-[15px] leading-relaxed text-ws-muted">
          Warm vellum paper, obsidian graphite, 1px hairline structure, and strictly rationed Signal
          Orange. Full coverage of all 40{" "}
          <code className="font-ws-mono text-[13px] text-ws-ink">@base-ui/react</code> primitives
          plus drafting instruments—shipped as both a tree-shakeable npm package and a{" "}
          <code className="font-ws-mono text-[13px] text-ws-ink">shadcn</code>-compatible registry.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
          <Button variant="solid" render={<a href="#catalog" className="no-underline" />}>
            Browse Primitives
          </Button>
          <Button variant="default" render={<a href="./llms.txt" className="no-underline" />}>
            llms.txt ↗
          </Button>
          <Button variant="default" render={<a href="./r/index.json" className="no-underline" />}>
            registry.json ↗
          </Button>
        </div>
      </section>

      {/* Interactive Reuleaux Instrument Bench */}
      <div id="bench">
        <InstrumentBench />
      </div>

      {/* Component Catalog */}
      <section id="catalog" className="mt-14 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="m-0 font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
              Specimen Index
            </h2>
            <p className="mt-1 mb-0 font-ws-sans text-[18px] font-semibold tracking-[-0.02em] text-ws-ink">
              Interactive Primitives
            </p>
          </div>
          <div className="w-full sm:w-[240px]">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter components..."
              aria-label="Filter components"
            />
          </div>
        </div>

        <ComponentCatalog query={query} />
      </section>

      <Separator className="mt-16" />

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-label">
        <span>WHEEL SHED UI · REINVENING WHEELS FOR FUN</span>
        <div className="flex items-center gap-4">
          <a href="./SKILL.md" className="text-ws-label no-underline hover:text-ws-ink">
            SKILL.md
          </a>
          <a
            href="https://github.com/wheelshed/ui"
            rel="noopener noreferrer"
            className="text-ws-label no-underline hover:text-ws-ink"
          >
            GitHub ↗
          </a>
        </div>
      </footer>
    </div>
  );

  return (
    <DraftingCanvas className="min-h-svh">
      {showRulers ? <RulerFrame mode="viewport">{content}</RulerFrame> : content}
    </DraftingCanvas>
  );
}

export function App() {
  return (
    <ToastProvider>
      <DocsShell />
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  );
}
