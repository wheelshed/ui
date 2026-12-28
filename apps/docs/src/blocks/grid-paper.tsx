"use client";

import { Button } from "@wheelshed/ui/button";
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
import { Toggle } from "@wheelshed/ui/toggle";
import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { Download, Grid2X2, Grip, Rows3 } from "lucide-react";
import { useRef, useState } from "react";

const sizes = [
  { value: "A4", label: "A4", width: 210, height: 297 },
  { value: "A5", label: "A5", width: 148, height: 210 },
  { value: "Letter", label: "US Letter", width: 215.9, height: 279.4 },
];

export default function GridPaper({ zh = false } = {}) {
  const [size, setSize] = useState("A4");
  const [landscape, setLandscape] = useState(false);
  const [pattern, setPattern] = useState("grid");
  const [spacing, setSpacing] = useState(5);
  const [margin, setMargin] = useState(true);
  const paper = useRef<SVGSVGElement>(null);
  const sheet = sizes.find((item) => item.value === size) ?? sizes[0]!;
  const width = landscape ? sheet.height : sheet.width;
  const height = landscape ? sheet.width : sheet.height;
  const inset = margin ? 10 : 0;
  const styles = [
    { id: "grid", label: zh ? "方格" : "Grid", icon: Grid2X2 },
    { id: "dots", label: zh ? "点阵" : "Dots", icon: Grip },
    { id: "lines", label: zh ? "横线" : "Lines", icon: Rows3 },
  ];

  // Each viewBox unit is one millimeter. Center the ruling and keep it inside the margins.
  function marks(length: number) {
    const count = Math.floor((length / 2 - inset) / spacing);
    return Array.from({ length: 2 * count + 1 }, (_, i) => length / 2 + (i - count) * spacing);
  }
  const xs = marks(width);
  const ys = marks(height);
  const dots = pattern === "dots";
  const path = dots
    ? ys.map((y) => xs.map((x) => `M${x} ${y}h0`).join("")).join("")
    : ys.map((y) => `M${inset} ${y}H${width - inset}`).join("") +
      (pattern === "grid" ? xs.map((x) => `M${x} ${inset}V${height - inset}`).join("") : "");

  function download() {
    if (!paper.current) return;
    const svg = new XMLSerializer().serializeToString(paper.current);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    link.download = `${size}-${pattern}-${spacing}mm.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <div
      data-slot="grid-paper"
      className="@container w-full overflow-hidden rounded-ws-md border border-ws-rule-tick bg-ws-surface-raised text-ws-ink"
    >
      <div className="grid @2xl:grid-cols-[1fr_19rem]">
        <div className="relative flex min-w-0 flex-col items-center justify-center gap-4 border-b border-ws-rule bg-ws-surface p-5 @2xl:border-e @2xl:border-b-0 @2xl:p-7">
          <div className="flex h-48 w-full items-center justify-center @sm:h-64 @2xl:h-80 [&>svg]:w-auto [&>svg]:h-auto [&>svg]:max-h-full [&>svg]:max-w-full [&>svg]:shadow-ws-popup [&>svg]:ring-1 [&>svg]:ring-ws-rule-strong [&_rect]:fill-[#f7f5ef] [&_path]:[vector-effect:non-scaling-stroke] [&_path]:[stroke-width:0.5px] [&_path[stroke-linecap=round]]:[stroke-width:1px]">
            <svg
              ref={paper}
              width={`${width}mm`}
              height={`${height}mm`}
              viewBox={`0 0 ${width} ${height}`}
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label={zh ? "纸张预览" : "Paper preview"}
            >
              <rect width={width} height={height} fill="white" />
              <path
                d={path}
                fill="none"
                stroke={dots ? "#3e5157" : "#849293"}
                strokeWidth={dots ? 0.7 : 0.23}
                strokeLinecap={dots ? "round" : "butt"}
              />
            </svg>
          </div>
          <span className="font-ws-mono text-xs text-ws-muted tabular-nums">
            {width} × {height} mm
          </span>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-5 p-5 text-sm @sm:p-6">
          <div>
            <Select
              items={sizes}
              value={size}
              onValueChange={(value) => {
                if (value) setSize(value);
              }}
            >
              <SelectLabel>{zh ? "纸张尺寸" : "Paper size"}</SelectLabel>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                {sizes.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </div>
          <div>
            <div className="mb-1.5 font-medium">{zh ? "样式" : "Pattern"}</div>
            <ToggleGroup
              className="w-full"
              aria-label={zh ? "样式" : "Pattern"}
              value={[pattern]}
              onValueChange={([next]) => {
                if (next) setPattern(next);
              }}
            >
              {styles.map(({ id, label, icon: Icon }) => (
                <Toggle
                  key={id}
                  variant="surface"
                  value={id}
                  className="flex-1 gap-1.5 px-1.5 text-[13px]"
                >
                  <Icon size={14} className="hidden @xs:block" /> {label}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>
          <Slider min={3} max={20} step={1} value={spacing} onValueChange={setSpacing}>
            <div className="flex items-center justify-between">
              <SliderLabel>{zh ? "间距" : "Spacing"}</SliderLabel>
              <SliderValue>{([value]) => `${value} mm`}</SliderValue>
            </div>
            <SliderControl ticks={18} />
          </Slider>
          <div className="grid gap-3 border-t border-ws-rule pt-4">
            <label className="flex cursor-pointer items-center justify-between">
              {zh ? "横向" : "Landscape"}
              <Switch checked={landscape} onCheckedChange={setLandscape} />
            </label>
            <label className="flex cursor-pointer items-center justify-between">
              {zh ? "留白 10 mm" : "10 mm margins"}
              <Switch checked={margin} onCheckedChange={setMargin} />
            </label>
          </div>
          <Button variant="solid" onClick={download}>
            <Download />
            {zh ? "下载 SVG" : "Download SVG"}
          </Button>
        </div>
      </div>
    </div>
  );
}
