"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;
export const MenuPortal = MenuPrimitive.Portal;
export const MenuGroup = MenuPrimitive.Group;
export const MenuRadioGroup = MenuPrimitive.RadioGroup;
export const MenuSubmenuRoot = MenuPrimitive.SubmenuRoot;

export interface MenuPopupProps extends MenuPrimitive.Popup.Props {
  side?: MenuPrimitive.Positioner.Props["side"];
  align?: MenuPrimitive.Positioner.Props["align"];
  positionerProps?: MenuPrimitive.Positioner.Props;
  sideOffset?: number;
}

export function MenuPopup({
  className,
  positionerProps,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  children,
  ...props
}: MenuPopupProps) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <MenuPrimitive.Popup
          data-slot="menu-popup"
          className={cn("ws-popup min-w-44 p-1", className)}
          {...props}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

export function MenuGroupLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-group-label"
      className={cn(
        "px-2.5 py-1.5 font-ws-sans text-xs font-medium text-ws-label select-none",
        className,
      )}
      {...props}
    />
  );
}

export function MenuItem({ className, ...props }: MenuPrimitive.Item.Props) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function MenuLinkItem({ className, ...props }: MenuPrimitive.LinkItem.Props) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="menu-link-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink no-underline select-none outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function MenuCheckboxItem({
  className,
  children,
  ...props
}: MenuPrimitive.CheckboxItem.Props) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <MenuPrimitive.CheckboxItemIndicator className="inline-flex items-center justify-center text-ws-ink">
          <Check className="size-3.5" strokeWidth={2.2} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      <span className="flex-1">{children}</span>
    </MenuPrimitive.CheckboxItem>
  );
}

export function MenuRadioItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <MenuPrimitive.RadioItemIndicator className="inline-flex items-center justify-center">
          <span className="size-1.5 rounded-full bg-ws-accent" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      <span className="flex-1">{children}</span>
    </MenuPrimitive.RadioItem>
  );
}

export function MenuSubmenuTrigger({
  className,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[popup-open]:bg-ws-surface",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronRight className="size-3.5 text-ws-muted" strokeWidth={1.75} />
    </MenuPrimitive.SubmenuTrigger>
  );
}

export function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      className={cn("-mx-1 my-1 h-px bg-ws-rule", className)}
      {...props}
    />
  );
}
