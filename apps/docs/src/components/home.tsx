import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FileTable from "../blocks/file-table";
import { BLOCKS, blockHref } from "../docs/blocks";
import { CATALOG } from "../docs/catalog";
import { catalogHref } from "../docs/distribution";
import type { Locale } from "../docs/i18n";
import { componentHref, guideHref } from "../docs/registry";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

const files = BLOCKS.find((block) => block.slug === "file-table")!;
const tableParts = CATALOG.filter(({ slug }) =>
  ["button", "checkbox", "input", "select", "table"].includes(slug),
);

export default function Home({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <>
      <main tabIndex={-1} id="main" className="site-wrap">
        <div className="hero">
          <h1>
            {zh ? (
              <>
                为工具而造的
                <br />
                React 组件。
              </>
            ) : (
              <>
                Tools for
                <br />
                making tools.
              </>
            )}
          </h1>
          <div className="hero-intro">
            <p>
              {zh
                ? `${CATALOG.length} 个开源组件，基于 Base UI 和 Tailwind CSS。按需复制源码，或安装整包。`
                : `${CATALOG.length} open-source React components built with Base UI and Tailwind CSS. Copy the source or install the package.`}
            </p>
            <div className="hero-links">
              <Button size="lg" variant="solid" render={<a href={catalogHref} />}>
                {zh ? "浏览组件" : "Browse components"}
                <ArrowRight />
              </Button>
              <Button size="lg" render={<a href={guideHref("installation")} />}>
                {zh ? "快速上手" : "Get started"}
              </Button>
            </div>
          </div>
        </div>
        <Instrument locale={locale} />
        <section className="home-files" aria-labelledby="file-heading">
          <div className="file-intro">
            <h2 id="file-heading">{files.title[locale]}</h2>
            <p>{files.description[locale]}</p>
            <ul aria-label={zh ? "表格使用的组件" : "Table components"}>
              {tableParts.map((item) => (
                <li key={item.slug}>
                  <a href={componentHref(item.slug)}>{zh ? item.titleZh : item.title}</a>
                </li>
              ))}
            </ul>
            <a href={blockHref(files.slug)}>
              {zh ? "查看源码与安装" : "Source and install"}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <FileTable zh={zh} />
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
