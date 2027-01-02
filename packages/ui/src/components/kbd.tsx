import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center gap-0.5 rounded-[5px] border border-ws-rule-tick bg-ws-surface-raised px-1.5 font-ws-mono text-[11px] font-medium text-ws-muted tabular-nums shadow-[0_1px_0_var(--ws-rule)] select-none [&_svg]:size-3",
        className,
      )}
      {...props}
    />
  );
}
