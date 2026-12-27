import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function SliderDemo({ zh = false } = {}) {
  return (
    <Slider className="max-w-72" min={0} max={100} defaultValue={64}>
      <div className="flex items-center justify-between">
        <SliderLabel>{zh ? "不透明度" : "Opacity"}</SliderLabel>
        <SliderValue>{([value]) => `${value}%`}</SliderValue>
      </div>
      <SliderControl ticks={21} />
    </Slider>
  );
}
