import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";

export default function AccessLevel() {
  return (
    <RadioGroup
      name="access"
      aria-label="访问权限"
      defaultValue="view"
      className="w-full max-w-60 text-sm"
    >
      {[
        { id: "view", label: "仅查看" },
        { id: "comment", label: "可评论" },
        { id: "edit", label: "可编辑" },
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
