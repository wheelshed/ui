import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "../lib/cn";

export interface SwitchProps extends SwitchPrimitive.Root.Props {}

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer items-center rounded-ws-sm border border-ws-rule-tick bg-ws-surface p-[2px]",
        "outline-none transition-[border-color,background-color] duration-180 ease-[var(--ws-ease-out)]",
        "hover:border-ws-accent focus-visible:border-ws-accent",
        "disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none flex size-[14px] items-center justify-center rounded-[1px] border border-ws-rule-strong bg-ws-bg",
          "transition-transform duration-180 ease-[var(--ws-ease-out)] translate-x-0 group-data-[checked]:translate-x-[16px]",
        )}
      >
        <span
          aria-hidden="true"
          className="size-[4px] rounded-full bg-ws-muted opacity-40 transition-[background-color,opacity] duration-180 group-data-[checked]:bg-ws-accent group-data-[checked]:opacity-100"
        />
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}
