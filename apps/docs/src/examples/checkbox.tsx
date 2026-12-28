import { Checkbox } from "@wheelshed/ui/checkbox";

export default function CheckboxDemo({ defaultChecked = true, disabled = false, zh = false } = {}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm">
      <Checkbox defaultChecked={defaultChecked} disabled={disabled} />
      {zh ? "在这台设备上记住我" : "Remember me on this device"}
    </label>
  );
}
