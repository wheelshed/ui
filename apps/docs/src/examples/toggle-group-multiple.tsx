import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";

export default function Layers({ zh = false } = {}) {
  return (
    <ToggleGroup
      multiple
      attached={false}
      defaultValue={["grid", "guides"]}
      aria-label={zh ? "图层" : "Layers"}
    >
      <Toggle value="grid">{zh ? "网格" : "Grid"}</Toggle>
      <Toggle value="guides">{zh ? "参考线" : "Guides"}</Toggle>
      <Toggle value="rulers">{zh ? "标尺" : "Rulers"}</Toggle>
    </ToggleGroup>
  );
}
