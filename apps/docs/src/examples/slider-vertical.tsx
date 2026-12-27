import { Slider, SliderControl, SliderLabel, SliderValue } from "@wheelshed/ui/slider";

export default function Volume({ zh = false } = {}) {
  return (
    <Slider orientation="vertical" defaultValue={70}>
      <SliderLabel>{zh ? "音量" : "Volume"}</SliderLabel>
      <SliderControl ticks={13} />
      <SliderValue />
    </Slider>
  );
}
