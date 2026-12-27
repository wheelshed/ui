import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";

export default function AccessLevel({ zh = false } = {}) {
  return (
    <RadioGroup
      name="access"
      aria-label={zh ? "访问权限" : "Access"}
      defaultValue="view"
      className="w-full max-w-60 text-sm"
    >
      {[
        { id: "view", label: zh ? "仅查看" : "Can view" },
        { id: "comment", label: zh ? "可评论" : "Can comment" },
        { id: "edit", label: zh ? "可编辑" : "Can edit" },
      ].map(({ id, label }) => (
        <label
          key={id}
          className="flex cursor-pointer items-center gap-3 rounded-ws-sm border border-ws-rule bg-ws-surface-raised px-3 py-2.5 has-[[data-checked]]:border-ws-ink"
        >
          <Radio value={id} />
          {label}
        </label>
      ))}
    </RadioGroup>
  );
}
