"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "../lib/cn";

export type SwitchProps = SwitchPrimitive.Root.Props;

export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "ws-focus relative inline-flex h-5 w-[2.125rem] shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-ws-ink/25 p-0.5 transition-colors duration-150",
        "data-checked:bg-ws-ink data-disabled:pointer-events-none data-disabled:opacity-50 data-invalid:border-ws-danger",
        "after:absolute after:-inset-1 after:content-[''] forced-colors:border-current",
        className,
      )}
      {...props}
    >
      {children ?? (
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className="pointer-events-none size-3.5 rounded-full bg-ws-surface-raised shadow-sm transition-transform duration-150 ease-[var(--ws-ease-out)] data-checked:translate-x-3.5 data-checked:bg-ws-bg rtl:data-checked:-translate-x-3.5 forced-colors:bg-[ButtonText]"
        />
      )}
    </SwitchPrimitive.Root>
  );
}
