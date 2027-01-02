import { Button } from "@wheelshed/ui/button";
import { Field, FieldLabel } from "@wheelshed/ui/field";
import { NumberField, NumberFieldGroup, NumberFieldScrubArea } from "@wheelshed/ui/number-field";
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@wheelshed/ui/select";
import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";
import { Switch } from "@wheelshed/ui/switch";
import { ArrowLeftRight, ArrowUpRight, ChevronDown, Download, RotateCcw } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { CATALOG, partNumber } from "../docs/catalog";
import { collectionHref } from "../docs/collection";
import { benchHref, drawingHref } from "../docs/distribution";
import { defaults, drawingQuery, parseDrawing, type Unit, unitNames, units } from "../docs/drawing";
import { componentHref } from "../docs/registry";
import { wheelFile } from "../docs/reuleaux";
import { CopyButton } from "./copy";
import { RotationButton, useRotation, Wheel } from "./wheel";

function download(source: string) {
  const href = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
  const a = document.createElement("a");
  a.href = href;
  a.download = "reuleaux.svg";
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

const parts = ["number-field", "select", "slider", "switch", "drafting-canvas", "ruler-frame"].map(
  (slug) => CATALOG.find((entry) => entry.slug === slug)!,
);

function Parts() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const title = "使用的组件";
  return (
    <div className="parts-list" data-open={open || undefined}>
      <div className="parts-heading">
        <h2 className="bench-caption">
          <span>{title}</span>
          <button
            type="button"
            className="ws-focus"
            aria-controls={id}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {title} <ChevronDown size={16} aria-hidden="true" />
          </button>
        </h2>
        <a href={collectionHref({ install: true, selected: parts.map((part) => part.slug) })}>
          安装这 {parts.length} 个 <ArrowUpRight className="size-3.5" />
        </a>
      </div>
      <ul id={id}>
        {parts.map((part) => (
          <li key={part.slug}>
            <a data-part={part.slug} href={componentHref(part.slug)}>
              <span className="part-number" aria-hidden="true">
                {partNumber(part.slug)}
              </span>
              <span>{part.titleZh}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Width({
  mm,
  unit,
  setMm,
  setUnit,
}: {
  mm: number;
  unit: Unit;
  setMm: (n: number) => void;
  setUnit: (u: Unit) => void;
}) {
  return (
    <div className="bench-width">
      <Field>
        <NumberField
          value={mm / units[unit]}
          onValueChange={(n) => {
            if (n !== null) setMm(Math.min(72, Math.max(12, n * units[unit])));
          }}
          min={12 / units[unit]}
          max={72 / units[unit]}
          step={unit === "in" ? 0.05 : 1 / units[unit]}
          format={{ maximumFractionDigits: 3 }}
          snapOnStep={false}
          locale="zh-CN"
        >
          <NumberFieldScrubArea>
            <FieldLabel>宽度</FieldLabel>
            <ArrowLeftRight aria-hidden="true" className="size-3.5 text-ws-label" />
          </NumberFieldScrubArea>
          <NumberFieldGroup incrementLabel="增加" decrementLabel="减少" />
        </NumberField>
      </Field>
      <div>
        <Select
          items={unitNames.map((value) => ({ label: value, value }))}
          value={unit}
          onValueChange={(v) => {
            if (v) setUnit(v);
          }}
        >
          <SelectLabel>单位</SelectLabel>
          <SelectTrigger className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {unitNames.map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </div>
    </div>
  );
}

export function Instrument({ expanded = false }: { expanded?: boolean }) {
  const id = useId();
  const [initial] = useState(() => (expanded ? parseDrawing(location.search) : defaults));
  const wheel = useRotation(initial.angle);
  const [mm, setMm] = useState(initial.mm);
  const [unit, setUnit] = useState<Unit>(initial.unit);
  const [construction, setConstruction] = useState(initial.construction);
  const [bounds, setBounds] = useState(initial.bounds);
  const width = mm / units[unit];
  const dimension = `${Number(width.toFixed(3))} ${unit}`;
  const angle = Number(wheel.angle.toFixed(3));
  const data = JSON.stringify(
    { width: Number(width.toFixed(6)), unit, angle, construction, bounds },
    null,
    2,
  );
  const query = drawingQuery({ mm, unit, angle, construction, bounds });
  const href = query ? benchHref + query : drawingHref;

  useEffect(() => {
    if (!expanded || wheel.playing || location.pathname !== benchHref) return;
    const timer = window.setTimeout(() => {
      if (location.pathname === benchHref) history.replaceState(history.state, "", href);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [expanded, href, wheel.playing]);

  function reset() {
    wheel.rotate(defaults.angle);
    setUnit(defaults.unit);
    setMm(defaults.mm);
    setConstruction(defaults.construction);
    setBounds(defaults.bounds);
  }

  return (
    <section
      className="bench-panel specimen"
      data-expanded={expanded || undefined}
      aria-label="等宽曲线工作台"
    >
      <Wheel
        id={id}
        angle={wheel.angle}
        scale={mm / defaults.mm}
        construction={construction}
        bounds={bounds}
        dimension={dimension}
        rotate={wheel.rotate}
        href={expanded ? undefined : href}
        unit={unit}
      />
      <div className="bench-control">
        <div className="bench-heading">
          <h2 className="bench-caption">几何参数</h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={reset}
            aria-label={expanded ? undefined : "重置几何参数"}
          >
            <RotateCcw className="size-3.5" />
            <span>重置</span>
          </Button>
        </div>
        <Width unit={unit} mm={mm} setMm={setMm} setUnit={setUnit} />
        <Slider
          className="rotation-scale"
          min={0}
          max={360}
          value={Math.round(wheel.angle)}
          onValueChange={wheel.rotate}
        >
          <div className="rotation-title">
            <SliderLabel>旋转角度</SliderLabel>
            <SliderValue>{([n]) => `${n}°`}</SliderValue>
            <RotationButton playing={wheel.playing} onClick={wheel.toggle} />
          </div>
          <SliderControl ticks={33} aria-controls={id} />
          <div className="scale-range" aria-hidden="true">
            <span>0°</span>
            <span>180°</span>
            <span>360°</span>
          </div>
        </Slider>
        <div className="bench-toggles">
          <label>
            <span>辅助线</span>
            <Switch checked={construction} onCheckedChange={setConstruction} />
          </label>
          <label>
            <span>尺寸标注</span>
            <Switch checked={bounds} onCheckedChange={setBounds} />
          </label>
        </div>
      </div>
      <div className="bench-output">
        <Parts />
        <div className="drawing-export">
          {expanded && <p>导出的 SVG 保留实际尺寸与角度，省略辅助线。</p>}
          <Button variant="solid" onClick={() => download(wheelFile(angle, mm))}>
            <Download />
            导出 SVG
          </Button>
          <CopyButton label="复制 JSON" showLabel text={data} />
          {expanded && (
            <CopyButton
              label="复制工作台链接"
              text={new URL(href, location.origin).href}
              showLabel
            />
          )}
        </div>
      </div>
    </section>
  );
}
