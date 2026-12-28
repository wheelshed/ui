import { Suspense } from "react";
import { getDemo } from "../docs/examples";
import type { Locale } from "../docs/i18n";

export function LiveExample({ id, locale }: { id: string; locale: Locale }) {
  const Demo = getDemo(id);
  return (
    <Suspense
      fallback={
        <span className="text-sm text-ws-muted" role="status">
          {locale === "zh" ? "载入中…" : "Loading…"}
        </span>
      }
    >
      <Demo zh={locale === "zh"} />
    </Suspense>
  );
}
