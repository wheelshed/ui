"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { ChevronsUpDown } from "lucide-react";
import { cn } from "../lib/cn";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export function SelectLabel({ className, ...props }: SelectPrimitive.Label.Props) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("mb-1.5 block text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}

export function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "ws-control inline-flex h-8 w-fit min-w-[min(10rem,100%)] max-w-full cursor-pointer items-center justify-between gap-2 px-2.5 text-start text-sm data-placeholder:text-ws-label",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <SelectPrimitive.Icon className="inline-flex shrink-0 text-ws-muted">
        <ChevronsUpDown className="size-4" strokeWidth={1.75} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export interface SelectPopupProps extends SelectPrimitive.Popup.Props {
  positionerProps?: SelectPrimitive.Positioner.Props;
  sideOffset?: number;
  side?: SelectPrimitive.Positioner.Props["side"];
  align?: SelectPrimitive.Positioner.Props["align"];
  alignItemWithTrigger?: boolean;
}

export function SelectPopup({
  className,
  positionerProps,
  sideOffset = 5,
  side = "bottom",
  align = "start",
  alignItemWithTrigger = false,
  children,
  ...props
}: SelectPopupProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        side={side}
        align={align}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <SelectPrimitive.Popup
          data-slot="select-popup"
          className={cn("ws-popup min-w-(--anchor-width) p-1", className)}
          {...props}
        >
          <SelectPrimitive.List className="max-h-[min(20rem,calc(var(--available-height)-10px))] overscroll-contain overflow-y-auto">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex cursor-pointer items-center gap-2 min-h-8 rounded-ws-sm px-2 py-1.5 text-sm text-ws-ink select-none outline-none",
        "ws-option data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 shrink-0 items-center justify-center">
        <SelectPrimitive.ItemIndicator className="size-1.5 rounded-full bg-ws-focus" />
      </span>
      <SelectPrimitive.ItemText className="flex-1 truncate">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export function SelectGroupLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-group-label"
      className={cn("px-2 py-1.5 font-ws-sans text-xs font-medium text-ws-muted", className)}
      {...props}
    />
  );
}

export function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("my-1 h-px bg-ws-rule", className)}
      {...props}
    />
  );
}
