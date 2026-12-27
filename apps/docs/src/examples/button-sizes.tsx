import { Button } from "@wheelshed/ui/button";
import { Plus } from "lucide-react";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
