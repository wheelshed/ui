import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export function Spinner({ className, ...props }: ComponentProps<typeof LoaderCircle>) {
  return (
    <LoaderCircle
      data-slot="spinner"
      role="img"
      aria-label="Loading"
      className={cn("size-4 shrink-0 motion-safe:animate-spin", className)}
      {...props}
    />
  );
}
