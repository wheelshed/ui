import { controls, type Settings } from "./controls";

// 精简的公开 API 用法示例。完整代码页包含导入、状态、事件处理和演示所需的全部选项。
export function usage(id: string, values: Settings) {
  const settings: Settings = {};
  for (const { prop, initial } of controls[id] ?? []) settings[prop] = values[prop] ?? initial;
  const props = (...names: string[]) =>
    names
      .map((name) => {
        const value = settings[name];
        if (value === undefined || (value === false && name !== "defaultChecked")) return "";
        if (value === true) return ` ${name}`;
        const literal = typeof value === "string" ? JSON.stringify(value) : `{${value}}`;
        return ` ${name}=${literal}`;
      })
      .join("");
  const disabled = props("disabled");
  switch (id) {
    case "button":
      return `<Button${props("variant", "size", "loading", "disabled")}>加入项目</Button>`;
    case "toggle":
      return `<Toggle${props("variant", "size", "disabled")} defaultPressed>吸附网格</Toggle>`;
    case "checkbox":
    case "switch": {
      const tag = id === "checkbox" ? "Checkbox" : "Switch";
      const label = id === "checkbox" ? "在这台设备上记住我" : "自动保存";
      return `<label><${tag}${props("defaultChecked", "disabled")} /> ${label}</label>`;
    }
    case "input":
      return `<Input type="email"${props("size", "mono", "disabled")} aria-label="邮箱" />`;
    case "textarea":
      return `<Textarea${props("rows", "disabled")} maxLength={240} aria-label="评论" />`;
    case "slider":
      return `<Slider defaultValue={64}${props("step", "disabled")}>
  <SliderLabel>不透明度</SliderLabel>
  <SliderControl${props("ticks")} />
</Slider>`;
    case "number-field":
      return `<Field name="width">
  <NumberField min={10} max={100} defaultValue={48}${props("step", "disabled")}>
    <FieldLabel>画板宽度</FieldLabel>
    <NumberFieldGroup unit="mm" />
  </NumberField>
</Field>`;
    case "select":
      return `<Select defaultValue="medium"${disabled}>
  <SelectLabel>优先级</SelectLabel>
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectPopup${props("alignItemWithTrigger")}>
    <SelectItem value="low">低</SelectItem>
    <SelectItem value="medium">中</SelectItem>
    <SelectItem value="high">高</SelectItem>
    <SelectItem value="urgent">紧急</SelectItem>
  </SelectPopup>
</Select>`;
    case "combobox":
      return `<Combobox${props("autoHighlight", "disabled")}
  items={[
    "Astro", "Next.js", "React Router", "TanStack Start", "Vite",
  ]}
>
  <ComboboxInputGroup>
    <ComboboxInput aria-label="框架" />
    <ComboboxClear aria-label="清空" />
    <ComboboxTrigger aria-label="显示选项" />
  </ComboboxInputGroup>
  <ComboboxPopup>
    <ComboboxEmpty>没有匹配的框架</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxPopup>
</Combobox>`;
    case "dialog":
      return `<Dialog>
  <DialogTrigger render={<Button />}>重命名</DialogTrigger>
  <DialogPopup closeLabel="关闭">
    <DialogTitle>重命名项目</DialogTitle>
    <Input aria-label="名称" defaultValue="Atlas" />
  </DialogPopup>
</Dialog>`;
    case "drawer":
      return `<Drawer swipeDirection="right">
  <DrawerTrigger render={<Button />}>偏好设置</DrawerTrigger>
  <DrawerPopup side="right" closeLabel="关闭">
    <DrawerTitle>偏好设置</DrawerTitle>
    <label><Switch defaultChecked /> 显示参考线</label>
  </DrawerPopup>
</Drawer>`;
    default:
      return "";
  }
}
