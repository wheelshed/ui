import { controls, type Settings } from "./controls";
import type { Locale } from "./i18n";

// A minimal public API example. The Code tab also includes imports, state,
// handlers and the full set of options used by the working demo.
export function usage(id: string, values: Settings, locale: Locale) {
  const settings: Settings = {};
  for (const { prop, initial } of controls[id] ?? []) settings[prop] = values[prop] ?? initial;
  const zh = locale === "zh";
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
      return `<Button${props("variant", "size", "loading", "disabled")}>${zh ? "加入项目" : "Add to project"}</Button>`;
    case "toggle":
      return `<Toggle${props("variant", "size", "disabled")} defaultPressed>${zh ? "吸附网格" : "Snap to grid"}</Toggle>`;
    case "checkbox":
    case "switch": {
      const tag = id === "checkbox" ? "Checkbox" : "Switch";
      const label =
        id === "checkbox"
          ? zh
            ? "在这台设备上记住我"
            : "Remember me on this device"
          : zh
            ? "自动保存"
            : "Autosave";
      return `<label><${tag}${props("defaultChecked", "disabled")} /> ${label}</label>`;
    }
    case "input":
      return `<Input type="email"${props("size", "mono", "disabled")} aria-label="${zh ? "邮箱" : "Email"}" />`;
    case "textarea":
      return `<Textarea${props("rows", "disabled")} maxLength={240} aria-label="${zh ? "评论" : "Comment"}" />`;
    case "slider":
      return `<Slider defaultValue={64}${props("step", "disabled")}>
  <SliderLabel>${zh ? "不透明度" : "Opacity"}</SliderLabel>
  <SliderControl${props("ticks")} />
</Slider>`;
    case "number-field":
      return `<Field name="width">
  <NumberField min={10} max={100} defaultValue={48}${props("step", "disabled")}>
    <FieldLabel>${zh ? "画板宽度" : "Canvas width"}</FieldLabel>
    <NumberFieldGroup unit="mm" />
  </NumberField>
</Field>`;
    case "select":
      return `<Select defaultValue="medium"${disabled}>
  <SelectLabel>${zh ? "优先级" : "Priority"}</SelectLabel>
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectPopup${props("alignItemWithTrigger")}>
    <SelectItem value="low">${zh ? "低" : "Low"}</SelectItem>
    <SelectItem value="medium">${zh ? "中" : "Medium"}</SelectItem>
    <SelectItem value="high">${zh ? "高" : "High"}</SelectItem>
    <SelectItem value="urgent">${zh ? "紧急" : "Urgent"}</SelectItem>
  </SelectPopup>
</Select>`;
    case "combobox":
      return `<Combobox${props("autoHighlight", "disabled")}
  items={[
    "Astro", "Next.js", "React Router", "TanStack Start", "Vite",
  ]}
>
  <ComboboxInputGroup>
    <ComboboxInput aria-label="${zh ? "框架" : "Framework"}" />
    <ComboboxClear aria-label="${zh ? "清空" : "Clear"}" />
    <ComboboxTrigger aria-label="${zh ? "显示选项" : "Toggle options"}" />
  </ComboboxInputGroup>
  <ComboboxPopup>
    <ComboboxEmpty>${zh ? "没有匹配的框架" : "No frameworks found"}</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxPopup>
</Combobox>`;
    case "dialog":
      return `<Dialog>
  <DialogTrigger render={<Button />}>${zh ? "重命名" : "Rename"}</DialogTrigger>
  <DialogPopup closeLabel="${zh ? "关闭" : "Close"}">
    <DialogTitle>${zh ? "重命名项目" : "Rename project"}</DialogTitle>
    <Input aria-label="${zh ? "名称" : "Name"}" defaultValue="Atlas" />
  </DialogPopup>
</Dialog>`;
    case "drawer":
      return `<Drawer swipeDirection="right">
  <DrawerTrigger render={<Button />}>${zh ? "偏好设置" : "Preferences"}</DrawerTrigger>
  <DrawerPopup side="right" closeLabel="${zh ? "关闭" : "Close"}">
    <DrawerTitle>${zh ? "偏好设置" : "Preferences"}</DrawerTitle>
    <label><Switch defaultChecked /> ${zh ? "显示参考线" : "Show guides"}</label>
  </DrawerPopup>
</Drawer>`;
    default:
      return "";
  }
}
