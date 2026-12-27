import { Input } from "@wheelshed/ui/input";

export default function InputStates() {
  return (
    <div className="grid w-full max-w-72 gap-3">
      <Input disabled defaultValue="Disabled" aria-label="Disabled" />
      <Input readOnly mono defaultValue="WS-01A" aria-label="Read-only project ID" />
      <Input aria-invalid="true" defaultValue="missing@" aria-label="Invalid email" />
    </div>
  );
}
