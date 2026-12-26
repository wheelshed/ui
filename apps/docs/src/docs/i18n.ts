export type Locale = "zh" | "en";

export interface BiText {
  zh: string;
  en: string;
}

export function t(text: BiText, locale: Locale): string {
  return text[locale];
}

export const UI_COPY = {
  navDocs: { zh: "文档", en: "Docs" },
  navBench: { zh: "校准台", en: "Bench" },
  searchPlaceholder: { zh: "搜索文档或组件...", en: "Search docs or components..." },
  searchTrigger: { zh: "搜索...", en: "Search..." },
  searchEmpty: { zh: "未找到匹配页面", en: "No matching pages" },
  overview: { zh: "概览", en: "Overview" },
  drafting: { zh: "工程尺规", en: "Drafting" },
  components: { zh: "基础组件", en: "Components" },
  onThisPage: { zh: "本页目录", en: "On This Page" },
  preview: { zh: "预览", en: "Preview" },
  code: { zh: "代码", en: "Code" },
  copy: { zh: "复制", en: "Copy" },
  copied: { zh: "已复制", en: "Copied" },
  copyMarkdown: { zh: "复制 Markdown", en: "Copy Markdown" },
  viewSource: { zh: "查看源码", en: "View Source" },
  baseUiDocs: { zh: "Base UI 文档", en: "Base UI Docs" },
  installation: { zh: "安装", en: "Installation" },
  cliTab: { zh: "CLI", en: "CLI" },
  npmTab: { zh: "npm 包", en: "Package" },
  manualTab: { zh: "手动复制", en: "Manual" },
  anatomy: { zh: "组件结构", en: "Anatomy" },
  examples: { zh: "示例与变体", en: "Examples" },
  apiReference: { zh: "属性参考", en: "API Reference" },
  propCol: { zh: "属性", en: "Prop" },
  typeCol: { zh: "类型", en: "Type" },
  defaultCol: { zh: "默认值", en: "Default" },
  descCol: { zh: "说明", en: "Description" },
  baseUiPassthrough: {
    zh: "其余所有 Props、data-* 状态属性与 render 组合属性均完整透传至底层 Base UI 原语。",
    en: "All remaining props, data-* state attributes, and render composition props are forwarded directly to the underlying Base UI primitive.",
  },
  previous: { zh: "上一页", en: "Previous" },
  next: { zh: "下一页", en: "Next" },
  menu: { zh: "目录", en: "Menu" },
  light: { zh: "浅色", en: "Light" },
  dark: { zh: "深色", en: "Dark" },
} as const;
