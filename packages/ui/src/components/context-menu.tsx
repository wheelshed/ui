"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";

export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
export const ContextMenuSubmenuRoot = ContextMenuPrimitive.SubmenuRoot;

export function ContextMenuPopup({
  className,
  positionerProps,
  children,
  ...props
}: ContextMenuPrimitive.Popup.Props & { positionerProps?: ContextMenuPrimitive.Positioner.Props }) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-popup"
          className={cn("ws-popup min-w-44 p-1", className)}
          {...props}
        >
          {children}
        </ContextMenuPrimitive.Popup>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuGroupLabel({
  className,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-group-label"
      className={cn(
        "px-2.5 py-1.5 font-ws-sans text-xs font-medium text-ws-label select-none",
        className,
      )}
      {...props}
    />
  );
}

export function ContextMenuItem({ className, ...props }: ContextMenuPrimitive.Item.Props) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <ContextMenuPrimitive.CheckboxItemIndicator className="inline-flex items-center justify-center text-ws-ink">
          <Check className="size-3.5" strokeWidth={2.2} />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      <span className="flex-1">{children}</span>
    </ContextMenuPrimitive.CheckboxItem>
  );
}

export function ContextMenuRadioItem({
  className,
  children,
  ...props
}: ContextMenuPrimitive.RadioItem.Props) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <ContextMenuPrimitive.RadioItemIndicator className="inline-flex items-center justify-center">
          <span className="size-1.5 rounded-full bg-ws-accent" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      <span className="flex-1">{children}</span>
    </ContextMenuPrimitive.RadioItem>
  );
}

export function ContextMenuSubmenuTrigger({
  className,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-submenu-trigger"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[popup-open]:bg-ws-surface",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronRight className="size-3.5 text-ws-muted" strokeWidth={1.75} />
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

export function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-ws-rule", className)}
      {...props}
    />
  );
}
