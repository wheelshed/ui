"use client";

import { Button } from "@wheelshed/ui/button";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@wheelshed/ui/tooltip";
import { Pin, PinOff } from "lucide-react";
import { useState } from "react";

export default function PinButton() {
  const [pinned, setPinned] = useState(false);
  const action = pinned ? "取消置顶" : "置顶";
  return (
    <TooltipProvider delay={300}>
      <Tooltip>
        <TooltipTrigger
          render={<Button size="icon" aria-label={action} onClick={() => setPinned(!pinned)} />}
        >
          {pinned ? <PinOff /> : <Pin />}
        </TooltipTrigger>
        <TooltipPopup>{action}</TooltipPopup>
      </Tooltip>
    </TooltipProvider>
  );
}
