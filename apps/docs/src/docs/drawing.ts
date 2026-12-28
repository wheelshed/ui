export const units = { mm: 1, cm: 10, in: 25.4 };
export type Unit = keyof typeof units;
export const unitNames = Object.keys(units) as Unit[];

export interface Drawing {
  angle: number;
  mm: number;
  unit: Unit;
  construction: boolean;
  bounds: boolean;
}
export const defaults: Drawing = {
  angle: 18,
  mm: 48,
  unit: "mm",
  construction: true,
  bounds: true,
};

export function parseDrawing(search: string): Drawing {
  const params = new URLSearchParams(search);
  function number(key: "angle" | "mm", min: number, max: number) {
    const raw = params.get(key) ?? "";
    const n = Number(raw);
    return /^\d{1,3}(\.\d{1,6})?$/.test(raw) && n >= min && n <= max ? n : defaults[key];
  }
  return {
    angle: number("angle", 0, 360),
    mm: number("mm", 12, 72),
    unit: unitNames.find((u) => u === params.get("unit")) ?? defaults.unit,
    construction: params.get("construction") !== "0",
    bounds: params.get("bounds") !== "0",
  };
}

export function drawingQuery(drawing: Drawing) {
  const params = new URLSearchParams();
  for (const key of Object.keys(defaults) as (keyof Drawing)[]) {
    const value = drawing[key];
    if (value === defaults[key]) continue;
    params.set(
      key,
      typeof value === "number" ? String(Number(value.toFixed(6))) : String(value || "0"),
    );
  }
  return params.size ? `?${params}` : "";
}
