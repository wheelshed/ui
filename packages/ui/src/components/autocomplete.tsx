"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { X } from "lucide-react";
import { cn } from "../lib/cn";

export const Autocomplete = AutocompletePrimitive.Root;
export const AutocompleteValue = AutocompletePrimitive.Value;
export const AutocompleteGroup = AutocompletePrimitive.Group;
export const AutocompleteCollection = AutocompletePrimitive.Collection;
export const useAutocompleteFilter = AutocompletePrimitive.useFilter;

export function AutocompleteInputGroup({
  className,
  ...props
}: AutocompletePrimitive.InputGroup.Props) {
  return (
    <AutocompletePrimitive.InputGroup
      data-slot="autocomplete-input-group"
      className={cn(
        "ws-control flex min-h-8 w-full min-w-0 items-center gap-1 ps-2.5 pe-1",
        className,
      )}
      {...props}
    />
  );
}

export function AutocompleteInput({ className, ...props }: AutocompletePrimitive.Input.Props) {
  return (
    <AutocompletePrimitive.Input
      data-slot="autocomplete-input"
      className={cn(
        "h-[30px] min-w-0 flex-1 bg-transparent text-base text-ws-ink outline-none placeholder:text-ws-label sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function AutocompleteClear({
  className,
  children,
  ...props
}: AutocompletePrimitive.Clear.Props) {
  return (
    <AutocompletePrimitive.Clear
      aria-label="Clear"
      data-slot="autocomplete-clear"
      className={cn(
        "ws-focus inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-ws-sm text-ws-muted hover:bg-ws-surface hover:text-ws-ink focus-visible:-outline-offset-2",
        className,
      )}
      {...props}
    >
      {children ?? <X className="size-3" strokeWidth={1.8} />}
    </AutocompletePrimitive.Clear>
  );
}

export function AutocompletePopup({
  className,
  positionerProps,
  sideOffset = 5,
  side = "bottom",
  align = "start",
  anchor,
  children,
  ...props
}: AutocompletePrimitive.Popup.Props & {
  positionerProps?: AutocompletePrimitive.Positioner.Props;
  sideOffset?: number;
} & Pick<AutocompletePrimitive.Positioner.Props, "side" | "align" | "anchor">) {
  return (
    <AutocompletePrimitive.Portal>
      <AutocompletePrimitive.Positioner
        sideOffset={sideOffset}
        side={side}
        align={align}
        anchor={anchor}
        className="z-50 outline-none"
        collisionPadding={8}
        {...positionerProps}
      >
        <AutocompletePrimitive.Popup
          data-slot="autocomplete-popup"
          className={cn("ws-popup flex min-w-(--anchor-width) flex-col p-1", className)}
          {...props}
        >
          {children}
        </AutocompletePrimitive.Popup>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  );
}

export function AutocompleteList({ className, ...props }: AutocompletePrimitive.List.Props) {
  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      className={cn(
        "max-h-[min(20rem,calc(var(--available-height)-10px))] overflow-y-auto overscroll-contain outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function AutocompleteItem({ className, ...props }: AutocompletePrimitive.Item.Props) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      className={cn(
        "flex cursor-pointer items-center min-h-8 rounded-ws-sm px-2 py-1.5 text-sm text-ws-ink select-none outline-none",
        "ws-option data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function AutocompleteEmpty({ className, ...props }: AutocompletePrimitive.Empty.Props) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      className={cn("px-3 py-5 text-center text-sm text-ws-muted empty:p-0", className)}
      {...props}
    />
  );
}

export const AutocompleteStatus = AutocompletePrimitive.Status;
export const AutocompleteRow = AutocompletePrimitive.Row;

export function AutocompleteGroupLabel({
  className,
  ...props
}: AutocompletePrimitive.GroupLabel.Props) {
  return (
    <AutocompletePrimitive.GroupLabel
      data-slot="autocomplete-group-label"
      className={cn("px-2 py-1.5 text-xs font-medium text-ws-muted", className)}
      {...props}
    />
  );
}
