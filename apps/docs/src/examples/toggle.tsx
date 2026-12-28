import { Toggle, type ToggleProps } from "@wheelshed/ui/toggle";

export default function ToggleDemo({
  variant = "hardware",
  size = "md",
  disabled = false,
  zh = false,
}: {
  variant?: ToggleProps["variant"];
  size?: ToggleProps["size"];
  disabled?: boolean;
  zh?: boolean;
} = {}) {
  return (
    <Toggle variant={variant} size={size} disabled={disabled} defaultPressed>
      {zh ? "吸附网格" : "Snap to grid"}
    </Toggle>
  );
}
