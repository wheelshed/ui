import { Toggle, type ToggleProps } from "@wheelshed/ui/toggle";

export default function ToggleDemo({
  variant = "hardware",
  size = "md",
  disabled = false,
}: {
  variant?: ToggleProps["variant"];
  size?: ToggleProps["size"];
  disabled?: boolean;
} = {}) {
  return (
    <Toggle variant={variant} size={size} disabled={disabled} defaultPressed>
      吸附网格
    </Toggle>
  );
}
