import { PasswordFieldPreview as PasswordFieldPrimitive } from "@base-ui/react/password-field";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "../lib/cn";

export const PasswordField = PasswordFieldPrimitive.Root;

export function PasswordFieldGroup({ className, ...props }: PasswordFieldPrimitive.Group.Props) {
  return (
    <PasswordFieldPrimitive.Group
      data-slot="password-field-group"
      className={cn(
        "flex h-[30px] w-full items-center rounded-ws-sm border border-ws-rule-tick bg-ws-bg",
        "transition-[border-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-rule-strong focus-within:border-ws-accent",
        "data-[invalid]:border-ws-danger data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        className,
      )}
      {...props}
    />
  );
}

export function PasswordFieldInput({ className, ...props }: PasswordFieldPrimitive.Input.Props) {
  return (
    <PasswordFieldPrimitive.Input
      data-slot="password-field-input"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-2.5 font-ws-mono text-[12px] text-ws-ink outline-none",
        "placeholder:font-ws-mono placeholder:text-[11px] placeholder:tracking-[0.04em] placeholder:text-ws-label",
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
      data-slot="password-field-toggle"
      className={cn(
        "inline-flex h-full w-[30px] shrink-0 cursor-pointer items-center justify-center border-l border-ws-rule text-ws-muted",
        "outline-none transition-[color,background-color] duration-150",
        "hover:bg-ws-surface hover:text-ws-ink focus-visible:text-ws-accent",
        className,
      )}
      {...props}
    >
      {children ?? (
        <PasswordFieldPrimitive.ToggleIndicator
          render={(indicatorProps, state) => (
            <span {...indicatorProps} className="inline-flex items-center justify-center">
              {state.revealed ? (
                <EyeOff className="size-3.5" strokeWidth={1.6} />
              ) : (
                <Eye className="size-3.5" strokeWidth={1.6} />
              )}
            </span>
          )}
        />
      )}
    </PasswordFieldPrimitive.Toggle>
  );
}
