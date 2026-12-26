import {
  Button,
  Checkbox,
  CheckboxGroup,
  DraftingCanvas,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Form,
  Input,
  NumberField,
  NumberFieldGroup,
  NumberFieldScrubArea,
  OTPField,
  OTPFieldInput,
  OTPFieldSeparator,
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  Radio,
  RadioGroup,
  RulerFrame,
  Separator,
  StatusDot,
  Switch,
  Toggle,
  ToggleGroup,
} from "@wheelshed/ui";
import { useState } from "react";
import type { ComponentDoc } from "./types";

function FormDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  return (
    <Form
      className="w-full max-w-[300px]"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setSubmitted(String(fd.get("part") || "WS-01A"));
      }}
    >
      <Field name="part">
        <FieldLabel>Part Number</FieldLabel>
        <Input name="part" mono required defaultValue="WS-01A" />
        <FieldError />
      </Field>
      <div className="flex items-center justify-between gap-2">
        <span className="font-ws-mono text-[10.5px] text-ws-label">
          {submitted ? `SAVED: ${submitted}` : "READY"}
        </span>
        <Button type="submit" variant="solid">
          Submit
        </Button>
      </div>
    </Form>
  );
}

export const DRAFTING_AND_CONTROL_DOCS: ComponentDoc[] = [
  /* ===================== DRAFTING SIGNATURE PRIMITIVES ===================== */
  {
    slug: "drafting-canvas",
    title: "Drafting Canvas",
    titleZh: "工程点阵画布",
    section: "drafting",
    description: {
      zh: "24px 等距圆点矩阵纸面容器，自动适配浅色暖纸 / 深色石墨主题，并在移动端校准边缘半间距不裁切圆点。",
      en: "24px metric dot-grid drafting surface with automatic vellum/obsidian theming and edge-aligned mobile dots.",
    },
    anatomy: `import { DraftingCanvas } from "@wheelshed/ui/drafting-canvas";

<DraftingCanvas dots>{children}</DraftingCanvas>`,
    heroCode: `<DraftingCanvas className="flex h-[150px] w-full max-w-[360px] items-center justify-center rounded-ws-md border border-ws-rule">
  <span className="font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
    24PX VELLUM MATRIX
  </span>
</DraftingCanvas>`,
    renderHero: () => (
      <DraftingCanvas className="flex h-[140px] w-full max-w-[360px] items-center justify-center rounded-ws-md border border-ws-rule">
        <span className="font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
          24PX VELLUM MATRIX
        </span>
      </DraftingCanvas>
    ),
    props: [
      {
        name: "dots",
        type: "boolean",
        defaultVal: "true",
        description: {
          zh: "是否显示 24px 工程点阵背景",
          en: "Toggle the 24px drafting dot matrix.",
        },
      },
    ],
  },
  {
    slug: "ruler-frame",
    title: "Ruler Frame",
    titleZh: "刻度标尺框",
    section: "drafting",
    description: {
      zh: "带 24px/96px 疏刻度顶/左标尺与原点微圆点的工程图纸容器，支持视口固定（viewport）与局部嵌套（contained）。",
      en: "Minimalist top and left drafting rulers (24px/96px ticks) with a corner origin pip in viewport or contained mode.",
    },
    anatomy: `import { RulerFrame } from "@wheelshed/ui/ruler-frame";

<RulerFrame mode="contained" originPip>{children}</RulerFrame>`,
    heroCode: `<RulerFrame mode="contained" className="w-full max-w-[380px]">
  <div className="flex h-[120px] items-center justify-center font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
    ORIGIN (0, 0) · 24PX / 96PX TICKS
  </div>
</RulerFrame>`,
    renderHero: () => (
      <RulerFrame mode="contained" className="w-full max-w-[380px]">
        <div className="flex h-[120px] items-center justify-center font-ws-mono text-[11px] uppercase tracking-[0.1em] text-ws-label">
          ORIGIN (0, 0) · 24PX / 96PX TICKS
        </div>
      </RulerFrame>
    ),
    props: [
      {
        name: "mode",
        type: '"contained" | "viewport"',
        defaultVal: '"contained"',
        description: {
          zh: "标尺贴附于当前容器或固定在浏览器视口边缘",
          en: "Attach rulers to container or fix to viewport.",
        },
      },
      {
        name: "originPip",
        type: "boolean",
        defaultVal: "true",
        description: {
          zh: "左上角标尺交点显示 3px 原点微点",
          en: "Show the 3px origin pip in the corner cell.",
        },
      },
    ],
  },
  {
    slug: "status-dot",
    title: "Status Dot",
    titleZh: "状态指示点",
    section: "drafting",
    description: {
      zh: "Wheel Shed 标志性 5px 硬件状态圆点，用于按钮、开关与通知条的克制状态表达。",
      en: "Signature 5px mechanical LED status indicator used across hardware buttons, switches, and telemetry bars.",
    },
    anatomy: `import { StatusDot } from "@wheelshed/ui/status-dot";

<StatusDot status="active" size="sm" />`,
    heroCode: `<div className="flex items-center gap-5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
  <span className="inline-flex items-center gap-2"><StatusDot status="active" />Active</span>
  <span className="inline-flex items-center gap-2"><StatusDot status="idle" />Idle</span>
  <span className="inline-flex items-center gap-2"><StatusDot status="success" />Nominal</span>
  <span className="inline-flex items-center gap-2"><StatusDot status="warning" />Drift</span>
  <span className="inline-flex items-center gap-2"><StatusDot status="danger" />Fault</span>
</div>`,
    renderHero: () => (
      <div className="flex flex-wrap items-center justify-center gap-5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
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
          <StatusDot status="warning" />
          Drift
        </span>
        <span className="inline-flex items-center gap-2">
          <StatusDot status="danger" />
          Fault
        </span>
      </div>
    ),
    props: [
      {
        name: "status",
        type: '"active" | "idle" | "success" | "warning" | "danger"',
        defaultVal: '"idle"',
        description: {
          zh: "语义指示色，active 为信号橙",
          en: "Semantic color; active renders Signal Orange.",
        },
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultVal: '"sm"',
        description: { zh: "圆点物理直径（5px / 6px）", en: "Dot physical diameter (5px / 6px)." },
      },
    ],
  },

  /* ===================== CONTROLS & FORM PRIMITIVES ===================== */
  {
    slug: "button",
    title: "Button",
    titleZh: "按钮",
    section: "components",
    baseUiSlug: "button",
    description: {
      zh: "像素锁定高度（26/28/34px）、1px 细边框与 scale(0.96) 按压反馈的工业按钮，支持前置 5px 状态圆点与 Base UI render 组合。",
      en: "Pixel-locked industrial button (26/28/34px) with 1px borders, scale(0.96) press feedback, optional StatusDot, and Base UI render composition.",
    },
    anatomy: `import { Button } from "@wheelshed/ui/button";

<Button variant="default" size="md" dot="active">
  Calibrate
</Button>`,
    heroCode: `<Button>Calibrate</Button>`,
    renderHero: () => <Button>Calibrate</Button>,
    examples: [
      {
        id: "variants",
        title: { zh: "全部变体", en: "Variants" },
        code: `<div className="flex flex-wrap items-center gap-2">
  <Button variant="default">Default</Button>
  <Button variant="solid">Solid</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
</div>`,
        render: () => (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="default">Default</Button>
            <Button variant="solid">Solid</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        ),
      },
      {
        id: "status-dot",
        title: { zh: "带 5px 状态指示点", en: "With Status Dot" },
        code: `<div className="flex flex-wrap items-center gap-2">
  <Button dot="active">Construct</Button>
  <Button dot="idle">Standby</Button>
  <Button dot="success">Synced</Button>
</div>`,
        render: () => (
          <div className="flex flex-wrap items-center gap-2">
            <Button dot="active">Construct</Button>
            <Button dot="idle">Standby</Button>
            <Button dot="success">Synced</Button>
          </div>
        ),
      },
      {
        id: "sizes",
        title: { zh: "尺寸阶梯", en: "Sizes" },
        code: `<div className="flex flex-wrap items-center gap-2">
  <Button size="sm">Small 26px</Button>
  <Button size="md">Medium 28px</Button>
  <Button size="lg">Large 34px</Button>
</div>`,
        render: () => (
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Small 26px</Button>
            <Button size="md">Medium 28px</Button>
            <Button size="lg">Large 34px</Button>
          </div>
        ),
      },
      {
        id: "as-link",
        title: { zh: "通过 render 渲染为链接", en: "Link via render Prop" },
        code: `<Button render={<a href="#top" className="no-underline" />}>
  GitHub ↗
</Button>`,
        render: () => <Button render={<a href="#top" className="no-underline" />}>GitHub ↗</Button>,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "solid" | "ghost" | "danger"',
        defaultVal: '"default"',
        description: { zh: "视觉变体", en: "Visual button style." },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultVal: '"md"',
        description: {
          zh: "按钮物理高度（26 / 28 / 34px 或 28×28）",
          en: "Height preset (26 / 28 / 34px or 28×28).",
        },
      },
      {
        name: "dot",
        type: '"active" | "idle" | "success" | "warning" | "danger"',
        defaultVal: "undefined",
        description: { zh: "可选前置 5px 硬件状态圆点", en: "Optional leading 5px StatusDot." },
      },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    titleZh: "复选框",
    section: "components",
    baseUiSlug: "checkbox",
    description: {
      zh: "16px 硬朗 2px 倒角复选框，支持选中与半选（indeterminate）几何指示。",
      en: "16px architectural checkbox with 2px corners, crisp check geometry, and indeterminate state.",
    },
    anatomy: `import { Checkbox } from "@wheelshed/ui/checkbox";

<Checkbox defaultChecked />`,
    heroCode: `<label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
  <Checkbox defaultChecked />
  <span>Show constant-width tangent rails</span>
</label>`,
    renderHero: () => (
      <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
        <Checkbox defaultChecked />
        <span>Show constant-width tangent rails</span>
      </label>
    ),
    examples: [
      {
        id: "states",
        title: { zh: "选中 / 半选 / 禁用", en: "Checked, Indeterminate & Disabled" },
        code: `<div className="flex items-center gap-5">
  <Checkbox defaultChecked aria-label="Checked" />
  <Checkbox indeterminate aria-label="Indeterminate" />
  <Checkbox disabled aria-label="Disabled" />
</div>`,
        render: () => (
          <div className="flex items-center gap-5">
            <Checkbox defaultChecked aria-label="Checked" />
            <Checkbox indeterminate aria-label="Indeterminate" />
            <Checkbox disabled aria-label="Disabled" />
          </div>
        ),
      },
    ],
  },
  {
    slug: "checkbox-group",
    title: "Checkbox Group",
    titleZh: "复选框组",
    section: "components",
    baseUiSlug: "checkbox-group",
    description: {
      zh: "统一管理多个 Checkbox 的受控或非受控值集合，原生支持全选联动。",
      en: "Manages shared state across a group of Checkbox primitives with parent-child select-all support.",
    },
    anatomy: `import { Checkbox } from "@wheelshed/ui/checkbox";
import { CheckboxGroup } from "@wheelshed/ui/checkbox-group";

<CheckboxGroup defaultValue={["tangents"]}>
  <Checkbox value="tangents" />
</CheckboxGroup>`,
    heroCode: `<CheckboxGroup defaultValue={["tangents", "pivots"]}>
  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
    <Checkbox value="tangents" /><span>Parallel tangent rails</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
    <Checkbox value="pivots" /><span>Orange compass pivots</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
    <Checkbox value="arcs" /><span>Faded construction arcs</span>
  </label>
</CheckboxGroup>`,
    renderHero: () => (
      <CheckboxGroup defaultValue={["tangents", "pivots"]}>
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
          <Checkbox value="tangents" />
          <span>Parallel tangent rails</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
          <Checkbox value="pivots" />
          <span>Orange compass pivots</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
          <Checkbox value="arcs" />
          <span>Faded construction arcs</span>
        </label>
      </CheckboxGroup>
    ),
  },
  {
    slug: "field",
    title: "Field",
    titleZh: "表单字段",
    section: "components",
    baseUiSlug: "field",
    description: {
      zh: "将大写等宽标签、控件、辅助说明与错误校验文案自动通过 ARIA 关联的表单容器。",
      en: "Connects uppercase mono labels, controls, helper copy, and validation errors via native ARIA wiring.",
    },
    anatomy: `import { Field, FieldLabel, FieldDescription, FieldError } from "@wheelshed/ui/field";
import { Input } from "@wheelshed/ui/input";

<Field>
  <FieldLabel>Label</FieldLabel>
  <Input />
  <FieldDescription>Helper</FieldDescription>
  <FieldError />
</Field>`,
    heroCode: `<Field className="max-w-[280px]">
  <FieldLabel>Specimen Code</FieldLabel>
  <Input mono placeholder="WS-01A-48MM" />
  <FieldDescription>Assigned automatically on sheet export.</FieldDescription>
</Field>`,
    renderHero: () => (
      <Field className="max-w-[280px]">
        <FieldLabel>Specimen Code</FieldLabel>
        <Input mono placeholder="WS-01A-48MM" />
        <FieldDescription>Assigned automatically on sheet export.</FieldDescription>
      </Field>
    ),
  },
  {
    slug: "fieldset",
    title: "Fieldset",
    titleZh: "字段分组框",
    section: "components",
    description: {
      zh: "1px 细线工程分组框，标题嵌入左上边框，用于划分表单参数区块。",
      en: "1px hairline drafting fieldset with an uppercase mono legend for grouping related form controls.",
    },
    baseUiSlug: "fieldset",
    anatomy: `import { Fieldset, FieldsetLegend } from "@wheelshed/ui/fieldset";

<Fieldset>
  <FieldsetLegend>Tolerance</FieldsetLegend>
  {children}
</Fieldset>`,
    heroCode: `<Fieldset className="w-full max-w-[300px]">
  <FieldsetLegend>Machining Limits</FieldsetLegend>
  <Field>
    <FieldLabel>Bore Width</FieldLabel>
    <Input mono defaultValue="16.00 mm" />
  </Field>
</Fieldset>`,
    renderHero: () => (
      <Fieldset className="w-full max-w-[300px]">
        <FieldsetLegend>Machining Limits</FieldsetLegend>
        <Field>
          <FieldLabel>Bore Width</FieldLabel>
          <Input mono defaultValue="16.00 mm" />
        </Field>
      </Fieldset>
    ),
  },
  {
    slug: "form",
    title: "Form",
    titleZh: "表单",
    section: "components",
    baseUiSlug: "form",
    description: {
      zh: "基于 Base UI Form，支持原生约束验证、自定义错误映射与聚焦首个无效字段。",
      en: "Built on Base UI Form with native constraint validation, error mapping, and first-invalid focus.",
    },
    anatomy: `import { Form } from "@wheelshed/ui/form";

<Form onSubmit={handleSubmit}>{children}</Form>`,
    heroCode: `<Form onSubmit={handleSubmit} className="max-w-[300px]">
  <Field name="part">
    <FieldLabel>Part Number</FieldLabel>
    <Input name="part" mono required defaultValue="WS-01A" />
    <FieldError />
  </Field>
  <Button type="submit" variant="solid">Submit</Button>
</Form>`,
    renderHero: () => <FormDemo />,
  },
  {
    slug: "input",
    title: "Input",
    titleZh: "输入框",
    section: "components",
    baseUiSlug: "input",
    description: {
      zh: "齐平高度的 1px 细框输入框，支持普通无衬线与等宽数值（mono）两种字型。",
      en: "Crisp 1px bordered text input with optional tabular monospace typography and focus hairline accent.",
    },
    anatomy: `import { Input } from "@wheelshed/ui/input";

<Input size="md" mono placeholder="WS-01A" />`,
    heroCode: `<div className="flex w-full max-w-[280px] flex-col gap-2.5">
  <Input placeholder="Enter drawing title..." />
  <Input mono defaultValue="W = 48.00 mm" />
</div>`,
    renderHero: () => (
      <div className="flex w-full max-w-[280px] flex-col gap-2.5">
        <Input placeholder="Enter drawing title..." />
        <Input mono defaultValue="W = 48.00 mm" />
      </div>
    ),
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultVal: '"md"',
        description: { zh: "高度规格（26 / 30 / 36px）", en: "Height scale (26 / 30 / 36px)." },
      },
      {
        name: "mono",
        type: "boolean",
        defaultVal: "false",
        description: {
          zh: "启用等宽字体与 tabular-nums",
          en: "Enable monospace font with tabular numerals.",
        },
      },
    ],
  },
  {
    slug: "number-field",
    title: "Number Field",
    titleZh: "精密数字步进框",
    section: "components",
    baseUiSlug: "number-field",
    description: {
      zh: "支持标签横向拖拽调值（Scrub）、−/+ 步进按钮、单位后缀与 tabular-nums 对齐的工程数值控件。",
      en: "Engineering numeric input with horizontal scrub-to-adjust label, −/+ steppers, unit suffix, and tabular numerals.",
    },
    anatomy: `import {
  NumberField,
  NumberFieldScrubArea,
  NumberFieldGroup,
} from "@wheelshed/ui/number-field";

<NumberField defaultValue={48} min={12} max={96} step={2}>
  <NumberFieldScrubArea>Constant Width</NumberFieldScrubArea>
  <NumberFieldGroup unit="mm" />
</NumberField>`,
    heroCode: `<NumberField defaultValue={48} min={12} max={96} step={2}>
  <NumberFieldScrubArea>Constant Width (drag label)</NumberFieldScrubArea>
  <NumberFieldGroup unit="mm" />
</NumberField>`,
    renderHero: () => (
      <NumberField defaultValue={48} min={12} max={96} step={2}>
        <NumberFieldScrubArea>Constant Width (drag label)</NumberFieldScrubArea>
        <NumberFieldGroup unit="mm" />
      </NumberField>
    ),
    props: [
      {
        name: "unit",
        type: "React.ReactNode",
        defaultVal: "undefined",
        description: {
          zh: "NumberFieldGroup 右侧显示的单位后缀（如 mm / ° / RPM）",
          en: "Unit suffix inside NumberFieldGroup (e.g. mm, °, RPM).",
        },
      },
    ],
  },
  {
    slug: "otp-field",
    title: "OTP Field",
    titleZh: "验证码格",
    section: "components",
    baseUiSlug: "otp-field",
    description: {
      zh: "独立等宽校准方格，聚焦格底部高亮 2px 信号橙基准线，原生支持粘贴与方向键跳转。",
      en: "Discrete monospace character slots with Signal Orange focus underline, paste splitting, and keyboard navigation.",
    },
    anatomy: `import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@wheelshed/ui/otp-field";

<OTPField length={6}>
  <OTPFieldInput />
  <OTPFieldSeparator />
</OTPField>`,
    heroCode: `<OTPField defaultValue="4801" length={4}>
  <OTPFieldInput aria-label="Digit 1" />
  <OTPFieldInput aria-label="Digit 2" />
  <OTPFieldSeparator />
  <OTPFieldInput aria-label="Digit 3" />
  <OTPFieldInput aria-label="Digit 4" />
</OTPField>`,
    renderHero: () => (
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
    slug: "password-field",
    title: "Password Field",
    titleZh: "密码输入框",
    section: "components",
    baseUiSlug: "password-field",
    description: {
      zh: "基于 Base UI 1.10 原生 PasswordField，自带无障碍明暗文切换与等宽字符排布。",
      en: "Built on Base UI 1.10 PasswordField with accessible visibility toggle and monospace characters.",
    },
    anatomy: `import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from "@wheelshed/ui/password-field";

<PasswordField>
  <PasswordFieldGroup>
    <PasswordFieldInput />
    <PasswordFieldToggle />
  </PasswordFieldGroup>
</PasswordField>`,
    heroCode: `<div className="w-full max-w-[260px]">
  <PasswordField>
    <PasswordFieldGroup>
      <PasswordFieldInput defaultValue="reuleaux-48" aria-label="Passcode" />
      <PasswordFieldToggle />
    </PasswordFieldGroup>
  </PasswordField>
</div>`,
    renderHero: () => (
      <div className="w-full max-w-[260px]">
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
    slug: "radio",
    title: "Radio",
    titleZh: "单选圆点",
    section: "components",
    baseUiSlug: "radio",
    description: {
      zh: "16px 细线圆环内嵌居中 6px 信号橙落针点，配合 RadioGroup 使用。",
      en: "16px hairline ring with a centered 6px Signal Orange pivot dot, composed inside RadioGroup.",
    },
    anatomy: `import { Radio } from "@wheelshed/ui/radio";
import { RadioGroup } from "@wheelshed/ui/radio-group";

<RadioGroup defaultValue="iso">
  <Radio value="iso" />
</RadioGroup>`,
    heroCode: `<RadioGroup defaultValue="iso">
  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
    <Radio value="iso" /><span>ISO 128 Lineweights</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
    <Radio value="asme" /><span>ASME Y14.5 Standard</span>
  </label>
</RadioGroup>`,
    renderHero: () => (
      <RadioGroup defaultValue="iso">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
          <Radio value="iso" />
          <span>ISO 128 Lineweights</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13.5px]">
          <Radio value="asme" />
          <span>ASME Y14.5 Standard</span>
        </label>
      </RadioGroup>
    ),
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    titleZh: "单选组",
    section: "components",
    baseUiSlug: "radio",
    description: {
      zh: "支持键盘方向键循环切换的互斥单选容器。",
      en: "Mutually exclusive selection container with roving keyboard arrow navigation.",
    },
    anatomy: `import { RadioGroup } from "@wheelshed/ui/radio-group";
import { Radio } from "@wheelshed/ui/radio";

<RadioGroup defaultValue="mm" className="flex-row gap-5">
  <Radio value="mm" />
</RadioGroup>`,
    heroCode: `<RadioGroup defaultValue="mm" className="flex-row gap-6">
  <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
    <Radio value="mm" /><span>MM</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
    <Radio value="in" /><span>IN</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
    <Radio value="pt" /><span>PT</span>
  </label>
</RadioGroup>`,
    renderHero: () => (
      <RadioGroup defaultValue="mm" className="flex-row gap-6">
        <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
          <Radio value="mm" />
          <span>MM</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
          <Radio value="in" />
          <span>IN</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 font-ws-mono text-[11px] uppercase tracking-[0.08em]">
          <Radio value="pt" />
          <span>PT</span>
        </label>
      </RadioGroup>
    ),
  },
  {
    slug: "separator",
    title: "Separator",
    titleZh: "分隔线",
    section: "components",
    baseUiSlug: "separator",
    description: {
      zh: "1px 工程结构分隔线，支持水平/垂直方向及可选居中大写等宽注记。",
      en: "1px structural hairline rule supporting horizontal/vertical orientation and optional centered mono label.",
    },
    anatomy: `import { Separator } from "@wheelshed/ui/separator";

<Separator label="SPECIFICATION" />`,
    heroCode: `<div className="flex w-full max-w-[320px] flex-col gap-4">
  <Separator />
  <Separator label="SECTION 01A" />
</div>`,
    renderHero: () => (
      <div className="flex w-full max-w-[320px] flex-col gap-4">
        <Separator />
        <Separator label="SECTION 01A" />
      </div>
    ),
    props: [
      {
        name: "label",
        type: "React.ReactNode",
        defaultVal: "undefined",
        description: {
          zh: "水平分隔线中段嵌入的大写等宽文字",
          en: "Centered uppercase mono label for horizontal separators.",
        },
      },
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    titleZh: "拨动开关",
    section: "components",
    baseUiSlug: "switch",
    description: {
      zh: "矩形工业拨动开关（非大圆角胶囊），滑块内置 4px 指示圆点，开启时点亮为信号橙。",
      en: "Rectangular industrial toggle switch with an embedded 4px indicator dot that illuminates Signal Orange when checked.",
    },
    anatomy: `import { Switch } from "@wheelshed/ui/switch";

<Switch defaultChecked />`,
    heroCode: `<div className="flex items-center gap-6">
  <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
    <Switch defaultChecked /><span>Bounding Square</span>
  </label>
  <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
    <Switch /><span>Idle Drive</span>
  </label>
</div>`,
    renderHero: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
          <Switch defaultChecked />
          <span>Bounding Square</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2.5 font-ws-mono text-[11px] uppercase tracking-[0.08em] text-ws-muted">
          <Switch />
          <span>Idle Drive</span>
        </label>
      </div>
    ),
  },
  {
    slug: "toggle",
    title: "Toggle",
    titleZh: "状态开关按钮",
    section: "components",
    baseUiSlug: "toggle",
    description: {
      zh: "直接复刻 Wheel Shed 首页 CONSTRUCT / SFX 硬件开关：默认 hardware 变体保持边框与字色完全一致，仅通过 5px 状态灯切换亮橙/淡灰。",
      en: "Hardware switch modeled directly on Wheel Shed's CONSTRUCT/SFX controls: uniform border & text, state signaled strictly by the 5px LED dot.",
    },
    anatomy: `import { Toggle } from "@wheelshed/ui/toggle";

<Toggle variant="hardware" defaultPressed>Construct</Toggle>`,
    heroCode: `<div className="flex items-center gap-2">
  <Toggle defaultPressed>Construct</Toggle>
  <Toggle>SFX</Toggle>
</div>`,
    renderHero: () => (
      <div className="flex items-center gap-2">
        <Toggle defaultPressed>Construct</Toggle>
        <Toggle>SFX</Toggle>
      </div>
    ),
    props: [
      {
        name: "variant",
        type: '"hardware" | "surface"',
        defaultVal: '"hardware"',
        description: {
          zh: "hardware 用 5px 橙点表达状态；surface 用底色填充表达分组选中",
          en: "hardware uses 5px LED dot; surface fills background for segmented groups.",
        },
      },
      {
        name: "indicator",
        type: "boolean",
        defaultVal: 'variant === "hardware"',
        description: {
          zh: "显式控制是否显示 5px 状态圆点",
          en: "Explicitly show or hide the 5px status dot.",
        },
      },
    ],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    titleZh: "开关按钮组",
    section: "components",
    baseUiSlug: "toggle-group",
    description: {
      zh: "共享 1px 结构边框的分段选择按钮组，支持单选或多选。",
      en: "Segmented toggle button strip with seamless shared 1px borders supporting single or multiple selection.",
    },
    anatomy: `import { ToggleGroup } from "@wheelshed/ui/toggle-group";
import { Toggle } from "@wheelshed/ui/toggle";

<ToggleGroup defaultValue={["mm"]}>
  <Toggle value="mm" variant="surface">MM</Toggle>
  <Toggle value="in" variant="surface">IN</Toggle>
</ToggleGroup>`,
    heroCode: `<ToggleGroup defaultValue={["construct"]}>
  <Toggle value="solid">Solid</Toggle>
  <Toggle value="construct">Construct</Toggle>
</ToggleGroup>`,
    renderHero: () => (
      <ToggleGroup defaultValue={["construct"]}>
        <Toggle value="solid">Solid</Toggle>
        <Toggle value="construct">Construct</Toggle>
      </ToggleGroup>
    ),
    props: [
      {
        name: "attached",
        type: "boolean",
        defaultVal: "true",
        description: {
          zh: "子按钮是否拼接共享 1px 边框",
          en: "Join child toggles with shared 1px borders.",
        },
      },
    ],
  },
];
