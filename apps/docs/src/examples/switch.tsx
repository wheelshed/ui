import { Switch } from "@wheelshed/ui/switch";

export default function SwitchDemo({ defaultChecked = true, disabled = false } = {}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <Switch defaultChecked={defaultChecked} disabled={disabled} />
      自动保存
    </label>
  );
}
