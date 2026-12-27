import { Progress, ProgressLabel, ProgressTrack } from "@wheelshed/ui/progress";

export default function Indeterminate({ zh = false } = {}) {
  return (
    <Progress className="max-w-64" value={null}>
      <ProgressLabel>{zh ? "正在检查更新…" : "Checking for updates…"}</ProgressLabel>
      <ProgressTrack />
    </Progress>
  );
}
