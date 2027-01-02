"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type * as React from "react";
import { cn } from "../lib/cn";

export function NumberField({ className, ...props }: NumberFieldPrimitive.Root.Props) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("inline-flex min-w-0 flex-col gap-1.5", className)}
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
        "inline-flex w-fit cursor-ew-resize items-center gap-1.5 text-sm font-medium text-ws-ink select-none data-disabled:cursor-default",
        className,
      )}
      {...props}
    >
      {children}
      <NumberFieldPrimitive.ScrubAreaCursor>
        <span className="inline-block h-3 w-0.5 bg-ws-accent" />
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  );
}

export interface NumberFieldGroupProps extends NumberFieldPrimitive.Group.Props {
  /** Optional unit readout on the right of the numeric input (e.g. mm, °, RPM) */
  unit?: React.ReactNode;
  incrementLabel?: string;
  decrementLabel?: string;
}

export function NumberFieldGroup({
  className,
  unit,
  incrementLabel = "Increase",
  decrementLabel = "Decrease",
  children,
  ...props
}: NumberFieldGroupProps) {
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      className={cn("ws-control inline-flex h-9 min-w-0 items-stretch overflow-hidden", className)}
      {...props}
    >
      {children ?? (
        <>
          <NumberFieldDecrement aria-label={decrementLabel} />
          <NumberFieldInput />
          {unit ? (
            <span className="inline-flex items-center border-s border-ws-rule bg-ws-surface/65 px-2 font-ws-mono text-xs text-ws-muted select-none">
              {unit}
            </span>
          ) : null}
          <NumberFieldIncrement aria-label={incrementLabel} />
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
        "w-20 min-w-0 flex-1 bg-transparent px-2 text-center font-ws-mono text-base text-ws-ink tabular-nums outline-none sm:text-sm",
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
      aria-label="Decrease"
      data-slot="number-field-decrement"
      className={cn(
        "ws-focus inline-flex w-9 shrink-0 cursor-pointer items-center justify-center border-e border-ws-rule text-ws-muted focus-visible:-outline-offset-2",
        "transition-colors duration-100 hover:bg-ws-surface hover:text-ws-ink active:bg-ws-rule data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children ?? <Minus className="size-3.5" strokeWidth={1.8} />}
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
      aria-label="Increase"
      data-slot="number-field-increment"
      className={cn(
        "ws-focus inline-flex w-9 shrink-0 cursor-pointer items-center justify-center border-s border-ws-rule text-ws-muted focus-visible:-outline-offset-2",
        "transition-colors duration-100 hover:bg-ws-surface hover:text-ws-ink active:bg-ws-rule data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children ?? <Plus className="size-3.5" strokeWidth={1.8} />}
    </NumberFieldPrimitive.Increment>
  );
}
