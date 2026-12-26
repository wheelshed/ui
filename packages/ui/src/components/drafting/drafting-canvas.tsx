import type * as React from "react";
import { cn } from "../../lib/cn";

export interface DraftingCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to show the 24px vellum/obsidian dot matrix */
  dots?: boolean;
}

export function DraftingCanvas({
  className,
  dots = true,
  children,
  ...props
}: DraftingCanvasProps) {
  return (
    <div
      data-slot="drafting-canvas"
      className={cn(
        "ws-root relative text-ws-ink transition-colors duration-200",
        dots ? "ws-dot-grid" : "bg-ws-bg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
