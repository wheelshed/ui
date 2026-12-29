import { Button } from "@wheelshed/ui/button";
import { ArrowUpRight, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { type Entry, partNumber } from "../docs/catalog";
import type { Locale } from "../docs/i18n";
import { componentHref } from "../docs/registry";
import { LiveExample } from "./live-example";

function ButtonCounter({ locale }: { locale: Locale }) {
  const [count, setCount] = useState(0);
  const zh = locale === "zh";
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="solid" onClick={() => setCount((n) => n + 1)}>
        <Plus /> {zh ? "计数" : "Count"}{" "}
        <span className="tabular-nums" aria-live="polite">
          {count}
        </span>
      </Button>
      <Button onClick={() => setCount(0)} disabled={count === 0}>
        <RotateCcw /> {zh ? "重置" : "Reset"}
      </Button>
    </div>
  );
}

export function ComponentGrid({
  entries,
  locale,
  compact = false,
}: {
  entries: Entry[];
  locale: Locale;
  compact?: boolean;
}) {
  const zh = locale === "zh";
  return (
    <div className="component-grid">
      {entries.map((item) => (
        <article key={item.slug} className="sample" data-component={item.slug}>
          <h3>
            <a href={componentHref(item.slug)}>
              <span aria-hidden="true" className="sample-meta">
                {partNumber(item.slug)}
              </span>
              <span className="sample-name">
                {item.title}
                {zh && <span>{item.titleZh}</span>}
              </span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </h3>
          {!compact && <p>{item.description[locale]}</p>}
          <div className="sample-display">
            {item.slug === "button" ? (
              <ButtonCounter locale={locale} />
            ) : (
              <LiveExample id={item.slug} locale={locale} />
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
