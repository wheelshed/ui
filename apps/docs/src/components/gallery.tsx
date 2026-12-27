import { Button } from "@wheelshed/ui/button";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Suspense, useRef, useState } from "react";
import { CATALOG, type Entry, GROUPS } from "../docs/catalog";
import { getDemo } from "../docs/examples";
import type { Locale } from "../docs/i18n";
import { componentHref, matches, SECTIONS } from "../docs/registry";
import { Footer } from "./navigation";

export function LiveExample({ id, locale }: { id: string; locale: Locale }) {
  const Demo = getDemo(id);
  return (
    <Suspense
      fallback={
        <span className="text-sm text-ws-muted" role="status">
          {locale === "zh" ? "载入中…" : "Loading…"}
        </span>
      }
    >
      <Demo zh={locale === "zh"} />
    </Suspense>
  );
}

export function ComponentGrid({ entries, locale }: { entries: Entry[]; locale: Locale }) {
  return (
    <div className="component-grid">
      {entries.map((item) => (
        <article key={item.slug} className="sample" data-component={item.slug}>
          <div className="sample-display">
            <LiveExample id={item.slug} locale={locale} />
          </div>
          <h3>
            <a
              href={componentHref(item.slug)}
              className="group flex items-center gap-2 px-4 py-3 text-sm font-semibold"
            >
              {item.title}
              {locale === "zh" && (
                <span className="text-[13px] font-normal text-ws-muted">{item.titleZh}</span>
              )}
              <ArrowUpRight className="ms-auto size-4 text-ws-label transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </a>
          </h3>
        </article>
      ))}
    </div>
  );
}

export default function Catalog({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const zh = locale === "zh";
  const result = CATALOG.filter(
    (entry) => (!group || entry.group === group) && matches(entry, query),
  );
  const reset = () => {
    setGroup("");
    setQuery("");
    input.current?.focus();
  };
  const label = zh ? "按名称或用途查找组件" : "Filter by name or use";
  return (
    <>
      <main className="site-wrap page-main" tabIndex={-1} id="main">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h1 className="page-heading">
            {zh ? "组件" : "Components"}{" "}
            <span
              className="ms-1 align-top font-ws-mono text-sm font-normal tracking-normal text-ws-label"
              aria-live="polite"
            >
              {result.length}
            </span>
          </h1>
          <div className="ws-control flex h-10 w-full items-center gap-2 px-3 sm:w-80">
            <Search className="size-4 shrink-0 text-ws-muted" />
            <input
              ref={input}
              type="text"
              value={query}
              aria-label={label}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("");
              }}
              placeholder={`${label}…`}
              className="min-w-0 flex-1 outline-none placeholder:text-ws-label sm:text-sm"
            />
            {query && (
              <Button
                aria-label={zh ? "清空搜索" : "Clear filter"}
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                <X />
              </Button>
            )}
          </div>
        </div>
        <div className="mt-7 mb-9 flex flex-wrap gap-1.5">
          {[{ id: "", title: { zh: "全部", en: "All" } }, ...SECTIONS].map(({ id, title }) => (
            <Button
              key={id}
              size="sm"
              variant={group === id ? "solid" : "ghost"}
              aria-pressed={id === group}
              onClick={() => setGroup(id)}
            >
              {title[locale]}
            </Button>
          ))}
        </div>
        {!result.length && (
          <div className="flex min-h-60 flex-col items-center justify-center gap-4 border-y border-ws-rule text-sm text-ws-muted">
            <p role="status">
              {zh ? "没有符合条件的组件。" : "No components match these filters."}
            </p>
            <Button onClick={reset}>{zh ? "清除筛选" : "Clear filters"}</Button>
          </div>
        )}
        {Object.keys(GROUPS).map((id) => {
          const entries = result.filter((entry) => entry.group === id);
          if (!entries.length) return null;
          return (
            <section key={id} className="mt-10">
              <h2 className="section-title mb-4">{GROUPS[entries[0]!.group][locale]}</h2>
              <ComponentGrid locale={locale} entries={entries} />
            </section>
          );
        })}
      </main>
      <Footer locale={locale} />
    </>
  );
}
