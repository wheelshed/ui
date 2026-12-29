import { Button } from "@wheelshed/ui/button";
import { ArrowUpRight, ChevronDown, Terminal } from "lucide-react";
import { Suspense, use } from "react";
import { CATALOG, partNumber } from "../docs/catalog";
import { collectionHref } from "../docs/collection";
import { type Comparison, pairHref, pairs, readPair, type Specimen } from "../docs/comparison";
import type { Settings } from "../docs/controls";
import { getSource } from "../docs/examples";
import type { Locale } from "../docs/i18n";
import { type InstallOptions, useInstall } from "../docs/install";
import { componentHref, SECTIONS } from "../docs/registry";
import { navigate } from "../docs/router";
import { CopyButton } from "./copy";
import { DemoFrame } from "./demo-frame";

function Trial({
  part,
  update,
  locale,
  options,
}: {
  part: Specimen;
  update: (settings: Settings) => void;
  locale: Locale;
  options: InstallOptions;
}) {
  const { entry, settings } = part;
  const source = use(getSource(entry.slug))[locale];
  return (
    <DemoFrame
      id={entry.slug}
      source={source}
      options={options}
      locale={locale}
      controlState={[settings, update]}
    />
  );
}

export function Compare({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const options = useInstall();
  const pair = readPair(location.search);
  const chosen = pair.map(({ entry }) => entry.slug);
  const selected = [...new Set(chosen)];
  const replace = (index: 0 | 1, part: Specimen) => {
    const next: Comparison = [...pair];
    next[index] = part;
    navigate(pairHref(next), { replace: true });
  };
  return (
    <section className="compare" aria-label={zh ? "组件对比" : "Compare components"}>
      <div className="compare-tools">
        <div className="compare-pairs">
          {pairs.map(({ ids, ...label }) => (
            <Button
              key={ids[0]}
              variant="ghost"
              size="sm"
              aria-pressed={ids.join(",") === chosen.join(",")}
              onClick={() =>
                navigate(pairHref(readPair(`?compare=${ids.join(",")}`)), { replace: true })
              }
            >
              {label[locale]}
            </Button>
          ))}
        </div>
        <div className="compare-actions">
          <CopyButton
            key={pairHref(pair)}
            locale={locale}
            label={zh ? "复制对比链接" : "Copy link"}
            showLabel
            text={new URL(pairHref(pair), location.origin).href}
          />
          <Button variant="solid" render={<a href={collectionHref({ install: true, selected })} />}>
            <Terminal />
            {selected.length === 1
              ? zh
                ? "安装组件"
                : "Install"
              : zh
                ? "一起安装"
                : "Install both"}
          </Button>
        </div>
      </div>
      <div className="compare-stages">
        {([0, 1] as const).map((index) => {
          const part = pair[index];
          const { entry } = part;
          const title = zh
            ? index
              ? "第二个组件"
              : "第一个组件"
            : index
              ? "Second component"
              : "First component";
          return (
            <article key={index === 0 ? "first" : "second"} aria-label={title}>
              <header>
                <div className="compare-name">
                  <span className="part-number" aria-hidden="true">
                    {partNumber(entry.slug)}
                  </span>
                  <label>
                    <select
                      aria-label={title}
                      value={entry.slug}
                      onChange={(event) => {
                        const entry = CATALOG.find((item) => item.slug === event.target.value);
                        if (entry) replace(index, { entry, settings: {} });
                      }}
                    >
                      {SECTIONS.map(({ id, title, entries }) => (
                        <optgroup key={id} label={title[locale]}>
                          {entries.map((item) => (
                            <option key={item.slug} value={item.slug}>
                              {item.title}
                              {zh && ` · ${item.titleZh}`}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </label>
                  <a className="ws-focus" href={componentHref(entry.slug)}>
                    {zh ? "文档" : "Docs"} <ArrowUpRight className="size-4" />
                  </a>
                </div>
                <p>{entry.description[locale]}</p>
              </header>
              <Suspense
                fallback={
                  <div className="py-8 text-sm" role="status">
                    {zh ? "载入中…" : "Loading…"}
                  </div>
                }
              >
                <Trial
                  key={entry.slug}
                  part={part}
                  update={(settings) => replace(index, { entry, settings })}
                  locale={locale}
                  options={options}
                />
              </Suspense>
            </article>
          );
        })}
      </div>
    </section>
  );
}
