import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@wheelshed/ui/preview-card";

export default function PreviewDemo({ zh = false } = {}) {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        className="ws-focus text-sm font-medium underline underline-offset-4"
        href="https://base-ui.com/"
        delay={250}
        target="_blank"
        rel="noreferrer"
      >
        Base UI
      </PreviewCardTrigger>
      <PreviewCardPopup>
        <strong>Base UI</strong>
        <p className="mt-1 text-ws-muted">
          {zh
            ? "为 React 应用提供无样式的可访问组件。"
            : "Unstyled, accessible primitives for React applications."}
        </p>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
