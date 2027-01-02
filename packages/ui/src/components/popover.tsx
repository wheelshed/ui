"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;
export const PopoverPortal = PopoverPrimitive.Portal;

export interface PopoverPopupProps extends PopoverPrimitive.Popup.Props {
  side?: PopoverPrimitive.Positioner.Props["side"];
  align?: PopoverPrimitive.Positioner.Props["align"];
  positionerProps?: PopoverPrimitive.Positioner.Props;
  sideOffset?: number;
}

export function PopoverPopup({
  className,
  positionerProps,
  side = "bottom",
  align = "center",
  sideOffset = 6,
  children,
  ...props
}: PopoverPopupProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-popup"
          className={cn(
            "ws-popup max-w-[min(22rem,var(--available-width))] p-4 text-sm",
            className,
          )}
          {...props}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("m-0 font-ws-sans text-sm font-semibold text-ws-ink", className)}
      {...props}
    />
  );
}

export function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("mt-1 mb-0 text-[13px] leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}
