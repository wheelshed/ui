"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const inputVariants = cva(
  "ws-control flex min-w-0 w-full placeholder:text-ws-label file:mr-3 file:font-medium file:text-ws-ink",
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-base sm:text-[13px]",
        md: "h-9 px-3 text-base sm:text-sm",
        lg: "h-10 px-3.5 text-base",
      },
      mono: {
        true: "font-ws-mono tabular-nums",
        false: "font-ws-sans",
      },
    },
    defaultVariants: { size: "md", mono: false },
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
