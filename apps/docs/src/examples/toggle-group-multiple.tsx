import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";

export default function Layers() {
  return (
    <ToggleGroup multiple attached={false} defaultValue={["grid", "guides"]} aria-label="图层">
      <Toggle value="grid">网格</Toggle>
      <Toggle value="guides">参考线</Toggle>
      <Toggle value="rulers">标尺</Toggle>
    </ToggleGroup>
  );
}
