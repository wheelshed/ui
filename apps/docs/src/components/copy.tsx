import { Button } from "@wheelshed/ui/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@wheelshed/ui/tooltip";
import { Check, Copy, CopyX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "../docs/i18n";

export function CopyButton({
  text,
  locale,
  label,
  showLabel = false,
  compactLabel,
  className,
}: {
  text: string;
  locale: Locale;
  label?: string;
  showLabel?: boolean;
  compactLabel?: string;
  className?: string;
}) {
  const zh = locale === "zh";
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [open, setOpen] = useState(false);
  const timer = useRef<number>(undefined);
  const name = label ?? (zh ? "复制代码" : "Copy code");
  const message =
    state === "copied"
      ? zh
        ? "已复制"
        : "Copied"
      : state === "failed"
        ? zh
          ? "复制失败，请手动选择文本"
          : "Copy failed. Select the text manually."
        : name;
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text.trimEnd());
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };
  const Icon = state === "copied" ? Check : state === "failed" ? CopyX : Copy;
  return (
    <Tooltip open={open || state === "failed"} onOpenChange={setOpen}>
      <TooltipTrigger
        render={
          <Button
            variant={showLabel ? "default" : "ghost"}
            size={showLabel ? "sm" : "icon-sm"}
            className={className}
            onClick={copy}
            aria-label={message}
          />
        }
      >
        <Icon
          className={
            state === "copied"
              ? "size-3.5 text-ws-success"
              : state === "failed"
                ? "size-3.5 text-ws-danger"
                : "size-3.5"
          }
        />
        {showLabel && (
          <span className={compactLabel ? "action-label" : undefined}>
            {state === "copied" ? message : name}
          </span>
        )}
        {compactLabel && (
          <span className="action-compact">{state === "copied" ? message : compactLabel}</span>
        )}
        <span className="sr-only" role="status">
          {state !== "idle" && message}
        </span>
      </TooltipTrigger>
      <TooltipPopup>{message}</TooltipPopup>
    </Tooltip>
  );
}
