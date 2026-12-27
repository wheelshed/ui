import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@wheelshed/ui/select";

export default function Languages({ zh = false } = {}) {
  return (
    <Select multiple defaultValue={["English"]}>
      <SelectTrigger className="w-60" aria-label={zh ? "语言" : "Languages"}>
        <SelectValue>
          {(items: string[]) => items.join(", ") || (zh ? "选择语言" : "Choose languages")}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {["English", "中文", "Deutsch", "Français"].map((language) => (
          <SelectItem key={language} value={language}>
            {language}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
