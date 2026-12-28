import { Switch } from "@wheelshed/ui/switch";
import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { ChevronDown } from "lucide-react";
import type { Control, Settings } from "../docs/controls";
import type { Locale } from "../docs/i18n";

interface Props {
  fields: Control[];
  values: Settings;
  onChange: (values: Settings) => void;
  locale: Locale;
}

export function ExampleControls({ fields, values, onChange, locale }: Props) {
  return (
    <fieldset className="example-controls">
      <legend className="sr-only">{locale === "zh" ? "示例参数" : "Example settings"}</legend>
      {fields.map(({ prop, label, initial, values: choices }) => {
        const value = values[prop] ?? initial;
        const name = label[locale];
        if (!choices) {
          return (
            <label className="setting" key={prop}>
              {name}
              <Switch
                checked={Boolean(value)}
                onCheckedChange={(checked) => onChange({ ...values, [prop]: checked })}
              />
            </label>
          );
        }
        const select = (key?: string) => {
          const next = choices.find((choice) => String(choice) === key);
          if (next !== undefined) onChange({ ...values, [prop]: next });
        };
        if (choices.length <= 4 && choices.every((choice) => String(choice).length <= 2)) {
          return (
            <div className="setting setting-options" key={prop}>
              {name}
              <ToggleGroup
                aria-label={name}
                value={[String(value)]}
                onValueChange={([key]) => select(key)}
              >
                {choices.map((option) => (
                  <Toggle key={option} value={String(option)} indicator={false} size="sm">
                    {option}
                  </Toggle>
                ))}
              </ToggleGroup>
            </div>
          );
        }
        return (
          <label className="setting setting-options" key={prop}>
            {name}
            <span>
              <select value={String(value)} onChange={(e) => select(e.target.value)}>
                {choices.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="size-3.5" />
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function ExampleUsage({
  fields,
  values,
  source,
}: Pick<Props, "fields" | "values"> & { source: string }) {
  const name = source.match(/export default function (\w+)\(/)?.[1];
  if (!name) return null;
  return (
    <code className="example-usage">
      &lt;<strong>{name}</strong>
      {fields.map(({ prop, initial }) => {
        const value = values[prop] ?? initial;
        if (value === false && initial === false) return null;
        const literal = typeof value === "string" ? JSON.stringify(value) : `{${value}}`;
        return (
          <span key={prop}>
            {" "}
            {prop}
            {value !== true && <>={<b>{literal}</b>}</>}
          </span>
        );
      })}
      {" />"}
    </code>
  );
}
