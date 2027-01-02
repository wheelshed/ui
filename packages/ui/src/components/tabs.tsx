"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";

export function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn(
        "flex w-full min-w-0 flex-col data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

export function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "relative flex min-w-0 items-center gap-1 border-ws-rule data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:border-b data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:border-e",
        className,
      )}
      {...props}
    >
      {children}
      <TabsIndicator />
    </TabsPrimitive.List>
  );
}

export function TabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn(
        "ws-focus relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center px-3 text-sm font-medium text-ws-muted select-none focus-visible:-outline-offset-2",
        "transition-colors duration-140 hover:text-ws-ink data-active:text-ws-ink data-disabled:pointer-events-none data-disabled:opacity-50 data-[orientation=vertical]:justify-start",
        className,
      )}
      {...props}
    />
  );
}

export function TabsIndicator({ className, ...props }: TabsPrimitive.Indicator.Props) {
  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      className={cn(
        "pointer-events-none absolute bg-ws-ink transition-[translate,width,height] duration-180 ease-[var(--ws-ease-out)]",
        "data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:left-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-tab-width) data-[orientation=horizontal]:translate-x-(--active-tab-left)",
        "data-[orientation=vertical]:-end-px data-[orientation=vertical]:top-0 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:translate-y-(--active-tab-top)",
        className,
      )}
      {...props}
    />
  );
}

export function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      className={cn(
        "ws-focus min-w-0 flex-1 pt-4 text-sm data-[orientation=vertical]:pt-1.5",
        className,
      )}
      {...props}
    />
  );
}
