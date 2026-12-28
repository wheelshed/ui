import { Field, FieldLabel } from "@wheelshed/ui/field";
import { NumberField, NumberFieldGroup, NumberFieldScrubArea } from "@wheelshed/ui/number-field";

export default function NumberFieldDemo({ step = 2, disabled = false, zh = false } = {}) {
  return (
    <Field name="width" className="max-w-48">
      <NumberField min={10} max={100} defaultValue={48} step={step} disabled={disabled}>
        <NumberFieldScrubArea>
          <FieldLabel className="cursor-ew-resize">{zh ? "画板宽度" : "Canvas width"}</FieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup
          incrementLabel={zh ? "增加" : "Increase"}
          decrementLabel={zh ? "减少" : "Decrease"}
          unit="mm"
        />
      </NumberField>
    </Field>
  );
}
