export interface Prop {
  name: string;
  type: string;
  initial?: string;
  help: string;
}

export const reference: Record<string, Prop[]> = {
  button: [
    {
      name: "variant",
      type: '"default" | "solid" | "secondary" | "ghost" | "link" | "danger" | "destructive"',
      initial: '"default"',
      help: "主要操作使用 solid，危险操作的最终确认可用 destructive。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"',
      initial: '"md"',
      help: "图标按钮为正方形。只有图标时请提供无障碍名称。",
    },
    {
      name: "loading",
      type: "boolean",
      initial: "false",
      help: "保留名称和宽度，显示加载指示并阻止重复点击。",
    },
    {
      name: "dot",
      type: '"idle" | "active" | "success" | "warning" | "danger"',
      help: "在文字前显示状态点。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      help: "更换底层元素，并合并属性与事件处理函数。",
    },
    {
      name: "nativeButton",
      type: "boolean",
      help: "自定义链接组件请传 false。原生 a 元素会自动识别。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  toggle: [
    {
      name: "variant",
      type: '"hardware" | "surface"',
      initial: '"hardware"',
      help: "用指示灯或反色背景表示选中。",
    },
    {
      name: "indicator",
      type: "boolean",
      help: "单独控制指示灯的可见性。",
    },
    {
      name: "pressed",
      type: "boolean",
      help: "配合 onPressedChange 控制按下状态。",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      initial: '"md"',
      help: "控件高度分别为 28、32、40 像素。",
    },
  ],
  "toggle-group": [
    {
      name: "value",
      type: "string[]",
      help: "单选时也需要传入数组。",
    },
    {
      name: "multiple",
      type: "boolean",
      initial: "false",
      help: "允许同时选择多项。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
    {
      name: "attached",
      type: "boolean",
      initial: "true",
      help: "连接相邻按钮的边框和圆角。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "同时调整布局和键盘导航方向。",
    },
  ],
  toolbar: [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "同时调整布局和键盘导航方向。",
    },
    {
      name: "loopFocus",
      type: "boolean",
      initial: "true",
      help: "焦点越过最后一项时回到开头。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  field: [
    {
      name: "name",
      type: "string",
      help: "提交表单时使用的字段名。",
    },
    {
      name: "validationMode",
      type: '"onSubmit" | "onBlur" | "onChange"',
      initial: '"onSubmit"',
      help: "选择首次触发校验的时机。",
    },
    {
      name: "validate",
      type: "(value, formValues) => result",
      help: "返回错误信息或 null，支持异步校验。",
    },
    {
      name: "invalid",
      type: "boolean",
      help: "根据外部校验结果标记错误。",
    },
  ],
  fieldset: [
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "同时禁用组内的控件。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      help: "更换底层元素，并合并属性与事件处理函数。",
    },
  ],
  form: [
    {
      name: "onFormSubmit",
      type: "(values, details) => void",
      help: "当有名称的字段通过校验后调用。",
    },
    {
      name: "validationMode",
      type: '"onSubmit" | "onBlur" | "onChange"',
      initial: '"onSubmit"',
      help: "选择首次触发校验的时机。",
    },
    {
      name: "errors",
      type: "Record<string, string | string[]>",
      help: "按字段名传入服务端返回的错误。",
    },
  ],
  input: [
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      initial: '"md"',
      help: "控件高度分别为 28、32、40 像素。",
    },
    {
      name: "mono",
      type: "boolean",
      initial: "false",
      help: "使用等宽字体与等宽数字。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "在用户输入时获取当前文本。",
    },
    {
      name: "name",
      type: "string",
      help: "提交表单时使用的字段名。",
    },
  ],
  "number-field": [
    {
      name: "value",
      type: "number | null",
      help: "用 null 表示未输入数值。",
    },
    {
      name: "step",
      type: "number | 'any'",
      initial: "1",
      help: "设置增减按钮和方向键的步长。",
    },
    {
      name: "format",
      type: "Intl.NumberFormatOptions",
      help: "按当前区域设置格式化数值。",
    },
    {
      name: "Group.incrementLabel",
      type: "string",
      initial: '"Increase"',
      help: "为增加按钮设置无障碍名称。",
    },
    {
      name: "Group.decrementLabel",
      type: "string",
      initial: '"Decrease"',
      help: "为减少按钮设置无障碍名称。",
    },
    {
      name: "Group.unit",
      type: "ReactNode",
      help: "显示单位后缀，保持数值不变。",
    },
  ],
  "otp-field": [
    {
      name: "length",
      type: "number",
      help: "必填。渲染相同数量的 OTPFieldInput。",
    },
    {
      name: "mask",
      type: "boolean",
      initial: "false",
      help: "隐藏已输入的字符。",
    },
    {
      name: "onValueComplete",
      type: "(value, details) => void",
      help: "填满最后一格后获得完整验证码。",
    },
  ],
  "password-field": [
    {
      name: "revealed",
      type: "boolean",
      help: "控制密码是否可见。",
    },
    {
      name: "defaultRevealed",
      type: "boolean",
      initial: "false",
      help: "设置初始可见性。",
    },
    {
      name: "onRevealedChange",
      type: "(revealed, details) => void",
      help: "获取可见性变化。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  textarea: [
    {
      name: "rows",
      type: "number",
      help: "设置初始可见行数。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "在用户输入时获取当前文本。",
    },
    {
      name: "name",
      type: "string",
      help: "提交表单时使用的字段名。",
    },
    {
      name: "maxLength",
      type: "number",
      help: "使用原生校验限制文本长度。",
    },
  ],
  autocomplete: [
    {
      name: "items",
      type: "Item[] | Group[]",
      help: "提供建议，仍允许用户提交自定义内容。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "在用户输入时获取当前文本。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"start"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "5",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  checkbox: [
    {
      name: "checked",
      type: "boolean",
      help: "控制选中状态。使用 defaultChecked 设置初始值。",
    },
    {
      name: "onCheckedChange",
      type: "(checked, details) => void",
      help: "获取新的选中状态。",
    },
    {
      name: "indeterminate",
      type: "boolean",
      initial: "false",
      help: "显示部分选中状态，不改变 checked 的值。",
    },
    {
      name: "parent",
      type: "boolean",
      initial: "false",
      help: "控制 CheckboxGroup.allValues 中的所有值。",
    },
  ],
  "checkbox-group": [
    {
      name: "value",
      type: "string[]",
      help: "传入已勾选复选框的值。",
    },
    {
      name: "allValues",
      type: "string[]",
      help: "使用父复选框时列出全部子项的值。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  combobox: [
    {
      name: "items",
      type: "Item[] | Group[]",
      help: "传入可筛选的选项列表。对象选项可用 itemToStringLabel 指定显示文字。",
    },
    {
      name: "value",
      type: "Value | Value[] | null",
      help: "与选项的值保持一致，多选时传入数组。",
    },
    {
      name: "multiple",
      type: "boolean",
      initial: "false",
      help: "允许同时选择多项。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
    {
      name: "Chip.removeLabel",
      type: "string",
      help: "为移除所选项的按钮指定无障碍名称。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"start"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "5",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  listbox: [
    {
      name: "value",
      type: "Value | Value[] | null",
      help: "与选项的值保持一致，多选时传入数组。",
    },
    {
      name: "multiple",
      type: 'boolean | "opt-in"',
      initial: "false",
      help: "启用多选，可以要求同时按下修饰键。",
    },
    {
      name: "activateOnFocus",
      type: "boolean",
      initial: "false",
      help: "键盘焦点移动时同步更新选项。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
  ],
  radio: [
    {
      name: "value",
      type: "Value",
      help: "标识当前单选组中的选项。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      help: "更换底层元素，并合并属性与事件处理函数。",
    },
  ],
  "radio-group": [
    {
      name: "value",
      type: "Value",
      help: "与选中的 Radio 的值保持一致。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
    {
      name: "name",
      type: "string",
      help: "提交表单时使用的字段名。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  select: [
    {
      name: "items",
      type: "Record | Item[] | Group[]",
      help: "提供值和标签的映射，让 SelectValue 显示对应文字。",
    },
    {
      name: "value",
      type: "Value | Value[] | null",
      help: "与选项的值保持一致，多选时传入数组。",
    },
    {
      name: "multiple",
      type: "boolean",
      initial: "false",
      help: "允许同时选择多项。",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      help: "获取新的选中值。",
    },
    {
      name: "Popup.alignItemWithTrigger",
      type: "boolean",
      initial: "false",
      help: "让选中项和触发器重叠。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"start"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "5",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  slider: [
    {
      name: "value",
      type: "number | readonly number[]",
      help: "数组中的每个值会生成一个滑块。",
    },
    {
      name: "min",
      type: "number",
      initial: "0",
      help: "量程下限。",
    },
    {
      name: "max",
      type: "number",
      initial: "100",
      help: "量程上限。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "同时调整布局和键盘导航方向。",
    },
    {
      name: "Control.ticks",
      type: "number",
      initial: "0",
      help: "包含两个端点，设为零可隐藏刻度。",
    },
    {
      name: "Control.thumbLabels",
      type: "readonly string[]",
      help: "为每个滑块分别设置无障碍名称。",
    },
  ],
  switch: [
    {
      name: "checked",
      type: "boolean",
      help: "控制选中状态。使用 defaultChecked 设置初始值。",
    },
    {
      name: "onCheckedChange",
      type: "(checked, details) => void",
      help: "获取新的选中状态。",
    },
    {
      name: "name",
      type: "string",
      help: "提交表单时使用的字段名。",
    },
    {
      name: "uncheckedValue",
      type: "string",
      help: "关闭时随表单提交的值。",
    },
  ],
  "alert-dialog": [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.initialFocus",
      type: "RefObject | function | boolean",
      help: "打开时将焦点移到最安全的操作上。",
    },
  ],
  "context-menu": [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "调整菜单在指针旁的显示位置。",
    },
  ],
  dialog: [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "modal",
      type: 'boolean | "trap-focus"',
      initial: "true",
      help: "控制能否与对话框背后的页面交互。",
    },
    {
      name: "Popup.showClose",
      type: "boolean",
      initial: "true",
      help: "在角落显示关闭按钮。",
    },
    {
      name: "Popup.closeLabel",
      type: "string",
      initial: '"Close dialog"',
      help: "关闭按钮的无障碍名称。",
    },
  ],
  drawer: [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.side",
      type: '"left" | "right" | "bottom"',
      initial: '"right"',
      help: "指定面板出现的边缘。",
    },
    {
      name: "swipeDirection",
      type: '"left" | "right" | "down" | "up"',
      initial: '"down"',
      help: "指定滑动关闭的方向，底部面板用 down。",
    },
    {
      name: "Popup.showClose",
      type: "boolean",
      initial: "true",
      help: "显示关闭按钮。",
    },
    {
      name: "Popup.closeLabel",
      type: "string",
      initial: '"Close drawer"',
      help: "关闭按钮的无障碍名称。",
    },
  ],
  menu: [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"start"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "5",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  popover: [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"center"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "6",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  "preview-card": [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"bottom"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"center"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "8",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  tooltip: [
    {
      name: "Provider.delay",
      type: "number",
      help: "首次显示提示前等待的毫秒数。",
    },
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Popup.side",
      type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
      initial: '"top"',
      help: "空间不足时会自动调整方向。",
    },
    {
      name: "Popup.align",
      type: '"start" | "center" | "end"',
      initial: '"center"',
      help: "指定浮层与锚点的对齐方式。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "6",
      help: "锚点与浮层的间距，单位为像素。",
    },
    {
      name: "Popup.positionerProps",
      type: "Positioner.Props",
      help: "自定义定位、碰撞处理或锚点。",
    },
  ],
  accordion: [
    {
      name: "value",
      type: "Value[]",
      help: "用数组指定已展开的条目。",
    },
    {
      name: "multiple",
      type: "boolean",
      initial: "false",
      help: "允许多个区块同时展开。",
    },
    {
      name: "orientation",
      type: '"vertical" | "horizontal"',
      initial: '"vertical"',
      help: "控制面板的布局方向。",
    },
    {
      name: "keepMounted",
      type: "boolean",
      initial: "false",
      help: "折叠后保留面板内容。",
    },
  ],
  collapsible: [
    {
      name: "open",
      type: "boolean",
      help: "控制显示状态。使用 defaultOpen 设置非受控初始值。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      help: "获取新的开关状态和变化原因。",
    },
    {
      name: "Panel.keepMounted",
      type: "boolean",
      initial: "false",
      help: "折叠时保留面板内容和状态。",
    },
  ],
  menubar: [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "同时调整布局和键盘导航方向。",
    },
    {
      name: "loopFocus",
      type: "boolean",
      initial: "true",
      help: "焦点越过最后一项时回到开头。",
    },
    {
      name: "disabled",
      type: "boolean",
      initial: "false",
      help: "禁止用户操作。",
    },
  ],
  "navigation-menu": [
    {
      name: "value",
      type: "Value | null",
      help: "指定激活项，传入 null 关闭。",
    },
    {
      name: "Popup.sideOffset",
      type: "number",
      initial: "8",
      help: "导航栏下方的间距，单位为像素。",
    },
  ],
  tabs: [
    {
      name: "defaultValue",
      type: "Value",
      initial: "0",
      help: "初始选项，请确保标签和面板使用相同的值。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "同时调整布局和键盘导航方向。",
    },
    {
      name: "Panel.keepMounted",
      type: "boolean",
      initial: "false",
      help: "切换时保留面板中的本地状态。",
    },
  ],
  avatar: [
    {
      name: "size",
      type: '"sm" | "md" | "lg"',
      initial: '"md"',
      help: "图像边长分别为 24、32、40 像素。",
    },
    {
      name: "Image.alt",
      type: "string",
      help: "填写人物名，旁边已有姓名时可留空。",
    },
    {
      name: "Fallback.delay",
      type: "number",
      help: "延迟显示备用内容，单位为毫秒。",
    },
  ],
  badge: [
    {
      name: "variant",
      type: '"default" | "outline" | "solid" | "success" | "warning" | "danger"',
      initial: '"default"',
      help: "选择标签的视觉强调程度。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      help: "更换底层元素，并合并属性与事件处理函数。",
    },
  ],
  card: [
    {
      name: "children",
      type: "ReactNode",
      help: "组合 CardHeader、CardContent 和 CardFooter。用作章节时，在 CardTitle 内放置标题元素。",
    },
    {
      name: "className",
      type: "string",
      help: "添加或覆盖 Tailwind 工具类。",
    },
  ],
  kbd: [
    {
      name: "children",
      type: "ReactNode",
      help: "呈现按键名称或图标。快捷键需要另行绑定。",
    },
    {
      name: "className",
      type: "string",
      help: "添加或覆盖 Tailwind 工具类。",
    },
  ],
  "scroll-area": [
    {
      name: "className",
      type: "string",
      help: "为根节点设置高度或最大高度以启用滚动。",
    },
    {
      name: "Scrollbar.orientation",
      type: '"horizontal" | "vertical"',
      initial: '"vertical"',
      help: "封装组件已包含两个方向的滚动条。",
    },
  ],
  separator: [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      initial: '"horizontal"',
      help: "设置分隔线方向。",
    },
    {
      name: "label",
      type: "ReactNode",
      help: "在水平分隔线中插入标签。",
    },
  ],
  table: [
    {
      name: "aria-label",
      type: "string",
      help: "没有 TableCaption 时为表格命名。",
    },
    {
      name: "Head.aria-sort",
      type: '"ascending" | "descending" | "none" | "other"',
      help: "指示当前排序列和排序方向。",
    },
    {
      name: "className",
      type: "string",
      help: "添加或覆盖 Tailwind 工具类。",
    },
  ],
  alert: [
    {
      name: "variant",
      type: '"default" | "success" | "warning" | "danger"',
      initial: '"default"',
      help: "按信息的紧急程度选择样式。",
    },
    {
      name: "role",
      type: "AriaRole",
      help: "危险提示使用 alert，其他样式使用 status。",
    },
  ],
  meter: [
    {
      name: "value",
      type: "number",
      help: "范围内的当前测量值。",
    },
    {
      name: "min",
      type: "number",
      initial: "0",
      help: "量程下限。",
    },
    {
      name: "max",
      type: "number",
      initial: "100",
      help: "量程上限。",
    },
    {
      name: "Track.notches",
      type: "number",
      initial: "4",
      help: "将轨道等分，设为零可移除刻度。",
    },
  ],
  progress: [
    {
      name: "value",
      type: "number | null",
      help: "总量未知时传入 null。",
    },
    {
      name: "min",
      type: "number",
      initial: "0",
      help: "量程下限。",
    },
    {
      name: "max",
      type: "number",
      initial: "100",
      help: "量程上限。",
    },
  ],
  skeleton: [
    {
      name: "className",
      type: "string",
      help: "设置即将显示内容的宽度、高度和圆角。",
    },
    {
      name: "aria-hidden",
      type: "boolean",
      initial: "true",
      help: "让读屏软件忽略装饰性的占位内容。",
    },
  ],
  spinner: [
    {
      name: "aria-label",
      type: "string",
      initial: '"Loading"',
      help: "描述正在进行的操作。在已有标签的按钮内使用 aria-hidden。",
    },
    {
      name: "className",
      type: "string",
      help: "用 size 工具类设置尺寸，用 text 工具类设置颜色。",
    },
  ],
  toast: [
    {
      name: "Provider.timeout",
      type: "number",
      initial: "5000",
      help: "自动关闭前的毫秒数。设为零可一直显示。",
    },
    {
      name: "Provider.limit",
      type: "number",
      initial: "3",
      help: "限制同时显示的通知数。",
    },
    {
      name: "List.closeLabel",
      type: "string",
      initial: '"Dismiss notification"',
      help: "每条通知中关闭按钮的无障碍名称。",
    },
  ],
  "drafting-canvas": [
    {
      name: "dots",
      type: "boolean",
      initial: "true",
      help: "每隔 24 像素显示一个参考点。",
    },
    {
      name: "className",
      type: "string",
      help: "添加或覆盖 Tailwind 工具类。",
    },
  ],
  "ruler-frame": [
    {
      name: "mode",
      type: '"contained" | "viewport"',
      initial: '"contained"',
      help: "将标尺附在容器边缘或固定在视口边缘。",
    },
    {
      name: "originPip",
      type: "boolean",
      initial: "true",
      help: "标记左上方原点。",
    },
  ],
  "status-dot": [
    {
      name: "status",
      type: '"idle" | "active" | "success" | "warning" | "danger"',
      initial: '"idle"',
      help: "请同时提供表达相同状态的可见文字。",
    },
    {
      name: "size",
      type: '"sm" | "md"',
      initial: '"sm"',
      help: "设置为直径 5 或 6 像素。",
    },
  ],
};
