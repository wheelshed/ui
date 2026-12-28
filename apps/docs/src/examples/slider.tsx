import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function SliderDemo({ ticks = 21, step = 1, disabled = false, zh = false } = {}) {
  return (
    <Slider
      className="max-w-72"
      min={0}
      max={100}
      defaultValue={64}
      step={step}
      disabled={disabled}
    >
      <div className="flex items-center justify-between">
        <SliderLabel>{zh ? "不透明度" : "Opacity"}</SliderLabel>
        <SliderValue>{([value]) => `${value}%`}</SliderValue>
      </div>
      <SliderControl ticks={ticks} />
    </Slider>
  );
}
