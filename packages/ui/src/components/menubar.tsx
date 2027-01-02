"use client";

import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { cn } from "../lib/cn";

export interface MenubarProps extends MenubarPrimitive.Props {}

export function Menubar({ className, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      className={cn(
        "inline-flex items-center gap-1 rounded-ws-md border border-ws-rule bg-ws-surface-raised p-1 shadow-ws-control",
        className,
      )}
      {...props}
    />
  );
}
