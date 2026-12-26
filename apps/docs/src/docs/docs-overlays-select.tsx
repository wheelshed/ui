import {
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
  Button,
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
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
  useToastManager,
} from "@wheelshed/ui";
import { useState } from "react";
import type { ComponentDoc } from "./types";

const ALLOYS = ["Brass C360", "Anodized 6061", "Tool Steel O1", "Delrin Acetal"];
const STANDARDS = ["ISO-128", "DIN-6776", "ASME-Y14.5", "JIS-Z8312"];

function MenuDemo() {
  const [arcs, setArcs] = useState(true);
  const toast = useToastManager();
  return (
    <Menu>
      <MenuTrigger render={<Button />}>Options</MenuTrigger>
      <MenuPopup>
        <MenuGroup>
          <MenuGroupLabel>Overlays</MenuGroupLabel>
          <MenuCheckboxItem checked={arcs} onCheckedChange={setArcs}>
            Compass Arcs
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem onClick={() => toast.add({ title: "Reset", description: "θ calibrated to 0°" })}>
          Reset Rotation
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

function ContextMenuDemo() {
  const [snap, setSnap] = useState(true);
  const toast = useToastManager();
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-[90px] w-full max-w-[300px] items-center justify-center rounded-ws-sm border border-dashed border-ws-rule-strong font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-label select-none">
        Right-Click Drafting Zone
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuCheckboxItem checked={snap} onCheckedChange={setSnap}>
          24px Grid Snap
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem
          onClick={() => toast.add({ title: "Calibrated", description: "Origin locked" })}
        >
          Zero Origin
        </ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}

function ToastDemo() {
  const toast = useToastManager();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        dot="active"
        onClick={() =>
          toast.add({
            title: "Calibration Complete",
            description: "Constant width verified at W = 48.00 mm.",
          })
        }
      >
        Emit Notice
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast.add({
            title: "Tolerance Exceeded",
            description: "Measured deviation +0.012 mm.",
            type: "error",
          })
        }
      >
        Emit Fault
      </Button>
    </div>
  );
}

export const OVERLAY_AND_SELECT_DOCS: ComponentDoc[] = [
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    titleZh: "确认警示框",
    section: "components",
    baseUiSlug: "alert-dialog",
    description: {
      zh: "中断式二次确认弹窗，强制用户明确选择取消或执行危险操作，点击遮罩不会误关。",
      en: "Interruptive confirmation dialog for destructive actions; clicking outside does not accidentally dismiss.",
    },
    anatomy: `import {
  AlertDialog, AlertDialogTrigger, AlertDialogPopup,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogClose,
} from "@wheelshed/ui/alert-dialog";`,
    heroCode: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="danger" />}>Reset Offsets</AlertDialogTrigger>
  <AlertDialogPopup>
    <AlertDialogTitle>Reset calibration offsets?</AlertDialogTitle>
    <AlertDialogDescription>
      This clears local adjustments and restores the specimen to 0°.
    </AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
      <AlertDialogClose render={<Button variant="danger" />}>Reset</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogPopup>
</AlertDialog>`,
    renderHero: () => (
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="danger" />}>Reset Offsets</AlertDialogTrigger>
        <AlertDialogPopup>
          <AlertDialogTitle>Reset calibration offsets?</AlertDialogTitle>
          <AlertDialogDescription>
            This clears local adjustments and restores the specimen to 0°.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <AlertDialogClose render={<Button variant="danger" />}>Reset</AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    ),
  },
  {
    slug: "autocomplete",
    title: "Autocomplete",
    titleZh: "自动补全输入",
    section: "components",
    baseUiSlug: "autocomplete",
    description: {
      zh: "允许自由输入同时提供实时过滤候选列表的补全框，基于 Base UI Autocomplete。",
      en: "Free-text input paired with a live-filtered suggestion popup built on Base UI Autocomplete.",
    },
    anatomy: `import {
  Autocomplete, AutocompleteInputGroup, AutocompleteInput,
  AutocompletePopup, AutocompleteList, AutocompleteItem,
} from "@wheelshed/ui/autocomplete";`,
    heroCode: `<Autocomplete items={["ISO-128", "DIN-6776", "ASME-Y14.5", "JIS-Z8312"]}>
  <AutocompleteInputGroup className="max-w-[260px]">
    <AutocompleteInput placeholder="Type standard (ISO...)" />
  </AutocompleteInputGroup>
  <AutocompletePopup>
    <AutocompleteList>
      {(item: string) => <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>}
    </AutocompleteList>
  </AutocompletePopup>
</Autocomplete>`,
    renderHero: () => (
      <div className="w-full max-w-[260px]">
        <Autocomplete items={STANDARDS}>
          <AutocompleteInputGroup>
            <AutocompleteInput placeholder="Type standard (ISO...)" />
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
    slug: "combobox",
    title: "Combobox",
    titleZh: "可检索选择器",
    section: "components",
    baseUiSlug: "combobox",
    description: {
      zh: "支持关键词过滤、下拉触发、多选铭牌（Chip）与 5px 信号橙选中指示的高阶选择器。",
      en: "Searchable selection control with trigger button, optional multi-select chips, and 5px Signal Orange selection pips.",
    },
    anatomy: `import {
  Combobox, ComboboxInputGroup, ComboboxInput, ComboboxTrigger,
  ComboboxPopup, ComboboxList, ComboboxItem,
} from "@wheelshed/ui/combobox";`,
    heroCode: `<Combobox items={["Brass C360", "Anodized 6061", "Tool Steel O1", "Delrin Acetal"]}>
  <ComboboxInputGroup className="max-w-[260px]">
    <ComboboxInput placeholder="Filter stock alloy..." />
    <ComboboxTrigger />
  </ComboboxInputGroup>
  <ComboboxPopup>
    <ComboboxList>
      {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
    </ComboboxList>
  </ComboboxPopup>
</Combobox>`,
    renderHero: () => (
      <div className="w-full max-w-[260px]">
        <Combobox items={ALLOYS}>
          <ComboboxInputGroup>
            <ComboboxInput placeholder="Filter stock alloy..." />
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
      </div>
    ),
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    titleZh: "右键菜单",
    section: "components",
    baseUiSlug: "context-menu",
    description: {
      zh: "在指定区域右键呼出的精密指令菜单，支持复选/单选项与多级子菜单。",
      en: "Right-click command menu supporting checkbox items, radio items, and nested submenus.",
    },
    anatomy: `import {
  ContextMenu, ContextMenuTrigger, ContextMenuPopup, ContextMenuItem,
} from "@wheelshed/ui/context-menu";`,
    heroCode: `<ContextMenu>
  <ContextMenuTrigger>Right-Click Zone</ContextMenuTrigger>
  <ContextMenuPopup>
    <ContextMenuCheckboxItem defaultChecked>24px Grid Snap</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuItem>Zero Origin</ContextMenuItem>
  </ContextMenuPopup>
</ContextMenu>`,
    renderHero: () => <ContextMenuDemo />,
  },
  {
    slug: "dialog",
    title: "Dialog",
    titleZh: "对话框",
    section: "components",
    baseUiSlug: "dialog",
    description: {
      zh: "居中浮层图纸对话框，1px 结构边框配极轻遮罩，从 scale(0.96) 平滑进入并自动管理焦点陷阱。",
      en: "Centered modal dialog with 1px structural borders, subtle backdrop, scale(0.96) entrance, and automatic focus trapping.",
    },
    anatomy: `import {
  Dialog, DialogTrigger, DialogPopup, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from "@wheelshed/ui/dialog";`,
    heroCode: `<Dialog>
  <DialogTrigger render={<Button />}>Open Sheet</DialogTrigger>
  <DialogPopup>
    <DialogHeader>
      <DialogTitle>Drafting Sheet Properties</DialogTitle>
      <DialogDescription>
        Configure paper scale, unit system, and export precision.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <DialogClose render={<Button variant="solid" />}>Apply</DialogClose>
    </DialogFooter>
  </DialogPopup>
</Dialog>`,
    renderHero: () => (
      <Dialog>
        <DialogTrigger render={<Button />}>Open Sheet</DialogTrigger>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Drafting Sheet Properties</DialogTitle>
            <DialogDescription>
              Configure paper scale, unit system, and export precision.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant="solid" />}>Apply</DialogClose>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    ),
    props: [
      {
        name: "showClose",
        type: "boolean",
        defaultVal: "true",
        description: {
          zh: "是否在 DialogPopup 右上角显示关闭按钮",
          en: "Render the top-right close button inside DialogPopup.",
        },
      },
    ],
  },
  {
    slug: "drawer",
    title: "Drawer",
    titleZh: "抽屉面板",
    section: "components",
    baseUiSlug: "drawer",
    description: {
      zh: "支持左 / 右 / 底部三向滑出的工程检查面板，采用自然减速曲线（cubic-bezier(0.32, 0.72, 0, 1)）。",
      en: "Slide-out panel supporting right, left, and bottom edges with calibrated deceleration easing.",
    },
    anatomy: `import {
  Drawer, DrawerTrigger, DrawerPopup, DrawerTitle, DrawerDescription,
} from "@wheelshed/ui/drawer";`,
    heroCode: `<Drawer>
  <DrawerTrigger render={<Button />}>Open Inspector</DrawerTrigger>
  <DrawerPopup side="right">
    <DrawerTitle>Instrument Inspector</DrawerTitle>
    <DrawerDescription>
      Adjust caliper bounds and inspect live construction metadata.
    </DrawerDescription>
  </DrawerPopup>
</Drawer>`,
    renderHero: () => (
      <Drawer>
        <DrawerTrigger render={<Button />}>Open Inspector</DrawerTrigger>
        <DrawerPopup side="right">
          <DrawerTitle>Instrument Inspector</DrawerTitle>
          <DrawerDescription>
            Adjust caliper bounds and inspect live construction metadata.
          </DrawerDescription>
        </DrawerPopup>
      </Drawer>
    ),
    props: [
      {
        name: "side",
        type: '"right" | "left" | "bottom"',
        defaultVal: '"right"',
        description: { zh: "DrawerPopup 滑出方向", en: "Edge from which DrawerPopup enters." },
      },
    ],
  },
  {
    slug: "listbox",
    title: "Listbox",
    titleZh: "选项列表框",
    section: "components",
    baseUiSlug: "listbox",
    description: {
      zh: "内联常驻选项列表（无需弹出浮层），支持键盘上下键导航与 5px 信号橙选中指示。",
      en: "Inline keyboard-navigable option list with 5px Signal Orange selection indicators.",
    },
    anatomy: `import { Listbox, ListboxList, ListboxItem } from "@wheelshed/ui/listbox";`,
    heroCode: `<Listbox defaultValue="iso" className="w-full max-w-[260px]">
  <ListboxList>
    <ListboxItem value="iso">ISO-128 Hairlines</ListboxItem>
    <ListboxItem value="din">DIN-6776 Lettering</ListboxItem>
    <ListboxItem value="asme">ASME-Y14.5 Datums</ListboxItem>
  </ListboxList>
</Listbox>`,
    renderHero: () => (
      <div className="w-full max-w-[260px]">
        <Listbox defaultValue="iso">
          <ListboxList>
            <ListboxItem value="iso">ISO-128 Hairlines</ListboxItem>
            <ListboxItem value="din">DIN-6776 Lettering</ListboxItem>
            <ListboxItem value="asme">ASME-Y14.5 Datums</ListboxItem>
          </ListboxList>
        </Listbox>
      </div>
    ),
  },
  {
    slug: "menu",
    title: "Menu",
    titleZh: "下拉菜单",
    section: "components",
    baseUiSlug: "menu",
    description: {
      zh: "从触发器原点（--transform-origin）平滑缩放展开的下拉指令菜单，支持分组、复选与子菜单。",
      en: "Origin-aware dropdown command menu supporting groups, checkbox/radio items, and nested submenus.",
    },
    anatomy: `import {
  Menu, MenuTrigger, MenuPopup, MenuItem, MenuCheckboxItem, MenuSeparator,
} from "@wheelshed/ui/menu";`,
    heroCode: `<Menu>
  <MenuTrigger render={<Button />}>Options</MenuTrigger>
  <MenuPopup>
    <MenuGroup>
      <MenuGroupLabel>Overlays</MenuGroupLabel>
      <MenuCheckboxItem defaultChecked>Compass Arcs</MenuCheckboxItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem>Reset Rotation</MenuItem>
  </MenuPopup>
</Menu>`,
    renderHero: () => <MenuDemo />,
  },
  {
    slug: "menubar",
    title: "Menubar",
    titleZh: "菜单栏",
    section: "components",
    baseUiSlug: "menubar",
    description: {
      zh: "桌面仪器风格顶部菜单条，支持在多个相邻 Menu 之间无缝滑动切换。",
      en: "Desktop instrument menu strip enabling seamless hover and arrow-key transitions between sibling Menus.",
    },
    anatomy: `import { Menubar } from "@wheelshed/ui/menubar";
import { Menu, MenuTrigger, MenuPopup, MenuItem } from "@wheelshed/ui/menu";`,
    heroCode: `<Menubar>
  <Menu>
    <MenuTrigger render={<Button variant="ghost" size="sm" />}>File</MenuTrigger>
    <MenuPopup>
      <MenuItem>New Sheet</MenuItem>
      <MenuItem>Export SVG</MenuItem>
    </MenuPopup>
  </Menu>
  <Menu>
    <MenuTrigger render={<Button variant="ghost" size="sm" />}>View</MenuTrigger>
    <MenuPopup>
      <MenuItem>Toggle Rulers</MenuItem>
      <MenuItem>Construct Mode</MenuItem>
    </MenuPopup>
  </Menu>
</Menubar>`,
    renderHero: () => (
      <Menubar>
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>File</MenuTrigger>
          <MenuPopup>
            <MenuItem>New Sheet</MenuItem>
            <MenuItem>Export SVG</MenuItem>
          </MenuPopup>
        </Menu>
        <Menu>
          <MenuTrigger render={<Button variant="ghost" size="sm" />}>View</MenuTrigger>
          <MenuPopup>
            <MenuItem>Toggle Rulers</MenuItem>
            <MenuItem>Construct Mode</MenuItem>
          </MenuPopup>
        </Menu>
      </Menubar>
    ),
  },
  {
    slug: "popover",
    title: "Popover",
    titleZh: "气泡浮层",
    section: "components",
    baseUiSlug: "popover",
    description: {
      zh: "锚定触发器定位的轻量浮层，从 var(--transform-origin) 以 scale(0.96) 顺滑展开。",
      en: "Anchored non-modal popup scaling from var(--transform-origin) with 1px hairline border.",
    },
    anatomy: `import { Popover, PopoverTrigger, PopoverPopup, PopoverTitle, PopoverDescription } from "@wheelshed/ui/popover";`,
    heroCode: `<Popover>
  <PopoverTrigger render={<Button />}>Tolerance Note</PopoverTrigger>
  <PopoverPopup className="max-w-[240px]">
    <PopoverTitle>Constant Width</PopoverTitle>
    <PopoverDescription>
      Measured across 360° with zero sub-pixel drift.
    </PopoverDescription>
  </PopoverPopup>
</Popover>`,
    renderHero: () => (
      <Popover>
        <PopoverTrigger render={<Button />}>Tolerance Note</PopoverTrigger>
        <PopoverPopup className="max-w-[240px]">
          <PopoverTitle>Constant Width</PopoverTitle>
          <PopoverDescription>Measured across 360° with zero sub-pixel drift.</PopoverDescription>
        </PopoverPopup>
      </Popover>
    ),
  },
  {
    slug: "preview-card",
    title: "Preview Card",
    titleZh: "悬停预览卡",
    section: "components",
    baseUiSlug: "preview-card",
    description: {
      zh: "悬停链接时展示的简要规格卡片，适合术语解释、图纸引用与实体速览。",
      en: "Hover-triggered preview card for technical cross-references, figure citations, and link summaries.",
    },
    anatomy: `import { PreviewCard, PreviewCardTrigger, PreviewCardPopup } from "@wheelshed/ui/preview-card";`,
    heroCode: `<PreviewCard>
  <PreviewCardTrigger href="#top" className="font-ws-mono text-[11px] uppercase tracking-[0.08em] underline">
    Figure 1A (Hover)
  </PreviewCardTrigger>
  <PreviewCardPopup>
    <div className="font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">Figure 1A</div>
    <p className="mt-1 mb-0 text-[12.5px] text-ws-muted">
      Reuleaux square-bore wheel with constant width W = 48.
    </p>
  </PreviewCardPopup>
</PreviewCard>`,
    renderHero: () => (
      <PreviewCard>
        <PreviewCardTrigger
          href="#top"
          className="font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-ink underline decoration-ws-rule-strong underline-offset-4 hover:text-ws-accent"
        >
          Figure 1A (Hover)
        </PreviewCardTrigger>
        <PreviewCardPopup>
          <div className="font-ws-mono text-[10px] uppercase tracking-[0.08em] text-ws-label">
            Figure 1A
          </div>
          <p className="mt-1 mb-0 text-[12.5px] text-ws-muted">
            Reuleaux square-bore wheel with constant width W = 48.
          </p>
        </PreviewCardPopup>
      </PreviewCard>
    ),
  },
  {
    slug: "select",
    title: "Select",
    titleZh: "下拉选择框",
    section: "components",
    baseUiSlug: "select",
    description: {
      zh: "宽度与触发器自动对齐的下拉列表，支持首字母检索、分组与 5px 信号橙选中标记。",
      en: "Trigger-matched dropdown select with typeahead search, groups, and 5px Signal Orange selection indicator.",
    },
    anatomy: `import {
  Select, SelectTrigger, SelectValue, SelectPopup, SelectItem,
} from "@wheelshed/ui/select";`,
    heroCode: `<Select defaultValue="ISO-128">
  <SelectTrigger className="w-[220px]">
    <SelectValue />
  </SelectTrigger>
  <SelectPopup>
    <SelectItem value="ISO-128">ISO-128 Hairlines</SelectItem>
    <SelectItem value="DIN-6776">DIN-6776 Lettering</SelectItem>
    <SelectItem value="ASME-Y14.5">ASME-Y14.5 Datums</SelectItem>
  </SelectPopup>
</Select>`,
    renderHero: () => (
      <Select defaultValue="ISO-128">
        <SelectTrigger className="w-[220px]">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value="ISO-128">ISO-128 Hairlines</SelectItem>
          <SelectItem value="DIN-6776">DIN-6776 Lettering</SelectItem>
          <SelectItem value="ASME-Y14.5">ASME-Y14.5 Datums</SelectItem>
        </SelectPopup>
      </Select>
    ),
  },
  {
    slug: "toast",
    title: "Toast",
    titleZh: "状态通知",
    section: "components",
    baseUiSlug: "toast",
    description: {
      zh: "右下角工程状态通知栈，前置 5px 语义指示圆点，由 useToastManager 统一派发。",
      en: "Engineering telemetry notification stack with leading 5px StatusDot controlled via useToastManager.",
    },
    anatomy: `import { ToastProvider, ToastViewport, ToastList, useToastManager } from "@wheelshed/ui/toast";

const toast = useToastManager();
toast.add({ title: "Saved", description: "W = 48.00 mm" });`,
    heroCode: `const toast = useToastManager();

<Button
  dot="active"
  onClick={() => toast.add({ title: "Calibration Complete", description: "W = 48.00 mm" })}
>
  Emit Notice
</Button>`,
    renderHero: () => <ToastDemo />,
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    titleZh: "文字提示",
    section: "components",
    baseUiSlug: "tooltip",
    description: {
      zh: "反白墨色极简提示签，原生接入 Base UI [data-instant] 实现相邻控件连续悬停零延迟切换。",
      en: "Inverted ink tooltip leveraging Base UI [data-instant] for zero-delay transitions across sibling triggers.",
    },
    anatomy: `import { TooltipProvider, Tooltip, TooltipTrigger, TooltipPopup } from "@wheelshed/ui/tooltip";`,
    heroCode: `<TooltipProvider delay={160}>
  <div className="flex items-center gap-2">
    <Tooltip>
      <TooltipTrigger render={<Button />}>Construct</TooltipTrigger>
      <TooltipPopup>Toggle proof · C</TooltipPopup>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger render={<Button />}>Theme</TooltipTrigger>
      <TooltipPopup>Light / Dark · T</TooltipPopup>
    </Tooltip>
  </div>
</TooltipProvider>`,
    renderHero: () => (
      <TooltipProvider delay={160}>
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger render={<Button />}>Construct</TooltipTrigger>
            <TooltipPopup>Toggle proof · C</TooltipPopup>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button />}>Theme</TooltipTrigger>
            <TooltipPopup>Light / Dark · T</TooltipPopup>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
];
