import { CATALOG, type Entry } from "./catalog";
import { controls, type Settings } from "./controls";
import { benchHref } from "./distribution";

export const pairs = [
  { ids: ["select", "combobox"], en: "Selection", zh: "选取" },
  { ids: ["button", "toggle"], en: "Actions", zh: "操作" },
  { ids: ["slider", "number-field"], en: "Numbers", zh: "数字" },
  { ids: ["dialog", "drawer"], en: "Overlays", zh: "浮层" },
] as const;

export interface Specimen {
  entry: Entry;
  settings: Settings;
}

export type Comparison = [Specimen, Specimen];

export function readPair(search: string): Comparison {
  const params = new URLSearchParams(search);
  const ids = params.get("compare")?.split(",");
  function read(index: 0 | 1): Specimen {
    const entry =
      CATALOG.find((item) => item.slug === ids?.[index]) ??
      CATALOG.find((item) => item.slug === pairs[0].ids[index])!;
    const settings: Settings = {};
    for (const { prop, values, initial } of controls[entry.slug] ?? []) {
      const raw = params.get(`${index}.${prop}`);
      const value = (values ?? [true, false]).find((candidate) => String(candidate) === raw);
      if (value !== undefined && value !== initial) settings[prop] = value;
    }
    return { entry, settings };
  }
  return [read(0), read(1)];
}

export function pairHref(comparison: Comparison) {
  const params = new URLSearchParams();
  const ids = comparison.map(({ entry }) => entry.slug);
  if (ids.join(",") !== pairs[0].ids.join(",")) params.set("compare", ids.join(","));
  comparison.forEach(({ entry, settings }, index) => {
    for (const { prop, initial } of controls[entry.slug] ?? []) {
      const value = settings[prop];
      if (value !== undefined && value !== initial) params.set(`${index}.${prop}`, String(value));
    }
  });
  return params.size ? `${benchHref}?${params}` : benchHref;
}
