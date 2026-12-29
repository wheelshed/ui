import type { BiText } from "./i18n";

type Value = string | boolean | number;
export type Settings = Record<string, Value>;
export interface Control {
  prop: string;
  label: BiText;
  initial: Value;
  values?: (string | number)[];
}

const size: Control = {
  prop: "size",
  label: { en: "Size", zh: "尺寸" },
  initial: "md",
  values: ["sm", "md", "lg"],
};
const disabled: Control = {
  prop: "disabled",
  label: { en: "Disabled", zh: "禁用" },
  initial: false,
};
const checked: Control = {
  prop: "defaultChecked",
  label: { en: "Start checked", zh: "默认选中" },
  initial: true,
};
const variant = { en: "Variant", zh: "样式" };
const step = { en: "Step", zh: "步长" };

export const controls: Record<string, Control[]> = {
  button: [
    {
      prop: "variant",
      label: variant,
      initial: "solid",
      values: ["solid", "default", "secondary", "ghost", "link", "danger", "destructive"],
    },
    size,
    { prop: "loading", label: { en: "Loading", zh: "加载中" }, initial: false },
    disabled,
  ],
  toggle: [
    { prop: "variant", label: variant, initial: "hardware", values: ["hardware", "surface"] },
    size,
    disabled,
  ],
  checkbox: [checked, disabled],
  switch: [checked, disabled],
  input: [
    size,
    { prop: "mono", label: { en: "Monospace", zh: "等宽字体" }, initial: false },
    disabled,
  ],
  textarea: [
    { prop: "rows", label: { en: "Rows", zh: "行数" }, initial: 3, values: [3, 5, 8] },
    disabled,
  ],
  slider: [
    {
      prop: "ticks",
      label: { en: "Ticks", zh: "刻度数" },
      initial: 21,
      values: [0, 5, 11, 21, 41],
    },
    { prop: "step", label: step, initial: 1, values: [1, 2, 4, 8] },
    disabled,
  ],
  "number-field": [{ prop: "step", label: step, initial: 2, values: [1, 2, 5, 10] }, disabled],
  combobox: [
    {
      prop: "autoHighlight",
      label: { en: "Highlight first match", zh: "高亮首个匹配项" },
      initial: false,
    },
    disabled,
  ],
  select: [
    {
      prop: "alignItemWithTrigger",
      label: { en: "Align selected item", zh: "对齐选中项" },
      initial: false,
    },
    disabled,
  ],
};

// The examples expose ordinary optional props. Only their defaults change in
// the code you take away. Keep the same typed component in the live preview.
export function configure(source: string, fields: Control[], values: Settings) {
  let code = source;
  for (const { prop, initial } of fields) {
    const value = values[prop];
    if (value === undefined || value === initial) continue;
    const target = `${prop} = ${JSON.stringify(initial)}`;
    code = code.replace(target, `${prop} = ${JSON.stringify(value)}`);
  }
  return code;
}
