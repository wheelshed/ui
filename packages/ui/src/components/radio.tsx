import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cn } from "../lib/cn";

export interface RadioProps extends RadioPrimitive.Root.Props {}

export function Radio({ className, ...props }: RadioProps) {
  return (
    <RadioPrimitive.Root
      data-slot="radio"
      className={cn(
        "inline-flex size-[16px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-ws-rule-strong bg-ws-bg",
        "outline-none transition-[transform,border-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-accent focus-visible:border-ws-accent",
        "data-[checked]:border-ws-ink",
        "active:scale-[0.94] disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-indicator"
        className="size-[6px] rounded-full bg-ws-accent transition-transform duration-150 ease-[var(--ws-ease-out)] data-[starting-style]:scale-50 data-[ending-style]:scale-50"
      />
    </RadioPrimitive.Root>
  );
}
