import { Field, FieldLabel } from "@wheelshed/ui/field";
import { NumberField, NumberFieldGroup, NumberFieldScrubArea } from "@wheelshed/ui/number-field";

export default function NumberFieldDemo({ step = 2, disabled = false } = {}) {
  return (
    <Field name="width" className="max-w-48">
      <NumberField min={10} max={100} defaultValue={48} step={step} disabled={disabled}>
        <NumberFieldScrubArea>
          <FieldLabel className="cursor-ew-resize">画板宽度</FieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup incrementLabel="增加" decrementLabel="减少" unit="mm" />
      </NumberField>
    </Field>
  );
}
