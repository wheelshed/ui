import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type * as React from "react";
import { cn } from "../lib/cn";

export function NumberField({ className, ...props }: NumberFieldPrimitive.Root.Props) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("inline-flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function NumberFieldScrubArea({
  className,
  children,
  ...props
}: NumberFieldPrimitive.ScrubArea.Props) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-field-scrub"
      className={cn(
        "inline-flex cursor-ew-resize items-center gap-1.5 select-none font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    >
      {children}
      <NumberFieldPrimitive.ScrubAreaCursor className="drop-shadow-xs">
        <span className="inline-block h-3 w-0.5 rounded-full bg-ws-accent" />
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  );
}

export interface NumberFieldGroupProps extends NumberFieldPrimitive.Group.Props {
  /** Optional unit readout on the right of the numeric input (e.g. mm, °, RPM) */
  unit?: React.ReactNode;
}

export function NumberFieldGroup({ className, unit, children, ...props }: NumberFieldGroupProps) {
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      className={cn(
        "inline-flex h-[30px] items-stretch overflow-hidden rounded-ws-sm border border-ws-rule-tick bg-ws-bg",
        "transition-[border-color] duration-150 ease-[var(--ws-ease-out)]",
        "hover:border-ws-rule-strong focus-within:border-ws-accent",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <NumberFieldDecrement />
          <NumberFieldInput />
          {unit ? (
            <span className="inline-flex items-center pr-2 font-ws-mono text-[10px] uppercase tracking-[0.06em] text-ws-label select-none">
              {unit}
            </span>
          ) : null}
          <NumberFieldIncrement />
        </>
      )}
    </NumberFieldPrimitive.Group>
  );
}

export function NumberFieldInput({ className, ...props }: NumberFieldPrimitive.Input.Props) {
  return (
    <NumberFieldPrimitive.Input
      data-slot="number-field-input"
      className={cn(
        "w-[68px] min-w-0 flex-1 bg-transparent px-2 text-center font-ws-mono text-[12px] text-ws-ink tabular-nums outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function NumberFieldDecrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Decrement.Props) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-field-decrement"
      className={cn(
        "inline-flex w-[28px] shrink-0 cursor-pointer items-center justify-center border-r border-ws-rule bg-ws-bg text-ws-muted outline-none",
        "transition-[background-color,color] duration-120 hover:bg-ws-surface hover:text-ws-ink active:bg-ws-surface",
        "disabled:pointer-events-none disabled:opacity-35",
        className,
      )}
      {...props}
    >
      {children ?? <Minus className="size-3" strokeWidth={1.8} />}
    </NumberFieldPrimitive.Decrement>
  );
}

export function NumberFieldIncrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Increment.Props) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-field-increment"
      className={cn(
        "inline-flex w-[28px] shrink-0 cursor-pointer items-center justify-center border-l border-ws-rule bg-ws-bg text-ws-muted outline-none",
        "transition-[background-color,color] duration-120 hover:bg-ws-surface hover:text-ws-ink active:bg-ws-surface",
        "disabled:pointer-events-none disabled:opacity-35",
        className,
      )}
      {...props}
    >
      {children ?? <Plus className="size-3" strokeWidth={1.8} />}
    </NumberFieldPrimitive.Increment>
  );
}
