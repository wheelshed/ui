import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={cn("rounded-ws-sm bg-ws-rule motion-safe:animate-pulse", className)}
      {...props}
    />
  );
}
