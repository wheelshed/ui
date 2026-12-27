"use client";

import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "ws-focus inline-flex w-fit shrink-0 items-center gap-1 rounded-[5px] border px-1.5 py-0.5 text-xs font-medium leading-4 whitespace-nowrap [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-ws-surface text-ws-ink",
        outline: "border-ws-rule-tick text-ws-ink",
        solid: "border-transparent bg-ws-ink text-ws-bg",
        success: "border-transparent bg-ws-success/10 text-ws-success",
        warning: "border-transparent bg-ws-warning/10 text-ws-warning",
        danger: "border-transparent bg-ws-danger-subtle text-ws-danger",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends useRender.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ variant, className, render, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    render,
    props: { "data-slot": "badge", className: cn(badgeVariants({ variant }), className), ...props },
  });
}
