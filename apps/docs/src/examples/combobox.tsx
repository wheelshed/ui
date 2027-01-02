import {
  Combobox,
  ComboboxClear,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from "@wheelshed/ui/combobox";
import { Field, FieldLabel } from "@wheelshed/ui/field";

const frameworks = ["Astro", "Next.js", "React Router", "TanStack Start", "Vite"];

export default function FrameworkPicker({ autoHighlight = false, disabled = false } = {}) {
  return (
    <Field className="w-full max-w-64">
      <Combobox items={frameworks} autoHighlight={autoHighlight} disabled={disabled}>
        <FieldLabel>框架</FieldLabel>
        <ComboboxInputGroup>
          <ComboboxInput placeholder="搜索框架…" />
          <ComboboxClear aria-label="清空" />
          <ComboboxTrigger aria-label="显示选项" />
        </ComboboxInputGroup>
        <ComboboxPopup>
          <ComboboxEmpty>没有匹配的框架</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </Field>
  );
}
