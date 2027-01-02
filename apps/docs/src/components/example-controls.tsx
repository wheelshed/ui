import { Switch } from "@wheelshed/ui/switch";
import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { ChevronDown } from "lucide-react";
import type { Control, Settings } from "../docs/controls";

interface Props {
  fields: Control[];
  values: Settings;
  onChange: (values: Settings) => void;
}

export function ExampleControls({ fields, values, onChange }: Props) {
  return (
    <fieldset className="example-controls">
      <legend className="sr-only">示例参数</legend>
      {fields.map(({ prop, label, initial, values: choices }) => {
        const value = values[prop] ?? initial;
        if (!choices) {
          return (
            <label className="setting" key={prop}>
              {label}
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
              {label}
              <ToggleGroup
                aria-label={label}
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
            {label}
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
