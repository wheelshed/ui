"use client";

import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { cn } from "../lib/cn";

export function OTPField({ className, ...props }: OTPFieldPrimitive.Root.Props) {
  return (
    <OTPFieldPrimitive.Root
      data-slot="otp-field"
      className={cn("inline-flex min-w-0 max-w-full items-center gap-1.5 sm:gap-2", className)}
      {...props}
    />
  );
}

export function OTPFieldInput({ className, ...props }: OTPFieldPrimitive.Input.Props) {
  return (
    <OTPFieldPrimitive.Input
      data-slot="otp-field-input"
      className={cn(
        "ws-control h-10 w-10 min-w-0 text-center font-ws-mono text-base font-medium tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export function OTPFieldSeparator({ className, ...props }: OTPFieldPrimitive.Separator.Props) {
  return (
    <OTPFieldPrimitive.Separator
      data-slot="otp-field-separator"
      className={cn("mx-0.5 h-px w-2.5 shrink-0 bg-ws-rule-strong", className)}
      {...props}
    />
  );
}
