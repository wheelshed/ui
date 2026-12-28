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
import { Download, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { Locale } from "../docs/i18n";
import { componentHref } from "../docs/registry";
import { CopyButton } from "./copy";
import { Footer } from "./navigation";
import { RotationButton, useRotation, Wheel, wheelFile } from "./wheel";

const units = { mm: 1, cm: 10, in: 25.4 };
type Unit = keyof typeof units;
const unitNames = Object.keys(units) as Unit[];

function download(source: string) {
  const href = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
  const a = document.createElement("a");
  a.href = href;
  a.download = "reuleaux.svg";
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export default function Bench({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const wheel = useRotation(() => {
    const value = new URLSearchParams(location.search).get("angle") ?? "";
    return /^\d{1,3}$/.test(value) && Number(value) <= 360 ? Number(value) : 18;
  });
  const [mm, setMm] = useState(48);
  const [unit, setUnit] = useState<Unit>("mm");
  const [construction, setConstruction] = useState(true);
  const [bounds, setBounds] = useState(true);
  const width = mm / units[unit];
  const dimension = `${Number(width.toFixed(3))} ${unit}`;
  const angle = Math.round(wheel.angle * 1000) / 1000;
  const data = JSON.stringify(
    { width: Number(width.toFixed(6)), unit, angle, construction, bounds },
    null,
    2,
  );
  function reset() {
    wheel.rotate(18);
    setUnit("mm");
    setMm(48);
    setConstruction(true);
    setBounds(true);
  }
  return (
    <>
      <main id="main" tabIndex={-1} className="site-wrap page-main">
        <h1 className="page-heading">{zh ? "等宽曲线工作台" : "Constant-width workbench"}</h1>
        <p className="page-description">
          {zh
            ? "旋转勒洛三角形，观察它如何始终贴合正方形的四条边。"
            : "Rotate a Reuleaux triangle and watch how it stays in contact with all four sides of a square."}
        </p>
        <div className="mt-8 bench-panel grid min-w-0 overflow-hidden border border-ws-rule-strong bg-ws-surface-raised lg:grid-cols-[minmax(0,1fr)_330px]">
          <RulerFrame className="grid min-w-0 border-0 border-b border-ws-rule-tick lg:border-e lg:border-b-0">
            <DraftingCanvas className="grid h-full min-h-64 place-items-center px-2 sm:px-5 lg:min-h-[520px]">
              <Wheel
                angle={wheel.angle}
                scale={mm / 56}
                construction={construction}
                bounds={bounds}
                dimension={dimension}
                locale={locale}
              />
            </DraftingCanvas>
          </RulerFrame>
          <div className="bench-control flex min-w-0 flex-col gap-6 p-5 text-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between border-b border-ws-rule pb-3">
              <h2 className="text-base font-semibold">{zh ? "几何参数" : "Geometry"}</h2>
              <Button size="sm" variant="ghost" onClick={reset}>
                <RotateCcw className="size-3.5" />
                {zh ? "重置" : "Reset"}
              </Button>
            </div>
            <div className="bench-width grid grid-cols-[minmax(0,1fr)_76px] items-end gap-3">
              <Field>
                <NumberField
                  value={width}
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
            <Slider min={0} max={360} value={Math.round(wheel.angle)} onValueChange={wheel.rotate}>
              <div className="flex items-center gap-3">
                <SliderLabel>{zh ? "旋转角度" : "Rotation"}</SliderLabel>
                <SliderValue className="ms-auto">{([n]) => `${n}°`}</SliderValue>
                <RotationButton locale={locale} playing={wheel.playing} onClick={wheel.toggle} />
              </div>
              <SliderControl ticks={25} />
            </Slider>
            <div className="grid gap-4 border-y border-ws-rule py-5">
              <label className="flex cursor-pointer items-center justify-between">
                {zh ? "辅助线" : "Construction lines"}
                <Switch checked={construction} onCheckedChange={setConstruction} />
              </label>
              <label className="flex cursor-pointer items-center justify-between">
                {zh ? "边界与尺寸" : "Bounds and dimensions"}
                <Switch checked={bounds} onCheckedChange={setBounds} />
              </label>
            </div>
            <div className="mt-auto grid gap-3">
              <p className="text-[13px] leading-5 text-ws-muted">
                {zh
                  ? "导出的 SVG 保留实际尺寸和角度，省略辅助线。"
                  : "The SVG keeps the shape’s physical size and angle, without guides."}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  className="flex-1"
                  variant="solid"
                  onClick={() => download(wheelFile(angle, mm))}
                >
                  <Download />
                  {zh ? "导出 SVG" : "Export SVG"}
                </Button>
                <CopyButton
                  locale={locale}
                  label={zh ? "复制 JSON" : "Copy JSON"}
                  showLabel
                  text={data}
                  className="h-8"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ws-muted">
          <span>{zh ? "用到的组件" : "Built with"}</span>
          {["Number Field", "Slider", "Select", "Switch", "Ruler Frame", "Drafting Canvas"].map(
            (name) => (
              <a
                key={name}
                className="text-link"
                href={componentHref(name.toLowerCase().replace(" ", "-"))}
              >
                {name}
              </a>
            ),
          )}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
