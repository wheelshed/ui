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
      return `<Slider defaultValue={64}${props("step", "disabled")}><SliderLabel>${zh ? "不透明度" : "Opacity"}</SliderLabel><SliderControl${props("ticks")} /></Slider>`;
    case "number-field":
      return `<NumberField defaultValue={48}${props("step", "disabled")}><NumberFieldGroup unit="mm" /></NumberField>`;
    case "select":
      return `<Select defaultValue="medium"${disabled}><SelectTrigger><SelectValue /></SelectTrigger><SelectPopup${props("alignItemWithTrigger")}><SelectItem value="medium">${zh ? "中" : "Medium"}</SelectItem></SelectPopup></Select>`;
    default:
      return "";
  }
}
