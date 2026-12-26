import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const toggleVariants = cva(
  [
    "group inline-flex shrink-0 items-center justify-center gap-[7px] select-none whitespace-nowrap",
    "rounded-ws-sm border border-ws-rule-tick bg-ws-bg text-ws-muted",
    "font-ws-mono text-[11px] leading-none uppercase tracking-[0.08em] tabular-nums",
    "outline-none transition-[transform,border-color,color,background-color] duration-150 ease-[var(--ws-ease-out)]",
    "hover:border-ws-accent hover:text-ws-ink",
    "focus-visible:border-ws-accent focus-visible:text-ws-ink",
    "active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
  ],
  {
    variants: {
      variant: {
        /** Signature Wheel Shed hardware switch: border/text stay uniform, only 5px LED switches orange/grey */
        hardware: "",
        /** Segmented fill toggle for toolbar & group selections */
        surface: "data-[pressed]:bg-ws-surface data-[pressed]:text-ws-ink",
      },
      size: {
        sm: "h-[26px] px-2 text-[10px] gap-[5px]",
        md: "h-[28px] px-2.5 text-[11px]",
        lg: "h-[34px] px-3.5 text-[11px]",
      },
    },
    defaultVariants: {
      variant: "hardware",
      size: "md",
    },
  },
);

export interface ToggleProps extends TogglePrimitive.Props, VariantProps<typeof toggleVariants> {
  /** Show the 5px hardware status dot (defaults true for hardware variant) */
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
  const showDot = indicator ?? variant === "hardware";

  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    >
      {showDot ? (
        <span
          aria-hidden="true"
          data-slot="status-dot"
          className="inline-block size-[5px] shrink-0 rounded-full bg-ws-muted opacity-42 transition-[background-color,opacity] duration-180 group-data-[pressed]:bg-ws-accent group-data-[pressed]:opacity-100"
        />
      ) : null}
      {children}
    </TogglePrimitive>
  );
}

export { toggleVariants };
