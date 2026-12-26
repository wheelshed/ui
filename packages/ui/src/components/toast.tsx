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
          "fixed right-4 bottom-4 z-50 flex w-[min(360px,calc(100vw-32px))] flex-col gap-2 outline-none",
          className,
        )}
        {...props}
      />
    </ToastPrimitive.Portal>
  );
}

export function ToastList() {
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
              className="mt-[5px]"
            />
            <div className="min-w-0 flex-1">
              {toast.title ? <ToastTitle>{toast.title}</ToastTitle> : null}
              {toast.description ? <ToastDescription>{toast.description}</ToastDescription> : null}
            </div>
            <ToastClose />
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
        "relative rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-3 text-ws-ink shadow-[var(--ws-shadow-popup)] select-none",
        "transition-[transform,opacity] duration-220 ease-[var(--ws-ease-out)]",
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
      className={cn(
        "m-0 font-ws-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ws-ink",
        className,
      )}
      {...props}
    />
  );
}

export function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("mt-1 mb-0 text-[12.5px] leading-snug text-ws-muted", className)}
      {...props}
    />
  );
}

export function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn(
        "mt-2 inline-flex h-[24px] cursor-pointer items-center rounded-ws-sm border border-ws-rule-tick bg-ws-bg px-2 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-ink outline-none hover:border-ws-accent focus-visible:border-ws-accent",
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
        "inline-flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-ws-sm text-ws-muted outline-none hover:text-ws-ink focus-visible:text-ws-accent",
        className,
      )}
      {...props}
    >
      <X className="size-3" strokeWidth={1.8} />
    </ToastPrimitive.Close>
  );
}
