import type * as React from "react";
import type { BiText, Locale } from "./i18n";

export interface PropRow {
  name: string;
  type: string;
  defaultVal: string;
  description: BiText;
}

export interface ComponentExample {
  id: string;
  title: BiText;
  description?: BiText;
  code: string;
  render: (locale: Locale) => React.ReactNode;
}

export interface ComponentDoc {
  slug: string;
  title: string;
  titleZh: string;
  section: "drafting" | "components";
  description: BiText;
  baseUiSlug?: string;
  anatomy: string;
  heroCode: string;
  renderHero: (locale: Locale) => React.ReactNode;
  examples?: ComponentExample[];
  props?: PropRow[];
}

export interface GuideSection {
  id: string;
  title: BiText;
  content: (locale: Locale) => React.ReactNode;
}

export interface GuideDoc {
  slug: string;
  title: BiText;
  description: BiText;
  sections: GuideSection[];
}
