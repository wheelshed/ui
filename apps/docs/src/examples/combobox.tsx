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

export default function FrameworkPicker({
  autoHighlight = false,
  disabled = false,
  zh = false,
} = {}) {
  return (
    <Field className="w-full max-w-64">
      <Combobox items={frameworks} autoHighlight={autoHighlight} disabled={disabled}>
        <FieldLabel>{zh ? "框架" : "Framework"}</FieldLabel>
        <ComboboxInputGroup>
          <ComboboxInput placeholder={zh ? "搜索框架…" : "Search frameworks…"} />
          <ComboboxClear aria-label={zh ? "清空" : "Clear"} />
          <ComboboxTrigger aria-label={zh ? "显示选项" : "Toggle options"} />
        </ComboboxInputGroup>
        <ComboboxPopup>
          <ComboboxEmpty>{zh ? "没有匹配的框架" : "No frameworks found"}</ComboboxEmpty>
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
