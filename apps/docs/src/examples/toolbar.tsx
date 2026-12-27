"use client";

import { Toolbar, ToolbarButton, ToolbarSeparator } from "@wheelshed/ui/toolbar";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";

export default function ToolbarDemo({ zh = false } = {}) {
  const [zoom, setZoom] = useState(100);
  return (
    <Toolbar aria-label={zh ? "缩放" : "Zoom"}>
      <ToolbarButton
        disabled={zoom <= 25}
        onClick={() => setZoom(zoom - 25)}
        aria-label={zh ? "缩小" : "Zoom out"}
      >
        <Minus size={15} />
      </ToolbarButton>
      <output className="w-12 text-center text-sm tabular-nums">{zoom}%</output>
      <ToolbarButton
        disabled={zoom >= 200}
        onClick={() => setZoom(zoom + 25)}
        aria-label={zh ? "放大" : "Zoom in"}
      >
        <Plus size={15} />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton onClick={() => setZoom(100)}>
        <RotateCcw size={14} />
        {zh ? "重置" : "Reset"}
      </ToolbarButton>
    </Toolbar>
  );
}
