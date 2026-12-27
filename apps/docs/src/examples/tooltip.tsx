"use client";

import { Button } from "@wheelshed/ui/button";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@wheelshed/ui/tooltip";
import { Pin, PinOff } from "lucide-react";
import { useState } from "react";

export default function PinButton({ zh = false } = {}) {
  const [pinned, setPinned] = useState(false);
  const action = pinned ? (zh ? "取消置顶" : "Unpin") : zh ? "置顶" : "Pin";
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
