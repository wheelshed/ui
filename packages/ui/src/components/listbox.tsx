"use client";

import { ListboxPreview as ListboxPrimitive } from "@base-ui/react/listbox";
import { Check } from "lucide-react";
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
        "ws-focus flex max-h-64 flex-col gap-0.5 overflow-y-auto overscroll-contain rounded-ws-md border border-ws-rule bg-ws-surface-raised p-1 shadow-ws-control",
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
      className={cn("px-2.5 py-1.5 font-ws-sans text-xs font-medium text-ws-label", className)}
      {...props}
    />
  );
}

export function ListboxItem({ className, children, ...props }: ListboxPrimitive.Item.Props) {
  return (
    <ListboxPrimitive.Item
      data-slot="listbox-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <ListboxPrimitive.ItemIndicator className="inline-flex items-center justify-center text-ws-ink">
          <Check className="size-3.5" strokeWidth={2.2} />
        </ListboxPrimitive.ItemIndicator>
      </span>
      <span className="flex-1 truncate">{children}</span>
    </ListboxPrimitive.Item>
  );
}
