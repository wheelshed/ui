import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";

export default function RadioDemo({ zh = false } = {}) {
  return (
    <RadioGroup
      aria-label={zh ? "方向" : "Orientation"}
      defaultValue="portrait"
      className="flex-row gap-5 text-sm"
    >
      <label className="flex items-center gap-2">
        <Radio value="portrait" />
        {zh ? "纵向" : "Portrait"}
      </label>
      <label className="flex items-center gap-2">
        <Radio value="landscape" />
        {zh ? "横向" : "Landscape"}
      </label>
    </RadioGroup>
  );
}
