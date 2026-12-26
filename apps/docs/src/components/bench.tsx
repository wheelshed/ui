import {
  Button,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  Meter,
  MeterLabel,
  MeterTrack,
  MeterValue,
  NumberField,
  NumberFieldGroup,
  NumberFieldScrubArea,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  SliderControl,
  SliderLabel,
  SliderValue,
  Switch,
  Toggle,
  ToggleGroup,
  useToastManager,
} from "@wheelshed/ui";
import { useEffect, useState } from "react";

const CX = 32;
const CY = 35.713;
const R = 48;
const RV = R / Math.sqrt(3);
const BASE_ANGLES = [-90, 30, 150];

function angleDiffDeg(a: number, b: number) {
  const d = ((((a - b + 180) % 360) + 360) % 360) - 180;
  return Math.abs(d);
}

function reuleauxBounds(rotDeg: number) {
  const verts = BASE_ANGLES.map((base) => {
    const rad = ((base + rotDeg) * Math.PI) / 180;
    return { x: CX + RV * Math.cos(rad), y: CY + RV * Math.sin(rad) };
  });
  const opp = BASE_ANGLES.map((base) => base + rotDeg + 180);

  let minX = Math.min(verts[0]!.x, verts[1]!.x, verts[2]!.x);
  let maxX = Math.max(verts[0]!.x, verts[1]!.x, verts[2]!.x);
  let minY = Math.min(verts[0]!.y, verts[1]!.y, verts[2]!.y);
  let maxY = Math.max(verts[0]!.y, verts[1]!.y, verts[2]!.y);

  for (let j = 0; j < 3; j++) {
    if (angleDiffDeg(0, opp[j]!) <= 30) maxX = Math.max(maxX, verts[j]!.x + R);
    if (angleDiffDeg(180, opp[j]!) <= 30) minX = Math.min(minX, verts[j]!.x - R);
    if (angleDiffDeg(90, opp[j]!) <= 30) maxY = Math.max(maxY, verts[j]!.y + R);
    if (angleDiffDeg(-90, opp[j]!) <= 30) minY = Math.min(minY, verts[j]!.y - R);
  }
  return { minX, maxX, minY, maxY };
}

export function InstrumentBench() {
  const [angle, setAngle] = useState(30);
  const [widthMm, setWidthMm] = useState(48);
  const [mode, setMode] = useState<"solid" | "construct">("construct");
  const [autoSpin, setAutoSpin] = useState(false);
  const [showSquare, setShowSquare] = useState(true);
  const [unit, setUnit] = useState<string>("mm");
  const toast = useToastManager();

  useEffect(() => {
    if (!autoSpin) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(32, now - last) / 16.6667;
      last = now;
      setAngle((prev) => (prev + 0.45 * dt) % 360);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [autoSpin]);

  const b = reuleauxBounds(angle);
  const normAngle = Math.round(((angle % 360) + 360) % 360);
  const flipped = normAngle > 90 && normAngle < 270;
  const specText = `W = ${widthMm} ${unit} · θ = ${normAngle}° · MODE = ${mode.toUpperCase()}`;

  return (
    <section
      aria-label="Interactive instrument workbench"
      className="grid grid-cols-1 border border-ws-rule bg-ws-bg lg:grid-cols-[1.08fr_0.92fr]"
    >
      {/* Left: Live Geometric Plate */}
      <div className="relative flex min-h-[340px] flex-col items-center justify-center border-b border-ws-rule p-8 lg:border-r lg:border-b-0">
        <div className="absolute top-3.5 left-4 font-ws-mono text-[10px] uppercase tracking-[0.1em] text-ws-label tabular-nums">
          SPECIMEN 01A · REULEAUX SQUARE-BORE
        </div>
        <div className="absolute top-3.5 right-4 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label tabular-nums">
          θ {normAngle}°
        </div>

        <svg
          viewBox="-14 -10.287 92 92"
          className="w-[244px] sm:w-[272px] aspect-square overflow-visible select-none"
          aria-label="Live Reuleaux wheel specimen controlled by Wheel Shed UI components"
        >
          <defs>
            <radialGradient id="bench-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="64%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="92%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask
              id="bench-mask"
              maskUnits="userSpaceOnUse"
              x="-14"
              y="-10.287"
              width="92"
              height="92"
            >
              <circle cx="32" cy="35.713" r="44" fill="url(#bench-fade)" />
            </mask>
          </defs>

          <g>
            <line
              x1="-3"
              y1="35.713"
              x2="67"
              y2="35.713"
              stroke="var(--ws-rule)"
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="32"
              y1="0.713"
              x2="32"
              y2="70.713"
              stroke="var(--ws-rule)"
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx="32"
              cy="35.713"
              r="27.713"
              fill="none"
              stroke="var(--ws-rule)"
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          <g
            style={{
              transformOrigin: "32px 35.713px",
              transform: `rotate(${angle.toFixed(2)}deg)`,
            }}
          >
            <g mask="url(#bench-mask)">
              <circle
                cx="32"
                cy="8"
                r="48"
                fill="none"
                stroke="var(--ws-rule-tick)"
                strokeWidth="0.75"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="56"
                cy="49.569"
                r="48"
                fill="none"
                stroke="var(--ws-rule-tick)"
                strokeWidth="0.75"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="8"
                cy="49.569"
                r="48"
                fill="none"
                stroke="var(--ws-rule-tick)"
                strokeWidth="0.75"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {mode === "solid" ? (
              <path
                fill="var(--ws-ink)"
                fillRule="evenodd"
                d="M32 8A48 48 0 0 1 56 49.569A48 48 0 0 1 8 49.569A48 48 0 0 1 32 8ZM24 27.713H40V43.713H24Z"
              />
            ) : (
              <g fill="none">
                <polygon
                  points="32,8 56,49.569 8,49.569"
                  stroke="var(--ws-rule-strong)"
                  strokeWidth="0.22"
                />
                <path
                  d="M32 8 A48 48 0 0 1 56 49.569 A48 48 0 0 1 8 49.569 A48 48 0 0 1 32 8"
                  stroke="var(--ws-ink)"
                  strokeWidth="0.46"
                />
                <rect
                  x="24"
                  y="27.713"
                  width="16"
                  height="16"
                  stroke="var(--ws-ink)"
                  strokeWidth="0.36"
                />
                <line
                  x1="32"
                  y1="8"
                  x2="32"
                  y2="56"
                  stroke="var(--ws-rule-strong)"
                  strokeWidth="0.2"
                />
                <path
                  d="M 27.5 15.794 A 9 9 0 0 0 36.5 15.794"
                  stroke="var(--ws-rule-strong)"
                  strokeWidth="0.2"
                />
                <text
                  x="38.4"
                  y="22.8"
                  textAnchor="middle"
                  transform={flipped ? "rotate(180 38.4 21.9)" : undefined}
                  fill="var(--ws-label)"
                  fontFamily="var(--ws-font-mono)"
                  fontSize="2.55"
                  paintOrder="stroke"
                  stroke="var(--ws-bg)"
                  strokeWidth="2.2"
                >
                  R = {widthMm}
                </text>
              </g>
            )}

            <circle cx="32" cy="8" r="1.05" fill="var(--ws-accent)" />
            <circle cx="56" cy="49.569" r="1.05" fill="var(--ws-accent)" />
            <circle cx="8" cy="49.569" r="1.05" fill="var(--ws-accent)" />
          </g>

          <g>
            <line
              x1={b.minX}
              y1={b.minY - 7.2}
              x2={b.minX}
              y2={b.maxY + 7.2}
              stroke="var(--ws-rule-strong)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={b.maxX}
              y1={b.minY - 7.2}
              x2={b.maxX}
              y2={b.maxY + 7.2}
              stroke="var(--ws-rule-strong)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            {showSquare ? (
              <>
                <line
                  x1={b.minX - 4.5}
                  y1={b.minY}
                  x2={b.maxX + 4.5}
                  y2={b.minY}
                  stroke="var(--ws-rule-strong)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1={b.minX - 4.5}
                  y1={b.maxY}
                  x2={b.maxX + 4.5}
                  y2={b.maxY}
                  stroke="var(--ws-rule-strong)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            ) : null}
            <text
              x={(b.minX + b.maxX) / 2}
              y={b.minY - 4.5}
              textAnchor="middle"
              fill="var(--ws-label)"
              fontFamily="var(--ws-font-mono)"
              fontSize="2.75"
              letterSpacing="0.08em"
              paintOrder="stroke"
              stroke="var(--ws-bg)"
              strokeWidth="2.8"
            >
              W = {widthMm}
            </text>
          </g>
        </svg>

        <div className="mt-2 font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label tabular-nums">
          {specText}
        </div>
      </div>

      {/* Right: Instrument Control Panel dogfooding @wheelshed/ui */}
      <div className="flex flex-col justify-between gap-5 p-6">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-ws-mono text-[10.5px] uppercase tracking-[0.1em] text-ws-label">
              Calibration Console
            </span>
            <ToggleGroup
              value={[mode]}
              onValueChange={(vals) => {
                const next = vals[0];
                if (next === "solid" || next === "construct") setMode(next);
              }}
            >
              <Toggle value="solid" size="sm">
                Solid
              </Toggle>
              <Toggle value="construct" size="sm">
                Construct
              </Toggle>
            </ToggleGroup>
          </div>

          <Slider
            value={Math.round(angle)}
            onValueChange={(val) => {
              setAutoSpin(false);
              setAngle(typeof val === "number" ? val : (val[0] ?? 0));
            }}
            min={0}
            max={360}
            step={1}
          >
            <div className="flex items-center justify-between">
              <SliderLabel>Rotation Angle (θ)</SliderLabel>
              <SliderValue>{(v) => `${v}°`}</SliderValue>
            </div>
            <SliderControl ticks={17} />
          </Slider>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField
              value={widthMm}
              onValueChange={(v) => {
                if (typeof v === "number") setWidthMm(v);
              }}
              min={24}
              max={96}
              step={2}
            >
              <NumberFieldScrubArea>Constant Width</NumberFieldScrubArea>
              <NumberFieldGroup unit={unit} />
            </NumberField>

            <div className="flex flex-col gap-1.5">
              <span className="font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label">
                Display Unit
              </span>
              <Select
                value={unit}
                onValueChange={(val) => {
                  if (typeof val === "string") setUnit(val);
                }}
              >
                <SelectTrigger className="w-full min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup>
                  <SelectItem value="mm">Millimeters (mm)</SelectItem>
                  <SelectItem value="cm">Centimeters (cm)</SelectItem>
                  <SelectItem value="pt">Typographic (pt)</SelectItem>
                </SelectPopup>
              </Select>
            </div>
          </div>

          <Meter value={Math.round((normAngle / 360) * 100)} min={0} max={100}>
            <div className="flex items-center justify-between">
              <MeterLabel>Revolution Phase</MeterLabel>
              <MeterValue>{() => `${Math.round((normAngle / 360) * 100)}%`}</MeterValue>
            </div>
            <MeterTrack notches={6} />
          </Meter>

          <Separator />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-muted">
                Bounding Square
              </span>
              <Switch checked={showSquare} onCheckedChange={setShowSquare} />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-muted">
                Idle Drive
              </span>
              <Switch checked={autoSpin} onCheckedChange={setAutoSpin} />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ws-rule pt-4">
          <Dialog>
            <DialogTrigger render={<Button variant="default" />}>Export Spec</DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Reuleaux Specimen Specification</DialogTitle>
                <DialogDescription>
                  Generated live from the Wheel Shed calibration console using Base UI Dialog.
                </DialogDescription>
              </DialogHeader>
              <pre className="m-0 overflow-x-auto rounded-ws-sm border border-ws-rule bg-ws-bg p-3 font-ws-mono text-[11px] leading-relaxed text-ws-ink">
                {JSON.stringify(
                  {
                    specimen: "1A",
                    constantWidth: `${widthMm}${unit}`,
                    angleDeg: normAngle,
                    viewMode: mode,
                    boundingSquare: showSquare,
                  },
                  null,
                  2,
                )}
              </pre>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Close</DialogClose>
                <DialogClose
                  render={
                    <Button
                      variant="solid"
                      onClick={() => {
                        navigator.clipboard?.writeText(specText).catch(() => {});
                        toast.add({
                          title: "Spec Copied",
                          description: specText,
                          type: "success",
                        });
                      }}
                    />
                  }
                >
                  Copy Spec
                </DialogClose>
              </DialogFooter>
            </DialogPopup>
          </Dialog>

          <Button
            variant="solid"
            onClick={() => {
              const cmd = "pnpm add @wheelshed/ui @base-ui/react";
              navigator.clipboard?.writeText(cmd).catch(() => {});
              toast.add({
                title: "Install Command Copied",
                description: cmd,
              });
            }}
          >
            Copy Install
          </Button>
        </div>
      </div>
    </section>
  );
}
