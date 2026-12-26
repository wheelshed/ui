import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export function Progress({ className, ...props }: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn(
        "font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "font-ws-mono text-[11px] text-ws-ink tabular-nums tracking-[0.04em]",
        className,
      )}
      {...props}
    />
  );
}

export function ProgressTrack({ className, children, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn("relative h-[3px] w-full overflow-hidden bg-ws-rule", className)}
      {...props}
    >
      {children ?? <ProgressIndicator />}
    </ProgressPrimitive.Track>
  );
}

export function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full bg-ws-ink transition-[width] duration-240 ease-[var(--ws-ease-out)]",
        "data-[complete]:bg-ws-accent",
        className,
      )}
      {...props}
    />
  );
}
