import type * as React from "react";
import { cn } from "../../lib/cn";

export interface RulerFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Position rulers fixed to the viewport or relative to this container */
  mode?: "viewport" | "contained";
  /** Show subtle 3px origin pip inside top-left corner cell */
  originPip?: boolean;
}

export function RulerFrame({
  className,
  mode = "contained",
  originPip = true,
  children,
  ...props
}: RulerFrameProps) {
  const pos = mode === "viewport" ? "fixed" : "absolute";

  return (
    <div
      data-slot="ruler-frame"
      data-mode={mode}
      className={cn(
        "relative",
        mode === "contained" && "overflow-hidden border border-ws-rule bg-ws-bg",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          pos,
          "top-0 left-0 z-20 grid size-(--ws-ruler-size) place-items-center border-r border-b border-ws-rule-tick bg-ws-surface pointer-events-none",
        )}
      >
        {originPip ? <span className="size-[3px] bg-ws-indicator" /> : null}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          pos,
          "ws-ruler-x top-0 right-0 left-(--ws-ruler-size) z-10 h-(--ws-ruler-size) pointer-events-none",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          pos,
          "ws-ruler-y top-(--ws-ruler-size) bottom-0 left-0 z-10 w-(--ws-ruler-size) pointer-events-none",
        )}
      />
      <div className="pt-(--ws-ruler-size) pl-(--ws-ruler-size)">{children}</div>
    </div>
  );
}
