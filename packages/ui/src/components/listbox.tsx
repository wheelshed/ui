"use client";

import { ListboxPreview as ListboxPrimitive } from "@base-ui/react/listbox";
import { cn } from "../lib/cn";

export const Listbox = ListboxPrimitive.Root;
export const ListboxGroup = ListboxPrimitive.Group;

export function ListboxLabel({ className, ...props }: ListboxPrimitive.Label.Props) {
  return (
    <ListboxPrimitive.Label
      data-slot="listbox-label"
      className={cn("mb-1.5 block font-ws-sans text-xs font-medium text-ws-muted", className)}
      {...props}
    />
  );
}

export function ListboxList({ className, ...props }: ListboxPrimitive.List.Props) {
  return (
    <ListboxPrimitive.List
      data-slot="listbox-list"
      className={cn(
        "ws-focus flex max-h-64 flex-col gap-0.5 overflow-y-auto overscroll-contain rounded-ws-md border border-ws-rule-tick bg-ws-surface-raised p-1",
        className,
      )}
      {...props}
    />
  );
}

export function ListboxGroupLabel({ className, ...props }: ListboxPrimitive.GroupLabel.Props) {
  return (
    <ListboxPrimitive.GroupLabel
      data-slot="listbox-group-label"
      className={cn("px-2 py-1 font-ws-sans text-xs font-medium text-ws-muted", className)}
      {...props}
    />
  );
}

export function ListboxItem({ className, children, ...props }: ListboxPrimitive.Item.Props) {
  return (
    <ListboxPrimitive.Item
      data-slot="listbox-item"
      className={cn(
        "flex cursor-pointer items-center gap-2 min-h-8 rounded-ws-sm px-2 py-1.5 text-sm text-ws-ink select-none outline-none",
        "ws-option data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 shrink-0 items-center justify-center">
        <ListboxPrimitive.ItemIndicator className="size-1.5 rounded-full bg-ws-focus" />
      </span>
      <span className="flex-1 truncate">{children}</span>
    </ListboxPrimitive.Item>
  );
}
