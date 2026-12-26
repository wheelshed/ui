import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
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
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  ScrollArea,
  Slider,
  SliderControl,
  SliderLabel,
  SliderValue,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@wheelshed/ui";
import { useState } from "react";
import type { ComponentDoc } from "./types";

function SliderDemo() {
  const [val, setVal] = useState(48);
  return (
    <Slider
      className="max-w-[300px]"
      value={val}
      onValueChange={(v) => setVal(typeof v === "number" ? v : (v[0] ?? 48))}
      min={0}
      max={96}
    >
      <div className="flex items-center justify-between">
        <SliderLabel>Caliper Width</SliderLabel>
        <SliderValue>{(v) => `${v} mm`}</SliderValue>
      </div>
      <SliderControl ticks={17} />
    </Slider>
  );
}

export const MEASUREMENT_AND_NAV_DOCS: ComponentDoc[] = [
  {
    slug: "accordion",
    title: "Accordion",
    titleZh: "手风琴折叠",
    section: "components",
    baseUiSlug: "accordion",
    description: {
      zh: "1px 细线目录列表，右侧十字图标 45° 旋转展开，通过 --accordion-panel-height 平滑过渡。",
      en: "1px hairline collapsible sections with a 45° rotating plus mark and smooth --accordion-panel-height transitions.",
    },
    anatomy: `import {
  Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel,
} from "@wheelshed/ui/accordion";`,
    heroCode: `<Accordion defaultValue={["width"]} className="max-w-[380px]">
  <AccordionItem value="width">
    <AccordionHeader>
      <AccordionTrigger>Constant-width property</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="pb-3">
      A Reuleaux triangle maintains width W = 48 across every rotation angle.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="bore">
    <AccordionHeader>
      <AccordionTrigger>Square bore geometry</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="pb-3">
      Centered on the exact centroid (32, 35.713) with 16×16 internal span.
    </AccordionPanel>
  </AccordionItem>
</Accordion>`,
    renderHero: () => (
      <Accordion defaultValue={["width"]} className="max-w-[380px]">
        <AccordionItem value="width">
          <AccordionHeader>
            <AccordionTrigger>Constant-width property</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="pb-3">
            A Reuleaux triangle maintains width W = 48 across every rotation angle.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="bore">
          <AccordionHeader>
            <AccordionTrigger>Square bore geometry</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="pb-3">
            Centered on the exact centroid (32, 35.713) with 16×16 internal span.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    slug: "avatar",
    title: "Avatar",
    titleZh: "头像铭牌",
    section: "components",
    baseUiSlug: "avatar",
    description: {
      zh: "2px 倒角方形铭牌头像，内置等宽大写首字母回退态。",
      en: "Square 2px architectural plate avatar with uppercase monospace fallback initials.",
    },
    anatomy: `import { Avatar, AvatarImage, AvatarFallback } from "@wheelshed/ui/avatar";

<Avatar size="md">
  <AvatarImage src="/avatar.png" alt="Wheel Shed" />
  <AvatarFallback>WS</AvatarFallback>
</Avatar>`,
    heroCode: `<div className="flex items-center gap-3">
  <Avatar size="sm"><AvatarFallback>01</AvatarFallback></Avatar>
  <Avatar size="md"><AvatarFallback>WS</AvatarFallback></Avatar>
  <Avatar size="lg"><AvatarFallback>1A</AvatarFallback></Avatar>
</div>`,
    renderHero: () => (
      <div className="flex items-center gap-3">
        <Avatar size="sm">
          <AvatarFallback>01</AvatarFallback>
        </Avatar>
        <Avatar size="md">
          <AvatarFallback>WS</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>1A</AvatarFallback>
        </Avatar>
      </div>
    ),
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultVal: '"md"',
        description: {
          zh: "铭牌尺寸（24 / 32 / 40px）",
          en: "Avatar plate size (24 / 32 / 40px).",
        },
      },
    ],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    titleZh: "折叠面板",
    section: "components",
    baseUiSlug: "collapsible",
    description: {
      zh: "轻量单项折叠展开容器，基于 --collapsible-panel-height 驱动平滑高度变化。",
      en: "Single-panel disclosure primitive with smooth --collapsible-panel-height animation.",
    },
    anatomy: `import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from "@wheelshed/ui/collapsible";`,
    heroCode: `<Collapsible className="max-w-[340px]">
  <CollapsibleTrigger>Inspect tolerance notes</CollapsibleTrigger>
  <CollapsiblePanel className="pt-2">
    Machined within IT5 limits (±0.005 mm) on warm anodized stock.
  </CollapsiblePanel>
</Collapsible>`,
    renderHero: () => (
      <Collapsible className="max-w-[340px]">
        <CollapsibleTrigger>Inspect tolerance notes</CollapsibleTrigger>
        <CollapsiblePanel className="pt-2">
          Machined within IT5 limits (±0.005 mm) on warm anodized stock.
        </CollapsiblePanel>
      </Collapsible>
    ),
  },
  {
    slug: "meter",
    title: "Meter",
    titleZh: "工程仪表条",
    section: "components",
    baseUiSlug: "meter",
    description: {
      zh: "带等距分度凹口与等宽读数的静态区间度量条（适合负载、容量、相位比例）。",
      en: "Calibrated engineering gauge bar with optional subdivision notches and tabular numeric readout.",
    },
    anatomy: `import { Meter, MeterLabel, MeterValue, MeterTrack } from "@wheelshed/ui/meter";

<Meter value={68} min={0} max={100}>
  <MeterLabel>Load</MeterLabel>
  <MeterValue />
  <MeterTrack notches={5} />
</Meter>`,
    heroCode: `<Meter value={68} min={0} max={100} className="max-w-[300px]">
  <div className="flex justify-between">
    <MeterLabel>Angular Load</MeterLabel>
    <MeterValue>{() => "68%"}</MeterValue>
  </div>
  <MeterTrack notches={5} />
</Meter>`,
    renderHero: () => (
      <Meter value={68} min={0} max={100} className="max-w-[300px]">
        <div className="flex justify-between">
          <MeterLabel>Angular Load</MeterLabel>
          <MeterValue>{() => "68%"}</MeterValue>
        </div>
        <MeterTrack notches={5} />
      </Meter>
    ),
    props: [
      {
        name: "notches",
        type: "number",
        defaultVal: "4",
        description: {
          zh: "MeterTrack 上的分段刻度数",
          en: "Number of calibration subdivisions on MeterTrack.",
        },
      },
    ],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    titleZh: "导航菜单",
    section: "components",
    baseUiSlug: "navigation-menu",
    description: {
      zh: "基于 Base UI 共享视口的站点导航栏，面板尺寸随切换平滑过渡。",
      en: "Site navigation bar with Base UI shared morphing viewport and 1px hairline popup frame.",
    },
    anatomy: `import {
  NavigationMenu, NavigationMenuList, NavigationMenuItem,
  NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuPopup,
} from "@wheelshed/ui/navigation-menu";`,
    heroCode: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Manuals</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="grid w-[220px] gap-1">
          <NavigationMenuLink href="#/docs/introduction">Introduction</NavigationMenuLink>
          <NavigationMenuLink href="#/docs/styling">Styling & Tokens</NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuPopup />
</NavigationMenu>`,
    renderHero: () => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Manuals</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-[220px] gap-1">
                <NavigationMenuLink href="#/docs/introduction">Introduction</NavigationMenuLink>
                <NavigationMenuLink href="#/docs/styling">Styling & Tokens</NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuPopup />
      </NavigationMenu>
    ),
  },
  {
    slug: "progress",
    title: "Progress",
    titleZh: "进度条",
    section: "components",
    baseUiSlug: "progress",
    description: {
      zh: "3px 极细墨色进度导轨，达到 100% 完成态自动切为信号橙。",
      en: "3px hairline progress track in primary ink that transitions to Signal Orange upon completion.",
    },
    anatomy: `import { Progress, ProgressLabel, ProgressValue, ProgressTrack } from "@wheelshed/ui/progress";`,
    heroCode: `<Progress value={84} className="max-w-[300px]">
  <div className="flex justify-between">
    <ProgressLabel>Calibration</ProgressLabel>
    <ProgressValue>{() => "84%"}</ProgressValue>
  </div>
  <ProgressTrack />
</Progress>`,
    renderHero: () => (
      <Progress value={84} className="max-w-[300px]">
        <div className="flex justify-between">
          <ProgressLabel>Calibration</ProgressLabel>
          <ProgressValue>{() => "84%"}</ProgressValue>
        </div>
        <ProgressTrack />
      </Progress>
    ),
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    titleZh: "滚动区域",
    section: "components",
    baseUiSlug: "scroll-area",
    description: {
      zh: "4px 极细工业滚动条，仅在悬停或滚动时柔和浮现，保留原生惯性滚动。",
      en: "4px minimal industrial scrollbars that appear on hover or scroll while preserving native scroll physics.",
    },
    anatomy: `import { ScrollArea } from "@wheelshed/ui/scroll-area";

<ScrollArea className="h-[140px]">{children}</ScrollArea>`,
    heroCode: `<ScrollArea className="h-[110px] w-full max-w-[300px] rounded-ws-sm border border-ws-rule bg-ws-bg">
  <div className="flex flex-col gap-1.5 p-3 font-ws-mono text-[11px] text-ws-muted tabular-nums">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="flex justify-between">
        <span>TICK {String(i * 30).padStart(3, "0")}°</span>
        <span>W = 48.00</span>
      </div>
    ))}
  </div>
</ScrollArea>`,
    renderHero: () => (
      <ScrollArea className="h-[110px] w-full max-w-[300px] rounded-ws-sm border border-ws-rule bg-ws-bg">
        <div className="flex flex-col gap-1.5 p-3 font-ws-mono text-[11px] text-ws-muted tabular-nums">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex justify-between">
              <span>TICK {String(i * 30).padStart(3, "0")}°</span>
              <span>W = 48.00</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    slug: "slider",
    title: "Slider",
    titleZh: "刻度滑块",
    section: "components",
    baseUiSlug: "slider",
    description: {
      zh: "游标卡尺风格滑块：2px 导轨、信号橙填充、竖条中心游标手柄与可选底部分度刻度线。",
      en: "Vernier caliper slider with a 2px rail, Signal Orange fill, vertical crosshair thumb, and optional graduation ticks.",
    },
    anatomy: `import { Slider, SliderLabel, SliderValue, SliderControl } from "@wheelshed/ui/slider";

<Slider defaultValue={48} min={0} max={96}>
  <SliderLabel>Width</SliderLabel>
  <SliderValue />
  <SliderControl ticks={17} />
</Slider>`,
    heroCode: `<Slider defaultValue={48} min={0} max={96} className="max-w-[300px]">
  <div className="flex items-center justify-between">
    <SliderLabel>Caliper Width</SliderLabel>
    <SliderValue>{(v) => \`\${v} mm\`}</SliderValue>
  </div>
  <SliderControl ticks={17} />
</Slider>`,
    renderHero: () => <SliderDemo />,
    props: [
      {
        name: "ticks",
        type: "number",
        defaultVal: "0",
        description: {
          zh: "SliderControl 下方渲染的分度刻度数量（每第 4 格为主刻度）",
          en: "Number of graduation ticks rendered below the rail.",
        },
      },
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    titleZh: "选项卡",
    section: "components",
    baseUiSlug: "tabs",
    description: {
      zh: "基于 Base UI Tabs.Indicator 驱动平滑滑动的 1.5px 信号橙指示底线，无厚重背景胶囊。",
      en: "Clean editorial tabs driven by Base UI's animated 1.5px Signal Orange Tabs.Indicator.",
    },
    anatomy: `import { Tabs, TabsList, TabsTab, TabsPanel } from "@wheelshed/ui/tabs";`,
    heroCode: `<Tabs defaultValue="geom" className="max-w-[360px]">
  <TabsList>
    <TabsTab value="geom">Geometry</TabsTab>
    <TabsTab value="mat">Material</TabsTab>
    <TabsTab value="tol">Limits</TabsTab>
  </TabsList>
  <TabsPanel value="geom" className="text-[13px] text-ws-muted">
    Three R = 48 arcs anchored on an equilateral triangle.
  </TabsPanel>
  <TabsPanel value="mat" className="text-[13px] text-ws-muted">
    Warm technical vellum or matte anodized obsidian.
  </TabsPanel>
  <TabsPanel value="tol" className="text-[13px] text-ws-muted">
    Constant caliper width verified to 0.0000 across 360°.
  </TabsPanel>
</Tabs>`,
    renderHero: () => (
      <Tabs defaultValue="geom" className="max-w-[360px]">
        <TabsList>
          <TabsTab value="geom">Geometry</TabsTab>
          <TabsTab value="mat">Material</TabsTab>
          <TabsTab value="tol">Limits</TabsTab>
        </TabsList>
        <TabsPanel value="geom" className="text-[13px] text-ws-muted">
          Three R = 48 arcs anchored on an equilateral triangle.
        </TabsPanel>
        <TabsPanel value="mat" className="text-[13px] text-ws-muted">
          Warm technical vellum or matte anodized obsidian.
        </TabsPanel>
        <TabsPanel value="tol" className="text-[13px] text-ws-muted">
          Constant caliper width verified to 0.0000 across 360°.
        </TabsPanel>
      </Tabs>
    ),
  },
  {
    slug: "toolbar",
    title: "Toolbar",
    titleZh: "工具栏",
    section: "components",
    baseUiSlug: "toolbar",
    description: {
      zh: "带键盘方向键漫游焦点的 1px 细框仪器工具条。",
      en: "1px bordered instrument toolbar with roving arrow-key focus management.",
    },
    anatomy: `import { Toolbar, ToolbarButton, ToolbarSeparator } from "@wheelshed/ui/toolbar";`,
    heroCode: `<Toolbar>
  <ToolbarButton>Align</ToolbarButton>
  <ToolbarButton>Mirror</ToolbarButton>
  <ToolbarSeparator />
  <ToolbarButton>Grid</ToolbarButton>
  <ToolbarButton>Snap</ToolbarButton>
</Toolbar>`,
    renderHero: () => (
      <Toolbar>
        <ToolbarButton>Align</ToolbarButton>
        <ToolbarButton>Mirror</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton>Grid</ToolbarButton>
        <ToolbarButton>Snap</ToolbarButton>
      </Toolbar>
    ),
  },
];
