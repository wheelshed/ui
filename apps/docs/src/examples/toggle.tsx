import { Toggle } from "@wheelshed/ui/toggle";

export default function ToggleDemo({ zh = false } = {}) {
  return <Toggle defaultPressed>{zh ? "吸附网格" : "Snap to grid"}</Toggle>;
}
