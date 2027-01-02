type Value = string | boolean | number;
export type Settings = Record<string, Value>;
export interface Control {
  prop: string;
  label: string;
  initial: Value;
  values?: (string | number)[];
}

const size: Control = {
  prop: "size",
  label: "尺寸",
  initial: "md",
  values: ["sm", "md", "lg"],
};
const disabled: Control = {
  prop: "disabled",
  label: "禁用",
  initial: false,
};
const checked: Control = {
  prop: "defaultChecked",
  label: "默认选中",
  initial: true,
};

export const controls: Record<string, Control[]> = {
  button: [
    {
      prop: "variant",
      label: "样式",
      initial: "solid",
      values: ["solid", "default", "secondary", "ghost", "link", "danger", "destructive"],
    },
    size,
    { prop: "loading", label: "加载中", initial: false },
    disabled,
  ],
  toggle: [
    { prop: "variant", label: "样式", initial: "hardware", values: ["hardware", "surface"] },
    size,
    disabled,
  ],
  checkbox: [checked, disabled],
  switch: [checked, disabled],
  input: [size, { prop: "mono", label: "等宽字体", initial: false }, disabled],
  textarea: [{ prop: "rows", label: "行数", initial: 3, values: [3, 5, 8] }, disabled],
  slider: [
    { prop: "ticks", label: "刻度数", initial: 21, values: [0, 5, 11, 21, 41] },
    { prop: "step", label: "步长", initial: 1, values: [1, 2, 4, 8] },
    disabled,
  ],
  "number-field": [{ prop: "step", label: "步长", initial: 2, values: [1, 2, 5, 10] }, disabled],
  combobox: [{ prop: "autoHighlight", label: "高亮首个匹配项", initial: false }, disabled],
  select: [{ prop: "alignItemWithTrigger", label: "对齐选中项", initial: false }, disabled],
};

// 示例暴露普通的选用属性；下载或复制的代码只替换其默认值，实时预览复用同一套组件。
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
