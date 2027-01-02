import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@wheelshed/ui/select";

export default function Priority({ alignItemWithTrigger = false, disabled = false } = {}) {
  const priorities = [
    { value: "low", label: "低" },
    { value: "medium", label: "中" },
    { value: "high", label: "高" },
    { value: "urgent", label: "紧急" },
  ];
  return (
    <div className="w-full max-w-56">
      <Select items={priorities} disabled={disabled} defaultValue="medium">
        <SelectLabel>优先级</SelectLabel>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={alignItemWithTrigger}>
          {priorities.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
