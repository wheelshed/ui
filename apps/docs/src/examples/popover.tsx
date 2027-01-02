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

export default function ScalePopover() {
  const [scale, setScale] = useState(100);
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>缩放 · {scale}%</PopoverTrigger>
      <PopoverPopup className="w-64">
        <PopoverTitle>画布缩放</PopoverTitle>
        <PopoverDescription>拖动或使用方向键调整。</PopoverDescription>
        <Slider className="mt-3" min={25} max={200} step={5} value={scale} onValueChange={setScale}>
          <SliderLabel className="sr-only">缩放</SliderLabel>
          <SliderControl />
        </Slider>
      </PopoverPopup>
    </Popover>
  );
}
