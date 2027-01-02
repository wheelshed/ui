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
import { displayTitle, type Entry, GROUPS, partNumber } from "../docs/catalog";
import { collectionHref } from "../docs/collection";
import { configure, controls, type Settings } from "../docs/controls";
import { catalogHref } from "../docs/distribution";
import { getSource } from "../docs/examples";
import { guideContent } from "../docs/guides";
import { useInstall } from "../docs/install";
import { baseHref, markdown } from "../docs/markdown";
import { type Prop, reference } from "../docs/reference";
import { EXAMPLES, guideHref, PAGES, REPO, type resolveRoute, sourceHref } from "../docs/registry";
import { navigate } from "../docs/router";
import { CopyButton } from "./copy";
import { DemoFrame } from "./demo-frame";
import { Install } from "./install";
import { Footer, Sidebar } from "./navigation";

type Route = ReturnType<typeof resolveRoute>;
type PageProps = { route: Route };
type Topic = { id: string; title: string; content: ReactNode; minor?: boolean };
type Section = Pick<Topic, "id" | "title" | "minor">;

const sourceSets = new Map<string, Promise<string[]>>();
function loadExamples(slug: string) {
  let sources = sourceSets.get(slug);
  if (!sources) {
    const ids = [slug, ...(EXAMPLES[slug] ?? []).map((ex) => `${slug}-${ex.id}`)];
    sources = Promise.all(ids.map(getSource));
    sourceSets.set(slug, sources);
  }
  return sources;
}

function ApiTable({ entry, props }: { entry: Entry; props: Prop[] }) {
  const base = baseHref(entry);
  return (
    <>
      <p className="note">
        以下是常用属性。带前缀的属性属于对应的子组件。{" "}
        {base && (
          <a href={base} className="text-link" rel="noreferrer" target="_blank">
            完整的 Base UI API ↗
          </a>
        )}
      </p>
      <div className="api-table">
        <table>
          <caption className="sr-only">{displayTitle(entry)} 属性</caption>
          <thead>
            <tr>
              <th scope="col">属性</th>
              <th scope="col">类型与说明</th>
              <th scope="col">默认值</th>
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
                  <div className="mt-1.5 text-ws-muted">{row.help}</div>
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
  const { href, section, component } = route;
  const current = PAGES.findIndex((p) => p.href === href);
  const prev = PAGES[current - 1];
  const next = PAGES[current + 1];
  const previewTitle = "预览";
  const sections: Section[] = preview
    ? [{ id: "preview", title: previewTitle }, ...topics]
    : topics;
  const ids = sections.map((t) => t.id).join(" ");
  const [active, setActive] = useState(section || sections[0]?.id);
  useLayoutEffect(() => {
    if (!section) return;
    if (!ids.split(" ").includes(section)) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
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
    const target = `${href}?section=${id}`;
    if (location.pathname + location.search === target)
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    else navigate(target);
  }
  const onPage = "本页目录";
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
        <header className="doc-heading">
          <div className="doc-location">
            <div className="flex items-center gap-1.5">
              <a
                href={component ? catalogHref : guideHref("introduction")}
                className="hover:text-ws-ink"
              >
                {component ? "组件" : "文档"}
              </a>
              <ChevronRight className="size-3.5 text-ws-label" />
              {component ? (
                <>
                  <a
                    href={collectionHref({ group: component.group })}
                    className="hover:text-ws-ink"
                  >
                    {GROUPS[component.group]}
                  </a>
                  <span className="doc-number">{partNumber(component.slug)}</span>
                </>
              ) : (
                <span>快速上手</span>
              )}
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
        </header>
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
        <nav className="pager" aria-label="上一篇与下一篇">
          {prev && (
            <a href={prev.href}>
              <span>
                <ArrowLeft className="size-3.5" />
                上一篇
              </span>
              {prev.title}
            </a>
          )}
          {next && (
            <a href={next.href} className="ms-auto text-end">
              <span className="justify-end">
                下一篇
                <ArrowRight className="size-3.5" />
              </span>
              {next.title}
            </a>
          )}
        </nav>
      </main>
      <aside className="doc-aside">
        <nav className="toc" aria-label={onPage}>
          <h2>{onPage}</h2>
          {sections.map(links)}
        </nav>
        {!component && (
          <a
            href={`${REPO}/edit/main/apps/docs/src/docs/guides.tsx`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-ws-muted hover:text-ws-ink"
          >
            编辑本页
            <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </aside>
    </>
  );
}

function ComponentPage({ route, entry }: PageProps & { entry: Entry }) {
  const options = useInstall();
  const sources = use(loadExamples(entry.slug));
  const controlState = useState<Settings>({});
  const current = configure(sources[0]!, controls[entry.slug] ?? [], controlState[0]);
  const props = reference[entry.slug]!;
  const base = baseHref(entry);
  const variants = EXAMPLES[entry.slug] ?? [];
  const topics: Topic[] = [
    {
      id: "installation",
      title: "安装",
      content: <Install primary={entry.slug} source={sources.join("\n")} options={options} />,
    },
    ...(variants.length ? [{ id: "examples", title: "更多示例", content: null }] : []),
    ...variants.map(({ id, title }, i) => ({
      id: `ex-${id}`,
      title,
      minor: true,
      content: <DemoFrame id={`${entry.slug}-${id}`} source={sources[i + 1]!} options={options} />,
    })),
    {
      id: "api",
      title: "API 参考",
      content: <ApiTable entry={entry} props={props} />,
    },
  ];
  const actions = (
    <div className="doc-actions">
      <CopyButton
        showLabel
        label="复制 Markdown"
        key={current}
        text={markdown(entry, [current, ...sources.slice(1)], options, props)}
      />
      <a href={sourceHref(entry)} target="_blank" rel="noreferrer" className="doc-link">
        源码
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
      route={route}
      topics={topics}
      title={
        <>
          {entry.titleZh}{" "}
          <span className="ms-2 text-[0.65em] font-medium text-ws-label">{entry.title}</span>
        </>
      }
      summary={entry.description}
      actions={actions}
      preview={
        <DemoFrame
          id={entry.slug}
          source={sources[0]!}
          options={options}
          controlState={controlState}
        />
      }
    />
  );
}

function GuidePage({ route, guide }: PageProps & { guide: NonNullable<Route["guide"]> }) {
  const options = useInstall();
  const buttonSource = use(getSource("button"));
  const { summary, topics } = guideContent(guide.slug, options, buttonSource);
  return <Layout route={route} topics={topics} title={guide.title} summary={summary} />;
}

export default function Docs({ route }: PageProps) {
  if (!route.guide && !route.component)
    return (
      <main tabIndex={-1} id="main" className="site-wrap page-main">
        <h1 className="page-heading">找不到该页面</h1>
        <p className="page-description">这个链接可能已过期。可以使用搜索或浏览组件目录。</p>
        <Button className="mt-6" render={<a href={catalogHref} />}>
          浏览组件
          <ArrowRight />
        </Button>
      </main>
    );
  return (
    <>
      <div className="site-wrap docs-grid">
        <div className="sidebar-wrap">
          <Sidebar href={route.href} />
        </div>
        <Suspense
          key={route.href}
          fallback={
            <div className="article-wrap text-sm text-ws-muted" role="status">
              载入文档中…
            </div>
          }
        >
          {route.component && <ComponentPage route={route} entry={route.component} />}
          {route.guide && <GuidePage route={route} guide={route.guide} />}
        </Suspense>
      </div>
      <Footer />
    </>
  );
}
