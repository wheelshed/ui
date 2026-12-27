import { DraftingCanvas } from "@wheelshed/ui/drafting-canvas";
import { RulerFrame } from "@wheelshed/ui/ruler-frame";

export default function Rulers() {
  return (
    <RulerFrame className="w-full max-w-sm rounded-ws-md">
      <DraftingCanvas className="grid h-40 place-items-center">
        <div className="grid h-24 w-36 place-items-center border border-ws-accent bg-ws-accent-subtle font-ws-mono text-xs">
          144 × 96
        </div>
      </DraftingCanvas>
    </RulerFrame>
  );
}
