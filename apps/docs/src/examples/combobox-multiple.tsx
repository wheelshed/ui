import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from "@wheelshed/ui/combobox";
import { Field, FieldLabel } from "@wheelshed/ui/field";

const skills = ["CSS", "Python", "React", "Rust", "TypeScript", "Vue"];

export default function Skills({ zh = false } = {}) {
  return (
    <Field className="w-full max-w-80">
      <Combobox multiple items={skills} defaultValue={["React", "CSS"]}>
        <FieldLabel>{zh ? "技能" : "Skills"}</FieldLabel>
        <ComboboxInputGroup>
          <ComboboxValue>
            {(selected: string[]) => (
              <ComboboxChips
                aria-label={selected.length ? (zh ? "已选技能" : "Selected skills") : undefined}
              >
                {selected.map((skill) => (
                  <ComboboxChip
                    key={skill}
                    aria-label={skill}
                    removeLabel={zh ? `移除 ${skill}` : `Remove ${skill}`}
                  >
                    {skill}
                  </ComboboxChip>
                ))}
                <ComboboxInput className="min-w-20" placeholder={zh ? "添加…" : "Add skill…"} />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
        <ComboboxPopup>
          <ComboboxEmpty>{zh ? "没有匹配项" : "No results"}</ComboboxEmpty>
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
