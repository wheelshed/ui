import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../lib/cn";

export interface CheckboxProps extends CheckboxPrimitive.Root.Props {}

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer inline-flex size-[16px] shrink-0 cursor-pointer items-center justify-center rounded-ws-sm border border-ws-rule-strong bg-ws-bg text-ws-bg",
        "outline-none transition-[transform,border-color,background-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-accent focus-visible:border-ws-accent",
        "data-[checked]:border-ws-ink data-[checked]:bg-ws-ink",
        "data-[indeterminate]:border-ws-ink data-[indeterminate]:bg-ws-ink",
        "active:scale-[0.94] disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current"
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? (
              <Minus className="size-[11px]" strokeWidth={2.4} />
            ) : (
              <Check className="size-[11px]" strokeWidth={2.4} />
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  );
}
