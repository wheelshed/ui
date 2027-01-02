import { Badge } from "@wheelshed/ui/badge";
import { Check, Clock3 } from "lucide-react";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>草稿</Badge>
      <Badge variant="warning">
        <Clock3 />
        审核中
      </Badge>
      <Badge variant="success">
        <Check />
        已发布
      </Badge>
    </div>
  );
}
