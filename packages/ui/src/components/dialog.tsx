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
        "fixed inset-0 z-50 bg-ws-backdrop transition-opacity duration-180 ease-[var(--ws-ease-out)]",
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
}

export function DialogPopup({ className, showClose = true, children, ...props }: DialogPopupProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogBackdrop />
      <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <DialogPrimitive.Popup
          data-slot="dialog-popup"
          className={cn(
            "relative w-full max-w-[440px] origin-center rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-5 text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-[transform,opacity] duration-180 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
          {showClose ? (
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="absolute top-3.5 right-3.5 inline-flex size-[26px] cursor-pointer items-center justify-center rounded-ws-sm border border-transparent text-ws-muted outline-none transition-[border-color,color,transform] duration-140 hover:border-ws-rule-tick hover:text-ws-ink focus-visible:border-ws-accent active:scale-[0.95]"
            >
              <X className="size-3.5" strokeWidth={1.6} />
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("mb-3 flex flex-col gap-1 pr-7", className)}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "m-0 font-ws-sans text-[16px] font-semibold tracking-[-0.02em] text-ws-ink",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("m-0 text-[13px] leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "mt-5 flex items-center justify-end gap-2 border-t border-ws-rule pt-4",
        className,
      )}
      {...props}
    />
  );
}
