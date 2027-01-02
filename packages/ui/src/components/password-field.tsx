"use client";

import { PasswordFieldPreview as PasswordFieldPrimitive } from "@base-ui/react/password-field";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "../lib/cn";

export const PasswordField = PasswordFieldPrimitive.Root;

export function PasswordFieldGroup({ className, ...props }: PasswordFieldPrimitive.Group.Props) {
  return (
    <PasswordFieldPrimitive.Group
      data-slot="password-field-group"
      className={cn("ws-control flex h-9 min-w-0 w-full items-center", className)}
      {...props}
    />
  );
}

export function PasswordFieldInput({ className, ...props }: PasswordFieldPrimitive.Input.Props) {
  return (
    <PasswordFieldPrimitive.Input
      data-slot="password-field-input"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-3 text-base text-ws-ink outline-none placeholder:text-ws-label sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function PasswordFieldToggle({
  className,
  children,
  ...props
}: PasswordFieldPrimitive.Toggle.Props) {
  return (
    <PasswordFieldPrimitive.Toggle
      aria-label="Show password"
      data-slot="password-field-toggle"
      className={cn(
        "ws-focus me-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-ws-muted transition-colors hover:bg-ws-surface hover:text-ws-ink focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    >
      {children ?? (
        <PasswordFieldPrimitive.ToggleIndicator
          render={(indicatorProps, state) => (
            <span {...indicatorProps} className="inline-flex items-center justify-center">
              {state.revealed ? (
                <EyeOff className="size-3.5" strokeWidth={1.75} />
              ) : (
                <Eye className="size-3.5" strokeWidth={1.75} />
              )}
            </span>
          )}
        />
      )}
    </PasswordFieldPrimitive.Toggle>
  );
}
