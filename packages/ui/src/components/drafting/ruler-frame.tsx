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
          "top-0 left-0 z-20 hidden size-6 place-items-center border-r border-b border-ws-rule bg-ws-bg pointer-events-none sm:grid",
        )}
      >
        {originPip ? <span className="size-[3px] rounded-full bg-ws-rule-strong" /> : null}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          pos,
          "ws-ruler-x top-0 right-0 left-6 z-10 hidden h-6 pointer-events-none sm:block",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          pos,
          "ws-ruler-y top-6 bottom-0 left-0 z-10 hidden w-6 pointer-events-none sm:block",
        )}
      />
      <div className="sm:pt-6 sm:pl-6">{children}</div>
    </div>
  );
}
