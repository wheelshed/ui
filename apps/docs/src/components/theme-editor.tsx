import { Button } from "@wheelshed/ui/button";
import { Input } from "@wheelshed/ui/input";
import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";
import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";
import { Moon, Pipette, RotateCcw, Sun } from "lucide-react";
import { useId, useState } from "react";
import tokens from "../../../../packages/ui/src/styles/tokens.css?raw";
import { absoluteHref } from "../docs/distribution";
import { guideHref } from "../docs/registry";
import { defaultTheme, makeTheme, parseTheme } from "../docs/theme";
import { CodeBlock } from "./code-block";
import { CopyButton } from "./copy";

function palette(css: string, mode: "light" | "dark") {
  const pairs = css.matchAll(/(--ws-[\w-]+):\s*light-dark\((#[\da-f]+),\s*(#[\da-f]+)\)/gi);
  return Object.fromEntries(
    Array.from(pairs, ([, key, light, dark]) => [key, mode === "light" ? light : dark]),
  );
}
const surfaces = { light: palette(tokens, "light"), dark: palette(tokens, "dark") };

const swatches = [
  [defaultTheme.accent, "信号橙"],
  ["#c62839", "朱砂红"],
  ["#7c4dff", "靛紫"],
  ["#2563eb", "钴蓝"],
  ["#0f766e", "青瓷"],
  ["#3f7d20", "松绿"],
] as const;

export default function ThemeEditor() {
  const hexErrorId = useId();
  const [initial] = useState(() => parseTheme(location.search));
  const [accent, setAccent] = useState(initial.accent);
  const [hex, setHex] = useState(initial.accent);
  const [radius, setRadius] = useState(initial.radius);
  const [layer, setLayer] = useState("轮廓线");
  const [opacity, setOpacity] = useState(64);
  const { css, variables, light, dark } = makeTheme(accent, radius);
  const invalid = !/^#?[\da-f]{6}$/i.test(hex);
  const share = new URL(absoluteHref(guideHref("styling")));
  share.search = new URLSearchParams({
    section: "override",
    accent: accent.slice(1),
    radius: String(radius),
  }).toString();
  function choose(value: string) {
    setHex(value);
    setAccent(value);
  }
  function reset() {
    choose(defaultTheme.accent);
    setRadius(defaultTheme.radius);
    setLayer("轮廓线");
    setOpacity(64);
  }
  return (
    <div data-theme-editor="" className="@container grid min-w-0 gap-4">
      <div className="w-full overflow-hidden rounded-ws-md border border-ws-rule bg-ws-surface-raised shadow-ws-card">
        <div className="grid items-start gap-x-7 gap-y-4 p-4 @xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] @xl:p-5">
          <div>
            <div className="mb-2 text-sm font-medium">强调色</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <RadioGroup
                value={accent}
                onValueChange={choose}
                aria-label="预设颜色"
                className="flex-row gap-2"
              >
                {swatches.map(([value, cn]) => (
                  <Radio
                    key={value}
                    value={value}
                    aria-label={cn}
                    style={{ backgroundColor: value }}
                    className="size-6 rounded-ws-sm border-ws-ink/15 shadow-none data-checked:border-ws-ink/15 data-checked:ring-1 data-checked:ring-ws-ink data-checked:ring-offset-2 data-checked:ring-offset-ws-surface-raised"
                  >
                    <span aria-hidden />
                  </Radio>
                ))}
              </RadioGroup>
              <div
                className="ws-control relative flex h-8 items-center gap-1 ps-2 pe-1.5"
                data-invalid={invalid ? "" : undefined}
              >
                <label className="ws-focus-within relative flex size-6 cursor-pointer items-center justify-center text-ws-muted">
                  <Pipette size={15} />
                  <input
                    type="color"
                    aria-label="自定义颜色"
                    value={accent}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                    onChange={(e) => choose(e.target.value)}
                  />
                </label>
                <input
                  aria-label="十六进制颜色"
                  aria-invalid={invalid}
                  aria-describedby={invalid ? hexErrorId : undefined}
                  maxLength={7}
                  value={hex}
                  spellCheck={false}
                  autoComplete="off"
                  className="h-6 w-[8ch] font-ws-mono text-base outline-none sm:text-[13px]"
                  onChange={(event) => {
                    const value = event.target.value;
                    setHex(value);
                    if (/^#?[\da-f]{6}$/i.test(value))
                      setAccent(`#${value.replace("#", "").toLowerCase()}`);
                  }}
                  onBlur={() => setHex(accent)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === "Escape") event.currentTarget.blur();
                  }}
                />
              </div>
            </div>
            {invalid && (
              <p id={hexErrorId} className="mt-2 text-xs text-ws-danger">
                请输入六位十六进制颜色值。
              </p>
            )}
          </div>
          <Slider min={0} max={16} step={1} value={radius} onValueChange={setRadius}>
            <div className="flex items-center justify-between gap-2">
              <SliderLabel>圆角</SliderLabel>
              <SliderValue>{([value]) => `${value} px`}</SliderValue>
            </div>
            <SliderControl ticks={17} />
          </Slider>
        </div>
        <div className="grid border-y border-ws-rule @md:grid-cols-2">
          {(["light", "dark"] as const).map((mode) => {
            const day = mode === "light";
            const Icon = day ? Sun : Moon;
            return (
              <section
                key={mode}
                aria-label={day ? "浅色预览" : "深色预览"}
                style={{
                  ...surfaces[mode],
                  ...variables,
                  ...palette(css, mode),
                  colorScheme: mode,
                }}
                className="grid min-w-0 gap-4 bg-ws-bg p-4 text-ws-ink @xl:p-5"
              >
                <div className="flex items-center justify-between text-sm font-medium">
                  <span className="inline-flex items-center gap-2">
                    <Icon size={15} />
                    {day ? "浅色" : "深色"}
                  </span>
                  <CopyButton
                    text={day ? light : dark}
                    label={day ? light : dark}
                    showLabel
                    className="font-ws-mono"
                  />
                </div>
                <label className="grid gap-1.5 text-sm font-medium">
                  图层名称
                  <Input value={layer} onChange={(event) => setLayer(event.target.value)} />
                </label>
                <Slider min={0} max={100} value={opacity} onValueChange={setOpacity}>
                  <div className="flex items-center justify-between">
                    <SliderLabel>不透明度</SliderLabel>
                    <SliderValue>{([value]) => `${value}%`}</SliderValue>
                  </div>
                  <SliderControl ticks={21} />
                </Slider>
              </section>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-3">
          <Button size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="size-3.5" />
            重置
          </Button>
          <CopyButton text={share.href} label="复制主题链接" showLabel />
        </div>
      </div>
      <CodeBlock code={css} filename="globals.css" lang="css" />
    </div>
  );
}
