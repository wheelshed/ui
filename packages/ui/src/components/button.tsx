"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { isValidElement } from "react";
import { cn } from "../lib/cn";
import { StatusDot, type StatusDotProps } from "./drafting/status-dot";
import { Spinner } from "./spinner";

const buttonVariants = cva(
  [
    "ws-focus relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-ws-sm border font-ws-sans text-sm font-medium leading-none select-none",
    "transition-[scale,background-color,color,border-color,box-shadow] duration-140 ease-[var(--ws-ease-out)] motion-safe:active:scale-[0.98] active:shadow-none",
    "data-disabled:pointer-events-none data-disabled:opacity-50 data-loading:opacity-85",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "border-ws-control-line bg-ws-surface-raised text-ws-ink shadow-ws-control hover:border-ws-rule-strong hover:bg-ws-surface/60 data-popup-open:border-ws-rule-strong data-popup-open:bg-ws-surface",
        solid:
          "border-ws-ink bg-ws-ink text-ws-bg shadow-[0_1px_2px_rgb(0_0_0/14%),inset_0_1px_0_rgb(255_255_255/18%)] hover:bg-ws-ink/90 active:bg-ws-ink/85",
        ghost: "border-transparent text-ws-ink hover:bg-ws-surface data-popup-open:bg-ws-surface",
        danger:
          "border-ws-danger/35 bg-ws-surface-raised text-ws-danger shadow-ws-control hover:border-ws-danger/55 hover:bg-ws-danger-subtle",
        destructive:
          "border-ws-danger bg-ws-danger text-white shadow-[0_1px_2px_rgb(0_0_0/14%),inset_0_1px_0_rgb(255_255_255/18%)] hover:bg-ws-danger/90",
        secondary:
          "border-transparent bg-ws-surface text-ws-ink hover:bg-ws-rule data-popup-open:bg-ws-rule",
        link: "border-transparent text-ws-ink underline decoration-ws-rule-strong underline-offset-4 hover:decoration-current",
      },
      size: {
        sm: "h-8 gap-1.5 px-2.5 text-[13px]",
        md: "h-9 px-3.5",
        lg: "h-10 px-4 text-[15px]",
        "icon-sm": "size-8",
        icon: "size-9",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {
  dot?: StatusDotProps["status"];
  /** Prevent repeat activation while keeping the button's width and accessible name. */
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  dot,
  children,
  render,
  nativeButton,
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  const intrinsic = isValidElement(render) && typeof render.type === "string";
  return (
    <ButtonPrimitive
      data-slot="button"
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={loading || disabled}
      role={intrinsic && render.type === "a" ? "link" : undefined}
      render={render}
      nativeButton={nativeButton ?? (!intrinsic || render.type === "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <span className={loading ? "inline-flex items-center gap-[inherit] opacity-0" : "contents"}>
        {dot ? <StatusDot status={dot} /> : null}
        {children}
      </span>
      {loading && <Spinner aria-hidden="true" className="absolute size-4" />}
    </ButtonPrimitive>
  );
}

export { buttonVariants };
