import { Columns2, DraftingCompass } from "lucide-react";
import { lazy } from "react";
import { CATALOG } from "../docs/catalog";
import { benchHref, drawingHref } from "../docs/distribution";
import { defaults } from "../docs/drawing";
import type { Locale } from "../docs/i18n";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

const Compare = lazy(() => import("./compare").then(({ Compare }) => ({ default: Compare })));

export default function Bench({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const params = new URLSearchParams(location.search);
  const drawing =
    params.get("tool") === "drawing" || Object.keys(defaults).some((key) => params.has(key));
  return (
    <>
      <main id="main" tabIndex={-1} className="site-wrap page-main workbench">
        <header className="bench-top">
          <h1 className="page-heading">{zh ? "工作台" : "Workbench"}</h1>
          <nav className="workbench-modes" aria-label={zh ? "工作台工具" : "Workbench tools"}>
            <a
              className="ws-focus"
              aria-current={!drawing ? "page" : undefined}
              href={drawing ? benchHref : location.search || benchHref}
            >
              <Columns2 />
              {zh ? "组件对比" : "Compare"}
            </a>
            <a
              className="ws-focus"
              aria-current={drawing ? "page" : undefined}
              // An empty link follows the current URL, including settled drawing edits.
              href={drawing ? "" : drawingHref}
            >
              <DraftingCompass />
              {zh ? "制图" : "Drawing"}
            </a>
          </nav>
        </header>
        {drawing ? (
          <>
            <p className="bench-description">
              {zh
                ? "拖动勒洛三角形，观察四个橙色指针。无论转到哪个角度，它始终贴着正方形的四条边。"
                : "Turn the Reuleaux triangle. The four orange pointers track where its edges touch the square at every angle."}
            </p>
            <Instrument locale={locale} expanded />
          </>
        ) : (
          <>
            <p className="bench-description">
              {zh
                ? `从 ${CATALOG.length} 个组件中任选两个试用，或者对比同一个组件的两种设置。`
                : `Try any two of the ${CATALOG.length} components side by side, or compare two settings of the same component.`}
            </p>
            <Compare locale={locale} />
          </>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
