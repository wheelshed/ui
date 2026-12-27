import { Badge } from "@wheelshed/ui/badge";
import { Check, Clock3 } from "lucide-react";

export default function BadgeDemo({ zh = false } = {}) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>{zh ? "草稿" : "Draft"}</Badge>
      <Badge variant="warning">
        <Clock3 />
        {zh ? "审核中" : "In review"}
      </Badge>
      <Badge variant="success">
        <Check />
        {zh ? "已发布" : "Published"}
      </Badge>
    </div>
  );
}
