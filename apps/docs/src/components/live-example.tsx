import { Suspense } from "react";
import type { Settings } from "../docs/controls";
import { getDemo } from "../docs/examples";

export function LiveExample({ id, settings }: { id: string; settings?: Settings }) {
  const Demo = getDemo(id);
  return (
    <Suspense
      fallback={
        <span className="text-sm text-ws-muted" role="status">
          载入中…
        </span>
      }
    >
      <Demo {...settings} />
    </Suspense>
  );
}
