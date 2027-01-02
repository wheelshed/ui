"use client";

import { Button } from "@wheelshed/ui/button";
import { Progress, ProgressLabel, ProgressTrack, ProgressValue } from "@wheelshed/ui/progress";
import { useState } from "react";

export default function StepProgress() {
  const [step, setStep] = useState(2);
  return (
    <div className="grid w-full max-w-64 gap-4">
      <Progress value={step} max={5}>
        <div className="flex justify-between">
          <ProgressLabel>设置进度</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack />
      </Progress>
      <Button size="sm" className="justify-self-end" onClick={() => setStep((step + 1) % 6)}>
        {step === 5 ? "重新开始" : "下一步"}
      </Button>
    </div>
  );
}
