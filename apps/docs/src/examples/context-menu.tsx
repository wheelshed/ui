"use client";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@wheelshed/ui/context-menu";
import { useState } from "react";

export default function CanvasMenu() {
  const [grid, setGrid] = useState(true);
  const [copies, setCopies] = useState(0);
  return (
    <ContextMenu>
      <ContextMenuTrigger
        className={
          "ws-focus flex h-28 w-full max-w-72 items-center justify-center rounded-ws-md border border-dashed border-ws-rule-strong text-sm select-none " +
          (grid ? "ws-dot-grid" : "bg-ws-surface-raised")
        }
      >
        {copies ? `副本 ${copies}` : "右键点击或长按"}
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem onClick={() => setCopies(copies + 1)}>创建副本</ContextMenuItem>
        <ContextMenuItem disabled={!copies} onClick={() => setCopies(0)}>
          清除副本
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          显示网格
        </ContextMenuCheckboxItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
