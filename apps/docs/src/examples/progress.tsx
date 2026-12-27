"use client";

import { Button } from "@wheelshed/ui/button";
import { Progress, ProgressLabel, ProgressTrack, ProgressValue } from "@wheelshed/ui/progress";
import { useState } from "react";

export default function StepProgress({ zh = false } = {}) {
  const [step, setStep] = useState(2);
  return (
    <div className="grid w-full max-w-64 gap-4">
      <Progress value={step} max={5}>
        <div className="flex justify-between">
          <ProgressLabel>{zh ? "设置进度" : "Setup progress"}</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack />
      </Progress>
      <Button size="sm" className="justify-self-end" onClick={() => setStep((step + 1) % 6)}>
        {step === 5 ? (zh ? "重新开始" : "Restart") : zh ? "下一步" : "Next step"}
      </Button>
    </div>
  );
}
