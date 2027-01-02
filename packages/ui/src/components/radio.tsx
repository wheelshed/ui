"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cn } from "../lib/cn";

export interface RadioProps extends RadioPrimitive.Root.Props {}

export function Radio({ className, children, ...props }: RadioProps) {
  return (
    <RadioPrimitive.Root
      data-slot="radio"
      className={cn(
        "ws-focus relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ws-control-line bg-ws-surface-raised shadow-ws-control",
        "after:absolute after:-inset-1 after:content-[''] transition-[scale,border-color,background-color] duration-140 ease-[var(--ws-ease-out)] motion-safe:active:scale-95",
        "hover:border-ws-ink data-checked:border-ws-ink data-checked:bg-ws-ink",
        "data-invalid:border-ws-danger data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <RadioPrimitive.Indicator
          data-slot="radio-indicator"
          className="size-1.5 rounded-full bg-ws-bg forced-colors:bg-[Highlight]"
        />
      )}
    </RadioPrimitive.Root>
  );
}
