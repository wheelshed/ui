"use client";

import { Button } from "@wheelshed/ui/button";
import { useState } from "react";

export default function StatusButton() {
  const [live, setLive] = useState(true);
  return (
    <Button dot={live ? "active" : "idle"} aria-pressed={live} onClick={() => setLive(!live)}>
      {live ? "正在录制" : "已暂停"}
    </Button>
  );
}
