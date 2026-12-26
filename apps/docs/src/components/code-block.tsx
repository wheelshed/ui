import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { type Locale, t, UI_COPY } from "../docs/i18n";

interface CodeBlockProps {
  code: string;
  lang?: "tsx" | "bash" | "css" | "json";
  filename?: string;
  locale: Locale;
  maxHeight?: string;
}

const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|export|from|const|let|return|function|type|interface|default|true|false|null|as|extends|pnpm|npx|npm|bun)\b|<\/?[A-Z][A-Za-z0-9.]*|<\/?[a-z][a-z0-9-]*|\b\d+(?:\.\d+)?\b)/g;

function highlightLine(line: string, lang: string) {
  if (lang === "bash") {
    return line.split(/(\s+)/).map((part, idx) => {
      if (idx === 0 && /^(pnpm|npx|npm|bun|cd|git|cf)$/.test(part)) {
        return (
          <span key={idx} className="text-ws-accent">
            {part}
          </span>
        );
      }
      if (part.startsWith("--") || part.startsWith("-")) {
        return (
          <span key={idx} className="text-ws-muted">
            {part}
          </span>
        );
      }
      if (part.startsWith("http")) {
        return (
          <span key={idx} className="underline decoration-ws-rule-strong underline-offset-2">
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }

  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN_RE)) {
    const start = m.index ?? 0;
    if (start > last) {
      out.push(<span key={`t-${last}`}>{line.slice(last, start)}</span>);
    }
    const tok = m[0];
    let cls = "text-ws-ink";
    if (tok.startsWith("//") || tok.startsWith("/*")) {
      cls = "text-ws-label italic";
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      cls = "text-ws-success";
    } else if (tok.startsWith("<")) {
      cls = /^<\/?[A-Z]/.test(tok) ? "text-ws-accent" : "text-ws-ink font-medium";
    } else if (/^\d/.test(tok)) {
      cls = "text-ws-warning";
    } else {
      cls = "text-ws-muted font-medium";
    }
    out.push(
      <span key={`m-${start}`} className={cls}>
        {tok}
      </span>,
    );
    last = start + tok.length;
  }
  if (last < line.length) {
    out.push(<span key={`e-${last}`}>{line.slice(last)}</span>);
  }
  return out;
}

export function CodeBlock({
  code,
  lang = "tsx",
  filename,
  locale,
  maxHeight = "380px",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const trimmed = code.trimEnd();
  const lines = trimmed.split("\n");

  const onCopy = () => {
    navigator.clipboard?.writeText(trimmed).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-ws-md border border-ws-rule bg-ws-surface-raised">
      <div className="flex h-[34px] items-center justify-between border-b border-ws-rule bg-ws-surface/55 px-3">
        <span className="truncate font-ws-mono text-[10.5px] tracking-[0.04em] text-ws-label">
          {filename ?? lang.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-[22px] cursor-pointer items-center gap-1.5 rounded-ws-sm px-1.5 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-muted outline-none transition-colors duration-140 hover:text-ws-ink focus-visible:text-ws-accent"
        >
          {copied ? (
            <Check className="size-3 text-ws-accent" strokeWidth={2} />
          ) : (
            <Copy className="size-3" strokeWidth={1.6} />
          )}
          <span>{copied ? t(UI_COPY.copied, locale) : t(UI_COPY.copy, locale)}</span>
        </button>
      </div>
      <pre
        style={{ maxHeight }}
        className="m-0 overflow-auto p-3.5 font-ws-mono text-[12px] leading-[1.65] text-ws-ink tabular-nums"
      >
        <code>
          {lines.map((line, i) => (
            <div key={i} className="min-h-[1.65em]">
              {highlightLine(line, lang)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
