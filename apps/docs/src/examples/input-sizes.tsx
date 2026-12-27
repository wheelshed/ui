import { Input } from "@wheelshed/ui/input";

export default function InputSizes() {
  return (
    <div className="grid w-full max-w-72 gap-3">
      <Input size="sm" aria-label="Small" placeholder="Small" />
      <Input size="md" aria-label="Medium" placeholder="Medium" />
      <Input size="lg" aria-label="Large" placeholder="Large" />
    </div>
  );
}
