import { Dialog, DialogPopup, Input } from "@wheelshed/ui";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { type Locale, t, UI_COPY } from "../docs/i18n";
import { type DocPage, getPageHref, ORDERED_PAGES } from "../docs/registry";

interface CommandSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: Locale;
  onNavigate: (href: string) => void;
}

export function CommandSearch({ open, onOpenChange, locale, onNavigate }: CommandSearchProps) {
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return ORDERED_PAGES.slice(0, 12);
    return ORDERED_PAGES.filter((page) => {
      if (page.kind === "guide") {
        return (
          page.doc.slug.includes(query) ||
          page.doc.title.en.toLowerCase().includes(query) ||
          page.doc.title.zh.includes(query)
        );
      }
      return (
        page.doc.slug.includes(query) ||
        page.doc.title.toLowerCase().includes(query) ||
        page.doc.titleZh.includes(query)
      );
    }).slice(0, 14);
  }, [q]);

  const selectPage = (page: DocPage) => {
    onNavigate(getPageHref(page));
    onOpenChange(false);
    setQ("");
    setCursor(0);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) {
          setQ("");
          setCursor(0);
        }
      }}
    >
      <DialogPopup showClose={false} className="max-w-[500px] overflow-hidden p-0">
        <div className="flex items-center gap-2.5 border-b border-ws-rule px-3.5 py-2.5">
          <Search className="size-3.5 shrink-0 text-ws-muted" strokeWidth={1.7} />
          <Input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setCursor(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(results.length - 1, c + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(0, c - 1));
              } else if (e.key === "Enter" && results[cursor]) {
                e.preventDefault();
                selectPage(results[cursor]!);
              }
            }}
            placeholder={t(UI_COPY.searchPlaceholder, locale)}
            className="h-[28px] border-0 bg-transparent px-0 text-[13.5px] focus-visible:border-0"
          />
          <kbd className="rounded-ws-sm border border-ws-rule px-1.5 py-0.5 font-ws-mono text-[10px] text-ws-label">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <div className="py-8 text-center font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-label">
              {t(UI_COPY.searchEmpty, locale)}
            </div>
          ) : (
            results.map((page, idx) => {
              const active = idx === cursor;
              const isGuide = page.kind === "guide";
              const label = isGuide
                ? page.doc.title[locale]
                : locale === "zh"
                  ? `${page.doc.title} · ${page.doc.titleZh}`
                  : page.doc.title;
              const badge = isGuide
                ? t(UI_COPY.overview, locale)
                : page.doc.section === "drafting"
                  ? t(UI_COPY.drafting, locale)
                  : t(UI_COPY.components, locale);

              return (
                <button
                  key={getPageHref(page)}
                  type="button"
                  onMouseEnter={() => setCursor(idx)}
                  onClick={() => selectPage(page)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-2 text-left text-[13px] outline-none transition-colors duration-100 ${
                    active ? "bg-ws-surface text-ws-ink" : "text-ws-muted hover:text-ws-ink"
                  }`}
                >
                  <span className="truncate">{label}</span>
                  <span className="shrink-0 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
                    {badge}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </DialogPopup>
    </Dialog>
  );
}
