import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";

export default function RadioDemo() {
  return (
    <RadioGroup aria-label="方向" defaultValue="portrait" className="flex-row gap-5 text-sm">
      <label className="flex items-center gap-2">
        <Radio value="portrait" />
        纵向
      </label>
      <label className="flex items-center gap-2">
        <Radio value="landscape" />
        横向
      </label>
    </RadioGroup>
  );
}
