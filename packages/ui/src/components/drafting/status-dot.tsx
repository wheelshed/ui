import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "../../lib/cn";

const statusDotVariants = cva(
  "inline-block shrink-0 rounded-full transition-[background-color,opacity] duration-180 ease-out",
  {
    variants: {
      status: {
        active: "bg-ws-accent opacity-100",
        idle: "bg-ws-muted opacity-42",
        success: "bg-ws-success opacity-100",
        warning: "bg-ws-warning opacity-100",
        danger: "bg-ws-danger opacity-100",
      },
      size: {
        sm: "size-[5px]",
        md: "size-[6px]",
      },
    },
    defaultVariants: {
      status: "idle",
      size: "sm",
    },
  },
);

export interface StatusDotProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusDotVariants> {}

export function StatusDot({ className, status, size, ...props }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="status-dot"
      data-status={status ?? "idle"}
      className={cn(statusDotVariants({ status, size }), className)}
      {...props}
    />
  );
}

export { statusDotVariants };
