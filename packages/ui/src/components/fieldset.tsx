"use client";

import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cn } from "../lib/cn";

export function Fieldset({ className, ...props }: FieldsetPrimitive.Root.Props) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      className={cn(
        "flex flex-col gap-3 rounded-ws-md border border-ws-rule bg-ws-surface-raised p-5 shadow-ws-control",
        className,
      )}
      {...props}
    />
  );
}

export function FieldsetLegend({ className, ...props }: FieldsetPrimitive.Legend.Props) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      className={cn("px-1.5 font-ws-sans text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}
