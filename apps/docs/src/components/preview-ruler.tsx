import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "../docs/i18n";

// Measure the example's container. Browser media queries still refer to the page.
const resizable = new Set([
  "file-table",
  "grid-paper",
  "table",
  "form",
  "fieldset",
  "accordion",
  "card",
  "alert",
]);
const minimum = 320;
const interval = 96;

export function usePreviewWidth(id: string) {
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const [max, setMax] = useState(0);
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || !resizable.has(id)) return;
    const observer = new ResizeObserver(([entry]) => {
      // The code tab hides the panel without unmounting its state.
      if (entry?.contentRect.width) setMax(Math.floor(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [id]);
  const available = resizable.has(id) && max >= 512;
  const active = available && width !== null;
  const value = Math.min(width ?? max, max);
  function toggle() {
    setWidth(active ? null : max);
    if (!active) requestAnimationFrame(() => slider.current?.focus({ preventScroll: true }));
  }
  function close() {
    setWidth(null);
    trigger.current?.focus({ preventScroll: true });
  }
  return { ref, trigger, slider, max, value, setWidth, available, active, toggle, close };
}

export function PreviewRuler({
  locale,
  size,
}: {
  locale: Locale;
  size: ReturnType<typeof usePreviewWidth>;
}) {
  const { max, value } = size;
  // Firefox keeps pointer focus on a range when the user switches to arrow keys.
  const [keyboard, setKeyboard] = useState(false);
  return (
    <div className="preview-ruler ws-ruler-x" data-keyboard={keyboard || undefined}>
      {Array.from({ length: Math.ceil((max - 30) / interval) }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          hidden={value > i * interval && value < i * interval + 36}
          style={{ left: i * interval + 4 }}
        >
          {i * interval}
        </span>
      ))}
      <input
        ref={size.slider}
        type="range"
        aria-label={locale === "zh" ? "预览宽度" : "Preview width"}
        aria-valuetext={locale === "zh" ? `${value} 像素` : `${value} pixels`}
        min={minimum}
        max={max}
        value={value}
        style={{ left: minimum - 8, width: max - minimum + 16 }}
        onChange={(event) => size.setWidth(event.currentTarget.valueAsNumber)}
        onPointerDown={() => setKeyboard(false)}
        onBlur={() => setKeyboard(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") size.close();
          else setKeyboard(true);
        }}
      />
    </div>
  );
}
