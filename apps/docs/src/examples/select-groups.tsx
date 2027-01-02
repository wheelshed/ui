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

export default function PaperSize() {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label="纸张">
        <SelectValue placeholder="选择纸张" />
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
