import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function Volume() {
  return (
    <Slider orientation="vertical" defaultValue={70}>
      <SliderLabel>音量</SliderLabel>
      <SliderControl ticks={13} />
      <SliderValue />
    </Slider>
  );
}
