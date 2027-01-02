"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "../lib/cn";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export interface TooltipPopupProps extends TooltipPrimitive.Popup.Props {
  side?: TooltipPrimitive.Positioner.Props["side"];
  align?: TooltipPrimitive.Positioner.Props["align"];
  positionerProps?: TooltipPrimitive.Positioner.Props;
  sideOffset?: number;
}

export function TooltipPopup({
  className,
  positionerProps,
  side = "top",
  align = "center",
  sideOffset = 6,
  children,
  ...props
}: TooltipPopupProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-popup"
          className={cn(
            "ws-popup max-w-[min(20rem,var(--available-width))] rounded-[6px] border-transparent bg-ws-ink px-2.5 py-1 text-xs font-medium leading-snug text-ws-bg",
            "duration-125 data-[ending-style]:duration-100 data-[instant]:duration-0",
            className,
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}
