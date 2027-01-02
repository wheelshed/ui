import { Input, type InputProps } from "@wheelshed/ui/input";

export default function InputDemo({
  size = "md",
  mono = false,
  disabled = false,
}: {
  size?: InputProps["size"];
  mono?: boolean;
  disabled?: boolean;
} = {}) {
  return (
    <Input
      type="email"
      size={size}
      mono={mono}
      disabled={disabled}
      aria-label="邮箱"
      className="max-w-72"
      placeholder="you@example.com"
    />
  );
}
