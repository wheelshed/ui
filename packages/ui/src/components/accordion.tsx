import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import { cn } from "../lib/cn";

export function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col border-t border-ws-rule", className)}
      {...props}
    />
  );
}

export function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-ws-rule", className)}
      {...props}
    />
  );
}

export function AccordionHeader({ className, ...props }: AccordionPrimitive.Header.Props) {
  return (
    <AccordionPrimitive.Header
      data-slot="accordion-header"
      className={cn("m-0 flex", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left outline-none",
        "font-ws-mono text-[11.5px] uppercase tracking-[0.06em] text-ws-ink",
        "transition-colors duration-150 hover:text-ws-accent focus-visible:text-ws-accent",
        "disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <Plus
        aria-hidden="true"
        className="size-3.5 shrink-0 text-ws-muted transition-transform duration-200 ease-[var(--ws-ease-out)] group-data-[panel-open]:rotate-45 group-data-[panel-open]:text-ws-accent"
        strokeWidth={1.6}
      />
    </AccordionPrimitive.Trigger>
  );
}

export function AccordionPanel({ className, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-panel"
      className={cn(
        "h-[var(--accordion-panel-height)] overflow-hidden text-[13px] leading-relaxed text-ws-muted",
        "transition-[height,opacity] duration-200 ease-[var(--ws-ease-out)]",
        "data-[starting-style]:h-0 data-[starting-style]:opacity-0",
        "data-[ending-style]:h-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}
