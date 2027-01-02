import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

export default function Alignment() {
  return (
    <ToggleGroup defaultValue={["left"]} aria-label="对齐方式">
      <Toggle variant="surface" value="left" aria-label="左对齐">
        <AlignLeft size={16} />
      </Toggle>
      <Toggle variant="surface" value="center" aria-label="居中">
        <AlignCenter size={16} />
      </Toggle>
      <Toggle variant="surface" value="right" aria-label="右对齐">
        <AlignRight size={16} />
      </Toggle>
    </ToggleGroup>
  );
}
