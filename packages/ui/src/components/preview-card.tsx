"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";
import { cn } from "../lib/cn";

export const PreviewCard = PreviewCardPrimitive.Root;
export const PreviewCardTrigger = PreviewCardPrimitive.Trigger;

export interface PreviewCardPopupProps extends PreviewCardPrimitive.Popup.Props {
  side?: PreviewCardPrimitive.Positioner.Props["side"];
  align?: PreviewCardPrimitive.Positioner.Props["align"];
  positionerProps?: PreviewCardPrimitive.Positioner.Props;
  sideOffset?: number;
}

export function PreviewCardPopup({
  className,
  positionerProps,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  children,
  ...props
}: PreviewCardPopupProps) {
  return (
    <PreviewCardPrimitive.Portal>
      <PreviewCardPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <PreviewCardPrimitive.Popup
          data-slot="preview-card-popup"
          className={cn("ws-popup w-72 p-4 text-sm", className)}
          {...props}
        >
          {children}
        </PreviewCardPrimitive.Popup>
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  );
}
