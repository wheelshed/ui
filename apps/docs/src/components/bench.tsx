import type { Locale } from "../docs/i18n";
import { Instrument } from "./instrument";
import { Footer } from "./navigation";

export default function Bench({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <>
      <main id="main" tabIndex={-1} className="site-wrap page-main workbench">
        <header className="sheet-heading">
          <h1 className="page-heading">{zh ? "等宽曲线工作台" : "Constant-width workbench"}</h1>
          <p className="page-description">
            {zh
              ? "拖动勒洛三角形，观察四个橙色指针。无论转到哪个角度，它始终贴着正方形的四条边。"
              : "Turn the Reuleaux triangle. The four orange pointers track where its edges touch the square at every angle."}
          </p>
        </header>
        <Instrument locale={locale} expanded />
      </main>
      <Footer locale={locale} />
    </>
  );
}
