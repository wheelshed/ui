"use client";

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { cn } from "../lib/cn";

export function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1 rounded-ws-sm data-[orientation=vertical]:flex-col border border-ws-rule-tick bg-ws-bg p-1",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export function ToolbarButton({ className, ...props }: ToolbarPrimitive.Button.Props) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      className={cn(
        "inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-ws-sm border border-transparent px-2",
        "font-ws-sans text-sm font-medium text-ws-muted ws-focus",
        "transition-[scale,border-color,color,background-color] duration-140 ease-[var(--ws-ease-out)]",
        "hover:border-ws-rule hover:bg-ws-surface hover:text-ws-ink focus-visible:border-ws-accent focus-visible:text-ws-ink",
        "active:scale-[0.96] data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarLink({ className, ...props }: ToolbarPrimitive.Link.Props) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(
        "inline-flex h-7 items-center px-2 font-ws-sans text-sm font-medium text-ws-muted no-underline ws-focus",
        "transition-colors duration-150 hover:text-ws-ink focus-visible:text-ws-focus",
        className,
      )}
      {...props}
    />
  );
}

export function ToolbarSeparator({ className, ...props }: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn("mx-1 h-4 w-px bg-ws-rule", className)}
      {...props}
    />
  );
}

export const ToolbarInput = ToolbarPrimitive.Input;
