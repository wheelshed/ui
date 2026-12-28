import { Button } from "@wheelshed/ui/button";
import { FolderDown, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "../docs/i18n";
import { Hint } from "./navigation";

interface Prepared {
  url: string;
  edited: string;
  href?: string;
}

export function ProjectDownload({
  url,
  id,
  edited,
  locale,
}: {
  url: string;
  id: string;
  edited?: string;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const [ready, setReady] = useState<Prepared>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    if (!edited) return;
    let href: string | undefined;
    const controller = new AbortController();
    const { signal } = controller;
    const prepare = async () => {
      try {
        const [response, { editArchive }] = await Promise.all([
          fetch(url, { signal }),
          import("../docs/example-archive"),
        ]);
        if (!response.ok) throw new Error("Could not load the example project.");
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (signal.aborted) return;
        href = URL.createObjectURL(editArchive(bytes, id, edited));
        setReady({ url, edited, href });
      } catch {
        if (!signal.aborted) setReady({ url, edited });
      }
    };
    const timer = window.setTimeout(prepare, attempt ? 0 : 100);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      if (href) URL.revokeObjectURL(href);
    };
  }, [url, id, edited, attempt]);
  const current = ready?.url === url && ready.edited === edited ? ready : undefined;
  const href = edited ? current?.href : url;
  if (edited && current && !href) {
    const label = zh ? "下载准备失败，重试" : "Could not prepare download. Retry";
    return (
      <Hint label={label}>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={label}
          onClick={() => {
            setReady(undefined);
            retry((n) => n + 1);
          }}
        >
          <RefreshCw className="size-3.5 text-ws-danger" />
        </Button>
      </Hint>
    );
  }
  const download = zh ? "下载示例项目 ZIP" : "Download example project ZIP";
  return (
    <Hint label={download}>
      <Button
        size="sm"
        variant="ghost"
        aria-label={download}
        loading={!href}
        render={<a download={`wheelshed-${id}.zip`} href={href} />}
      >
        <FolderDown className="size-3.5" />
        <span className="action-label">{zh ? "下载示例" : "Download"}</span>
        <span className="action-compact">ZIP</span>
      </Button>
    </Hint>
  );
}
