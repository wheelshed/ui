"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type * as React from "react";
import { cn } from "../lib/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export function DialogBackdrop({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-ws-backdrop backdrop-blur-[2px] transition-opacity duration-180 ease-[var(--ws-ease-out)] data-[ending-style]:duration-130",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export interface DialogPopupProps extends DialogPrimitive.Popup.Props {
  /** Show top-right close button (defaults true) */
  showClose?: boolean;
  closeLabel?: string;
}

export function DialogPopup({
  className,
  showClose = true,
  closeLabel = "Close dialog",
  children,
  ...props
}: DialogPopupProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogBackdrop />
      <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain p-4">
        <DialogPrimitive.Popup
          data-slot="dialog-popup"
          className={cn(
            "relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain origin-center rounded-ws-md border border-ws-rule bg-ws-surface-raised p-6 text-ws-ink shadow-ws-modal outline-none",
            "transition-[scale,opacity] duration-200 ease-[var(--ws-ease-out)] data-[ending-style]:duration-140",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
          {showClose ? (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              className="ws-focus absolute top-3.5 end-3.5 inline-flex size-8 cursor-pointer items-center justify-center rounded-ws-sm text-ws-muted transition-colors hover:bg-ws-surface hover:text-ws-ink"
            >
              <X className="size-4" strokeWidth={1.75} />
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("mb-5 flex flex-col gap-1 pe-7", className)}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("m-0 font-ws-sans text-base font-semibold text-ws-ink", className)}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("m-0 text-sm leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: React.ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-ws-rule pt-4",
        className,
      )}
      {...props}
    />
  );
}
