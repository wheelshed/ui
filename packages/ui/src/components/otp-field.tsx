import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { cn } from "../lib/cn";

export function OTPField({ className, ...props }: OTPFieldPrimitive.Root.Props) {
  return (
    <OTPFieldPrimitive.Root
      data-slot="otp-field"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  );
}

export function OTPFieldInput({ className, ...props }: OTPFieldPrimitive.Input.Props) {
  return (
    <OTPFieldPrimitive.Input
      data-slot="otp-field-input"
      className={cn(
        "h-[34px] w-[32px] rounded-ws-sm border border-ws-rule-tick bg-ws-bg text-center",
        "font-ws-mono text-[13px] font-medium text-ws-ink tabular-nums outline-none",
        "transition-[border-color,background-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-rule-strong focus-visible:border-ws-accent focus-visible:border-b-2",
        "data-[invalid]:border-ws-danger disabled:pointer-events-none disabled:opacity-45",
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
      className={cn("mx-0.5 h-px w-2 bg-ws-rule-strong", className)}
      {...props}
    />
  );
}
