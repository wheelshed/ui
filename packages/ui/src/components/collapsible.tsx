"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";

export function Collapsible({ className, ...props }: CollapsiblePrimitive.Root.Props) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

export function CollapsibleTrigger({
  className,
  children,
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        "group inline-flex cursor-pointer items-center gap-2 font-ws-sans text-sm font-medium text-ws-muted ws-focus",
        "transition-colors duration-150 hover:text-ws-ink focus-visible:text-ws-focus",
        className,
      )}
      {...props}
    >
      <ChevronRight
        aria-hidden="true"
        className="size-3.5 shrink-0 transition-transform duration-180 ease-[var(--ws-ease-out)] group-data-[panel-open]:rotate-90 group-data-[panel-open]:text-ws-focus"
        strokeWidth={1.8}
      />
      <span>{children}</span>
    </CollapsiblePrimitive.Trigger>
  );
}

export function CollapsiblePanel({ className, ...props }: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-panel"
      className={cn(
        "h-[var(--collapsible-panel-height)] overflow-hidden text-sm text-ws-muted",
        "transition-[height,opacity] duration-200 ease-[var(--ws-ease-out)]",
        "data-[starting-style]:h-0 data-[starting-style]:opacity-0",
        "data-[ending-style]:h-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}
