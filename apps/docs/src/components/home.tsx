import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FileTable from "../blocks/file-table";
import { BLOCKS, blockHref } from "../docs/blocks";
import { CATALOG } from "../docs/catalog";
import { catalogHref } from "../docs/distribution";
import { componentHref, guideHref } from "../docs/registry";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

const files = BLOCKS.find((block) => block.slug === "file-table")!;
const tableParts = CATALOG.filter(({ slug }) =>
  ["button", "checkbox", "input", "select", "table"].includes(slug),
);

export default function Home() {
  return (
    <>
      <main tabIndex={-1} id="main" className="site-wrap">
        <div className="hero">
          <div className="hero-copy">
            <h1>
              克制、精密、
              <br />
              专为中文工具打造的组件库
            </h1>
            <p>
              {CATALOG.length} 个开源 React 组件，基于 Base UI 与 Tailwind CSS v4。
              <br className="hidden sm:inline" />
              微暖纸白与暖炭黑双色表面，信号朱橙克制点缀，按需复制源码或安装整包。
            </p>
            <div className="hero-links">
              <Button size="lg" variant="solid" render={<a href={catalogHref} />}>
                浏览组件
                <ArrowRight />
              </Button>
              <Button size="lg" render={<a href={guideHref("installation")} />}>
                快速上手
              </Button>
            </div>
          </div>
        </div>
        <Instrument />
        <section className="home-files" aria-labelledby="file-heading">
          <div className="file-intro">
            <h2 id="file-heading">{files.title}</h2>
            <p>{files.description}</p>
            <ul aria-label="表格使用的组件">
              {tableParts.map((item) => (
                <li key={item.slug}>
                  <a href={componentHref(item.slug)}>{item.titleZh}</a>
                </li>
              ))}
            </ul>
            <a href={blockHref(files.slug)}>
              查看源码与安装
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <FileTable />
        </section>
      </main>
      <Footer />
    </>
  );
}
