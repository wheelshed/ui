"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { createContext, useContext } from "react";
import { cn } from "../lib/cn";

const ThumbCount = createContext(1);

export function Slider<Value extends number | readonly number[]>({
  className,
  children,
  ...props
}: SliderPrimitive.Root.Props<Value>) {
  const value = props.value ?? props.defaultValue;
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "group/slider flex w-full min-w-0 flex-col gap-2 select-none data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-fit data-[orientation=vertical]:items-center",
        className,
      )}
      {...props}
    >
      <ThumbCount value={Array.isArray(value) ? value.length : 1}>{children}</ThumbCount>
    </SliderPrimitive.Root>
  );
}

export function SliderLabel({ className, ...props }: SliderPrimitive.Label.Props) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn("text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}

export function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn("font-ws-mono text-[13px] text-ws-ink tabular-nums", className)}
      {...props}
    />
  );
}

export interface SliderControlProps extends SliderPrimitive.Control.Props {
  /** Includes both endpoints. Use zero to hide the scale. */
  ticks?: number;
  /** Names for individual range inputs, in ascending order. */
  thumbLabels?: readonly string[];
}

export function SliderControl({
  className,
  ticks = 0,
  thumbLabels,
  children,
  ...props
}: SliderControlProps) {
  const count = useContext(ThumbCount);
  const graduations = Math.min(201, Math.max(0, Math.floor(ticks)));
  return (
    <div className="flex w-full flex-col gap-1 group-data-[orientation=vertical]/slider:min-h-0 group-data-[orientation=vertical]/slider:flex-1 group-data-[orientation=vertical]/slider:flex-row">
      <SliderPrimitive.Control
        data-slot="slider-control"
        className={cn(
          "relative flex h-6 w-full touch-none cursor-pointer items-center justify-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-6",
          "data-disabled:pointer-events-none data-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children ?? (
          <SliderTrack>
            <SliderIndicator />
            {Array.from({ length: count }, (_, index) => (
              <SliderThumb key={index} index={index} aria-label={thumbLabels?.[index]} />
            ))}
          </SliderTrack>
        )}
      </SliderPrimitive.Control>
      {graduations > 1 && (
        <div
          aria-hidden="true"
          data-slot="slider-ticks"
          className="flex w-full items-start justify-between group-data-[orientation=vertical]/slider:w-auto group-data-[orientation=vertical]/slider:flex-col-reverse"
        >
          {Array.from({ length: graduations }, (_, i) => (
            <span
              key={i}
              className={cn(
                "w-px group-data-[orientation=vertical]/slider:h-px",
                i % 4 === 0 || i === graduations - 1
                  ? "h-1.5 bg-ws-control-line group-data-[orientation=vertical]/slider:w-1.5"
                  : "h-[3px] bg-ws-rule-strong group-data-[orientation=vertical]/slider:w-[3px]",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function SliderTrack({ className, ...props }: SliderPrimitive.Track.Props) {
  return (
    <SliderPrimitive.Track
      data-slot="slider-track"
      className={cn(
        "relative h-1 w-full rounded-full bg-ws-rule data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1",
        className,
      )}
      {...props}
    />
  );
}

export function SliderIndicator({ className, ...props }: SliderPrimitive.Indicator.Props) {
  return (
    <SliderPrimitive.Indicator
      data-slot="slider-indicator"
      className={cn("rounded-full bg-ws-indicator", className)}
      {...props}
    />
  );
}

export function SliderThumb({ className, children, ...props }: SliderPrimitive.Thumb.Props) {
  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cn(
        "flex h-4.5 w-3.5 items-center justify-center rounded-full border border-ws-rule-strong bg-ws-surface-raised shadow-ws-control after:absolute after:-inset-2 transition-[scale,border-color] duration-140 ease-[var(--ws-ease-out)]",
        "data-[orientation=vertical]:h-3.5 data-[orientation=vertical]:w-4.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ws-focus hover:border-ws-ink data-dragging:scale-105 data-dragging:border-ws-ink",
        className,
      )}
      {...props}
    >
      {children ?? <span aria-hidden="true" className="size-1.5 rounded-full bg-ws-accent" />}
    </SliderPrimitive.Thumb>
  );
}
