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
  const id = useId();
  const [open, setOpen] = useState(false);
  const title = zh ? "使用的组件" : "Built with";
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
          {zh ? `安装这 ${parts.length} 个` : `Install all ${parts.length}`}{" "}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
      <ul id={id}>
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
  const query = drawingQuery({ mm, unit, angle, construction, bounds });
  const href = query ? benchHref + query : drawingHref;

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
      <Wheel
        id={id}
        angle={wheel.angle}
        scale={mm / defaults.mm}
        construction={construction}
        bounds={bounds}
        dimension={dimension}
        locale={locale}
        rotate={wheel.rotate}
        href={expanded ? undefined : href}
        unit={unit}
      />
      <div className="bench-control">
        <div className="bench-heading">
          <h2 className="bench-caption">{zh ? "几何参数" : "Geometry"}</h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={reset}
            aria-label={expanded ? undefined : zh ? "重置几何参数" : "Reset geometry"}
          >
            <RotateCcw className="size-3.5" />
            <span>{zh ? "重置" : "Reset"}</span>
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
            showLabel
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
