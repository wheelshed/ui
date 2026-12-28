import { strToU8, unzipSync, zipSync } from "fflate";

// Only downloaded for an edited example. All dependencies, license and
// localized setup files come from the same prebuilt project as the original.
export function editArchive(file: Uint8Array, id: string, code: string) {
  const files = unzipSync(file);
  const path = `wheelshed-${id}/src/example.tsx`;
  if (!files[path]) throw new Error("The project does not contain the expected example.");
  files[path] = strToU8(code);
  const zip = zipSync(files, { level: 6, mtime: new Date(2000, 0, 1) });
  return new Blob([new Uint8Array(zip)], { type: "application/zip" });
}
