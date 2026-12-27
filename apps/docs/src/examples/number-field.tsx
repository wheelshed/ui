import { Field, FieldLabel } from "@wheelshed/ui/field";
import { NumberField, NumberFieldGroup, NumberFieldScrubArea } from "@wheelshed/ui/number-field";

export default function NumberFieldDemo({ zh = false } = {}) {
  return (
    <Field name="width" className="max-w-48">
      <NumberField min={10} max={100} defaultValue={48} step={2}>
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
