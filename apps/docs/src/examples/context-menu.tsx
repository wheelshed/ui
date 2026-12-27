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

export default function CanvasMenu({ zh = false } = {}) {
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
        {copies
          ? (zh ? "副本 " : "Copies ") + copies
          : zh
            ? "右键点击或长按"
            : "Right-click or long press"}
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem onClick={() => setCopies(copies + 1)}>
          {zh ? "创建副本" : "Duplicate"}
        </ContextMenuItem>
        <ContextMenuItem disabled={!copies} onClick={() => setCopies(0)}>
          {zh ? "清除副本" : "Clear copies"}
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          {zh ? "显示网格" : "Show grid"}
        </ContextMenuCheckboxItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
