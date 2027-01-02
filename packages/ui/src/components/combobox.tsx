"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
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
      className={cn("mb-1.5 block font-ws-sans text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}

export function ComboboxInputGroup({ className, ...props }: ComboboxPrimitive.InputGroup.Props) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        "ws-control flex min-h-9 w-full min-w-0 items-center gap-1 ps-3 pe-1",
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
        "h-[34px] min-w-0 flex-1 bg-transparent text-base text-ws-ink outline-none placeholder:text-ws-label sm:text-sm",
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
      aria-label="Toggle options"
      data-slot="combobox-trigger"
      className={cn(
        "ws-focus inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-ws-muted hover:bg-ws-surface hover:text-ws-ink focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronDown className="size-3.5" strokeWidth={1.75} />}
    </ComboboxPrimitive.Trigger>
  );
}

export function ComboboxClear({ className, children, ...props }: ComboboxPrimitive.Clear.Props) {
  return (
    <ComboboxPrimitive.Clear
      aria-label="Clear"
      data-slot="combobox-clear"
      className={cn(
        "ws-focus inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-ws-muted hover:bg-ws-surface hover:text-ws-ink focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    >
      {children ?? <X className="size-3.5" strokeWidth={1.75} />}
    </ComboboxPrimitive.Clear>
  );
}

export function ComboboxChips({ className, ...props }: ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-1 py-1", className)}
      {...props}
    />
  );
}

export interface ComboboxChipProps extends ComboboxPrimitive.Chip.Props {
  removeLabel?: string;
}

export function ComboboxChip({ className, children, removeLabel, ...props }: ComboboxChipProps) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "ws-focus inline-flex h-6 max-w-full items-center gap-1 rounded-[5px] border border-ws-rule bg-ws-surface ps-2 pe-1 text-xs font-medium text-ws-ink",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ComboboxPrimitive.ChipRemove
        aria-label={removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")}
        className="ws-focus inline-flex size-4 cursor-pointer items-center justify-center rounded-[4px] text-ws-muted hover:bg-ws-rule hover:text-ws-ink"
      >
        <X className="size-2.5" strokeWidth={2} />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
}

export function ComboboxPopup({
  className,
  positionerProps,
  sideOffset = 6,
  side = "bottom",
  align = "start",
  anchor,
  children,
  ...props
}: ComboboxPrimitive.Popup.Props & {
  positionerProps?: ComboboxPrimitive.Positioner.Props;
  sideOffset?: number;
} & Pick<ComboboxPrimitive.Positioner.Props, "side" | "align" | "anchor">) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        sideOffset={sideOffset}
        side={side}
        align={align}
        anchor={anchor}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-popup"
          className={cn("ws-popup flex min-w-(--anchor-width) flex-col p-1", className)}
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
      className={cn(
        "max-h-[min(20rem,calc(var(--available-height)-10px))] overflow-y-auto overscroll-contain outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "ws-option flex min-h-8 cursor-pointer items-center gap-2 rounded-ws-sm px-2.5 py-1.5 text-sm text-ws-ink select-none outline-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        <ComboboxPrimitive.ItemIndicator className="inline-flex items-center justify-center text-ws-ink">
          <Check className="size-3.5" strokeWidth={2.2} />
        </ComboboxPrimitive.ItemIndicator>
      </span>
      <span className="flex-1 truncate">{children}</span>
    </ComboboxPrimitive.Item>
  );
}

export function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn("px-3 py-5 text-center text-sm text-ws-muted empty:p-0", className)}
      {...props}
    />
  );
}

export const ComboboxStatus = ComboboxPrimitive.Status;
export const ComboboxRow = ComboboxPrimitive.Row;

export function ComboboxGroupLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn("px-2.5 py-1.5 text-xs font-medium text-ws-label", className)}
      {...props}
    />
  );
}
