import { ListboxPreview as ListboxPrimitive } from "@base-ui/react/listbox";
import { cn } from "../lib/cn";

export const Listbox = ListboxPrimitive.Root;
export const ListboxGroup = ListboxPrimitive.Group;

export function ListboxLabel({ className, ...props }: ListboxPrimitive.Label.Props) {
  return (
    <ListboxPrimitive.Label
      data-slot="listbox-label"
      className={cn(
        "mb-1.5 block font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function ListboxList({ className, ...props }: ListboxPrimitive.List.Props) {
  return (
    <ListboxPrimitive.List
      data-slot="listbox-list"
      className={cn(
        "flex flex-col gap-0.5 rounded-ws-sm border border-ws-rule-tick bg-ws-bg p-1 outline-none",
        "focus-visible:border-ws-accent",
        className,
      )}
      {...props}
    />
  );
}

export function ListboxGroupLabel({ className, ...props }: ListboxPrimitive.GroupLabel.Props) {
  return (
    <ListboxPrimitive.GroupLabel
      data-slot="listbox-group-label"
      className={cn(
        "px-2 py-1 font-ws-mono text-[10px] uppercase tracking-[0.1em] text-ws-label",
        className,
      )}
      {...props}
    />
  );
}

export function ListboxItem({ className, children, ...props }: ListboxPrimitive.Item.Props) {
  return (
    <ListboxPrimitive.Item
      data-slot="listbox-item"
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-ws-sm px-2 py-1.5 text-[12.5px] text-ws-ink select-none outline-none",
        "data-[highlighted]:bg-ws-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <span className="inline-flex size-3 shrink-0 items-center justify-center">
        <ListboxPrimitive.ItemIndicator className="size-[5px] rounded-full bg-ws-accent" />
      </span>
      <span className="flex-1 truncate">{children}</span>
    </ListboxPrimitive.Item>
  );
}
