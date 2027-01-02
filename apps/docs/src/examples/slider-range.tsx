import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function RangeDemo() {
  return (
    <Slider className="max-w-72" defaultValue={[20, 75]} minStepsBetweenValues={5}>
      <div className="flex justify-between">
        <SliderLabel>价格范围</SliderLabel>
        <SliderValue>{([low, high]) => `$${low} – $${high}`}</SliderValue>
      </div>
      <SliderControl thumbLabels={["最低价", "最高价"]} />
    </Slider>
  );
}
