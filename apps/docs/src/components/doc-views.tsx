import { Button } from "@wheelshed/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Link2,
} from "lucide-react";
import { type ReactNode, Suspense, use, useEffect, useLayoutEffect, useState } from "react";
import { type Entry, GROUPS } from "../docs/catalog";
import { exampleCode, getSource } from "../docs/examples";
import { guideContent } from "../docs/guides";
import type { BiText, Locale } from "../docs/i18n";
import { commands, cssImports, type InstallOptions, useInstall } from "../docs/install";
import { type Prop, reference } from "../docs/reference";
import {
  componentHref,
  EXAMPLES,
  PAGES,
  REPO,
  type resolveRoute,
  SITE,
  sourceHref,
} from "../docs/registry";
import { CopyButton } from "./copy";
import { DemoFrame } from "./demo-frame";
import { Install } from "./install";
import { Footer, Sidebar } from "./navigation";

type Route = ReturnType<typeof resolveRoute>;
type PageProps = { locale: Locale; route: Route };
type Topic = { id: string; title: string; content: ReactNode; minor?: boolean };
type Section = Pick<Topic, "id" | "title" | "minor">;

const sourceSets = new Map<string, Promise<BiText[]>>();
function loadExamples(slug: string) {
  let sources = sourceSets.get(slug);
  if (!sources) {
    const ids = [slug, ...(EXAMPLES[slug] ?? []).map((ex) => `${slug}-${ex.id}`)];
    sources = Promise.all(ids.map(getSource));
    sourceSets.set(slug, sources);
  }
  return sources;
}

function baseHref(entry: Entry) {
  return entry.baseUiSlug ? `https://base-ui.com/react/components/${entry.baseUiSlug}` : null;
}

function markdown(
  entry: Entry,
  locale: Locale,
  sources: string[],
  options: InstallOptions,
  props: Prop[],
) {
  const zh = locale === "zh";
  const href = baseHref(entry);
  const info = commands(sources.join("\n"), options, entry.slug);
  const snippet = (lang: string, code: string) =>
    [`\`\`\`${lang}`, code.trimEnd(), "```"].join("\n");
  const previews = [
    { id: "preview", title: { zh: "示例", en: "Example" } },
    ...(EXAMPLES[entry.slug] ?? []),
  ];
  return [
    `# ${entry.title}${zh ? ` · ${entry.titleZh}` : ""}`,
    entry.description[locale],
    SITE + componentHref(entry.slug),
    zh ? "## 安装" : "## Installation",
    ...(options.method === "package"
      ? [snippet("sh", info.package), snippet("css", cssImports)]
      : options.method === "cli"
        ? [
            snippet("sh", info.cli),
            ...(info.icons
              ? [zh ? "示例图标依赖 lucide-react。" : "The examples use lucide-react icons."]
              : []),
          ]
        : [
            zh
              ? "手动复制以下清单中的文件和注册依赖。"
              : "Copy the files and registry dependencies in the following manifests.",
            ...info.deps.map((name) => `${SITE}r/${name}.json`),
          ]),
    ...previews.flatMap((ex, i) => [
      `## ${ex.title[locale]}`,
      snippet("tsx", exampleCode(sources[i]!, options.local)),
    ]),
    zh ? "## 常用属性" : "## Common props",
    props
      .map(
        (row) =>
          "- `" +
          row.name +
          "` · `" +
          row.type +
          "`" +
          (row.initial ? (zh ? "（默认 " : " (default ") + row.initial + (zh ? "）" : ")") : "") +
          " — " +
          row.help[locale],
      )
      .join("\n"),
    `[GitHub](${sourceHref(entry)})`,
    ...(href ? [`[Base UI](${href})`] : []),
  ].join("\n\n");
}

function ApiTable({ locale, entry, props }: { locale: Locale; entry: Entry; props: Prop[] }) {
  const zh = locale === "zh";
  const base = baseHref(entry);
  return (
    <>
      <p className="note">
        {zh
          ? "以下是常用属性。带前缀的属性属于对应的子组件。"
          : "Common props are listed below. A prefix identifies the part that accepts the prop."}{" "}
        {base && (
          <a href={base} className="text-link" rel="noreferrer" target="_blank">
            {zh ? "完整的 Base UI API" : "Full Base UI reference"} ↗
          </a>
        )}
      </p>
      <div className="api-table">
        <table>
          <caption className="sr-only">
            {entry.title} {zh ? "属性" : "props"}
          </caption>
          <thead>
            <tr>
              <th scope="col">{zh ? "属性" : "Prop"}</th>
              <th scope="col">{zh ? "类型与说明" : "Type and usage"}</th>
              <th scope="col">{zh ? "默认值" : "Default"}</th>
            </tr>
          </thead>
          <tbody>
            {props.map((row) => (
              <tr key={row.name}>
                <th scope="row">
                  <code>{row.name}</code>
                </th>
                <td>
                  <code>{row.type}</code>
                  <div className="mt-1.5 text-ws-muted">{row.help[locale]}</div>
                </td>
                <td>{row.initial ? <code>{row.initial}</code> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Layout({
  locale,
  route,
  topics,
  title,
  summary,
  actions,
  preview,
}: PageProps & {
  title: ReactNode;
  summary: string;
  topics: Topic[];
  actions?: ReactNode;
  preview?: ReactNode;
}) {
  const zh = locale === "zh";
  const { href, section, component } = route;
  const current = PAGES.findIndex((p) => p.href === href);
  const prev = PAGES[current - 1];
  const next = PAGES[current + 1];
  const previewTitle = zh ? "预览" : "Preview";
  const sections: Section[] = preview
    ? [{ id: "preview", title: previewTitle }, ...topics]
    : topics;
  const ids = sections.map((t) => t.id).join(" ");
  const [active, setActive] = useState(section || sections[0]?.id);
  useLayoutEffect(() => {
    if (!section || !ids.split(" ").includes(section)) return;
    document.getElementById(section)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [section, ids]);
  useEffect(() => {
    const nodes = ids.split(" ").map((id) => document.getElementById(id));
    const update = () => {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = end
        ? nodes.at(-1)
        : nodes.filter((node) => node && node.getBoundingClientRect().top <= 116).at(-1);
      setActive((current ?? nodes[0])?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);
  function goTo(id: string) {
    const hash = `${href}?section=${id}`;
    if (location.hash === hash) document.getElementById(id)?.scrollIntoView({ block: "start" });
    else location.hash = hash;
  }
  const onPage = zh ? "本页目录" : "On this page";
  const anchor = (id: string) => `${href}?section=${id}`;
  const links = (item: Section) => (
    <a
      key={item.id}
      href={anchor(item.id)}
      data-minor={item.minor || undefined}
      aria-current={active === item.id ? "location" : undefined}
      onClick={(e) => {
        if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          goTo(item.id);
        }
      }}
    >
      {item.title}
    </a>
  );
  return (
    <>
      <main id="main" tabIndex={-1} className="article-wrap">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-ws-muted">
          <div className="flex items-center gap-1.5">
            <a
              href={component ? "#/components" : "#/docs/introduction"}
              className="hover:text-ws-ink"
            >
              {component ? (zh ? "组件" : "Components") : zh ? "文档" : "Docs"}
            </a>
            <ChevronRight className="size-3.5 text-ws-label" />
            <span>
              {component ? GROUPS[component.group][locale] : zh ? "快速上手" : "Getting started"}
            </span>
          </div>
          <label className="mobile-toc">
            {onPage}
            <ChevronDown className="size-3.5" />
            <select value={active} aria-label={onPage} onChange={(e) => goTo(e.target.value)}>
              <option value="">{onPage}</option>
              {sections.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
        </div>
        <h1 className="page-heading">{title}</h1>
        <p className="page-description">{summary}</p>
        {actions}
        {preview && (
          <section id="preview">
            <h2 className="sr-only">{previewTitle}</h2>
            {preview}
          </section>
        )}
        {topics.map(({ id, title, minor, content }) => {
          const Heading = minor ? "h3" : "h2";
          return (
            <section key={id} className={minor ? "topic subtopic" : "topic"}>
              <Heading id={id}>
                <a href={anchor(id)}>
                  {title}
                  <Link2 aria-hidden="true" className="size-4" />
                </a>
              </Heading>
              {content}
            </section>
          );
        })}
        <nav className="pager" aria-label={zh ? "上一篇与下一篇" : "More pages"}>
          {prev && (
            <a href={prev.href}>
              <span>
                <ArrowLeft className="size-3.5" />
                {zh ? "上一篇" : "Previous"}
              </span>
              {prev.title[locale]}
            </a>
          )}
          {next && (
            <a href={next.href} className="ms-auto text-end">
              <span className="justify-end">
                {zh ? "下一篇" : "Next"}
                <ArrowRight className="size-3.5" />
              </span>
              {next.title[locale]}
            </a>
          )}
        </nav>
      </main>
      <aside className="doc-aside">
        <nav className="toc" aria-label={onPage}>
          <h2>{onPage}</h2>
          {sections.map(links)}
        </nav>
        <a
          href={
            REPO +
            "/edit/main/apps/docs/src/" +
            (component ? `examples/${component.slug}.tsx` : "docs/guides.tsx")
          }
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[13px] text-ws-muted hover:text-ws-ink"
        >
          {zh
            ? component
              ? "编辑示例"
              : "编辑本页"
            : component
              ? "Edit example"
              : "Edit this page"}
          <ArrowUpRight className="size-3.5" />
        </a>
      </aside>
    </>
  );
}

function ComponentPage({ route, locale, entry }: PageProps & { entry: Entry }) {
  const zh = locale === "zh";
  const options = useInstall();
  const sources = use(loadExamples(entry.slug)).map((source) => source[locale]);
  const props = reference[entry.slug]!;
  const base = baseHref(entry);
  const variants = EXAMPLES[entry.slug] ?? [];
  const topics: Topic[] = [
    {
      id: "installation",
      title: zh ? "安装" : "Installation",
      content: (
        <Install
          locale={locale}
          primary={entry.slug}
          source={sources.join("\n")}
          options={options}
        />
      ),
    },
    ...(variants.length
      ? [{ id: "examples", title: zh ? "更多示例" : "Examples", content: null }]
      : []),
    ...variants.map(({ id, title }, i) => ({
      id: `ex-${id}`,
      title: title[locale],
      minor: true,
      content: (
        <DemoFrame
          id={`${entry.slug}-${id}`}
          source={sources[i + 1]!}
          locale={locale}
          options={options}
        />
      ),
    })),
    {
      id: "api",
      title: zh ? "API 参考" : "API reference",
      content: <ApiTable locale={locale} entry={entry} props={props} />,
    },
  ];
  const actions = (
    <div className="mt-4 mb-8 flex flex-wrap items-center gap-x-4 gap-y-3 text-[13px]">
      <CopyButton
        showLabel
        label={zh ? "复制 Markdown" : "Copy Markdown"}
        text={markdown(entry, locale, sources, options, props)}
        locale={locale}
      />
      <a href={sourceHref(entry)} target="_blank" rel="noreferrer" className="doc-link">
        {zh ? "源码" : "Source"}
        <ArrowUpRight />
      </a>
      {base && (
        <a href={base} target="_blank" rel="noreferrer" className="doc-link">
          Base UI
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
  return (
    <Layout
      locale={locale}
      route={route}
      topics={topics}
      title={
        <>
          {entry.title}
          {zh && (
            <span className="ms-3 text-[0.65em] font-medium tracking-normal text-ws-muted">
              {entry.titleZh}
            </span>
          )}
        </>
      }
      summary={entry.description[locale]}
      actions={actions}
      preview={<DemoFrame id={entry.slug} source={sources[0]!} locale={locale} options={options} />}
    />
  );
}

function GuidePage({ locale, route, guide }: PageProps & { guide: NonNullable<Route["guide"]> }) {
  const options = useInstall();
  const buttonSource = use(getSource("button"))[locale];
  const { summary, topics } = guideContent(guide.slug, locale, options, buttonSource);
  return (
    <Layout
      locale={locale}
      route={route}
      topics={topics}
      title={guide.title[locale]}
      summary={summary}
    />
  );
}

export default function Docs({ locale, route }: PageProps) {
  const zh = locale === "zh";
  if (!route.guide && !route.component)
    return (
      <main tabIndex={-1} id="main" className="site-wrap page-main">
        <h1 className="page-heading">{zh ? "找不到该页面" : "Page not found"}</h1>
        <p className="page-description">
          {zh
            ? "这个链接可能已过期。可以使用搜索或浏览组件目录。"
            : "This link may be out of date. Search the docs or browse the component list."}
        </p>
        <Button className="mt-6" render={<a href="#/components" />}>
          {zh ? "浏览组件" : "Browse components"}
          <ArrowRight />
        </Button>
      </main>
    );
  return (
    <>
      <div className="site-wrap docs-grid">
        <div className="sidebar-wrap">
          <Sidebar href={route.href} locale={locale} />
        </div>
        <Suspense
          key={route.href}
          fallback={
            <div className="article-wrap text-sm text-ws-muted" role="status">
              {zh ? "载入文档中…" : "Loading docs…"}
            </div>
          }
        >
          {route.component && (
            <ComponentPage route={route} locale={locale} entry={route.component} />
          )}
          {route.guide && <GuidePage route={route} locale={locale} guide={route.guide} />}
        </Suspense>
      </div>
      <Footer locale={locale} />
    </>
  );
}
