import { Alert, AlertDescription, AlertTitle } from "@wheelshed/ui/alert";
import { Info } from "lucide-react";

export default function AlertDemo() {
  return (
    <Alert className="max-w-sm">
      <Info />
      <AlertTitle>离线模式</AlertTitle>
      <AlertDescription>恢复网络连接后会自动同步更改。</AlertDescription>
    </Alert>
  );
}
