import { Checkbox } from "@wheelshed/ui/checkbox";
import { CheckboxGroup } from "@wheelshed/ui/checkbox-group";

const formats = ["SVG", "PDF", "PNG"];

export default function ExportFormats({ zh = false } = {}) {
  return (
    <CheckboxGroup
      allValues={formats}
      defaultValue={["SVG", "PNG"]}
      aria-label={zh ? "导出格式" : "Export formats"}
      className="w-48 gap-3 text-sm"
    >
      <label className="flex items-center gap-2 font-medium">
        <Checkbox parent />
        {zh ? "所有格式" : "All formats"}
      </label>
      {formats.map((format) => (
        <label key={format} className="flex items-center gap-2 ps-6">
          <Checkbox name="format" value={format} />
          {format}
        </label>
      ))}
    </CheckboxGroup>
  );
}
