import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { ChevronDown, X } from "lucide-react";
import { cn } from "../lib/cn";

export const Combobox = ComboboxPrimitive.Root;
export const ComboboxValue = ComboboxPrimitive.Value;
export const ComboboxGroup = ComboboxPrimitive.Group;
export const ComboboxCollection = ComboboxPrimitive.Collection;
export const useComboboxFilter = ComboboxPrimitive.useFilter;

export function ComboboxLabel({ className, ...props }: ComboboxPrimitive.Label.Props) {
  return (
    <ComboboxPrimitive.Label
      data-slot="combobox-label"
      className={cn(
        "mb-1.5 block font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxInputGroup({ className, ...props }: ComboboxPrimitive.InputGroup.Props) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        "flex min-h-[30px] w-full items-center gap-1 rounded-ws-sm border border-ws-rule-tick bg-ws-bg px-2",
        "transition-[border-color] duration-150 hover:border-ws-rule-strong focus-within:border-ws-accent",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-input"
      className={cn(
        "h-[28px] min-w-0 flex-1 bg-transparent text-[13px] text-ws-ink outline-none",
        "placeholder:font-ws-mono placeholder:text-[11px] placeholder:tracking-[0.04em] placeholder:text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(
        "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-ws-muted outline-none hover:text-ws-ink",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronDown className="size-3.5" strokeWidth={1.7} />}
    </ComboboxPrimitive.Trigger>
  );
}

export function ComboboxClear({ className, children, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      className={cn(
        "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-ws-muted outline-none hover:text-ws-ink",
        className,
      )}
      {...props}
    >
      {children ?? <X className="size-3" strokeWidth={1.8} />}
    </ComboboxPrimitive.Clear>
  );
}

export function ComboboxChips({ className, ...props }: ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn("flex flex-wrap items-center gap-1 py-1", className)}
      {...props}
    />
  );
}

export function ComboboxChip({ className, children, ...props }: ComboboxPrimitive.Chip.Props) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex h-[20px] items-center gap-1 rounded-[2px] border border-ws-rule-tick bg-ws-surface px-1.5",
        "font-ws-mono text-[10px] uppercase tracking-[0.06em] text-ws-ink",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <ComboboxPrimitive.ChipRemove className="inline-flex cursor-pointer items-center text-ws-muted outline-none hover:text-ws-accent">
        <X className="size-2.5" strokeWidth={2} />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
}

export function ComboboxPopup({
  className,
  sideOffset = 5,
  children,
  ...props
}: ComboboxPrimitive.Popup.Props & { sideOffset?: number }) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner sideOffset={sideOffset} className="z-50 outline-none">
        <ComboboxPrimitive.Popup
          data-slot="combobox-popup"
          className={cn(
            "min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-1 text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-[transform,opacity] duration-140 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

export function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn("max-h-[240px] overflow-y-auto outline-none", className)}
      {...props}
    />
  );
}

export function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 shrink-0 items-center justify-center">
        <ComboboxPrimitive.ItemIndicator className="size-[5px] rounded-full bg-ws-accent" />
      </span>
      <span className="flex-1 truncate">{children}</span>
    </ComboboxPrimitive.Item>
  );
}

export function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "px-2 py-3 text-center font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label empty:p-0",
        className,
      )}
      {...props}
    />
  );
}
