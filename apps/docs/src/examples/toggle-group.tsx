import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

export default function Alignment({ zh = false } = {}) {
  return (
    <ToggleGroup defaultValue={["left"]} aria-label={zh ? "对齐方式" : "Alignment"}>
      <Toggle variant="surface" value="left" aria-label={zh ? "左对齐" : "Align left"}>
        <AlignLeft size={16} />
      </Toggle>
      <Toggle variant="surface" value="center" aria-label={zh ? "居中" : "Center"}>
        <AlignCenter size={16} />
      </Toggle>
      <Toggle variant="surface" value="right" aria-label={zh ? "右对齐" : "Align right"}>
        <AlignRight size={16} />
      </Toggle>
    </ToggleGroup>
  );
}
