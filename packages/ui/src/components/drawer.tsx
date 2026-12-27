"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import { cn } from "../lib/cn";

export const Drawer = DrawerPrimitive.Root;
export const DrawerTrigger = DrawerPrimitive.Trigger;
export const DrawerPortal = DrawerPrimitive.Portal;
export const DrawerClose = DrawerPrimitive.Close;
export const DrawerProvider = DrawerPrimitive.Provider;
export const DrawerSwipeArea = DrawerPrimitive.SwipeArea;

export function DrawerBackdrop({ className, ...props }: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-ws-backdrop opacity-[calc(1-var(--drawer-swipe-progress,0))] data-swiping:duration-0 transition-opacity duration-220 ease-[var(--ws-ease-out)]",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export interface DrawerPopupProps extends DrawerPrimitive.Popup.Props {
  side?: "right" | "bottom" | "left";
  closeLabel?: string;
  showClose?: boolean;
}

export function DrawerPopup({
  className,
  side = "right",
  closeLabel = "Close drawer",
  showClose = true,
  children,
  ...props
}: DrawerPopupProps) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerBackdrop />
      <DrawerPrimitive.Viewport
        className={cn(
          "fixed inset-0 z-50 flex",
          side === "right" && "justify-end",
          side === "left" && "justify-start",
          side === "bottom" && "items-end justify-center",
        )}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-side={side}
          className={cn(
            "relative flex max-h-dvh flex-col overflow-y-auto overscroll-contain bg-ws-surface-raised text-ws-ink shadow-ws-popup outline-none",
            "transition-transform duration-260 data-swiping:duration-0 data-swiping:select-none ease-[cubic-bezier(0.32,0.72,0,1)]",
            side === "right" &&
              "h-full w-full max-w-[min(24rem,calc(100vw-2.5rem))] translate-x-(--drawer-swipe-movement-x) border-l border-ws-rule-strong p-5 data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
            side === "left" &&
              "h-full w-full max-w-[min(24rem,calc(100vw-2.5rem))] translate-x-(--drawer-swipe-movement-x) border-r border-ws-rule-strong p-5 data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
            side === "bottom" &&
              "w-full max-w-[560px] translate-y-(--drawer-swipe-movement-y) rounded-t-ws-md border-x border-t border-ws-rule-strong p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
            className,
          )}
          {...props}
        >
          {side === "bottom" ? (
            <span
              aria-hidden="true"
              className="mx-auto mb-4 h-[2px] w-10 rounded-full bg-ws-rule-strong"
            />
          ) : null}
          <DrawerPrimitive.Content className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
            {children}
          </DrawerPrimitive.Content>
          {showClose && (
            <DrawerPrimitive.Close
              aria-label={closeLabel}
              className="ws-focus absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-ws-sm text-ws-muted hover:bg-ws-surface hover:text-ws-ink"
            >
              <X className="size-3.5" strokeWidth={1.6} />
            </DrawerPrimitive.Close>
          )}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

export function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "m-0 pe-8 font-ws-sans text-lg font-semibold tracking-[-0.02em] text-ws-ink",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("mt-1 mb-0 text-sm leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}
