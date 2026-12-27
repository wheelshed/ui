import { FileCode2, Terminal } from "lucide-react";
import { lazy, Suspense, useCallback, useState } from "react";
import type { Locale } from "../docs/i18n";
import { CopyButton } from "./copy";

const Syntax = lazy(() => import("./highlight"));

export function CodeBlock({
  code,
  lang = "tsx",
  filename,
  locale,
  bare = false,
}: {
  code: string;
  lang?: "tsx" | "bash" | "css" | "json";
  filename?: string;
  locale: Locale;
  bare?: boolean;
}) {
  const [scrollable, setScrollable] = useState(false);
  const measure = useCallback((node: HTMLPreElement | null) => {
    if (!node) return;
    const check = () =>
      setScrollable(node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight);
    const observer = new ResizeObserver(check);
    observer.observe(node);
    const changes = new MutationObserver(check);
    changes.observe(node, { childList: true, subtree: true, characterData: true });
    check();
    return () => {
      observer.disconnect();
      changes.disconnect();
    };
  }, []);
  const content = code.trimEnd();
  const Icon = lang === "bash" ? Terminal : FileCode2;
  const region = scrollable
    ? {
        role: "region",
        "aria-label": filename ?? (locale === "zh" ? "示例代码" : "Example code"),
        tabIndex: 0,
      }
    : undefined;
  const body = (
    <pre className="code-body" data-language={lang} ref={measure} {...region}>
      <Suspense fallback={<code>{content}</code>}>
        {lang === "bash" ? <code>{content}</code> : <Syntax code={content} language={lang} />}
      </Suspense>
    </pre>
  );
  if (bare) return body;
  return (
    <div className="code-block">
      <div className="flex min-h-10 items-center justify-between gap-2 border-b border-ws-rule px-3 text-[13px] text-ws-muted">
        <span className="inline-flex min-w-0 items-center gap-2">
          <Icon className="size-3.5 shrink-0" />
          <span className="truncate">{filename ?? lang}</span>
        </span>
        <CopyButton locale={locale} text={content} />
      </div>
      {body}
    </div>
  );
}
