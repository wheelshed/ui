import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
  Autocomplete,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  Avatar,
  AvatarFallback,
  Button,
  Checkbox,
  CheckboxGroup,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Combobox,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldDescription,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Input,
  Listbox,
  ListboxItem,
  ListboxList,
  Menu,
  Menubar,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
  Meter,
  MeterLabel,
  MeterTrack,
  MeterValue,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
  NumberField,
  NumberFieldGroup,
  OTPField,
  OTPFieldInput,
  OTPFieldSeparator,
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Radio,
  RadioGroup,
  ScrollArea,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  SliderControl,
  SliderLabel,
  SliderValue,
  StatusDot,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toggle,
  ToggleGroup,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
  useToastManager,
} from "@wheelshed/ui";
import { Copy } from "lucide-react";
import { type ReactNode, useState } from "react";

export interface CatalogItem {
  slug: string;
  name: string;
  category: "drafting" | "controls" | "measurement" | "overlays";
  basePath: string;
  renderDemo: () => ReactNode;
}

const MATERIALS = ["Brass C360", "Anodized 6061", "Tool Steel O1", "Delrin Acetal"];
const UNITS = ["ISO-128", "DIN-6776", "ASME-Y14.5", "JIS-Z8312"];

function SpecimenCard({ item, onCopy }: { item: CatalogItem; onCopy: (slug: string) => void }) {
  return (
    <article
      data-specimen={item.slug}
      className="flex flex-col justify-between border border-ws-rule bg-ws-bg"
    >
      <div className="flex items-center justify-between gap-2 border-b border-ws-rule px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate font-ws-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ws-ink">
            {item.name}
          </span>
          <span className="hidden font-ws-mono text-[10px] text-ws-label sm:inline">
            {item.basePath}
          </span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          aria-label={`Copy registry command for ${item.name}`}
          onClick={() => onCopy(item.slug)}
        >
          <Copy className="size-3" strokeWidth={1.6} />
          <span>CLI</span>
        </Button>
      </div>
      <div className="flex min-h-[124px] items-center justify-center p-5">{item.renderDemo()}</div>
    </article>
  );
}

export function ComponentCatalog({ query }: { query: string }) {
  const toast = useToastManager();
  const [checkedMenu, setCheckedMenu] = useState(true);
  const [gridSnap, setGridSnap] = useState(true);
  const [sliderVal, setSliderVal] = useState(48);

  const handleCopy = (slug: string) => {
    const cmd = `npx shadcn@latest add https://wheelshed.github.io/ui/r/${slug}.json`;
    navigator.clipboard?.writeText(cmd).catch(() => {});
    toast.add({
      title: `Copied ${slug}`,
      description: cmd,
      type: "success",
    });
  };

  const items: CatalogItem[] = [
    {
      slug: "status-dot",
      name: "Status Dot",
      category: "drafting",
      basePath: "drafting",
      renderDemo: () => (
        <div className="flex items-center gap-5 font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-muted">
          <span className="inline-flex items-center gap-2">
            <StatusDot status="active" />
            Active
          </span>
          <span className="inline-flex items-center gap-2">
            <StatusDot status="idle" />
            Idle
          </span>
          <span className="inline-flex items-center gap-2">
            <StatusDot status="success" />
            Nominal
          </span>
          <span className="inline-flex items-center gap-2">
            <StatusDot status="danger" />
            Fault
          </span>
        </div>
      ),
    },
    {
      slug: "button",
      name: "Button",
      category: "controls",
      basePath: "@base-ui/react/button",
      renderDemo: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button dot="active">Calibrate</Button>
          <Button variant="solid">Commit</Button>
          <Button variant="ghost">Reset</Button>
          <Button variant="danger">Abort</Button>
        </div>
      ),
    },
    {
      slug: "toggle",
      name: "Toggle & Group",
      category: "controls",
      basePath: "@base-ui/react/toggle",
      renderDemo: () => (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Toggle defaultPressed>Construct</Toggle>
          <ToggleGroup defaultValue={["mm"]}>
            <Toggle value="mm" variant="surface">
              MM
            </Toggle>
            <Toggle value="in" variant="surface">
              IN
            </Toggle>
            <Toggle value="deg" variant="surface">
              DEG
            </Toggle>
          </ToggleGroup>
        </div>
      ),
    },
    {
      slug: "switch",
      name: "Switch",
      category: "controls",
      basePath: "@base-ui/react/switch",
      renderDemo: () => (
        <div className="flex items-center gap-6">
          <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
            <Switch defaultChecked />
            <span>Snap</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
            <Switch />
            <span>Lock</span>
          </label>
        </div>
      ),
    },
    {
      slug: "checkbox",
      name: "Checkbox & Group",
      category: "controls",
      basePath: "@base-ui/react/checkbox",
      renderDemo: () => (
        <CheckboxGroup defaultValue={["tangents"]}>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-ws-ink">
            <Checkbox value="tangents" />
            <span>Constant-width tangents</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-ws-ink">
            <Checkbox value="arcs" />
            <span>Compass construction arcs</span>
          </label>
        </CheckboxGroup>
      ),
    },
    {
      slug: "radio-group",
      name: "Radio & Group",
      category: "controls",
      basePath: "@base-ui/react/radio",
      renderDemo: () => (
        <RadioGroup defaultValue="iso">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-ws-ink">
            <Radio value="iso" />
            <span>ISO 128 Lineweights</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-ws-ink">
            <Radio value="ansi" />
            <span>ASME Y14.5 Standard</span>
          </label>
        </RadioGroup>
      ),
    },
    {
      slug: "input",
      name: "Input & Field",
      category: "controls",
      basePath: "@base-ui/react/input",
      renderDemo: () => (
        <Field className="max-w-[260px]">
          <FieldLabel>Part Identifier</FieldLabel>
          <Input mono placeholder="WS-01A-48MM" />
          <FieldDescription>Monospace tabular identifier.</FieldDescription>
        </Field>
      ),
    },
    {
      slug: "number-field",
      name: "Number Field",
      category: "controls",
      basePath: "@base-ui/react/number-field",
      renderDemo: () => (
        <NumberField defaultValue={48} min={12} max={120} step={2}>
          <NumberFieldGroup unit="mm" />
        </NumberField>
      ),
    },
    {
      slug: "password-field",
      name: "Password Field",
      category: "controls",
      basePath: "@base-ui/react/password-field",
      renderDemo: () => (
        <div className="w-full max-w-[240px]">
          <PasswordField>
            <PasswordFieldGroup>
              <PasswordFieldInput defaultValue="reuleaux-48" aria-label="Passcode" />
              <PasswordFieldToggle />
            </PasswordFieldGroup>
          </PasswordField>
        </div>
      ),
    },
    {
      slug: "otp-field",
      name: "OTP Field",
      category: "controls",
      basePath: "@base-ui/react/otp-field",
      renderDemo: () => (
        <OTPField defaultValue="4801" length={4}>
          <OTPFieldInput aria-label="Digit 1" />
          <OTPFieldInput aria-label="Digit 2" />
          <OTPFieldSeparator />
          <OTPFieldInput aria-label="Digit 3" />
          <OTPFieldInput aria-label="Digit 4" />
        </OTPField>
      ),
    },
    {
      slug: "fieldset",
      name: "Fieldset & Separator",
      category: "controls",
      basePath: "@base-ui/react/fieldset",
      renderDemo: () => (
        <Fieldset className="w-full max-w-[260px] p-3">
          <FieldsetLegend>Tolerance</FieldsetLegend>
          <div className="font-ws-mono text-[11px] text-ws-muted tabular-nums">± 0.005 mm</div>
          <Separator label="OR" />
          <div className="font-ws-mono text-[11px] text-ws-muted tabular-nums">IT5 GRADE</div>
        </Fieldset>
      ),
    },
    {
      slug: "slider",
      name: "Slider (Graduated)",
      category: "measurement",
      basePath: "@base-ui/react/slider",
      renderDemo: () => (
        <Slider
          className="max-w-[260px]"
          value={sliderVal}
          onValueChange={(v) => setSliderVal(typeof v === "number" ? v : (v[0] ?? 48))}
          min={0}
          max={96}
        >
          <div className="flex items-center justify-between">
            <SliderLabel>Bore Span</SliderLabel>
            <SliderValue>{(v) => `${v} mm`}</SliderValue>
          </div>
          <SliderControl ticks={13} />
        </Slider>
      ),
    },
    {
      slug: "meter",
      name: "Meter & Progress",
      category: "measurement",
      basePath: "@base-ui/react/meter",
      renderDemo: () => (
        <div className="flex w-full max-w-[260px] flex-col gap-3.5">
          <Meter value={72} min={0} max={100}>
            <div className="flex justify-between">
              <MeterLabel>Load Factor</MeterLabel>
              <MeterValue>{() => "72%"}</MeterValue>
            </div>
            <MeterTrack notches={5} />
          </Meter>
          <Progress value={84}>
            <div className="flex justify-between">
              <ProgressLabel>Calibration</ProgressLabel>
              <ProgressValue>{() => "84%"}</ProgressValue>
            </div>
            <ProgressTrack />
          </Progress>
        </div>
      ),
    },
    {
      slug: "tabs",
      name: "Tabs",
      category: "measurement",
      basePath: "@base-ui/react/tabs",
      renderDemo: () => (
        <Tabs defaultValue="geom" className="max-w-[280px]">
          <TabsList>
            <TabsTab value="geom">Geometry</TabsTab>
            <TabsTab value="mat">Material</TabsTab>
            <TabsTab value="tol">Limits</TabsTab>
          </TabsList>
          <TabsPanel value="geom" className="text-[12.5px] text-ws-muted">
            Three R = 48 arcs anchored on an equilateral triangle.
          </TabsPanel>
          <TabsPanel value="mat" className="text-[12.5px] text-ws-muted">
            Matte anodized obsidian aluminum or warm technical vellum.
          </TabsPanel>
          <TabsPanel value="tol" className="text-[12.5px] text-ws-muted">
            Constant caliper width verified to 0.0000 across 360°.
          </TabsPanel>
        </Tabs>
      ),
    },
    {
      slug: "accordion",
      name: "Accordion & Collapsible",
      category: "measurement",
      basePath: "@base-ui/react/accordion",
      renderDemo: () => (
        <div className="flex w-full max-w-[280px] flex-col gap-3">
          <Accordion defaultValue={["a"]}>
            <AccordionItem value="a">
              <AccordionHeader>
                <AccordionTrigger>Why constant width?</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel className="pb-2.5">
                Any non-circular Reuleaux polygon rolls cleanly between two parallel rails.
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
          <Collapsible>
            <CollapsibleTrigger>Show notes</CollapsibleTrigger>
            <CollapsiblePanel className="pt-1.5 text-[12px]">
              Square bore centroid sits at (32, 35.713).
            </CollapsiblePanel>
          </Collapsible>
        </div>
      ),
    },
    {
      slug: "toolbar",
      name: "Toolbar & Avatar",
      category: "measurement",
      basePath: "@base-ui/react/toolbar",
      renderDemo: () => (
        <div className="flex items-center gap-3">
          <Toolbar>
            <ToolbarButton>Align</ToolbarButton>
            <ToolbarButton>Mirror</ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton>Grid</ToolbarButton>
          </Toolbar>
          <Avatar>
            <AvatarFallback>WS</AvatarFallback>
          </Avatar>
        </div>
      ),
    },
    {
      slug: "scroll-area",
      name: "Scroll Area",
      category: "measurement",
      basePath: "@base-ui/react/scroll-area",
      renderDemo: () => (
        <ScrollArea className="h-[88px] w-full max-w-[260px] rounded-ws-sm border border-ws-rule bg-ws-surface/40">
          <div className="flex flex-col gap-1.5 p-2.5 font-ws-mono text-[11px] text-ws-muted tabular-nums">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex justify-between">
                <span>TICK {String(i * 45).padStart(3, "0")}°</span>
                <span>W = 48.00</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      ),
    },
    {
      slug: "navigation-menu",
      name: "Navigation Menu",
      category: "measurement",
      basePath: "@base-ui/react/navigation-menu",
      renderDemo: () => (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Manuals</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[220px] gap-1">
                  <NavigationMenuLink href="#bench">Calibration Bench</NavigationMenuLink>
                  <NavigationMenuLink href="#catalog">Primitive Index</NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuPopup />
        </NavigationMenu>
      ),
    },
    {
      slug: "dialog",
      name: "Dialog & Alert Dialog",
      category: "overlays",
      basePath: "@base-ui/react/dialog",
      renderDemo: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Dialog>
            <DialogTrigger render={<Button />}>Dialog</DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Drafting Sheet Properties</DialogTitle>
                <DialogDescription>
                  1px hairline borders, origin-centered motion, zero browser focus outline bleed.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="solid" />}>Done</DialogClose>
              </DialogFooter>
            </DialogPopup>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="danger" />}>Reset</AlertDialogTrigger>
            <AlertDialogPopup>
              <AlertDialogTitle>Reset calibration offsets?</AlertDialogTitle>
              <AlertDialogDescription>
                This restores the specimen to 0° and clears local overrides.
              </AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
                <AlertDialogClose render={<Button variant="danger" />}>Confirm</AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogPopup>
          </AlertDialog>
        </div>
      ),
    },
    {
      slug: "drawer",
      name: "Drawer",
      category: "overlays",
      basePath: "@base-ui/react/drawer",
      renderDemo: () => (
        <Drawer>
          <DrawerTrigger render={<Button />}>Inspect Drawer</DrawerTrigger>
          <DrawerPopup side="right">
            <DrawerTitle>Instrument Inspector</DrawerTitle>
            <DrawerDescription>
              Slide-in panel powered by Base UI Drawer with tactile deceleration curve.
            </DrawerDescription>
          </DrawerPopup>
        </Drawer>
      ),
    },
    {
      slug: "popover",
      name: "Popover, Tooltip & Preview",
      category: "overlays",
      basePath: "@base-ui/react/popover",
      renderDemo: () => (
        <TooltipProvider delay={180}>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Popover>
              <PopoverTrigger render={<Button />}>Popover</PopoverTrigger>
              <PopoverPopup>
                <PopoverTitle>Origin-Aware Popup</PopoverTitle>
                <PopoverDescription>
                  Scales cleanly from var(--transform-origin).
                </PopoverDescription>
              </PopoverPopup>
            </Popover>

            <Tooltip>
              <TooltipTrigger render={<Button />}>Hover Tip</TooltipTrigger>
              <TooltipPopup>Instant on siblings · T</TooltipPopup>
            </Tooltip>

            <PreviewCard>
              <PreviewCardTrigger
                href="#bench"
                className="font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted underline decoration-ws-rule-strong underline-offset-4 hover:text-ws-ink"
              >
                Reuleaux 1A
              </PreviewCardTrigger>
              <PreviewCardPopup>
                <div className="font-ws-mono text-[10.5px] uppercase tracking-[0.08em] text-ws-label">
                  Figure 1A
                </div>
                <p className="mt-1 mb-0 text-[12.5px] text-ws-muted">
                  Constant-width triangle with square bore capable of drilling square apertures.
                </p>
              </PreviewCardPopup>
            </PreviewCard>
          </div>
        </TooltipProvider>
      ),
    },
    {
      slug: "menu",
      name: "Menu, Menubar & Context",
      category: "overlays",
      basePath: "@base-ui/react/menu",
      renderDemo: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Menubar>
            <Menu>
              <MenuTrigger render={<Button variant="ghost" size="sm" />}>View</MenuTrigger>
              <MenuPopup>
                <MenuGroup>
                  <MenuGroupLabel>Overlays</MenuGroupLabel>
                  <MenuCheckboxItem checked={checkedMenu} onCheckedChange={setCheckedMenu}>
                    Compass Arcs
                  </MenuCheckboxItem>
                </MenuGroup>
                <MenuSeparator />
                <MenuItem
                  onClick={() => toast.add({ title: "View Reset", description: "θ set to 0°" })}
                >
                  Reset Angle
                </MenuItem>
              </MenuPopup>
            </Menu>
          </Menubar>

          <ContextMenu>
            <ContextMenuTrigger className="inline-flex h-[28px] items-center rounded-ws-sm border border-dashed border-ws-rule-strong px-2.5 font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label select-none">
              Right-Click Zone
            </ContextMenuTrigger>
            <ContextMenuPopup>
              <ContextMenuCheckboxItem checked={gridSnap} onCheckedChange={setGridSnap}>
                24px Grid Snap
              </ContextMenuCheckboxItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                onClick={() => toast.add({ title: "Context Action", description: "Calibrated" })}
              >
                Recalibrate
              </ContextMenuItem>
            </ContextMenuPopup>
          </ContextMenu>
        </div>
      ),
    },
    {
      slug: "select",
      name: "Select & Listbox",
      category: "overlays",
      basePath: "@base-ui/react/select",
      renderDemo: () => (
        <div className="flex w-full max-w-[270px] flex-col gap-2.5">
          <Select defaultValue="ISO-128">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {UNITS.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <Listbox defaultValue="ISO-128">
            <ListboxList>
              <ListboxItem value="ISO-128">ISO-128 Hairlines</ListboxItem>
              <ListboxItem value="DIN-6776">DIN-6776 Lettering</ListboxItem>
            </ListboxList>
          </Listbox>
        </div>
      ),
    },
    {
      slug: "combobox",
      name: "Combobox & Autocomplete",
      category: "overlays",
      basePath: "@base-ui/react/combobox",
      renderDemo: () => (
        <div className="flex w-full max-w-[260px] flex-col gap-2.5">
          <Combobox items={MATERIALS}>
            <ComboboxInputGroup>
              <ComboboxInput placeholder="Filter alloy..." />
              <ComboboxTrigger />
            </ComboboxInputGroup>
            <ComboboxPopup>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </Combobox>

          <Autocomplete items={UNITS}>
            <AutocompleteInputGroup>
              <AutocompleteInput placeholder="Standard (ISO...)" />
            </AutocompleteInputGroup>
            <AutocompletePopup>
              <AutocompleteList>
                {(item: string) => (
                  <AutocompleteItem key={item} value={item}>
                    {item}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompletePopup>
          </Autocomplete>
        </div>
      ),
    },
    {
      slug: "toast",
      name: "Toast",
      category: "overlays",
      basePath: "@base-ui/react/toast",
      renderDemo: () => (
        <Button
          dot="active"
          onClick={() =>
            toast.add({
              title: "Telemetry Synced",
              description: "All 43 primitives verified on Base UI 1.10.",
            })
          }
        >
          Emit Toast
        </Button>
      ),
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          it.slug.toLowerCase().includes(q) ||
          it.basePath.toLowerCase().includes(q),
      )
    : items;

  if (filtered.length === 0) {
    return (
      <div className="border border-ws-rule bg-ws-bg p-10 text-center font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-label">
        No matching primitive for "{query}"
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {filtered.map((item) => (
        <SpecimenCard key={item.slug} item={item} onCopy={handleCopy} />
      ))}
    </div>
  );
}
