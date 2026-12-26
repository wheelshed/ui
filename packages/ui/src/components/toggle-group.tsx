import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cn } from "../lib/cn";

export interface ToggleGroupProps extends ToggleGroupPrimitive.Props {
  /** Join child toggles with shared 1px structural borders */
  attached?: boolean;
}

export function ToggleGroup({ className, attached = true, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={cn(
        "inline-flex items-center",
        attached
          ? "[&>[data-slot=toggle]]:rounded-none [&>[data-slot=toggle]:first-child]:rounded-l-ws-sm [&>[data-slot=toggle]:last-child]:rounded-r-ws-sm [&>[data-slot=toggle]:not(:first-child)]:-ml-px [&>[data-slot=toggle]:hover]:z-10 [&>[data-slot=toggle]:focus-visible]:z-10"
          : "gap-2",
        className,
      )}
      {...props}
    />
  );
}
