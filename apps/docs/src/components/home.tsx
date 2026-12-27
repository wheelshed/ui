import { Button } from "@wheelshed/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATALOG } from "../docs/catalog";
import { benchHref, catalogHref } from "../docs/distribution";
import type { Locale } from "../docs/i18n";
import { guideHref } from "../docs/registry";
import { ComponentGrid } from "./gallery";
import { Footer } from "./navigation";
import { RotationButton, useRotation, Wheel } from "./wheel";

const featured = ["combobox", "slider", "dialog", "tabs", "checkbox-group", "table"].map(
  (slug) => CATALOG.find((item) => item.slug === slug)!,
);

function Specimen({ locale }: { locale: Locale }) {
  const { angle, playing, toggle } = useRotation();
  return (
    <div className="specimen">
      <Wheel angle={angle} locale={locale} dimension="48 mm" />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <RotationButton locale={locale} playing={playing} onClick={toggle} />
        <span className="min-w-10 font-ws-mono text-[13px] text-ws-muted tabular-nums">
          {Math.round(angle)}°
        </span>
        <a
          href={benchHref}
          className="inline-flex items-center gap-1 border-s border-ws-rule-strong ps-4 text-sm font-medium hover:underline"
        >
          {locale === "zh" ? "打开工作台" : "Open workbench"}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function Home({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <>
      <main tabIndex={-1} id="main" className="site-wrap">
        <div className="hero">
          <div>
            <h1>
              {zh ? (
                <>
                  为工具类应用打造的
                  <br />
                  React 组件库
                </>
              ) : (
                <>
                  React components
                  <br />
                  for building tools.
                </>
              )}
            </h1>
            <p>
              {zh ? (
                <>
                  {CATALOG.length} 个开源组件，基于 Base UI 和 Tailwind CSS
                  构建。可以安装整包，也可以按需复制源码，直接在项目里改。
                </>
              ) : (
                <>
                  {CATALOG.length} open-source components built with Base UI and Tailwind CSS.
                  Install the package or bring individual components into your codebase with the
                  shadcn CLI.
                </>
              )}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button size="lg" variant="solid" render={<a href={guideHref("installation")} />}>
                {zh ? "快速上手" : "Get started"}
                <ArrowRight />
              </Button>
              <Button size="lg" render={<a href={catalogHref} />}>
                {zh ? "浏览组件" : "Browse components"}
              </Button>
            </div>
          </div>
          <Specimen locale={locale} />
        </div>
        <section className="border-t border-ws-rule pt-7 pb-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-title">{zh ? "交互示例" : "Interactive examples"}</h2>
            <a
              className="flex items-center gap-1.5 text-sm font-medium text-ws-muted hover:text-ws-ink"
              href={catalogHref}
            >
              {zh ? `全部 ${CATALOG.length} 个组件` : `View all ${CATALOG.length}`}
              <ArrowRight className="size-4" />
            </a>
          </div>
          <ComponentGrid entries={featured} locale={locale} />
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
