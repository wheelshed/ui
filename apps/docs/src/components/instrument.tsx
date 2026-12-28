import { Button } from "@wheelshed/ui/button";
import { DraftingCanvas } from "@wheelshed/ui/drafting-canvas";
import { Field, FieldLabel } from "@wheelshed/ui/field";
import { NumberField, NumberFieldGroup, NumberFieldScrubArea } from "@wheelshed/ui/number-field";
import { RulerFrame } from "@wheelshed/ui/ruler-frame";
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
import { ArrowLeftRight, ArrowUpRight, Download, RotateCcw, RotateCw } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { CATALOG, partNumber } from "../docs/catalog";
import { benchHref } from "../docs/distribution";
import { defaults, drawingQuery, parseDrawing, type Unit, unitNames, units } from "../docs/drawing";
import type { Locale } from "../docs/i18n";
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

function Parts({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <div className="parts-list">
      <h2 className="bench-caption">{zh ? "使用的组件" : "Built with"}</h2>
      <ul>
        {parts.map((part) => (
          <li key={part.slug}>
            <a data-part={part.slug} href={componentHref(part.slug)}>
              <span className="part-number" aria-hidden="true">
                {partNumber(part.slug)}
              </span>
              {zh ? part.titleZh : part.title}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Width({
  locale,
  mm,
  unit,
  setMm,
  setUnit,
}: {
  locale: Locale;
  mm: number;
  unit: Unit;
  setMm: (n: number) => void;
  setUnit: (u: Unit) => void;
}) {
  const zh = locale === "zh";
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
          locale={zh ? "zh-CN" : "en-US"}
        >
          <NumberFieldScrubArea>
            <FieldLabel>{zh ? "宽度" : "Width"}</FieldLabel>
            <ArrowLeftRight aria-hidden="true" className="size-3.5 text-ws-label" />
          </NumberFieldScrubArea>
          <NumberFieldGroup
            incrementLabel={zh ? "增加" : "Increase"}
            decrementLabel={zh ? "减少" : "Decrease"}
          />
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
          <SelectLabel>{zh ? "单位" : "Unit"}</SelectLabel>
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

export function Instrument({ locale, expanded = false }: { locale: Locale; expanded?: boolean }) {
  const zh = locale === "zh";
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
  const href = benchHref + drawingQuery({ mm, unit, angle, construction, bounds });

  useEffect(() => {
    if (!expanded || wheel.playing || location.pathname !== benchHref) return;
    // Commit only settled edits. Continuous motion must not flood browser history.
    const timer = window.setTimeout(() => history.replaceState(history.state, "", href), 180);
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
      aria-label={zh ? "等宽曲线工作台" : "Constant-width workbench"}
    >
      <div className="paper">
        <RulerFrame originPip={false} className="plate-ruler">
          <DraftingCanvas dots={false} className="drawing-field">
            <div className="plate-caption">
              <span>{zh ? "勒洛三角形" : "Reuleaux triangle"}</span>
              {!expanded && (
                <a href={href}>
                  {zh ? "打开工作台" : "Open workbench"} <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
            <Wheel
              id={id}
              angle={wheel.angle}
              scale={mm / 48}
              construction={construction}
              bounds={bounds}
              dimension={dimension}
              locale={locale}
              rotate={wheel.rotate}
            />
            <div className="turn-hint">
              <RotateCw aria-hidden="true" className="size-4" />
              {zh ? "拖动图形旋转" : "Drag to rotate"}
            </div>
          </DraftingCanvas>
        </RulerFrame>
      </div>
      <div className="bench-control">
        <div className="bench-heading">
          <h2 className="bench-caption">{zh ? "几何参数" : "Geometry"}</h2>
          <Button size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="size-3.5" />
            {zh ? "重置" : "Reset"}
          </Button>
        </div>
        <Width locale={locale} unit={unit} mm={mm} setMm={setMm} setUnit={setUnit} />
        <Slider
          className="rotation-scale"
          min={0}
          max={360}
          value={Math.round(wheel.angle)}
          onValueChange={wheel.rotate}
        >
          <div className="rotation-title">
            <SliderLabel>{zh ? "旋转角度" : "Rotation"}</SliderLabel>
            <SliderValue>{([n]) => `${n}°`}</SliderValue>
            <RotationButton locale={locale} playing={wheel.playing} onClick={wheel.toggle} />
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
            <span>{zh ? "辅助线" : "Construction"}</span>
            <Switch checked={construction} onCheckedChange={setConstruction} />
          </label>
          <label>
            <span>{zh ? "尺寸标注" : "Dimensions"}</span>
            <Switch checked={bounds} onCheckedChange={setBounds} />
          </label>
        </div>
      </div>
      <div className="bench-output">
        <Parts locale={locale} />
        <div className="drawing-export">
          {expanded && (
            <p>
              {zh
                ? "导出的 SVG 保留实际尺寸和角度，省略辅助线。"
                : "SVG keeps the physical size and angle, without guides."}
            </p>
          )}
          <Button variant="solid" onClick={() => download(wheelFile(angle, mm))}>
            <Download />
            {zh ? "导出 SVG" : "Export SVG"}
          </Button>
          <CopyButton
            locale={locale}
            label={zh ? "复制 JSON" : "Copy JSON"}
            className={expanded ? undefined : "copy-drawing"}
            showLabel={expanded}
            text={data}
          />
          {expanded && (
            <CopyButton
              locale={locale}
              label={zh ? "复制工作台链接" : "Copy link"}
              text={new URL(href, location.origin).href}
              showLabel
            />
          )}
        </div>
      </div>
    </section>
  );
}
