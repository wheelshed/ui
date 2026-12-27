import { Checkbox } from "@wheelshed/ui/checkbox";

export default function CheckboxStates() {
  return (
    <div className="flex items-center gap-5">
      <Checkbox defaultChecked aria-label="Checked" />
      <Checkbox indeterminate aria-label="Mixed" />
      <Checkbox disabled aria-label="Disabled" />
      <Checkbox disabled defaultChecked aria-label="Checked and disabled" />
    </div>
  );
}
