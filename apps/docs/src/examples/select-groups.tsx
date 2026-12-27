import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@wheelshed/ui/select";

export default function PaperSize({ zh = false } = {}) {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label={zh ? "纸张" : "Paper"}>
        <SelectValue placeholder={zh ? "选择纸张" : "Select paper"} />
      </SelectTrigger>
      <SelectPopup align="end">
        <SelectGroup>
          <SelectGroupLabel>ISO</SelectGroupLabel>
          <SelectItem value="A4">A4</SelectItem>
          <SelectItem value="A3">A3</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>US</SelectGroupLabel>
          <SelectItem value="Letter">Letter</SelectItem>
          <SelectItem disabled value="Legal">
            Legal
          </SelectItem>
        </SelectGroup>
      </SelectPopup>
    </Select>
  );
}
