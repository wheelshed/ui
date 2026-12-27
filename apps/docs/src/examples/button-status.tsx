"use client";

import { Button } from "@wheelshed/ui/button";
import { useState } from "react";

export default function StatusButton({ zh = false } = {}) {
  const [live, setLive] = useState(true);
  return (
    <Button dot={live ? "active" : "idle"} aria-pressed={live} onClick={() => setLive(!live)}>
      {live ? (zh ? "正在录制" : "Recording") : zh ? "已暂停" : "Paused"}
    </Button>
  );
}
