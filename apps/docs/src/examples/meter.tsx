import { Meter, MeterLabel, MeterTrack, MeterValue } from "@wheelshed/ui/meter";

export default function StorageMeter() {
  return (
    <Meter className="max-w-72" value={36} min={0} max={50}>
      <div className="flex justify-between gap-2">
        <MeterLabel>已用空间</MeterLabel>
        <MeterValue>{(_, value) => `${value} / 50 GB`}</MeterValue>
      </div>
      <MeterTrack notches={10} />
    </Meter>
  );
}
