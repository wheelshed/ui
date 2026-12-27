import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function RangeDemo({ zh = false } = {}) {
  return (
    <Slider className="max-w-72" defaultValue={[20, 75]} minStepsBetweenValues={5}>
      <div className="flex justify-between">
        <SliderLabel>{zh ? "价格范围" : "Price range"}</SliderLabel>
        <SliderValue>{([low, high]) => `$${low} – $${high}`}</SliderValue>
      </div>
      <SliderControl thumbLabels={zh ? ["最低价", "最高价"] : ["Minimum", "Maximum"]} />
    </Slider>
  );
}
