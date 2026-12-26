import {
  Button,
  Separator,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  useToastManager,
} from "@wheelshed/ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy } from "lucide-react";
import { type Locale, t, UI_COPY } from "../docs/i18n";
import {
  buildComponentMarkdown,
  type DocPage,
  getPageHref,
  getPageTitle,
  ORDERED_PAGES,
} from "../docs/registry";
import type { ComponentDoc, GuideDoc } from "../docs/types";
import { COMPONENT_SOURCES } from "../generated/sources";
import { CodeBlock } from "./code-block";
import { DemoFrame } from "./demo-frame";

export interface TocItem {
  id: string;
  label: string;
  depth?: number;
}

export function getTocForPage(page: DocPage, locale: Locale): TocItem[] {
  if (page.kind === "guide") {
    return page.doc.sections.map((s) => ({
      id: s.id,
      label: t(s.title, locale),
    }));
  }
  const items: TocItem[] = [
    { id: "installation", label: t(UI_COPY.installation, locale) },
    { id: "anatomy", label: t(UI_COPY.anatomy, locale) },
  ];
  if (page.doc.examples && page.doc.examples.length > 0) {
    items.push({ id: "examples", label: t(UI_COPY.examples, locale) });
    for (const ex of page.doc.examples) {
      items.push({ id: `ex-${ex.id}`, label: t(ex.title, locale), depth: 1 });
    }
  }
  items.push({ id: "api", label: t(UI_COPY.apiReference, locale) });
  return items;
}

function PrevNextNav({
  current,
  locale,
  onNavigate,
}: {
  current: DocPage;
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  const curHref = getPageHref(current);
  const idx = ORDERED_PAGES.findIndex((p) => getPageHref(p) === curHref);
  const prev = idx > 0 ? ORDERED_PAGES[idx - 1] : undefined;
  const next = idx >= 0 && idx < ORDERED_PAGES.length - 1 ? ORDERED_PAGES[idx + 1] : undefined;

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 grid grid-cols-2 gap-3 border-t border-ws-rule pt-6"
    >
      <div>
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(getPageHref(prev))}
            className="group flex w-full cursor-pointer flex-col items-start gap-1 rounded-ws-sm border border-ws-rule bg-ws-bg px-3.5 py-2.5 text-left outline-none transition-[border-color] duration-150 hover:border-ws-rule-strong focus-visible:border-ws-accent"
          >
            <span className="inline-flex items-center gap-1 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
              <ArrowLeft className="size-3" strokeWidth={1.6} />
              {t(UI_COPY.previous, locale)}
            </span>
            <span className="text-[13.5px] font-medium text-ws-ink">
              {getPageTitle(prev, locale)}
            </span>
          </button>
        ) : null}
      </div>
      <div>
        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(getPageHref(next))}
            className="group flex w-full cursor-pointer flex-col items-end gap-1 rounded-ws-sm border border-ws-rule bg-ws-bg px-3.5 py-2.5 text-right outline-none transition-[border-color] duration-150 hover:border-ws-rule-strong focus-visible:border-ws-accent"
          >
            <span className="inline-flex items-center gap-1 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
              {t(UI_COPY.next, locale)}
              <ArrowRight className="size-3" strokeWidth={1.6} />
            </span>
            <span className="text-[13.5px] font-medium text-ws-ink">
              {getPageTitle(next, locale)}
            </span>
          </button>
        ) : null}
      </div>
    </nav>
  );
}

export function GuideView({
  doc,
  locale,
  onNavigate,
}: {
  doc: GuideDoc;
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  return (
    <article className="w-full">
      <header className="mb-8">
        <div className="mb-2 font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label">
          {t(UI_COPY.overview, locale)}
        </div>
        <h1 className="m-0 font-ws-sans text-[28px] leading-[1.15] font-bold tracking-[-0.035em] text-ws-ink sm:text-[32px]">
          {t(doc.title, locale)}
        </h1>
        <p className="mt-2.5 mb-0 text-[15px] leading-relaxed text-ws-muted">
          {t(doc.description, locale)}
        </p>
      </header>

      <div className="flex flex-col gap-10">
        {doc.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <h2 className="mt-0 mb-3.5 font-ws-sans text-[18px] font-semibold tracking-[-0.02em] text-ws-ink">
              {t(section.title, locale)}
            </h2>
            {section.content(locale)}
          </section>
        ))}
      </div>

      <PrevNextNav current={{ kind: "guide", doc }} locale={locale} onNavigate={onNavigate} />
    </article>
  );
}

export function ComponentView({
  doc,
  locale,
  onNavigate,
}: {
  doc: ComponentDoc;
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  const toast = useToastManager();
  const srcInfo = COMPONENT_SOURCES[doc.slug];
  const sourceUrl = srcInfo
    ? `https://github.com/wheelshed/ui/blob/main/${srcInfo.repoPath}`
    : "https://github.com/wheelshed/ui";
  const baseUiUrl = doc.baseUiSlug
    ? `https://base-ui.com/react/components/${doc.baseUiSlug}`
    : null;

  const copyMarkdown = () => {
    const md = buildComponentMarkdown(doc, locale);
    navigator.clipboard?.writeText(md).catch(() => {});
    toast.add({
      title: t(UI_COPY.copied, locale),
      description: `${doc.title} Markdown`,
      type: "success",
    });
  };

  return (
    <article className="w-full">
      {/* Header */}
      <header className="mb-7">
        <div className="mb-2 font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label">
          {doc.section === "drafting" ? t(UI_COPY.drafting, locale) : t(UI_COPY.components, locale)}
        </div>
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h1 className="m-0 font-ws-sans text-[28px] leading-[1.15] font-bold tracking-[-0.035em] text-ws-ink sm:text-[32px]">
            {doc.title}
          </h1>
          {locale === "zh" ? (
            <span className="font-ws-sans text-[17px] font-normal text-ws-muted">
              {doc.titleZh}
            </span>
          ) : null}
        </div>
        <p className="mt-2.5 mb-0 text-[15px] leading-relaxed text-ws-muted">
          {t(doc.description, locale)}
        </p>

        {/* Action Links (aligned with coss.com/ui & base-ui.com) */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={copyMarkdown}>
            <Copy className="size-3" strokeWidth={1.6} />
            <span>{t(UI_COPY.copyMarkdown, locale)}</span>
          </Button>
          <Button
            size="sm"
            render={
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              />
            }
          >
            <span>{t(UI_COPY.viewSource, locale)}</span>
            <ArrowUpRight className="size-3" strokeWidth={1.6} />
          </Button>
          {baseUiUrl ? (
            <Button
              size="sm"
              render={
                <a
                  href={baseUiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline"
                />
              }
            >
              <span>{t(UI_COPY.baseUiDocs, locale)}</span>
              <ArrowUpRight className="size-3" strokeWidth={1.6} />
            </Button>
          ) : null}
        </div>
      </header>

      {/* Primary Interactive Preview | Code */}
      <DemoFrame
        preview={doc.renderHero(locale)}
        code={doc.heroCode}
        locale={locale}
        minHeight="240px"
      />

      {/* Installation */}
      <section id="installation" className="mt-11 scroll-mt-20">
        <h2 className="mt-0 mb-3.5 font-ws-sans text-[19px] font-semibold tracking-[-0.02em] text-ws-ink">
          {t(UI_COPY.installation, locale)}
        </h2>
        <Tabs defaultValue="cli">
          <TabsList>
            <TabsTab value="cli">{t(UI_COPY.cliTab, locale)}</TabsTab>
            <TabsTab value="npm">{t(UI_COPY.npmTab, locale)}</TabsTab>
            <TabsTab value="manual">{t(UI_COPY.manualTab, locale)}</TabsTab>
          </TabsList>
          <TabsPanel value="cli" className="pt-3">
            <CodeBlock
              locale={locale}
              lang="bash"
              filename="terminal"
              code={`pnpm dlx shadcn@latest add https://wheelshed.github.io/ui/r/${doc.slug}.json`}
            />
          </TabsPanel>
          <TabsPanel value="npm" className="pt-3">
            <CodeBlock
              locale={locale}
              lang="bash"
              filename="terminal"
              code={`pnpm add @wheelshed/ui @base-ui/react`}
            />
          </TabsPanel>
          <TabsPanel value="manual" className="pt-3">
            <CodeBlock
              locale={locale}
              lang="tsx"
              filename={`components/ui/${doc.slug}.tsx`}
              code={srcInfo?.source ?? doc.anatomy}
              maxHeight="420px"
            />
          </TabsPanel>
        </Tabs>
      </section>

      {/* Anatomy */}
      <section id="anatomy" className="mt-11 scroll-mt-20">
        <h2 className="mt-0 mb-3.5 font-ws-sans text-[19px] font-semibold tracking-[-0.02em] text-ws-ink">
          {t(UI_COPY.anatomy, locale)}
        </h2>
        <CodeBlock locale={locale} lang="tsx" filename="anatomy.tsx" code={doc.anatomy} />
      </section>

      {/* Variant Examples */}
      {doc.examples && doc.examples.length > 0 ? (
        <section id="examples" className="mt-11 scroll-mt-20">
          <h2 className="mt-0 mb-5 font-ws-sans text-[19px] font-semibold tracking-[-0.02em] text-ws-ink">
            {t(UI_COPY.examples, locale)}
          </h2>
          <div className="flex flex-col gap-9">
            {doc.examples.map((ex) => (
              <div key={ex.id} id={`ex-${ex.id}`} className="scroll-mt-20">
                <h3 className="mt-0 mb-2 font-ws-sans text-[15px] font-semibold tracking-[-0.015em] text-ws-ink">
                  {t(ex.title, locale)}
                </h3>
                {ex.description ? (
                  <p className="mt-0 mb-3 text-[13.5px] text-ws-muted">
                    {t(ex.description, locale)}
                  </p>
                ) : null}
                <DemoFrame
                  preview={ex.render(locale)}
                  code={ex.code}
                  locale={locale}
                  minHeight="170px"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* API Reference */}
      <section id="api" className="mt-11 scroll-mt-20">
        <h2 className="mt-0 mb-3.5 font-ws-sans text-[19px] font-semibold tracking-[-0.02em] text-ws-ink">
          {t(UI_COPY.apiReference, locale)}
        </h2>
        {doc.props && doc.props.length > 0 ? (
          <div className="mb-4 overflow-x-auto rounded-ws-md border border-ws-rule">
            <table className="w-full border-collapse text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-ws-rule bg-ws-surface/55 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
                  <th className="px-3 py-2 font-medium">{t(UI_COPY.propCol, locale)}</th>
                  <th className="px-3 py-2 font-medium">{t(UI_COPY.typeCol, locale)}</th>
                  <th className="px-3 py-2 font-medium">{t(UI_COPY.defaultCol, locale)}</th>
                  <th className="px-3 py-2 font-medium">{t(UI_COPY.descCol, locale)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ws-rule">
                {doc.props.map((row) => (
                  <tr key={row.name}>
                    <td className="px-3 py-2.5 font-ws-mono text-[11.5px] text-ws-ink">
                      {row.name}
                    </td>
                    <td className="px-3 py-2.5 font-ws-mono text-[11px] text-ws-accent">
                      {row.type}
                    </td>
                    <td className="px-3 py-2.5 font-ws-mono text-[11px] text-ws-muted">
                      {row.defaultVal}
                    </td>
                    <td className="px-3 py-2.5 text-ws-muted">{t(row.description, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <p className="m-0 text-[13.5px] leading-relaxed text-ws-muted">
          {t(UI_COPY.baseUiPassthrough, locale)}
          {baseUiUrl ? (
            <>
              {" "}
              <a
                href={baseUiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ws-mono text-[12px] text-ws-ink underline decoration-ws-rule-strong underline-offset-4 hover:text-ws-accent"
              >
                base-ui.com/react/components/{doc.baseUiSlug} ↗
              </a>
            </>
          ) : null}
        </p>
      </section>

      <Separator className="mt-10 opacity-0" />
      <PrevNextNav current={{ kind: "component", doc }} locale={locale} onNavigate={onNavigate} />
    </article>
  );
}
