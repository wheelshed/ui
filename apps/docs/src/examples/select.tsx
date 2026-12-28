import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@wheelshed/ui/select";

export default function Priority({
  alignItemWithTrigger = false,
  disabled = false,
  zh = false,
} = {}) {
  const priorities = [
    { value: "low", label: zh ? "低" : "Low" },
    { value: "medium", label: zh ? "中" : "Medium" },
    { value: "high", label: zh ? "高" : "High" },
    { value: "urgent", label: zh ? "紧急" : "Urgent" },
  ];
  return (
    <div className="w-full max-w-56">
      <Select items={priorities} disabled={disabled} defaultValue="medium">
        <SelectLabel>{zh ? "优先级" : "Priority"}</SelectLabel>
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
