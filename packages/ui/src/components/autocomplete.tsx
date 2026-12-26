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
        "flex h-[30px] w-full items-center gap-1 rounded-ws-sm border border-ws-rule-tick bg-ws-bg px-2.5",
        "transition-[border-color] duration-150 hover:border-ws-rule-strong focus-within:border-ws-accent",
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
        "h-full min-w-0 flex-1 bg-transparent text-[13px] text-ws-ink outline-none",
        "placeholder:font-ws-mono placeholder:text-[11px] placeholder:tracking-[0.04em] placeholder:text-ws-label",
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
      data-slot="autocomplete-clear"
      className={cn(
        "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-ws-muted outline-none hover:text-ws-ink",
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
  sideOffset = 5,
  children,
  ...props
}: AutocompletePrimitive.Popup.Props & { sideOffset?: number }) {
  return (
    <AutocompletePrimitive.Portal>
      <AutocompletePrimitive.Positioner sideOffset={sideOffset} className="z-50 outline-none">
        <AutocompletePrimitive.Popup
          data-slot="autocomplete-popup"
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
        </AutocompletePrimitive.Popup>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  );
}

export function AutocompleteList({ className, ...props }: AutocompletePrimitive.List.Props) {
  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      className={cn("max-h-[240px] overflow-y-auto outline-none", className)}
      {...props}
    />
  );
}

export function AutocompleteItem({ className, ...props }: AutocompletePrimitive.Item.Props) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      className={cn(
        "flex cursor-pointer items-center rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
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
      className={cn(
        "px-2 py-3 text-center font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label empty:p-0",
        className,
      )}
      {...props}
    />
  );
}
