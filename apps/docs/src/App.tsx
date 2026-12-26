import {
  Button,
  Drawer,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
  ToastList,
  ToastProvider,
  ToastViewport,
} from "@wheelshed/ui";
import { Menu as MenuIcon, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { InstrumentBench } from "./components/bench";
import { CommandSearch } from "./components/command-search";
import { ComponentView, GuideView, getTocForPage } from "./components/doc-views";
import { GUIDES } from "./docs/guides";
import { type Locale, t, UI_COPY } from "./docs/i18n";
import { COMPONENT_DOCS, DRAFTING_DOCS, findDocPage, getPageHref } from "./docs/registry";

function getInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "zh";
  try {
    const saved = localStorage.getItem("ws-ui-locale");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore storage restrictions
  }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function getInitialHash(): string {
  if (typeof window === "undefined") return "#/docs/introduction";
  return window.location.hash || "#/docs/introduction";
}

function SidebarNav({
  activeHref,
  locale,
  onNavigate,
}: {
  activeHref: string;
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  const linkClass = (href: string) =>
    `relative flex w-full cursor-pointer items-center justify-between rounded-ws-sm px-2.5 py-1.5 text-left text-[13px] outline-none transition-colors duration-120 ${
      activeHref === href
        ? "bg-ws-surface font-medium text-ws-ink before:absolute before:top-1.5 before:bottom-1.5 before:left-0 before:w-[2px] before:bg-ws-accent"
        : "text-ws-muted hover:bg-ws-surface/60 hover:text-ws-ink focus-visible:text-ws-accent"
    }`;

  return (
    <nav aria-label="Documentation sidebar" className="flex flex-col gap-6 pb-10">
      <div>
        <div className="mb-1.5 px-2.5 font-ws-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ws-label">
          {t(UI_COPY.overview, locale)}
        </div>
        <div className="flex flex-col gap-0.5">
          {GUIDES.map((g) => {
            const href = `#/docs/${g.slug}`;
            return (
              <button
                key={g.slug}
                type="button"
                onClick={() => onNavigate(href)}
                className={linkClass(href)}
              >
                <span>{t(g.title, locale)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-1.5 px-2.5 font-ws-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ws-label">
          {t(UI_COPY.drafting, locale)}
        </div>
        <div className="flex flex-col gap-0.5">
          {DRAFTING_DOCS.map((c) => {
            const href = `#/docs/components/${c.slug}`;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => onNavigate(href)}
                className={linkClass(href)}
              >
                <span className="truncate">{c.title}</span>
                {locale === "zh" ? (
                  <span className="ml-2 shrink-0 text-[11px] text-ws-label">{c.titleZh}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between px-2.5 font-ws-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ws-label">
          <span>{t(UI_COPY.components, locale)}</span>
          <span className="tabular-nums">{COMPONENT_DOCS.length}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          {COMPONENT_DOCS.map((c) => {
            const href = `#/docs/components/${c.slug}`;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => onNavigate(href)}
                className={linkClass(href)}
              >
                <span className="truncate">{c.title}</span>
                {locale === "zh" ? (
                  <span className="ml-2 shrink-0 text-[11px] text-ws-label">{c.titleZh}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function DocsShell() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [hash, setHash] = useState<string>(getInitialHash);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("ws-ui-theme", theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("ws-ui-locale", locale);
    } catch {
      // ignore storage restrictions
    }
  }, [locale]);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#/docs/introduction");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (href: string) => {
    window.location.hash = href;
    setHash(href);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const isBench = hash === "#/bench";
  const page = findDocPage(hash);
  const activeHref = isBench ? "#/bench" : getPageHref(page);
  const toc = isBench ? [] : getTocForPage(page, locale);

  return (
    <div className="min-h-svh bg-ws-bg text-ws-ink">
      {/* Top Sticky Header (coss.com/ui & base-ui.com editorial density) */}
      <header className="sticky top-0 z-30 h-[52px] border-b border-ws-rule bg-ws-bg/95 backdrop-blur-xs">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            {/* Mobile Sidebar Drawer */}
            <div className="lg:hidden">
              <Drawer open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <DrawerTrigger
                  render={
                    <Button size="icon" variant="ghost" aria-label={t(UI_COPY.menu, locale)} />
                  }
                >
                  <MenuIcon className="size-4" strokeWidth={1.6} />
                </DrawerTrigger>
                <DrawerPopup side="left" className="max-w-[280px] p-4">
                  <DrawerTitle className="mb-4 font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
                    Wheel Shed UI
                  </DrawerTitle>
                  <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                    <SidebarNav activeHref={activeHref} locale={locale} onNavigate={navigate} />
                  </div>
                </DrawerPopup>
              </Drawer>
            </div>

            <button
              type="button"
              onClick={() => navigate("#/docs/introduction")}
              className="inline-flex shrink-0 cursor-pointer items-baseline whitespace-nowrap border-0 bg-transparent p-0 text-ws-ink outline-none focus-visible:text-ws-accent"
            >
              <span className="font-ws-sans text-[17px] font-bold tracking-[-0.035em]">
                Wheel Shed
              </span>
              <span
                aria-hidden="true"
                className="ml-[4px] inline-block size-[4.5px] rounded-full bg-ws-accent"
              />
              <span className="ml-1.5 font-ws-mono text-[11px] font-normal text-ws-muted">ui</span>
            </button>

            <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => navigate("#/docs/introduction")}
                className={`h-[28px] cursor-pointer rounded-ws-sm px-2.5 font-ws-sans text-[13px] outline-none transition-colors duration-140 ${
                  !isBench
                    ? "bg-ws-surface font-medium text-ws-ink"
                    : "text-ws-muted hover:text-ws-ink"
                }`}
              >
                {t(UI_COPY.navDocs, locale)}
              </button>
              <button
                type="button"
                onClick={() => navigate("#/bench")}
                className={`h-[28px] cursor-pointer rounded-ws-sm px-2.5 font-ws-sans text-[13px] outline-none transition-colors duration-140 ${
                  isBench
                    ? "bg-ws-surface font-medium text-ws-ink"
                    : "text-ws-muted hover:text-ws-ink"
                }`}
              >
                {t(UI_COPY.navBench, locale)}
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Command Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-[28px] cursor-pointer items-center gap-2 rounded-ws-sm border border-ws-rule-tick bg-ws-bg px-2.5 text-ws-muted outline-none transition-[border-color,color] duration-140 hover:border-ws-accent hover:text-ws-ink focus-visible:border-ws-accent sm:w-[190px] sm:justify-between"
            >
              <span className="inline-flex items-center gap-1.5 font-ws-sans text-[12px]">
                <Search className="size-3" strokeWidth={1.7} />
                <span className="hidden sm:inline">{t(UI_COPY.searchTrigger, locale)}</span>
              </span>
              <kbd className="hidden font-ws-mono text-[10px] tracking-[0.06em] text-ws-label sm:inline">
                ⌘K
              </kbd>
            </button>

            {/* Bilingual Toggle */}
            <Button
              onClick={() => setLocale((l) => (l === "zh" ? "en" : "zh"))}
              aria-label="Switch language"
            >
              <span>{locale === "zh" ? "EN" : "中文"}</span>
            </Button>

            {/* GitHub */}
            <Button
              className="hidden md:inline-flex"
              render={
                <a
                  href="https://github.com/wheelshed/ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline"
                />
              }
            >
              <span>GitHub ↗</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              size="icon"
              onClick={() => setTheme((cur) => (cur === "dark" ? "light" : "dark"))}
              aria-label={theme === "dark" ? t(UI_COPY.light, locale) : t(UI_COPY.dark, locale)}
            >
              <svg className="size-[12px]" viewBox="0 0 12 12" aria-hidden="true">
                <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M 6 1 A 5 5 0 0 0 6 11 Z" fill="currentColor" />
              </svg>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      {isBench ? (
        <main className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8">
          <div className="mb-6">
            <div className="font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label">
              {locale === "zh" ? "交互综合验证台" : "Interactive Verification"}
            </div>
            <h1 className="mt-1 mb-0 font-ws-sans text-[26px] font-bold tracking-[-0.03em] text-ws-ink">
              {locale === "zh" ? "鲁洛轮校准控制台" : "Reuleaux Calibration Bench"}
            </h1>
          </div>
          <InstrumentBench />
        </main>
      ) : (
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_200px]">
          {/* Left Sticky Sidebar */}
          <aside className="sticky top-[52px] hidden h-[calc(100svh-52px)] overflow-y-auto border-r border-ws-rule px-3 pt-6 lg:block">
            <SidebarNav activeHref={activeHref} locale={locale} onNavigate={navigate} />
          </aside>

          {/* Center Reading Column */}
          <main className="mx-auto w-full max-w-[780px] min-w-0 px-5 pt-8 pb-20 sm:px-10">
            {page.kind === "guide" ? (
              <GuideView key={page.doc.slug} doc={page.doc} locale={locale} onNavigate={navigate} />
            ) : (
              <ComponentView
                key={page.doc.slug}
                doc={page.doc}
                locale={locale}
                onNavigate={navigate}
              />
            )}
          </main>

          {/* Right Sticky Table of Contents */}
          <aside className="sticky top-[52px] hidden h-[calc(100svh-52px)] overflow-y-auto px-5 pt-8 xl:block">
            <div className="mb-3 font-ws-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ws-label">
              {t(UI_COPY.onThisPage, locale)}
            </div>
            <ul className="m-0 flex list-none flex-col gap-1.5 border-l border-ws-rule p-0 pl-3">
              {toc.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`block w-full cursor-pointer truncate border-0 bg-transparent p-0 text-left text-[12.5px] text-ws-muted outline-none transition-colors duration-140 hover:text-ws-ink focus-visible:text-ws-accent ${
                      item.depth ? "pl-3 text-[12px]" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      <CommandSearch
        open={searchOpen}
        onOpenChange={setSearchOpen}
        locale={locale}
        onNavigate={navigate}
      />
    </div>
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
