import { ChevronDown } from "lucide-react";
import { type InstallOptions, managers } from "../docs/install";

export function ManagerSelect({
  manager,
  setManager,
}: Pick<InstallOptions, "manager" | "setManager">) {
  return (
    <span className="relative inline-flex items-center">
      <select
        className="h-8 appearance-none rounded-ws-sm ps-1.5 pe-5 text-sm font-medium text-ws-muted hover:text-ws-ink"
        aria-label="包管理器"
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
