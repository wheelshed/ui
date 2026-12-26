import { Select as SelectPrimitive } from "@base-ui/react/select";
import { ChevronsUpDown } from "lucide-react";
import { cn } from "../lib/cn";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export function SelectLabel({ className, ...props }: SelectPrimitive.Label.Props) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "inline-flex h-[30px] min-w-[160px] cursor-pointer items-center justify-between gap-2 rounded-ws-sm border border-ws-rule-tick bg-ws-bg px-2.5",
        "font-ws-mono text-[11px] tracking-[0.04em] text-ws-ink outline-none",
        "transition-[border-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-rule-strong focus-visible:border-ws-accent data-[popup-open]:border-ws-accent",
        "disabled:pointer-events-none disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <SelectPrimitive.Icon className="inline-flex shrink-0 text-ws-muted">
        <ChevronsUpDown className="size-3" strokeWidth={1.7} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export interface SelectPopupProps extends SelectPrimitive.Popup.Props {
  sideOffset?: number;
}

export function SelectPopup({ className, sideOffset = 5, children, ...props }: SelectPopupProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        className="z-50 outline-none"
      >
        <SelectPrimitive.Popup
          data-slot="select-popup"
          className={cn(
            "min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-1 text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-[transform,opacity] duration-140 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          <SelectPrimitive.List className="max-h-[240px] overflow-y-auto">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 shrink-0 items-center justify-center">
        <SelectPrimitive.ItemIndicator className="size-[5px] rounded-full bg-ws-accent" />
      </span>
      <SelectPrimitive.ItemText className="flex-1 truncate">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export function SelectGroupLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-group-label"
      className={cn(
        "px-2 py-1.5 font-ws-mono text-[10px] uppercase tracking-[0.1em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("my-1 h-px bg-ws-rule", className)}
      {...props}
    />
  );
}
