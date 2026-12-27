import { Listbox, ListboxItem, ListboxLabel, ListboxList } from "@wheelshed/ui/listbox";

export default function FontPicker({ zh = false } = {}) {
  return (
    <div className="w-full max-w-56">
      <Listbox defaultValue="Figtree">
        <ListboxLabel>{zh ? "字体" : "Typeface"}</ListboxLabel>
        <ListboxList>
          {["Figtree", "Inter", "Geist", "IBM Plex Mono"].map((font) => (
            <ListboxItem key={font} value={font}>
              {font}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  );
}
