import { ArrowUpRight } from "lucide-react";
import { type Entry, GROUPS, partNumber } from "../docs/catalog";
import type { Locale } from "../docs/i18n";
import { componentHref } from "../docs/registry";
import { LiveExample } from "./live-example";

export function ComponentGrid({ entries, locale }: { entries: Entry[]; locale: Locale }) {
  const zh = locale === "zh";
  return (
    <div className="component-grid">
      {entries.map((item) => (
        <article key={item.slug} className="sample" data-component={item.slug}>
          <h3>
            <a href={componentHref(item.slug)}>
              <span aria-hidden="true" className="sample-meta">
                <span>{partNumber(item.slug)}</span>
                {GROUPS[item.group][locale]}
                <ArrowUpRight className="size-4" />
              </span>
              <span className="sample-name">
                {item.title}
                {zh && <span>{item.titleZh}</span>}
              </span>
            </a>
          </h3>
          <p>{item.description[locale]}</p>
          <div className="sample-display">
            <LiveExample id={item.slug} locale={locale} />
          </div>
        </article>
      ))}
    </div>
  );
}
