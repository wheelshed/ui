"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../lib/cn";

export interface CheckboxProps extends CheckboxPrimitive.Root.Props {}

export function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "ws-focus relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-ws-control-line bg-ws-surface-raised text-ws-bg shadow-ws-control",
        "after:absolute after:-inset-1 after:content-[''] transition-[scale,border-color,background-color] duration-140 ease-[var(--ws-ease-out)] motion-safe:active:scale-95",
        "hover:border-ws-ink data-checked:border-ws-ink data-checked:bg-ws-ink data-indeterminate:border-ws-ink data-indeterminate:bg-ws-ink",
        "data-disabled:pointer-events-none data-disabled:opacity-50 data-invalid:border-ws-danger forced-colors:data-checked:bg-[Highlight]",
        className,
      )}
      {...props}
    >
      {children ?? (
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="flex items-center justify-center text-current"
          render={(indicatorProps, state) => (
            <span {...indicatorProps}>
              {state.indeterminate ? (
                <Minus className="size-3.5" strokeWidth={2.4} />
              ) : (
                <Check className="size-3.5" strokeWidth={2.4} />
              )}
            </span>
          )}
        />
      )}
    </CheckboxPrimitive.Root>
  );
}
