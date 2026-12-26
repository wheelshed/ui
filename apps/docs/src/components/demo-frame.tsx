import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui";
import type * as React from "react";
import { type Locale, t, UI_COPY } from "../docs/i18n";
import { CodeBlock } from "./code-block";

interface DemoFrameProps {
  preview: React.ReactNode;
  code: string;
  locale: Locale;
  minHeight?: string;
}

export function DemoFrame({ preview, code, locale, minHeight = "220px" }: DemoFrameProps) {
  return (
    <Tabs defaultValue="preview" className="w-full">
      <TabsList className="border-b-0">
        <TabsTab value="preview">{t(UI_COPY.preview, locale)}</TabsTab>
        <TabsTab value="code">{t(UI_COPY.code, locale)}</TabsTab>
      </TabsList>
      <TabsPanel value="preview" className="pt-2">
        <div
          style={{ minHeight }}
          className="ws-dot-grid flex w-full items-center justify-center rounded-ws-md border border-ws-rule p-6 sm:p-10"
        >
          {preview}
        </div>
      </TabsPanel>
      <TabsPanel value="code" className="pt-2">
        <CodeBlock code={code} lang="tsx" locale={locale} />
      </TabsPanel>
    </Tabs>
  );
}
