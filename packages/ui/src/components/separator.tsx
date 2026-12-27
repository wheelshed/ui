"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type * as React from "react";
import { cn } from "../lib/cn";

export interface SeparatorProps extends SeparatorPrimitive.Props {
  /** Optional label for horizontal section breaks */
  label?: React.ReactNode;
}

export function Separator({
  className,
  orientation = "horizontal",
  label,
  ...props
}: SeparatorProps) {
  if (label != null && orientation === "horizontal") {
    return (
      <div data-slot="separator-labeled" className="flex w-full items-center gap-3">
        <SeparatorPrimitive
          orientation="horizontal"
          className={cn("h-px flex-1 bg-ws-rule", className)}
          {...props}
        />
        <span className="font-ws-sans text-sm font-medium text-ws-ink select-none">{label}</span>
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
