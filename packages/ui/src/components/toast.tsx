"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { X } from "lucide-react";
import { cn } from "../lib/cn";
import { StatusDot } from "./drafting/status-dot";

export const ToastProvider = ToastPrimitive.Provider;
export const useToastManager = ToastPrimitive.useToastManager;
export const createToastManager = ToastPrimitive.createToastManager;

export function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className={cn(
          "fixed right-4 bottom-4 z-50 flex w-[min(360px,calc(100vw-32px))] max-h-[calc(100dvh-2rem)] flex-col-reverse gap-2 ws-focus",
          className,
        )}
        {...props}
      />
    </ToastPrimitive.Portal>
  );
}

export function ToastList({ closeLabel }: { closeLabel?: string } = {}) {
  const { toasts } = ToastPrimitive.useToastManager();

  return (
    <>
      {toasts.map((toast) => (
        <ToastRoot key={toast.id} toast={toast}>
          <ToastPrimitive.Content className="flex items-start gap-2.5">
            <StatusDot
              status={
                toast.type === "error" ? "danger" : toast.type === "success" ? "success" : "active"
              }
              className="mt-[6px]"
            />
            <div className="min-w-0 flex-1 wrap-anywhere">
              {toast.title ? <ToastTitle>{toast.title}</ToastTitle> : null}
              {toast.description ? <ToastDescription>{toast.description}</ToastDescription> : null}
              {toast.actionProps && <ToastAction />}
            </div>
            <ToastClose aria-label={closeLabel ?? "Dismiss notification"} />
          </ToastPrimitive.Content>
        </ToastRoot>
      ))}
    </>
  );
}

export function ToastRoot({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "relative rounded-ws-md border border-ws-rule bg-ws-surface-raised p-3.5 text-ws-ink shadow-ws-popup select-none",
        "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) transition-[translate,opacity] data-swiping:duration-0 duration-220 ease-[var(--ws-ease-out)]",
        "data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0",
        "data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("m-0 font-ws-sans text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}

export function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("mt-1 mb-0 text-[13px] leading-snug text-ws-muted", className)}
      {...props}
    />
  );
}

export function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn(
        "ws-focus mt-2.5 inline-flex h-7 cursor-pointer items-center rounded-[6px] border border-ws-control-line bg-ws-surface-raised px-2.5 font-ws-sans text-xs font-medium text-ws-ink shadow-ws-control transition-colors hover:border-ws-rule-strong hover:bg-ws-surface",
        className,
      )}
      {...props}
    />
  );
}

export function ToastClose({ className, ...props }: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      aria-label="Dismiss notification"
      data-slot="toast-close"
      className={cn(
        "ws-focus inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-ws-muted transition-colors hover:bg-ws-surface hover:text-ws-ink",
        className,
      )}
      {...props}
    >
      <X className="size-3.5" strokeWidth={1.75} />
    </ToastPrimitive.Close>
  );
}
