import { Columns2, DraftingCompass } from "lucide-react";
import { lazy } from "react";
import { benchHref, drawingHref } from "../docs/distribution";
import { defaults } from "../docs/drawing";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

const Compare = lazy(() => import("./compare").then(({ Compare }) => ({ default: Compare })));

export default function Bench() {
  const params = new URLSearchParams(location.search);
  const drawing =
    params.get("tool") === "drawing" || Object.keys(defaults).some((key) => params.has(key));
  return (
    <>
      <main id="main" tabIndex={-1} className="site-wrap page-main workbench">
        <header className="bench-top">
          <h1 className="page-heading">工作台</h1>
          <nav className="workbench-modes" aria-label="工作台工具">
            <a
              className="ws-focus"
              aria-current={!drawing ? "page" : undefined}
              href={drawing ? benchHref : location.search || benchHref}
            >
              <Columns2 />
              组件对比
            </a>
            <a
              className="ws-focus"
              aria-current={drawing ? "page" : undefined}
              href={drawing ? "" : drawingHref}
            >
              <DraftingCompass />
              制图
            </a>
          </nav>
        </header>
        {drawing ? (
          <>
            <p className="bench-description">拖动图形观察等宽旋转，支持导出实际尺寸 SVG。</p>
            <Instrument expanded />
          </>
        ) : (
          <>
            <p className="bench-description">任选两个组件并排试用或对比参数。</p>
            <Compare />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
