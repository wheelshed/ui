import { Checkbox } from "@wheelshed/ui/checkbox";
import { Fieldset, FieldsetLegend } from "@wheelshed/ui/fieldset";

export default function FieldsetDemo({ zh = false } = {}) {
  return (
    <Fieldset className="w-full max-w-72 text-sm">
      <FieldsetLegend>{zh ? "邮件通知" : "Email notifications"}</FieldsetLegend>
      <label className="flex items-center gap-2">
        <Checkbox defaultChecked />
        {zh ? "提到我的评论" : "Mentions in comments"}
      </label>
      <label className="flex items-center gap-2">
        <Checkbox />
        {zh ? "每周摘要" : "Weekly summary"}
      </label>
    </Fieldset>
  );
}
