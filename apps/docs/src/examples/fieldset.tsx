import { Checkbox } from "@wheelshed/ui/checkbox";
import { Fieldset, FieldsetLegend } from "@wheelshed/ui/fieldset";

export default function FieldsetDemo() {
  return (
    <Fieldset className="w-full max-w-72 text-sm">
      <FieldsetLegend>邮件通知</FieldsetLegend>
      <label className="flex items-center gap-2">
        <Checkbox defaultChecked />
        提到我的评论
      </label>
      <label className="flex items-center gap-2">
        <Checkbox />
        每周摘要
      </label>
    </Fieldset>
  );
}
