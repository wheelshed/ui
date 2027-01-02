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

export default function Skills() {
  return (
    <Field className="w-full max-w-80">
      <Combobox multiple items={skills} defaultValue={["React", "CSS"]}>
        <FieldLabel>技能</FieldLabel>
        <ComboboxInputGroup>
          <ComboboxValue>
            {(selected: string[]) => (
              <ComboboxChips aria-label={selected.length ? "已选技能" : undefined}>
                {selected.map((skill) => (
                  <ComboboxChip key={skill} aria-label={skill} removeLabel={`移除 ${skill}`}>
                    {skill}
                  </ComboboxChip>
                ))}
                <ComboboxInput className="min-w-20" placeholder="添加…" />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
        <ComboboxPopup>
          <ComboboxEmpty>没有匹配项</ComboboxEmpty>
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
