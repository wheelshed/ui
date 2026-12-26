import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export function Slider({ className, ...props }: SliderPrimitive.Root.Props) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("flex w-full flex-col gap-2 select-none", className)}
      {...props}
    />
  );
}

export function SliderLabel({ className, ...props }: SliderPrimitive.Label.Props) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn(
        "font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn(
        "font-ws-mono text-[11px] text-ws-ink tabular-nums tracking-[0.04em]",
        className,
      )}
      {...props}
    />
  );
}

export interface SliderControlProps extends SliderPrimitive.Control.Props {
  /** Number of caliper graduation ticks rendered beneath the track (0 disables) */
  ticks?: number;
}

export function SliderControl({ className, ticks = 0, children, ...props }: SliderControlProps) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <SliderPrimitive.Control
        data-slot="slider-control"
        className={cn(
          "relative flex h-5 w-full touch-none items-center cursor-pointer",
          "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
          className,
        )}
        {...props}
      >
        {children ?? (
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        )}
      </SliderPrimitive.Control>
      {ticks > 1 ? (
        <div
          aria-hidden="true"
          data-slot="slider-ticks"
          className="flex w-full items-start justify-between px-[5px]"
        >
          {Array.from({ length: ticks }).map((_, i) => {
            const major = i === 0 || i === ticks - 1 || i % 4 === 0;
            return (
              <span
                key={i}
                className={cn("w-px", major ? "h-[6px] bg-ws-rule-strong" : "h-[3px] bg-ws-rule")}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function SliderTrack({ className, ...props }: SliderPrimitive.Track.Props) {
  return (
    <SliderPrimitive.Track
      data-slot="slider-track"
      className={cn("relative h-[2px] w-full bg-ws-rule-strong", className)}
      {...props}
    />
  );
}

export function SliderIndicator({ className, ...props }: SliderPrimitive.Indicator.Props) {
  return (
    <SliderPrimitive.Indicator
      data-slot="slider-indicator"
      className={cn("h-full bg-ws-accent", className)}
      {...props}
    />
  );
}

export function SliderThumb({ className, ...props }: SliderPrimitive.Thumb.Props) {
  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cn(
        "flex h-[16px] w-[10px] items-center justify-center rounded-[1px] border border-ws-ink bg-ws-bg outline-none",
        "transition-[transform,border-color] duration-140 ease-[var(--ws-ease-out)]",
        "hover:border-ws-accent focus-visible:border-ws-accent active:scale-[0.94]",
        "data-[dragging]:border-ws-accent data-[dragging]:scale-[1.06]",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-[6px] w-[1.5px] bg-ws-accent" />
    </SliderPrimitive.Thumb>
  );
}
