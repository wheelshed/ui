import { CATALOG, type Entry, GROUPS, partNumber } from "./catalog";
import { catalogHref } from "./distribution";
import { matches } from "./registry";

export interface Collection {
  query: string;
  group: string;
  install: boolean;
  selected: string[];
}

export function readCollection(search: string): Collection {
  const params = new URLSearchParams(search);
  const group = params.get("group") ?? "";
  const ids = new Set(params.get("parts")?.split(","));
  // Only known component names can enter an installation command, including via deep links.
  return {
    group: Object.hasOwn(GROUPS, group) ? group : "",
    query: params.get("q") ?? "",
    install: params.get("view") === "install",
    selected: CATALOG.filter((entry) => ids.has(entry.slug)).map((entry) => entry.slug),
  };
}

export function collectionHref({ group, query, install, selected }: Partial<Collection>) {
  const params = new URLSearchParams();
  if (group) params.set("group", group);
  if (query) params.set("q", query);
  if (install) params.set("view", "install");
  if (selected?.length) params.set("parts", selected.join(","));
  return params.size ? `${catalogHref}?${params}` : catalogHref;
}

export function hasMatch(entry: Entry, query: string) {
  const number = /^#?(\d{1,2})$/.exec(query.trim());
  if (number) return partNumber(entry.slug) === number[1]?.padStart(2, "0");
  return matches(entry, query);
}
