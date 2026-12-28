import { Button } from "@wheelshed/ui/button";
import { DraftingCanvas } from "@wheelshed/ui/drafting-canvas";
import { RulerFrame } from "@wheelshed/ui/ruler-frame";
import { ArrowUpRight, Pause, Play, RotateCw } from "lucide-react";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { defaults, type Unit, units } from "../docs/drawing";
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
  type Pointer = PointerEvent<HTMLDivElement>;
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

function Graduations({
  step,
  unit,
  width,
  height,
}: {
  step: number;
  unit: Unit;
  width: number;
  height: number;
}) {
  const interval = step * 4;
  const labels = (length: number) =>
    Array.from({ length: Math.max(0, Math.floor((length - 20) / interval)) }, (_, n) => {
      const position = (n + 1) * interval;
      const reading = unit === "in" ? n + 1 : Number((((n + 1) * 16) / units[unit]).toFixed(1));
      return (
        <span key={reading} style={{ "--pos": `${position}px` } as CSSProperties}>
          {reading}
        </span>
      );
    });
  return (
    <div className="plate-numbers" aria-hidden="true">
      <span>{unit}</span>
      <div className="along-x">{labels(width)}</div>
      <div className="along-y">{labels(height)}</div>
    </div>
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
  href,
  unit,
}: {
  id: string;
  angle: number;
  dimension: string;
  construction: boolean;
  bounds: boolean;
  scale: number;
  locale: Locale;
  rotate: (n: number) => void;
  href?: string;
  unit: Unit;
}) {
  const zh = locale === "zh";
  const svg = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ width: 320, height: 320, span: 320 });
  useLayoutEffect(() => {
    const target = svg.current;
    if (!target) return;
    const observer = new ResizeObserver(() => {
      const rect = target.getBoundingClientRect();
      const paper = target.parentElement;
      if (!paper || !rect.width || !rect.height) return;
      setSize({
        width: paper.clientWidth,
        height: paper.clientHeight,
        span: Math.min(rect.width, rect.height),
      });
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  const turn = useTurn(angle, rotate);
  const { transform, contacts } = pose(angle);
  const half = (side / 2) * scale;
  // Keep the same scale while editing, zooming out only at the upper limit.
  const extent = Math.max(137, half + 37);
  const offset = 9; // Extra space above the profile for the dimension line.
  const pxPerUnit = size.span / (extent * 2);
  const font = Math.min(15, Math.max(12, 12 * pxPerUnit)) / pxPerUnit;
  // Four minor ruler ticks per square. A tick is a millimetre or 1/16 of an inch.
  const mmPerMark = unit === "in" ? units.in / 16 : 1;
  const step = ((pxPerUnit * side) / defaults.mm) * mmPerMark * 4;
  const hatch = `${id}-hatch`;
  return (
    <div className="paper">
      <div className="plate-caption">
        <span>{zh ? "勒洛三角形" : "Reuleaux triangle"}</span>
        <div className="turn-hint">
          <RotateCw aria-hidden="true" className="size-4" />
          <span>
            {zh ? "拖动" : "Drag"}
            <span>{zh ? "图形旋转" : " to rotate"}</span>
          </span>
        </div>
        {href && (
          <a href={href}>
            {zh ? "打开工作台" : "Open workbench"} <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
      <RulerFrame
        originPip={false}
        className="plate-ruler"
        style={{ "--ws-grid-step": `${step}px` } as CSSProperties}
      >
        <DraftingCanvas dots={false} className="drawing-field">
          <Graduations width={size.width} height={size.height} step={step} unit={unit} />
          <svg
            id={id}
            ref={svg}
            className="wheel"
            viewBox={`${-extent} ${-extent - offset} ${extent * 2} ${extent * 2}`}
            fill="none"
            aria-label={
              locale === "zh"
                ? `等宽 ${dimension} 的勒洛三角形，旋转 ${Math.round(angle)}°`
                : `Reuleaux triangle with a constant width of ${dimension}, rotated ${Math.round(angle)}°`
            }
            role="img"
          >
            {construction && (
              <g stroke="currentColor" strokeWidth=".6" strokeOpacity=".53">
                <path d="M-750 0H750M0 -250V250" strokeDasharray="12 4 1.5 4" />
                <circle r={half} strokeDasharray="3 3" />
              </g>
            )}
            {bounds && <Dimensions half={half} dimension={dimension} font={font} />}
            <g transform={`scale(${scale}) ${transform}`}>
              <path
                d={outline + bore}
                fillRule="evenodd"
                fill={construction ? "var(--metal)" : "var(--arc)"}
                fillOpacity={construction ? ".68" : "1"}
                stroke="var(--arc)"
                strokeWidth="2.6"
                vectorEffect="non-scaling-stroke"
              />
              {construction && (
                <g stroke="var(--arc)" strokeWidth="1">
                  <defs>
                    <pattern
                      id={hatch}
                      width="6"
                      height="6"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(45)"
                    >
                      <path d="M0 0V6" strokeWidth="1.15" strokeOpacity=".68" />
                    </pattern>
                  </defs>
                  <path
                    d={`${outline}M${polygon}Z`}
                    fillRule="evenodd"
                    fill={`url(#${hatch})`}
                    stroke="none"
                  />
                  <polygon
                    points={polygon}
                    fill="var(--blueprint)"
                    fillOpacity=".26"
                    strokeDasharray="4 3"
                  />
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
                    <circle
                      key={x}
                      cx={x}
                      cy={y}
                      r="3.65"
                      fill="var(--blueprint)"
                      strokeWidth="1.65"
                    />
                  ))}
                  <path d={bore} fill="#102f66" stroke="var(--arc)" strokeWidth="1.65" />
                  <path d="M-8 0H8M0 -8V8" stroke="#ff713b" strokeWidth="2.5" />
                </g>
              )}
            </g>
            {bounds &&
              contacts.map(({ x, y }, i) => (
                <g
                  key={["top", "right", "bottom", "left"][i]}
                  transform={`translate(${x * scale} ${y * scale}) rotate(${90 * i})`}
                >
                  <path d="M-10 0H10 M0 -11V-18" stroke="var(--ws-indicator)" strokeWidth="1.25" />
                  <path
                    d="M0 -2 L-4.5 -10 H4.5 Z"
                    fill="var(--trace)"
                    stroke="var(--blueprint)"
                    strokeWidth=".65"
                  />
                </g>
              ))}
          </svg>
          {/* Chromium can cancel touch drags on an SVG child despite touch-action.
              Keep a box over the rotating part and leave the rest of the paper scrollable. */}
          <div
            aria-hidden="true"
            className="wheel-handle"
            style={{
              width: Math.max(half + 8, 46) * 2 * pxPerUnit,
              top: `calc(50% + ${offset * pxPerUnit}px)`,
            }}
            {...turn}
          />
        </DraftingCanvas>
      </RulerFrame>
    </div>
  );
}
