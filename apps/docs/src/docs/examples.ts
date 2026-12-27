import { type ComponentType, lazy } from "react";
import type { BiText } from "./i18n";

type Demo = ComponentType<{ zh?: boolean }>;
const modules = import.meta.glob<{ default: Demo }>("../examples/*.tsx");
const raw = import.meta.glob<BiText>("../examples/*.tsx", {
  query: "?example-source",
  import: "default",
});

const demos = new Map(
  Object.entries(modules).map(([path, load]) => [
    path.replace("../examples/", "").replace(".tsx", ""),
    lazy(load),
  ]),
);

export function getDemo(id: string) {
  const component = demos.get(id);
  if (!component) throw new Error(`Unknown example: ${id}`);
  return component;
}

const cache = new Map<string, Promise<BiText>>();
export function getSource(id: string) {
  let result = cache.get(id);
  if (!result) {
    result = raw[`../examples/${id}.tsx`]!();
    cache.set(id, result);
  }
  return result;
}

export function exampleCode(code: string, local: boolean) {
  return local ? code.replaceAll("@wheelshed/ui/", "@/components/ui/") : code;
}

export const exampleDeps = (src: string) =>
  Array.from(
    new Set(Array.from(src.matchAll(/from "@wheelshed\/ui\/([\w-]+)"/g), (match) => match[1]!)),
  );
