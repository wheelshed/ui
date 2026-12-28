import { Suspense } from "react";
import type { Settings } from "../docs/controls";
import { getDemo } from "../docs/examples";
import type { Locale } from "../docs/i18n";

export function LiveExample({
  id,
  locale,
  settings,
}: {
  id: string;
  locale: Locale;
  settings?: Settings;
}) {
  const Demo = getDemo(id);
  return (
    <Suspense
      fallback={
        <span className="text-sm text-ws-muted" role="status">
          {locale === "zh" ? "载入中…" : "Loading…"}
        </span>
      }
    >
      <Demo {...settings} zh={locale === "zh"} />
    </Suspense>
  );
}
