"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "../lib/cn";

export type SwitchProps = SwitchPrimitive.Root.Props;

export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "ws-focus relative inline-flex h-5 w-[2.125rem] shrink-0 cursor-pointer items-center rounded-ws-sm border border-ws-control-line bg-ws-surface p-0.5 transition-colors duration-150",
        "data-checked:border-ws-ink data-checked:bg-ws-ink data-disabled:pointer-events-none data-disabled:opacity-50 data-invalid:border-ws-danger",
        "after:absolute after:-inset-1 after:content-[''] forced-colors:border-current",
        className,
      )}
      {...props}
    >
      {children ?? (
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className="pointer-events-none grid size-3.5 place-items-center rounded-[1px] bg-ws-muted transition-[translate,background-color] duration-150 ease-[var(--ws-ease-out)] after:h-2 after:w-0.5 after:bg-ws-surface data-checked:translate-x-3.5 data-checked:bg-ws-bg data-checked:after:bg-ws-indicator rtl:data-checked:-translate-x-3.5 forced-colors:bg-[ButtonText]"
        />
      )}
    </SwitchPrimitive.Root>
  );
}
