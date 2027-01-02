"use client";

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
      className={cn("font-ws-sans text-sm font-medium text-ws-ink", className)}
      {...props}
    />
  );
}

export function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("font-ws-mono text-[13px] text-ws-ink tabular-nums", className)}
      {...props}
    />
  );
}

export function ProgressTrack({ className, children, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-ws-surface", className)}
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
        "h-full rounded-full bg-ws-ink transition-[width] duration-200 ease-[var(--ws-ease-out)] data-complete:bg-ws-success data-indeterminate:w-1/3 motion-safe:data-indeterminate:animate-[ws-progress_1.25s_ease-in-out_infinite]",
        className,
      )}
      {...props}
    />
  );
}
