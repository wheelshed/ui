import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { cn } from "../lib/cn";

export function Meter({ className, ...props }: MeterPrimitive.Root.Props) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn(
        "font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn(
        "font-ws-mono text-[11px] text-ws-ink tabular-nums tracking-[0.04em]",
        className,
      )}
      {...props}
    />
  );
}

export interface MeterTrackProps extends MeterPrimitive.Track.Props {
  /** Subtle engineering subdivision notches */
  notches?: number;
}

export function MeterTrack({ className, notches = 4, children, ...props }: MeterTrackProps) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      className={cn(
        "relative h-[6px] w-full overflow-hidden rounded-[1px] border border-ws-rule bg-ws-surface",
        className,
      )}
      {...props}
    >
      {children ?? <MeterIndicator />}
      {notches > 1 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex justify-evenly"
        >
          {Array.from({ length: notches - 1 }).map((_, i) => (
            <span key={i} className="h-full w-px bg-ws-bg/70" />
          ))}
        </div>
      ) : null}
    </MeterPrimitive.Track>
  );
}

export function MeterIndicator({ className, ...props }: MeterPrimitive.Indicator.Props) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      className={cn(
        "h-full bg-ws-accent transition-[width] duration-240 ease-[var(--ws-ease-out)]",
        className,
      )}
      {...props}
    />
  );
}
