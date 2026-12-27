"use client";

import { Button } from "@wheelshed/ui/button";
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@wheelshed/ui/popover";
import { Slider, SliderControl, SliderLabel } from "@wheelshed/ui/slider";
import { useState } from "react";

export default function ScalePopover({ zh = false } = {}) {
  const [scale, setScale] = useState(100);
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>
        {zh ? "缩放" : "Zoom"} · {scale}%
      </PopoverTrigger>
      <PopoverPopup className="w-64">
        <PopoverTitle>{zh ? "画布缩放" : "Canvas zoom"}</PopoverTitle>
        <PopoverDescription>
          {zh ? "拖动或使用方向键调整。" : "Drag or use the arrow keys."}
        </PopoverDescription>
        <Slider className="mt-3" min={25} max={200} step={5} value={scale} onValueChange={setScale}>
          <SliderLabel className="sr-only">{zh ? "缩放" : "Zoom"}</SliderLabel>
          <SliderControl />
        </Slider>
      </PopoverPopup>
    </Popover>
  );
}
