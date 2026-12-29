import { ChevronDown } from "lucide-react";
import type { Locale } from "../docs/i18n";
import { type InstallOptions, managers } from "../docs/install";

export function ManagerSelect({
  locale,
  manager,
  setManager,
}: Pick<InstallOptions, "manager" | "setManager"> & { locale: Locale }) {
  return (
    <span className="relative inline-flex items-center">
      <select
        className="h-8 appearance-none rounded ps-1 pe-5 text-sm font-medium"
        aria-label={locale === "zh" ? "包管理器" : "Package manager"}
        value={manager}
        onChange={(event) => setManager(event.target.value as typeof manager)}
      >
        {managers.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-0.5 size-3.5" />
    </span>
  );
}
