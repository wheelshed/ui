import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type * as React from "react";
import { cn } from "../lib/cn";

export interface SeparatorProps extends SeparatorPrimitive.Props {
  /** Optional centered uppercase mono label for drafting section breaks */
  label?: React.ReactNode;
}

export function Separator({
  className,
  orientation = "horizontal",
  label,
  ...props
}: SeparatorProps) {
  if (label && orientation === "horizontal") {
    return (
      <div
        data-slot="separator-labeled"
        className={cn("flex w-full items-center gap-3", className)}
      >
        <SeparatorPrimitive
          orientation="horizontal"
          className="h-px flex-1 bg-ws-rule"
          {...props}
        />
        <span className="font-ws-mono text-[10px] uppercase tracking-[0.1em] text-ws-label select-none">
          {label}
        </span>
        <SeparatorPrimitive
          orientation="horizontal"
          className="h-px flex-1 bg-ws-rule"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-ws-rule",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}
