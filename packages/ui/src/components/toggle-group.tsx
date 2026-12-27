"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cn } from "../lib/cn";

export interface ToggleGroupProps<Value extends string = string>
  extends ToggleGroupPrimitive.Props<Value> {
  attached?: boolean;
}

export function ToggleGroup<Value extends string>({
  className,
  attached = true,
  orientation = "horizontal",
  ...props
}: ToggleGroupProps<Value>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      orientation={orientation}
      className={cn(
        "inline-flex data-[orientation=vertical]:flex-col [&>[data-slot=toggle]:focus-visible]:z-10",
        attached
          ? orientation === "vertical"
            ? "[&>[data-slot=toggle]:not(:first-child)]:-mt-px [&>[data-slot=toggle]:not(:first-child)]:rounded-t-none [&>[data-slot=toggle]:not(:last-child)]:rounded-b-none"
            : "[&>[data-slot=toggle]:not(:first-child)]:-ms-px [&>[data-slot=toggle]:not(:first-child)]:rounded-s-none [&>[data-slot=toggle]:not(:last-child)]:rounded-e-none"
          : "gap-2",
        className,
      )}
      {...props}
    />
  );
}
