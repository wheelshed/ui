import { Button } from "@wheelshed/ui/button";
import { ArrowRight } from "lucide-react";
import { blockHref } from "../docs/blocks";
import { CATALOG } from "../docs/catalog";
import { catalogHref, drawingHref } from "../docs/distribution";
import { componentHref, guideHref } from "../docs/registry";
import { LiveExample } from "./live-example";
import { Footer } from "./navigation";

const showcase = [
  "button",
  "select",
  "switch",
  "slider",
  "input",
  "tabs",
  "dialog",
  "toggle-group",
  "number-field",
].map((slug) => CATALOG.find((entry) => entry.slug === slug)!);

function ButtonShowcase() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button variant="solid">保存更改</Button>
      <Button>取消</Button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <main tabIndex={-1} id="main" className="site-wrap">
        <section className="hero">
          <div className="hero-copy">
            <h1>精密极简的中文组件库</h1>
            <p>基于 Base UI 与 Tailwind v4 的 {CATALOG.length} 个开源组件。</p>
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
        </section>

        <section aria-label="精选组件预览" className="home-showcase">
          <div className="component-grid">
            {showcase.map((item) => (
              <article key={item.slug} className="sample" data-component={item.slug}>
                <div className="sample-display">
                  {item.slug === "button" ? <ButtonShowcase /> : <LiveExample id={item.slug} />}
                </div>
                <h3>
                  <a href={componentHref(item.slug)}>
                    <span className="sample-name">
                      {item.titleZh}
                      <span className="sr-only"> {item.title}</span>
                    </span>
                  </a>
                </h3>
              </article>
            ))}
          </div>
        </section>

        <nav aria-label="更多入口" className="home-more">
          <a href={catalogHref}>全部 {CATALOG.length} 个组件</a>
          <a href={blockHref("file-table")}>组合示例</a>
          <a href={drawingHref}>制图工作台</a>
        </nav>
      </main>
      <Footer />
    </>
  );
}
