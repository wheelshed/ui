"use client";

import { DraftingCanvas } from "@wheelshed/ui/drafting-canvas";
import { Switch } from "@wheelshed/ui/switch";
import { useState } from "react";

export default function GridDemo({ zh = false } = {}) {
  const [dots, setDots] = useState(true);
  return (
    <DraftingCanvas
      dots={dots}
      className="grid h-44 w-full max-w-sm place-items-center rounded-ws-md border border-ws-rule"
    >
      <label className="flex items-center gap-3 rounded-ws-sm border border-ws-rule bg-ws-surface-raised px-3 py-2 text-sm shadow-ws-control">
        <Switch checked={dots} onCheckedChange={setDots} />
        {zh ? "显示网格" : "Show grid"}
      </label>
    </DraftingCanvas>
  );
}
