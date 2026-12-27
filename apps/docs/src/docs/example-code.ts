export function exampleCode(code: string, local: boolean) {
  return local ? code.replaceAll("@wheelshed/ui/", "@/components/ui/") : code;
}

export const exampleDeps = (src: string) =>
  Array.from(
    new Set(Array.from(src.matchAll(/from "@wheelshed\/ui\/([\w-]+)"/g), (match) => match[1]!)),
  );
