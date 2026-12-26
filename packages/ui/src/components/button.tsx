import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { StatusDot, type StatusDotProps } from "./drafting/status-dot";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-[7px] select-none whitespace-nowrap",
    "rounded-ws-sm border font-ws-mono text-[11px] leading-none uppercase tracking-[0.08em] tabular-nums",
    "outline-none transition-[transform,border-color,color,background-color] duration-150 ease-[var(--ws-ease-out)]",
    "active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        default: [
          "border-ws-rule-tick bg-ws-bg text-ws-muted",
          "hover:border-ws-accent hover:text-ws-ink",
          "focus-visible:border-ws-accent focus-visible:text-ws-ink",
        ],
        solid: [
          "border-ws-ink bg-ws-ink text-ws-bg",
          "hover:border-ws-accent hover:bg-ws-accent hover:text-white",
          "focus-visible:border-ws-accent focus-visible:ring-1 focus-visible:ring-ws-accent",
        ],
        ghost: [
          "border-transparent bg-transparent text-ws-muted",
          "hover:border-ws-rule hover:bg-ws-surface hover:text-ws-ink",
          "focus-visible:border-ws-accent focus-visible:text-ws-ink",
        ],
        danger: [
          "border-ws-rule-tick bg-ws-bg text-ws-danger",
          "hover:border-ws-danger hover:bg-ws-danger-subtle",
          "focus-visible:border-ws-danger",
        ],
      },
      size: {
        sm: "h-[26px] px-2 text-[10px] gap-[5px]",
        md: "h-[28px] px-2.5 text-[11px]",
        lg: "h-[34px] px-3.5 text-[11px]",
        icon: "size-[28px] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface ButtonProps extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {
  /** Optional 5px industrial status indicator dot on the leading edge */
  dot?: StatusDotProps["status"];
}

export function Button({ className, variant, size, dot, children, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {dot ? <StatusDot status={dot} /> : null}
      {children}
    </ButtonPrimitive>
  );
}

export { buttonVariants };
