import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cn } from "../lib/cn";

export function Fieldset({ className, ...props }: FieldsetPrimitive.Root.Props) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      className={cn(
        "flex flex-col gap-3 rounded-ws-sm border border-ws-rule bg-ws-bg p-4",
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
      className={cn(
        "px-1.5 font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}
