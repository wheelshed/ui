import { Progress, ProgressLabel, ProgressTrack } from "@wheelshed/ui/progress";

export default function Indeterminate() {
  return (
    <Progress className="max-w-64" value={null}>
      <ProgressLabel>正在检查更新…</ProgressLabel>
      <ProgressTrack />
    </Progress>
  );
}
