import { Input, type InputProps } from "@wheelshed/ui/input";

export default function InputDemo({
  size = "md",
  mono = false,
  disabled = false,
  zh = false,
}: {
  size?: InputProps["size"];
  mono?: boolean;
  disabled?: boolean;
  zh?: boolean;
} = {}) {
  return (
    <Input
      type="email"
      size={size}
      mono={mono}
      disabled={disabled}
      aria-label={zh ? "邮箱" : "Email"}
      className="max-w-72"
      placeholder="you@example.com"
    />
  );
}
