import { Button } from "@wheelshed/ui/button";
import { Pause, Play } from "lucide-react";
import { type PointerEvent, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "../docs/i18n";
import { bore, outline, polygon, pose, side, vertices } from "../docs/reuleaux";
import { Hint } from "./navigation";

export function useRotation(initial: number) {
  const [angle, setAngle] = useState(initial);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    let prev = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const delta = Math.min(now - prev, 80);
      prev = now;
      setAngle((a) => (a + delta * 0.022) % 360);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  return {
    angle,
    playing,
    toggle: () => setPlaying((v) => !v),
    rotate: (value: number) => {
      setPlaying(false);
      setAngle(value);
    },
  };
}

export function RotationButton({
  playing,
  onClick,
  locale,
}: {
  playing: boolean;
  onClick: () => void;
  locale: Locale;
}) {
  const Icon = playing ? Pause : Play;
  const label = playing
    ? locale === "zh"
      ? "暂停旋转"
      : "Pause rotation"
    : locale === "zh"
      ? "开始旋转"
      : "Play rotation";
  return (
    <Hint label={label}>
      <Button size="icon-sm" aria-label={label} onClick={onClick}>
        <Icon className="size-3.5" fill="currentColor" />
      </Button>
    </Hint>
  );
}

interface Drag {
  pointer: number;
  x: number;
  y: number;
  offset: number;
  scrub: boolean;
  initial: number;
}

function bearing(x: number, y: number) {
  return (Math.atan2(y, x) * 180) / Math.PI;
}

// The adjacent slider is the keyboard and single-click equivalent. Only the
// drawing itself captures touch, so a swipe on the paper still scrolls.
function useTurn(angle: number, rotate: (n: number) => void) {
  const drag = useRef<Drag | null>(null);
  const [turning, setTurning] = useState(false);
  type Pointer = PointerEvent<SVGCircleElement>;
  useEffect(() => {
    if (!turning) return;
    function cancel(e: KeyboardEvent) {
      if (e.key !== "Escape" || !drag.current) return;
      rotate(drag.current.initial);
      drag.current = null;
      setTurning(false);
    }
    window.addEventListener("keydown", cancel);
    return () => window.removeEventListener("keydown", cancel);
  }, [rotate, turning]);

  function start(e: Pointer) {
    if (!e.isPrimary || e.button !== 0 || drag.current) return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // A tiny motion at the centre would sweep a very large arc. Scrub there instead.
    const scrub = Math.hypot(e.clientX - x, e.clientY - y) < rect.width * 0.19;
    const offset = angle - (scrub ? e.clientX : bearing(e.clientX - x, e.clientY - y));
    drag.current = { pointer: e.pointerId, x, y, offset, scrub, initial: angle };
    target.setPointerCapture(e.pointerId);
    rotate(angle);
    setTurning(true);
  }
  function move(e: Pointer) {
    const state = drag.current;
    if (!state || e.pointerId !== state.pointer) return;
    const { x, y, offset, scrub } = state;
    if (!scrub && Math.hypot(e.clientX - x, e.clientY - y) < 10) return;
    const next = offset + (scrub ? e.clientX : bearing(e.clientX - x, e.clientY - y));
    rotate(((Math.round(next) % 360) + 360) % 360);
  }
  function finish(e: Pointer) {
    if (e.pointerId !== drag.current?.pointer) return;
    drag.current = null;
    setTurning(false);
  }
  return {
    onPointerDown: start,
    onPointerMove: move,
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
    "data-turning": turning || undefined,
  };
}

function Dimensions({ half, dimension, font }: { half: number; dimension: string; font: number }) {
  const line = -half - 25;
  const size = dimension.length * font * 0.31 + 6;
  const gap = size < half - 9 ? size : 0;
  return (
    <g stroke="currentColor" strokeWidth=".85">
      <rect
        x={-half}
        y={-half}
        width={half * 2}
        height={half * 2}
        strokeDasharray="5 3"
        opacity=".74"
      />
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d={`M${half} ${-half - 4} V${line - 7} M${half} ${line} H${gap}`} />
          <path d={`M${half} ${line} l-6 -2v4z`} fill="currentColor" stroke="none" />
        </g>
      ))}
      <text
        y={gap ? line + font / 3 : line - 10}
        stroke="none"
        fill="currentColor"
        fontFamily="var(--ws-font-mono)"
        fontSize={font}
        textAnchor="middle"
      >
        {dimension}
      </text>
    </g>
  );
}

export function Wheel({
  angle,
  dimension,
  construction,
  bounds,
  scale,
  locale,
  rotate,
  id,
}: {
  id: string;
  angle: number;
  dimension: string;
  construction: boolean;
  bounds: boolean;
  scale: number;
  locale: Locale;
  rotate: (n: number) => void;
}) {
  const hatch = useId();
  const svg = useRef<SVGSVGElement>(null);
  const [pixels, setPixels] = useState(320);
  useLayoutEffect(() => {
    const target = svg.current;
    if (!target) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width && height) setPixels(Math.min(width, height));
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  const turn = useTurn(angle, rotate);
  const { transform, contacts } = pose(angle);
  const half = (side / 2) * scale;
  // Keep the same scale while editing, zooming out only at the upper limit.
  const extent = Math.max(151, half + 43);
  const pxPerUnit = pixels / (extent * 2);
  const font = Math.min(15, Math.max(12, 12 * pxPerUnit)) / pxPerUnit;
  useLayoutEffect(() => {
    // Four minor ruler ticks per square. Each minor tick spans one exported millimetre.
    const frame = svg.current?.closest<HTMLElement>('[data-slot="ruler-frame"]');
    frame?.style.setProperty("--ws-grid-step", `${(pxPerUnit * side) / 12}px`);
  }, [pxPerUnit]);

  return (
    <svg
      id={id}
      ref={svg}
      className="wheel"
      viewBox={`${-extent} ${-extent} ${extent * 2} ${extent * 2}`}
      fill="none"
      aria-label={
        locale === "zh"
          ? `等宽 ${dimension} 的勒洛三角形，旋转 ${Math.round(angle)}°`
          : `Reuleaux triangle with a constant width of ${dimension}, rotated ${Math.round(angle)}°`
      }
      role="img"
    >
      <defs>
        <pattern
          id={hatch}
          width="4.5"
          height="4.5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <path d="M0 0v5" stroke="#124488" strokeWidth="1.1" />
        </pattern>
      </defs>
      {construction && (
        <g stroke="currentColor" strokeWidth=".7" strokeOpacity=".52">
          <path d="M-750 0H750M0 -250V250" strokeDasharray="12 4 1.5 4" />
          <circle r={half} strokeDasharray="3 3" />
        </g>
      )}
      {bounds && <Dimensions half={half} dimension={dimension} font={font} />}
      <g transform={`scale(${scale}) ${transform}`}>
        <path
          d={outline + bore}
          fillRule="evenodd"
          fill="#eff7ff"
          stroke="#fff"
          strokeWidth="1.75"
        />
        {construction && (
          <g stroke="#103e83" strokeWidth="1">
            <path d={outline} fill={`url(#${hatch})`} stroke="none" />
            <polygon points={polygon} fill="#d9e9fc" strokeDasharray="4 3" />
            <circle r={side / (2 * Math.sqrt(3))} strokeOpacity=".55" strokeDasharray="2 2" />
            {[0, 120, 240].map((a) => (
              <path
                key={a}
                transform={`rotate(${a})`}
                d="M0 -113V81"
                strokeWidth=".65"
                strokeOpacity=".78"
              />
            ))}
            {vertices.map(({ x, y }) => (
              <circle key={x} cx={x} cy={y} r="3.65" fill="#fff" strokeWidth="1.65" />
            ))}
            <path d={bore} fill="var(--blueprint)" stroke="#fff" strokeWidth="1.6" />
            <rect x="-23" y="-23" width="46" height="46" fill="var(--trace)" stroke="none" />
            <path d="M-10 0H10M0 -10V10" stroke="#fff" strokeWidth="1.45" />
          </g>
        )}
      </g>
      {bounds &&
        contacts.map(({ x, y }, i) => (
          <g
            key={["top", "right", "bottom", "left"][i]}
            transform={`translate(${x * scale} ${y * scale}) rotate(${90 * i})`}
          >
            <path
              d="M0 -2 L-4.5 -10 H4.5 Z"
              fill="var(--trace)"
              stroke="var(--blueprint)"
              strokeWidth=".65"
            />
          </g>
        ))}
      <circle className="wheel-handle" r={Math.max(half * 1.1, 46)} fill="transparent" {...turn} />
    </svg>
  );
}
