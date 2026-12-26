import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;
export const PopoverPortal = PopoverPrimitive.Portal;

export interface PopoverPopupProps extends PopoverPrimitive.Popup.Props {
  side?: PopoverPrimitive.Positioner.Props["side"];
  align?: PopoverPrimitive.Positioner.Props["align"];
  sideOffset?: number;
}

export function PopoverPopup({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 6,
  children,
  ...props
}: PopoverPopupProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-popup"
          className={cn(
            "origin-[var(--transform-origin)] rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised p-3.5 text-[13px] text-ws-ink shadow-[var(--ws-shadow-popup)] outline-none",
            "transition-[transform,opacity] duration-150 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn(
        "m-0 font-ws-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ws-ink",
        className,
      )}
      {...props}
    />
  );
}

export function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("mt-1 mb-0 text-[12.5px] leading-relaxed text-ws-muted", className)}
      {...props}
    />
  );
}
