import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@wheelshed/ui/select";

export default function Languages() {
  return (
    <Select multiple defaultValue={["English"]}>
      <SelectTrigger className="w-60" aria-label="语言">
        <SelectValue>{(items: string[]) => items.join(", ") || "选择语言"}</SelectValue>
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
