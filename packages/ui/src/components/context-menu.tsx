import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";

export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
export const ContextMenuSubmenuRoot = ContextMenuPrimitive.SubmenuRoot;

export function ContextMenuPopup({
  className,
  children,
  ...props
}: ContextMenuPrimitive.Popup.Props) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="z-50 outline-none">
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-popup"
          className={cn(
            "min-w-[180px] origin-[var(--transform-origin)] rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-1 text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-[transform,opacity] duration-140 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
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
        "px-2 py-1.5 font-ws-mono text-[10px] uppercase tracking-[0.1em] text-ws-label select-none",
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
        "flex cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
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
        "flex cursor-pointer items-center gap-2 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 items-center justify-center">
        <ContextMenuPrimitive.CheckboxItemIndicator className="size-[5px] rounded-full bg-ws-accent" />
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
        "flex cursor-pointer items-center gap-2 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 items-center justify-center">
        <ContextMenuPrimitive.RadioItemIndicator className="size-[5px] rounded-full bg-ws-accent" />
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
        "flex cursor-pointer items-center justify-between gap-3 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronRight className="size-3 text-ws-muted" strokeWidth={1.8} />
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
      className={cn("my-1 h-px bg-ws-rule", className)}
      {...props}
    />
  );
}
