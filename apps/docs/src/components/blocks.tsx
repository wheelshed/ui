import { ArrowUpRight, Files, Grid2X2 } from "lucide-react";
import { use } from "react";
import { BLOCKS, type Block, blockHref, blockId, blockUsage } from "../docs/blocks";
import { CATALOG } from "../docs/catalog";
import { exampleDeps, getSource } from "../docs/examples";
import type { Locale } from "../docs/i18n";
import { useInstall } from "../docs/install";
import { componentHref, REPO } from "../docs/registry";
import { CodeBlock } from "./code-block";
import { DemoFrame } from "./demo-frame";
import { Install } from "./install";
import { Footer } from "./navigation";

export default function Blocks({ block, locale }: { block: Block; locale: Locale }) {
  const zh = locale === "zh";
  const { slug, title, description } = block;
  const source = use(getSource(slug))[locale];
  const options = useInstall();
  const names = exampleDeps(source);
  const id = blockId(slug, locale);
  return (
    <>
      <main className="site-wrap page-main block-page" id="main" tabIndex={-1}>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h1 className="page-heading">{title[locale]}</h1>
          <nav className="flex gap-1" aria-label={zh ? "组合示例" : "Blocks"}>
            {BLOCKS.map((item) => {
              const Icon = item.slug === "file-table" ? Files : Grid2X2;
              return (
                <a
                  key={item.slug}
                  href={blockHref(item.slug)}
                  aria-current={slug === item.slug ? "page" : undefined}
                  className="ws-focus flex h-8 items-center gap-2 rounded-ws-sm px-3 text-sm font-medium text-ws-muted hover:text-ws-ink aria-[current=page]:bg-ws-surface aria-[current=page]:text-ws-ink"
                >
                  <Icon size={15} />
                  {item.title[locale]}
                </a>
              );
            })}
          </nav>
        </div>
        <p className="mt-4 mb-7 max-w-[68ch] text-base leading-relaxed text-ws-muted">
          {description[locale]}
        </p>
        <DemoFrame id={slug} source={source} options={options} locale={locale} />
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ws-muted">
          {CATALOG.filter(({ slug }) => names.includes(slug)).map((item) => (
            <a
              className="ws-focus hover:text-ws-ink hover:underline"
              key={item.slug}
              href={componentHref(item.slug)}
            >
              {item.title}
            </a>
          ))}
          <a
            className="ws-focus inline-flex items-center gap-1 sm:ms-auto hover:text-ws-ink hover:underline"
            href={`${REPO}/blob/main/apps/docs/src/blocks/${slug}.tsx`}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
        <section className="mt-12">
          <h2 className="mb-3 text-xl font-semibold tracking-tight">
            {zh ? "安装" : "Installation"}
          </h2>
          <Install block locale={locale} source={source} options={options} primary={id} />
        </section>
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-semibold tracking-tight">{zh ? "使用" : "Usage"}</h2>
          <p className="note mb-4">
            {options.method === "package" && (
              <>
                {zh ? "把上方示例源码保存为" : "Save the block source as"}{" "}
                <code className="font-ws-mono text-sm text-ws-ink">components/{id}.tsx</code>
                {zh ? "。" : ". "}
              </>
            )}
            {slug === "file-table"
              ? zh
                ? "传入项目文件列表。每行需要唯一的 id，bytes 为文件字节数。省略 files 会显示示例数据。"
                : "Pass the file list with a unique id per row and a size in bytes. Omit files to try the sample data."
              : zh
                ? "将面板放入任意宽度的容器，窄屏下控件会移到预览下方。"
                : "The controls move below the preview when the container narrows."}
          </p>
          <CodeBlock
            locale={locale}
            filename={slug === "file-table" ? "drawings.tsx" : "print-layout.tsx"}
            code={blockUsage(slug, locale)}
          />
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
