import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const inputVariants = cva(
  [
    "flex w-full rounded-ws-sm border border-ws-rule-tick bg-ws-bg text-ws-ink",
    "placeholder:font-ws-mono placeholder:text-[11px] placeholder:tracking-[0.04em] placeholder:text-ws-label",
    "outline-none transition-[border-color,background-color] duration-150 ease-[var(--ws-ease-out)]",
    "hover:border-ws-rule-strong focus-visible:border-ws-accent",
    "data-[invalid]:border-ws-danger",
    "disabled:pointer-events-none disabled:opacity-45",
  ],
  {
    variants: {
      size: {
        sm: "h-[26px] px-2 text-[12px]",
        md: "h-[30px] px-2.5 text-[13px]",
        lg: "h-[36px] px-3 text-[14px]",
      },
      mono: {
        true: "font-ws-mono text-[12px] tabular-nums",
        false: "font-ws-sans",
      },
    },
    defaultVariants: {
      size: "md",
      mono: false,
    },
  },
);

export interface InputProps
  extends Omit<InputPrimitive.Props, "size">,
    VariantProps<typeof inputVariants> {}

export function Input({ className, size, mono, ...props }: InputProps) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(inputVariants({ size, mono }), className)}
      {...props}
    />
  );
}

export { inputVariants };
