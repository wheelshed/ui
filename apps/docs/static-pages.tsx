import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOCKS, blockHref, blockUsage } from "./src/docs/blocks";
import { CATALOG, displayTitle } from "./src/docs/catalog";
import {
  absoluteHref,
  catalogHref,
  homeHref,
  PACKAGE_SPEC,
  projectPath,
  REPO,
  SITE,
} from "./src/docs/distribution";
import { exampleCode } from "./src/docs/example-code";
import { commands, cssImports } from "./src/docs/install";
import { markdown } from "./src/docs/markdown";
import { type PageInfo, pageIndex, pages, pageTitle } from "./src/docs/pages";
import { reference } from "./src/docs/reference";
import {
  aliases,
  componentHref,
  EXAMPLES,
  GUIDES,
  guideHref,
  NAV,
  resolveRoute,
  sourceHref,
} from "./src/docs/registry";

const mode = { method: "cli", local: true, run: "npx", add: "npm install" } as const;
type Examples = Map<string, string>;

function getExamples(slug: string, all: Examples) {
  return [slug, ...(EXAMPLES[slug] ?? []).map((item) => `${slug}-${item.id}`)].map((id) => {
    const source = all.get(id);
    if (!source) throw new Error(`Missing static example: ${id}`);
    return source;
  });
}

function ReadablePage({ page, examples }: { page: PageInfo; examples: Examples }) {
  const { component, block, guide } = resolveRoute(page.href);
  const entry = component ?? block;
  const source = entry ? getExamples(entry.slug, examples)[0]! : null;
  return (
    <div className="readable-page" lang="zh-CN">
      <header>
        <a href={homeHref}>Wheel Shed UI</a>
        {NAV.map(({ href, title }) => (
          <a key={href} href={href}>
            {title}
          </a>
        ))}
      </header>
      <main>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
        {entry && source ? (
          <>
            <p>
              启用 JavaScript 即可体验交互预览，或直接{" "}
              <a href={homeHref + projectPath(entry.slug, true)} download>
                下载 Vite 示例项目
              </a>
              。
            </p>
            <h2>安装</h2>
            <pre>
              <code>{commands(source, mode, entry.slug, !!block).cli}</code>
            </pre>
            <h2>使用</h2>
            <pre>
              <code>{block ? blockUsage(block.slug) : exampleCode(source, true).trimEnd()}</code>
            </pre>
            {component && (
              <>
                <h2>常用属性</h2>
                <dl>
                  {reference[component.slug]!.map(({ name, help, type, initial }) => (
                    <div key={name}>
                      <dt>
                        <code>{name}</code> · <code>{type}</code>
                        {initial && `（默认 ${initial}）`}
                      </dt>
                      <dd>{help}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  <a href={`${page.href}index.md`}>完整 Markdown</a> ·{" "}
                  <a href={sourceHref(component)}>GitHub 源码</a>
                </p>
              </>
            )}
          </>
        ) : (
          <>
            {guide && (
              <>
                <h2>安装整包</h2>
                <pre>
                  <code>npm install {PACKAGE_SPEC}</code>
                </pre>
                <pre>
                  <code>{cssImports}</code>
                </pre>
                <p>
                  <a href={homeHref + projectPath("button", true)} download>
                    下载按钮示例项目
                  </a>{" "}
                  · <a href={REPO}>GitHub</a>
                </p>
              </>
            )}
            {page.href !== catalogHref && (
              <>
                <h2>快速上手</h2>
                <nav>
                  {GUIDES.map(({ slug, title }) => (
                    <a key={slug} href={guideHref(slug)}>
                      {title}
                    </a>
                  ))}
                </nav>
                <h2>组合示例</h2>
                <nav>
                  {BLOCKS.map(({ slug, title }) => (
                    <a key={slug} href={blockHref(slug)}>
                      {title}
                    </a>
                  ))}
                </nav>
              </>
            )}
            <h2>全部组件</h2>
            <nav>
              {CATALOG.map((item) => (
                <a key={item.slug} href={componentHref(item.slug)}>
                  {displayTitle(item)}
                </a>
              ))}
            </nav>
          </>
        )}
      </main>
    </div>
  );
}

function documentFor(template: string, page: PageInfo, examples: Examples) {
  const { component } = resolveRoute(page.href);
  const title = pageTitle(page);
  const canonical = absoluteHref(page.href);
  const head = renderToStaticMarkup(
    <React.Fragment>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      {component && (
        <link rel="alternate" hrefLang="zh-CN" type="text/markdown" href={`${canonical}index.md`} />
      )}
    </React.Fragment>,
  );
  const fallback = renderToStaticMarkup(<ReadablePage page={page} examples={examples} />);
  return template
    .replace(/<meta (?:name="description"|property="og:(?:url|description|title)") [^>]*>/g, "")
    .replace(/<link rel="canonical" [^>]*>/, "")
    .replace(/<title>.*?<\/title>/, () => head)
    .replace("</body>", () => `<noscript>${fallback}</noscript>\n</body>`);
}

export async function writePages(dir: string, examples: Examples) {
  const template = await readFile(path.join(dir, "index.html"), "utf8");
  const folder = (href: string) => path.join(dir, href.slice(homeHref.length));
  const full: string[] = [];
  for (const page of pages) {
    const dest = folder(page.href);
    await mkdir(dest, { recursive: true });
    await writeFile(path.join(dest, "index.html"), documentFor(template, page, examples));
    const { component } = resolveRoute(page.href);
    if (component) {
      const sources = getExamples(component.slug, examples);
      const md = markdown(component, sources, mode, reference[component.slug]!);
      full.push(md);
      await writeFile(path.join(dest, "index.md"), `${md}\n`);
    }
  }
  for (const [alias, href] of aliases) {
    const dest = folder(alias);
    await mkdir(dest, { recursive: true });
    await writeFile(
      path.join(dest, "index.html"),
      documentFor(template, pageIndex.get(href)!, examples),
    );
  }
  const urls = pages.map(({ href }) => `  <url><loc>${absoluteHref(href)}</loc></url>`);
  await writeFile(
    path.join(dir, "sitemap.xml"),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      "</urlset>\n",
    ].join("\n"),
  );
  await writeFile(
    path.join(dir, "llms-full.txt"),
    `# Wheel Shed UI\n\n${SITE}\n\n${full.join("\n\n---\n\n")}\n`,
  );
  await writeFile(
    path.join(dir, "404.html"),
    template
      .replace("</head>", '<meta name="robots" content="noindex" /></head>')
      .replace(
        "</body>",
        `<noscript><a href="${homeHref}">返回 Wheel Shed UI 首页</a></noscript></body>`,
      ),
  );
}
