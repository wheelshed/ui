import { Alert, AlertDescription, AlertTitle } from "@wheelshed/ui/alert";
import { Info } from "lucide-react";

export default function AlertDemo({ zh = false } = {}) {
  return (
    <Alert className="max-w-sm">
      <Info />
      <AlertTitle>{zh ? "离线模式" : "Working offline"}</AlertTitle>
      <AlertDescription>
        {zh ? "恢复网络连接后会自动同步更改。" : "Changes will sync when you reconnect."}
      </AlertDescription>
    </Alert>
  );
}
