"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "../lib/cn";

export type SwitchProps = SwitchPrimitive.Root.Props;

export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "ws-focus relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-ws-control-line bg-ws-rule/80 p-0.5 transition-colors duration-160 ease-[var(--ws-ease-out)]",
        "data-checked:border-ws-ink data-checked:bg-ws-ink data-disabled:pointer-events-none data-disabled:opacity-50 data-invalid:border-ws-danger",
        "after:absolute after:-inset-1 after:content-[''] forced-colors:border-current",
        className,
      )}
      {...props}
    >
      {children ?? (
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className="pointer-events-none grid size-3.5 place-items-center rounded-full bg-ws-surface-raised shadow-ws-control transition-[translate,background-color] duration-160 ease-[var(--ws-ease-out)] after:size-1.5 after:rounded-full after:bg-transparent data-checked:translate-x-4 data-checked:bg-ws-bg data-checked:after:bg-ws-indicator rtl:data-checked:-translate-x-4 forced-colors:bg-[ButtonText]"
        />
      )}
    </SwitchPrimitive.Root>
  );
}
