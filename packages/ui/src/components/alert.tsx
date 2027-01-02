import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export interface AlertProps extends ComponentProps<"div"> {
  variant?: "default" | "danger" | "success" | "warning";
}

export function Alert({ variant = "default", className, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      role={variant === "danger" ? "alert" : "status"}
      className={cn(
        "grid w-full min-w-0 grid-cols-[0_minmax(0,1fr)] gap-y-1 rounded-ws-md border px-4 py-3.5 text-sm has-[>svg]:grid-cols-[1rem_minmax(0,1fr)] has-[>svg]:gap-x-2.5 [&>svg]:row-span-2 [&>svg]:mt-0.5 [&>svg]:size-4",
        {
          default: "border-ws-rule bg-ws-surface-raised text-ws-ink shadow-ws-control",
          danger: "border-ws-danger/25 bg-ws-danger-subtle text-ws-danger",
          success: "border-ws-success/25 bg-ws-success/[0.06] text-ws-success",
          warning: "border-ws-warning/25 bg-ws-warning/[0.06] text-ws-warning",
        }[variant],
        className,
      )}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 font-semibold", className)}
      {...props}
    />
  );
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-pretty text-ws-muted [&_a]:underline [&_a]:underline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
