import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/cn";

export function NavigationMenu({ className, ...props }: NavigationMenuPrimitive.Root.Props) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative z-10 inline-flex items-center", className)}
      {...props}
    />
  );
}

export function NavigationMenuList({ className, ...props }: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("m-0 flex list-none items-center gap-1 p-0", className)}
      {...props}
    />
  );
}

export const NavigationMenuItem = NavigationMenuPrimitive.Item;

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(
        "group inline-flex h-[28px] cursor-pointer items-center gap-1.5 rounded-ws-sm border border-transparent px-2.5",
        "font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted outline-none",
        "transition-[border-color,color,background-color] duration-150",
        "hover:border-ws-rule hover:bg-ws-surface hover:text-ws-ink",
        "focus-visible:border-ws-accent focus-visible:text-ws-ink",
        "data-[popup-open]:border-ws-rule-tick data-[popup-open]:bg-ws-surface data-[popup-open]:text-ws-ink",
        className,
      )}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Icon className="inline-flex transition-transform duration-180 ease-[var(--ws-ease-out)] group-data-[popup-open]:rotate-180">
        <ChevronDown className="size-3" strokeWidth={1.8} />
      </NavigationMenuPrimitive.Icon>
    </NavigationMenuPrimitive.Trigger>
  );
}

export function NavigationMenuLink({ className, ...props }: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "block rounded-ws-sm px-2.5 py-2 text-[13px] text-ws-ink no-underline outline-none",
        "transition-colors duration-140 hover:bg-ws-surface focus-visible:bg-ws-surface",
        "data-[active]:text-ws-accent",
        className,
      )}
      {...props}
    />
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn("p-2 outline-none", className)}
      {...props}
    />
  );
}

export function NavigationMenuPopup({
  className,
  sideOffset = 8,
  children,
  ...props
}: NavigationMenuPrimitive.Popup.Props & { sideOffset?: number }) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner sideOffset={sideOffset} className="z-50 outline-none">
        <NavigationMenuPrimitive.Popup
          data-slot="navigation-menu-popup"
          className={cn(
            "relative origin-[var(--transform-origin)] overflow-hidden rounded-ws-md border border-ws-rule-strong bg-ws-surface-raised text-ws-ink shadow-[var(--ws-shadow-popup)]",
            "transition-[transform,opacity,width,height] duration-180 ease-[var(--ws-ease-out)]",
            "data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0",
            className,
          )}
          {...props}
        >
          <NavigationMenuPrimitive.Viewport className="relative h-full w-full overflow-hidden">
            {children}
          </NavigationMenuPrimitive.Viewport>
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}

export const NavigationMenuPortal = NavigationMenuPrimitive.Portal;
export const NavigationMenuPositioner = NavigationMenuPrimitive.Positioner;
export const NavigationMenuViewport = NavigationMenuPrimitive.Viewport;
