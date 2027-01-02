"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const toggleVariants = cva(
  [
    "ws-focus group/toggle inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-ws-sm border border-ws-control-line bg-ws-surface-raised font-ws-sans text-sm font-medium text-ws-muted select-none",
    "transition-[background-color,color,border-color,scale] duration-140 ease-[var(--ws-ease-out)] hover:border-ws-rule-strong hover:bg-ws-surface hover:text-ws-ink data-pressed:text-ws-ink data-disabled:pointer-events-none data-disabled:opacity-50 motion-safe:active:scale-[0.98]",
  ],
  {
    variants: {
      variant: {
        hardware:
          "shadow-ws-control data-pressed:border-ws-rule-strong data-pressed:bg-ws-surface data-pressed:shadow-none",
        surface: "data-pressed:border-ws-ink data-pressed:bg-ws-ink data-pressed:text-ws-bg",
      },
      size: {
        sm: "h-8 gap-1.5 px-2.5 text-[13px]",
        md: "h-9 px-3",
        lg: "h-10 px-4 text-[15px]",
      },
    },
    defaultVariants: { variant: "hardware", size: "md" },
  },
);

export interface ToggleProps extends TogglePrimitive.Props, VariantProps<typeof toggleVariants> {
  indicator?: boolean;
}

export function Toggle({
  className,
  variant = "hardware",
  size,
  indicator,
  children,
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    >
      {(indicator ?? variant === "hardware") && (
        <span
          aria-hidden="true"
          data-slot="status-dot"
          className="size-1.5 shrink-0 rounded-full bg-ws-muted/35 transition-colors group-data-pressed/toggle:bg-ws-accent"
        />
      )}
      {children}
    </TogglePrimitive>
  );
}

export { toggleVariants };
