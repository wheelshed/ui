import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATALOG } from "../docs/catalog";
import { catalogHref } from "../docs/distribution";
import type { Locale } from "../docs/i18n";
import { guideHref } from "../docs/registry";
import { ComponentGrid } from "./gallery";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

const featured = ["combobox", "tabs", "dialog", "checkbox-group", "table", "form"].map(
  (slug) => CATALOG.find((item) => item.slug === slug)!,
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
                造工具的
                <br />
                工具箱。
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
                ? `${CATALOG.length} 个开源 React 组件，基于 Base UI 和 Tailwind CSS。试用后，可按需复制源码或安装整包。`
                : `${CATALOG.length} open-source React components built on Base UI and Tailwind CSS. Try them here, then copy the source or install the package.`}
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
        <section className="home-index">
          <div className="section-heading">
            <h2 className="section-title">{zh ? "组件选集" : "Selected components"}</h2>
            <a href={catalogHref}>
              {zh ? `全部 ${CATALOG.length} 个组件` : `View all ${CATALOG.length}`}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <ComponentGrid entries={featured} locale={locale} />
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
