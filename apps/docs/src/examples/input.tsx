import { Input } from "@wheelshed/ui/input";

export default function InputDemo({ zh = false } = {}) {
  return (
    <Input
      type="email"
      aria-label={zh ? "邮箱" : "Email"}
      className="max-w-72"
      placeholder="you@example.com"
    />
  );
}
