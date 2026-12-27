import { Checkbox } from "@wheelshed/ui/checkbox";

export default function CheckboxDemo({ zh = false } = {}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm">
      <Checkbox defaultChecked />
      {zh ? "在这台设备上记住我" : "Remember me on this device"}
    </label>
  );
}
