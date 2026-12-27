import type { BiText } from "./i18n";

export interface Prop {
  name: string;
  type: string;
  initial?: string;
  help: BiText;
}

function prop(name: string, type: string, en: string, zh: string, initial?: string): Prop {
  return { name, type, help: { en, zh }, initial };
}

const disabled = prop("disabled", "boolean", "Prevent interaction.", "禁止用户操作。", "false");
const orientation = prop(
  "orientation",
  '"horizontal" | "vertical"',
  "Set the layout and the direction of keyboard navigation.",
  "同时调整布局和键盘导航方向。",
  '"horizontal"',
);
const loop = prop(
  "loopFocus",
  "boolean",
  "Wrap focus when navigating past the last item.",
  "焦点越过最后一项时回到开头。",
  "true",
);
const render = prop(
  "render",
  "ReactElement | render function",
  "Merge props and event handlers into a different element.",
  "更换底层元素，并合并属性与事件处理函数。",
);
const size = prop(
  "size",
  '"sm" | "md" | "lg"',
  "Choose a control height of 28, 32 or 40 px.",
  "控件高度分别为 28、32、40 像素。",
  '"md"',
);
const name = prop(
  "name",
  "string",
  "Key used for this value in form submissions.",
  "提交表单时使用的字段名。",
);
const validation = prop(
  "validationMode",
  '"onSubmit" | "onBlur" | "onChange"',
  "Choose when to validate the first time.",
  "选择首次触发校验的时机。",
  '"onSubmit"',
);
const text = prop(
  "onValueChange",
  "(value, details) => void",
  "Receive the current text as the user types.",
  "在用户输入时获取当前文本。",
);
const open = [
  prop(
    "open",
    "boolean",
    "Control visibility. Use defaultOpen for an initial value.",
    "控制显示状态。使用 defaultOpen 设置非受控初始值。",
  ),
  prop(
    "onOpenChange",
    "(open, details) => void",
    "Receive the next state and the reason for the change.",
    "获取新的开关状态和变化原因。",
  ),
];
const checked = [
  prop(
    "checked",
    "boolean",
    "Control the checked state. Use defaultChecked for an initial value.",
    "控制选中状态。使用 defaultChecked 设置初始值。",
  ),
  prop(
    "onCheckedChange",
    "(checked, details) => void",
    "Receive the next checked state.",
    "获取新的选中状态。",
  ),
];
const selection = [
  prop(
    "value",
    "Value | Value[] | null",
    "Match the item values. Use an array in multiple mode.",
    "与选项的值保持一致，多选时传入数组。",
  ),
  prop(
    "multiple",
    "boolean",
    "Allow more than one item to be selected.",
    "允许同时选择多项。",
    "false",
  ),
  prop(
    "onValueChange",
    "(value, details) => void",
    "Receive the new selection.",
    "获取新的选中值。",
  ),
];
const items = prop(
  "items",
  "Item[] | Group[]",
  "Provide the list to filter. Pair objects with itemToStringLabel.",
  "传入可筛选的选项列表。对象选项可用 itemToStringLabel 指定显示文字。",
);
const range = [
  prop("min", "number", "Lower bound of the scale.", "量程下限。", "0"),
  prop("max", "number", "Upper bound of the scale.", "量程上限。", "100"),
];
const classes = prop(
  "className",
  "string",
  "Add or override Tailwind utility classes.",
  "添加或覆盖 Tailwind 工具类。",
);
const dotValues = '"idle" | "active" | "success" | "warning" | "danger"';
function placement(offset: number, align = "start", side = "bottom") {
  return [
    prop(
      "Popup.side",
      '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      "Preferred side before collision handling.",
      "空间不足时会自动调整方向。",
      `"${side}"`,
    ),
    prop(
      "Popup.align",
      '"start" | "center" | "end"',
      "Align the popup with its anchor.",
      "指定浮层与锚点的对齐方式。",
      `"${align}"`,
    ),
    prop(
      "Popup.sideOffset",
      "number",
      "Space between the anchor and popup in pixels.",
      "锚点与浮层的间距，单位为像素。",
      String(offset),
    ),
    prop(
      "Popup.positionerProps",
      "Positioner.Props",
      "Override positioning, collision or anchor options.",
      "自定义定位、碰撞处理或锚点。",
    ),
  ];
}

export const reference: Record<string, Prop[]> = {
  button: [
    prop(
      "variant",
      '"default" | "solid" | "secondary" | "ghost" | "link" | "danger" | "destructive"',
      "Use solid for the primary action and destructive for a destructive confirmation.",
      "主要操作使用 solid，危险操作的最终确认可用 destructive。",
      '"default"',
    ),
    prop(
      "size",
      '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
      "Icon sizes are square. Give icon-only buttons an accessible name.",
      "图标按钮为正方形。只有图标时请提供无障碍名称。",
      '"md"',
    ),
    prop(
      "loading",
      "boolean",
      "Keep the label and width, show a spinner and block repeated clicks.",
      "保留名称和宽度，显示加载指示并阻止重复点击。",
      "false",
    ),
    prop("dot", dotValues, "Show a status dot before the label.", "在文字前显示状态点。"),
    render,
    prop(
      "nativeButton",
      "boolean",
      "Set false for a custom link component. A direct anchor is detected automatically.",
      "自定义链接组件请传 false。原生 a 元素会自动识别。",
    ),
    disabled,
  ],
  toggle: [
    prop(
      "variant",
      '"hardware" | "surface"',
      "Show a status light or invert the selected surface.",
      "用指示灯或反色背景表示选中。",
      '"hardware"',
    ),
    prop(
      "indicator",
      "boolean",
      "Override the indicator shown by the hardware variant.",
      "单独控制指示灯的可见性。",
    ),
    prop(
      "pressed",
      "boolean",
      "Control the pressed state with onPressedChange.",
      "配合 onPressedChange 控制按下状态。",
    ),
    size,
  ],
  "toggle-group": [
    prop(
      "value",
      "string[]",
      "Use an array even in single-selection mode.",
      "单选时也需要传入数组。",
    ),
    selection[1]!,
    selection[2]!,
    prop(
      "attached",
      "boolean",
      "Join adjacent borders and corners.",
      "连接相邻按钮的边框和圆角。",
      "true",
    ),
    orientation,
  ],
  toolbar: [orientation, loop, disabled],
  field: [
    name,
    validation,
    prop(
      "validate",
      "(value, formValues) => result",
      "Return an error message or null. Async validators are supported.",
      "返回错误信息或 null，支持异步校验。",
    ),
    prop(
      "invalid",
      "boolean",
      "Mark a field invalid from an external validation result.",
      "根据外部校验结果标记错误。",
    ),
  ],
  fieldset: [
    prop(
      "disabled",
      "boolean",
      "Disable the controls in this group together.",
      "同时禁用组内的控件。",
      "false",
    ),
    render,
  ],
  form: [
    prop(
      "onFormSubmit",
      "(values, details) => void",
      "Run after the named fields pass validation.",
      "当有名称的字段通过校验后调用。",
    ),
    validation,
    prop(
      "errors",
      "Record<string, string | string[]>",
      "Map server errors to field names.",
      "按字段名传入服务端返回的错误。",
    ),
  ],
  input: [
    size,
    prop(
      "mono",
      "boolean",
      "Use a monospaced font and tabular numbers.",
      "使用等宽字体与等宽数字。",
      "false",
    ),
    text,
    name,
  ],
  "number-field": [
    prop("value", "number | null", "Use null for an empty input.", "用 null 表示未输入数值。"),
    prop(
      "step",
      "number | 'any'",
      "Increment when using the buttons or arrow keys.",
      "设置增减按钮和方向键的步长。",
      "1",
    ),
    prop(
      "format",
      "Intl.NumberFormatOptions",
      "Format the displayed number for the active locale.",
      "按当前区域设置格式化数值。",
    ),
    prop(
      "Group.incrementLabel",
      "string",
      "Label the increment button.",
      "为增加按钮设置无障碍名称。",
      '"Increase"',
    ),
    prop(
      "Group.decrementLabel",
      "string",
      "Label the decrement button.",
      "为减少按钮设置无障碍名称。",
      '"Decrease"',
    ),
    prop(
      "Group.unit",
      "ReactNode",
      "Display a suffix without changing the numeric value.",
      "显示单位后缀，保持数值不变。",
    ),
  ],
  "otp-field": [
    prop(
      "length",
      "number",
      "Required. Render the same number of OTPFieldInput elements.",
      "必填。渲染相同数量的 OTPFieldInput。",
    ),
    prop("mask", "boolean", "Hide the entered characters.", "隐藏已输入的字符。", "false"),
    prop(
      "onValueComplete",
      "(value, details) => void",
      "Receive the code when the last slot is filled.",
      "填满最后一格后获得完整验证码。",
    ),
  ],
  "password-field": [
    prop("revealed", "boolean", "Control whether the password is readable.", "控制密码是否可见。"),
    prop("defaultRevealed", "boolean", "Set initial visibility.", "设置初始可见性。", "false"),
    prop(
      "onRevealedChange",
      "(revealed, details) => void",
      "Receive visibility changes.",
      "获取可见性变化。",
    ),
    disabled,
  ],
  textarea: [
    prop("rows", "number", "Set the initial number of visible lines.", "设置初始可见行数。"),
    text,
    name,
    prop(
      "maxLength",
      "number",
      "Limit the text length using native validation.",
      "使用原生校验限制文本长度。",
    ),
  ],
  autocomplete: [
    prop(
      "items",
      "Item[] | Group[]",
      "Supply suggestions without restricting the final text.",
      "提供建议，仍允许用户提交自定义内容。",
    ),
    text,
    ...placement(5),
  ],
  checkbox: [
    ...checked,
    prop(
      "indeterminate",
      "boolean",
      "Show a mixed selection independently of checked.",
      "显示部分选中状态，不改变 checked 的值。",
      "false",
    ),
    prop(
      "parent",
      "boolean",
      "Control every value listed by CheckboxGroup.allValues.",
      "控制 CheckboxGroup.allValues 中的所有值。",
      "false",
    ),
  ],
  "checkbox-group": [
    prop("value", "string[]", "Pass the values of selected checkboxes.", "传入已勾选复选框的值。"),
    prop(
      "allValues",
      "string[]",
      "List every child value when using a parent checkbox.",
      "使用父复选框时列出全部子项的值。",
    ),
    selection[2]!,
    disabled,
  ],
  combobox: [
    items,
    ...selection,
    prop(
      "Chip.removeLabel",
      "string",
      "Name the button that removes a selected item.",
      "为移除所选项的按钮指定无障碍名称。",
    ),
    ...placement(5),
  ],
  listbox: [
    selection[0]!,
    prop(
      "multiple",
      'boolean | "opt-in"',
      "Allow multi-selection, optionally with a modifier key.",
      "启用多选，可以要求同时按下修饰键。",
      "false",
    ),
    prop(
      "activateOnFocus",
      "boolean",
      "Update the selection as keyboard focus moves.",
      "键盘焦点移动时同步更新选项。",
      "false",
    ),
    selection[2]!,
  ],
  radio: [
    prop(
      "value",
      "Value",
      "Identify the option within its RadioGroup.",
      "标识当前单选组中的选项。",
    ),
    disabled,
    render,
  ],
  "radio-group": [
    prop(
      "value",
      "Value",
      "Match the value of the selected Radio.",
      "与选中的 Radio 的值保持一致。",
    ),
    selection[2]!,
    name,
    disabled,
  ],
  select: [
    prop(
      "items",
      "Record | Item[] | Group[]",
      "Pass value and label pairs so SelectValue can display a label.",
      "提供值和标签的映射，让 SelectValue 显示对应文字。",
    ),
    ...selection,
    prop(
      "Popup.alignItemWithTrigger",
      "boolean",
      "Place the selected option over the trigger.",
      "让选中项和触发器重叠。",
      "false",
    ),
    ...placement(5),
  ],
  slider: [
    prop(
      "value",
      "number | readonly number[]",
      "An array creates a thumb for each value.",
      "数组中的每个值会生成一个滑块。",
    ),
    ...range,
    orientation,
    prop(
      "Control.ticks",
      "number",
      "Count both endpoints. Pass zero to hide the scale.",
      "包含两个端点，设为零可隐藏刻度。",
      "0",
    ),
    prop(
      "Control.thumbLabels",
      "readonly string[]",
      "Give each thumb a different accessible name.",
      "为每个滑块分别设置无障碍名称。",
    ),
  ],
  switch: [
    ...checked,
    name,
    prop(
      "uncheckedValue",
      "string",
      "Submit this value when turned off.",
      "关闭时随表单提交的值。",
    ),
  ],
  "alert-dialog": [
    ...open,
    prop(
      "Popup.initialFocus",
      "RefObject | function | boolean",
      "Focus the safest action when the dialog opens.",
      "打开时将焦点移到最安全的操作上。",
    ),
  ],
  "context-menu": [
    ...open,
    prop(
      "Popup.positionerProps",
      "Positioner.Props",
      "Adjust the popup placement near the pointer.",
      "调整菜单在指针旁的显示位置。",
    ),
  ],
  dialog: [
    ...open,
    prop(
      "modal",
      'boolean | "trap-focus"',
      "Control interaction with the page behind the dialog.",
      "控制能否与对话框背后的页面交互。",
      "true",
    ),
    prop(
      "Popup.showClose",
      "boolean",
      "Include a close button in the corner.",
      "在角落显示关闭按钮。",
      "true",
    ),
    prop(
      "Popup.closeLabel",
      "string",
      "Accessible name for the close button.",
      "关闭按钮的无障碍名称。",
      '"Close dialog"',
    ),
  ],
  drawer: [
    ...open,
    prop(
      "Popup.side",
      '"left" | "right" | "bottom"',
      "Choose the edge where the drawer appears.",
      "指定面板出现的边缘。",
      '"right"',
    ),
    prop(
      "swipeDirection",
      '"left" | "right" | "down" | "up"',
      "Use the corresponding dismissal direction, e.g. down for the bottom edge.",
      "指定滑动关闭的方向，底部面板用 down。",
      '"down"',
    ),
    prop("Popup.showClose", "boolean", "Display a close button.", "显示关闭按钮。", "true"),
    prop(
      "Popup.closeLabel",
      "string",
      "Accessible name for the close button.",
      "关闭按钮的无障碍名称。",
      '"Close drawer"',
    ),
  ],
  menu: [...open, ...placement(5)],
  popover: [...open, ...placement(6, "center")],
  "preview-card": [...open, ...placement(8, "center")],
  tooltip: [
    prop(
      "Provider.delay",
      "number",
      "Wait this many milliseconds before showing the first tooltip.",
      "首次显示提示前等待的毫秒数。",
    ),
    ...open,
    ...placement(6, "center", "top"),
  ],
  accordion: [
    prop("value", "Value[]", "List the expanded items by value.", "用数组指定已展开的条目。"),
    prop("multiple", "boolean", "Keep multiple sections open.", "允许多个区块同时展开。", "false"),
    prop(
      "orientation",
      '"vertical" | "horizontal"',
      "Set the direction of the panels.",
      "控制面板的布局方向。",
      '"vertical"',
    ),
    prop(
      "keepMounted",
      "boolean",
      "Keep closed panels in the DOM.",
      "折叠后保留面板内容。",
      "false",
    ),
  ],
  collapsible: [
    ...open,
    prop(
      "Panel.keepMounted",
      "boolean",
      "Preserve the contents when closed.",
      "折叠时保留面板内容和状态。",
      "false",
    ),
  ],
  menubar: [orientation, loop, disabled],
  "navigation-menu": [
    prop(
      "value",
      "Value | null",
      "Select the active item or pass null to close.",
      "指定激活项，传入 null 关闭。",
    ),
    prop(
      "Popup.sideOffset",
      "number",
      "Gap below the navigation, in pixels.",
      "导航栏下方的间距，单位为像素。",
      "8",
    ),
  ],
  tabs: [
    prop(
      "defaultValue",
      "Value",
      "Initial tab. Match the tab and panel values.",
      "初始选项，请确保标签和面板使用相同的值。",
      "0",
    ),
    orientation,
    prop(
      "Panel.keepMounted",
      "boolean",
      "Preserve local state when switching tabs.",
      "切换时保留面板中的本地状态。",
      "false",
    ),
  ],
  avatar: [
    prop(
      "size",
      '"sm" | "md" | "lg"',
      "Choose a 24, 32 or 40 px image.",
      "图像边长分别为 24、32、40 像素。",
      '"md"',
    ),
    prop(
      "Image.alt",
      "string",
      "Describe the person, or leave empty beside a visible name.",
      "填写人物名，旁边已有姓名时可留空。",
    ),
    prop(
      "Fallback.delay",
      "number",
      "Delay the fallback in milliseconds to avoid a flash.",
      "延迟显示备用内容，单位为毫秒。",
    ),
  ],
  badge: [
    prop(
      "variant",
      '"default" | "outline" | "solid" | "success" | "warning" | "danger"',
      "Choose the visual emphasis of the label.",
      "选择标签的视觉强调程度。",
      '"default"',
    ),
    render,
  ],
  card: [
    prop(
      "children",
      "ReactNode",
      "Compose CardHeader, CardContent and CardFooter. Use a heading inside CardTitle when it names a section.",
      "组合 CardHeader、CardContent 和 CardFooter。用作章节时，在 CardTitle 内放置标题元素。",
    ),
    classes,
  ],
  kbd: [
    prop(
      "children",
      "ReactNode",
      "Display the key name or icon. Bind the shortcut separately.",
      "呈现按键名称或图标。快捷键需要另行绑定。",
    ),
    classes,
  ],
  "scroll-area": [
    prop(
      "className",
      "string",
      "Set a height or max height on the root to enable scrolling.",
      "为根节点设置高度或最大高度以启用滚动。",
    ),
    prop(
      "Scrollbar.orientation",
      '"horizontal" | "vertical"',
      "Both directions are included by the wrapper.",
      "封装组件已包含两个方向的滚动条。",
      '"vertical"',
    ),
  ],
  separator: [
    prop(
      "orientation",
      '"horizontal" | "vertical"',
      "Set the direction of the dividing line.",
      "设置分隔线方向。",
      '"horizontal"',
    ),
    prop(
      "label",
      "ReactNode",
      "Insert a label in a horizontal separator.",
      "在水平分隔线中插入标签。",
    ),
  ],
  table: [
    prop(
      "aria-label",
      "string",
      "Name the table if there is no TableCaption.",
      "没有 TableCaption 时为表格命名。",
    ),
    prop(
      "Head.aria-sort",
      '"ascending" | "descending" | "none" | "other"',
      "Expose the sorted column and its direction.",
      "指示当前排序列和排序方向。",
    ),
    classes,
  ],
  alert: [
    prop(
      "variant",
      '"default" | "success" | "warning" | "danger"',
      "Match the urgency of the message.",
      "按信息的紧急程度选择样式。",
      '"default"',
    ),
    prop(
      "role",
      "AriaRole",
      "Danger uses alert. Other variants use status.",
      "危险提示使用 alert，其他样式使用 status。",
    ),
  ],
  meter: [
    prop("value", "number", "Current measurement within the range.", "范围内的当前测量值。"),
    ...range,
    prop(
      "Track.notches",
      "number",
      "Divide the track into equal sections. Use zero to remove marks.",
      "将轨道等分，设为零可移除刻度。",
      "4",
    ),
  ],
  progress: [
    prop(
      "value",
      "number | null",
      "Pass null while the total work is unknown.",
      "总量未知时传入 null。",
    ),
    ...range,
  ],
  skeleton: [
    prop(
      "className",
      "string",
      "Reserve the final width, height and radius of the content.",
      "设置即将显示内容的宽度、高度和圆角。",
    ),
    prop(
      "aria-hidden",
      "boolean",
      "Keep the decorative placeholder out of the accessibility tree.",
      "让读屏软件忽略装饰性的占位内容。",
      "true",
    ),
  ],
  spinner: [
    prop(
      "aria-label",
      "string",
      "Describe the pending operation. Use aria-hidden inside a labeled button.",
      "描述正在进行的操作。在已有标签的按钮内使用 aria-hidden。",
      '"Loading"',
    ),
    prop(
      "className",
      "string",
      "Set dimensions with a size utility and color with a text utility.",
      "用 size 工具类设置尺寸，用 text 工具类设置颜色。",
    ),
  ],
  toast: [
    prop(
      "Provider.timeout",
      "number",
      "Milliseconds before dismissal. Zero keeps the toast open.",
      "自动关闭前的毫秒数。设为零可一直显示。",
      "5000",
    ),
    prop(
      "Provider.limit",
      "number",
      "Limit the number of visible notifications.",
      "限制同时显示的通知数。",
      "3",
    ),
    prop(
      "List.closeLabel",
      "string",
      "Accessible name for each dismiss button.",
      "每条通知中关闭按钮的无障碍名称。",
      '"Dismiss notification"',
    ),
  ],
  "drafting-canvas": [
    prop("dots", "boolean", "Show a dot every 24 px.", "每隔 24 像素显示一个参考点。", "true"),
    classes,
  ],
  "ruler-frame": [
    prop(
      "mode",
      '"contained" | "viewport"',
      "Attach the rulers to the frame or fix them to the window.",
      "将标尺附在容器边缘或固定在视口边缘。",
      '"contained"',
    ),
    prop("originPip", "boolean", "Mark the top-left origin.", "标记左上方原点。", "true"),
  ],
  "status-dot": [
    prop(
      "status",
      dotValues,
      "Pair with a visible label that communicates the same state.",
      "请同时提供表达相同状态的可见文字。",
      '"idle"',
    ),
    prop(
      "size",
      '"sm" | "md"',
      "Set the diameter to 5 or 6 px.",
      "设置为直径 5 或 6 像素。",
      '"sm"',
    ),
  ],
};
