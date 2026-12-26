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
        "fixed inset-0 z-50 bg-ws-backdrop transition-opacity duration-220 ease-[var(--ws-ease-out)]",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export interface DrawerPopupProps extends DrawerPrimitive.Popup.Props {
  side?: "right" | "bottom" | "left";
}

export function DrawerPopup({ className, side = "right", children, ...props }: DrawerPopupProps) {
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
            "relative flex flex-col bg-ws-surface-raised text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-transform duration-260 ease-[cubic-bezier(0.32,0.72,0,1)]",
            side === "right" &&
              "h-full w-full max-w-[380px] border-l border-ws-rule-strong p-5 data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
            side === "left" &&
              "h-full w-full max-w-[380px] border-r border-ws-rule-strong p-5 data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
            side === "bottom" &&
              "w-full max-w-[560px] rounded-t-ws-md border-x border-t border-ws-rule-strong p-5 data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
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
          <DrawerPrimitive.Content className="flex min-h-0 flex-1 flex-col">
            {children}
          </DrawerPrimitive.Content>
          <DrawerPrimitive.Close
            aria-label="Close drawer"
            className="absolute top-3.5 right-3.5 inline-flex size-[26px] cursor-pointer items-center justify-center rounded-ws-sm border border-transparent text-ws-muted outline-none transition-[border-color,color] duration-140 hover:border-ws-rule-tick hover:text-ws-ink focus-visible:border-ws-accent"
          >
            <X className="size-3.5" strokeWidth={1.6} />
          </DrawerPrimitive.Close>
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
        "m-0 font-ws-sans text-[16px] font-semibold tracking-[-0.02em] text-ws-ink",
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
      className={cn("mt-1 mb-0 text-[13px] leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}
