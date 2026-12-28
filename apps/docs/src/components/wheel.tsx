import { Button } from "@wheelshed/ui/button";
import { Pause, Play } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { Locale } from "../docs/i18n";
import { Hint } from "./navigation";

// Three circular arcs, each centered at the opposite vertex of an equilateral triangle.
// Keep the four tangent lines at ±100 as the wheel turns.
const side = 200;
const radius = side / Math.sqrt(3);
const angles = [-90, 30, 150];
const vertices = angles.map((angle) => {
  const rad = (angle * Math.PI) / 180;
  return [Math.cos(rad) * radius, Math.sin(rad) * radius] as const;
});
const outline =
  "M" +
  vertices[0]!.join(" ") +
  [...vertices.slice(1), vertices[0]!].map(([x, y]) => `A200 200 0 0 1 ${x} ${y}`).join("");
const cutout = "M-30 -30H30V30H-30Z";

function extent(angle: number) {
  return Math.max(
    ...angles.map((vertex) => {
      const radians = ((angle + vertex) * Math.PI) / 180;
      // An arc attains its extreme between the vertices when its normal lies within ±30°.
      const x = radius * Math.cos(radians);
      return Math.abs(Math.sin(radians)) <= 0.5 && x < 0 ? x + side : x;
    }),
  );
}

function transform(angle: number) {
  return (
    "translate(" +
    (side / 2 - extent(angle)) +
    " " +
    (side / 2 - extent(angle - 90)) +
    ") rotate(" +
    angle +
    ")"
  );
}

export function wheelFile(angle: number, mm: number) {
  const dimension = `${Number(mm.toFixed(5))}mm`;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" width="' +
    dimension +
    '" height="' +
    dimension +
    '">\n  <title>Reuleaux triangle, ' +
    dimension +
    '</title>\n  <path fill="#1b1b1a" fill-rule="evenodd" transform="' +
    transform(angle) +
    '" d="' +
    outline +
    cutout +
    '"/>\n</svg>\n'
  );
}

export function useRotation(initial: number | (() => number) = 18) {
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

export function Wheel({
  angle,
  dimension,
  construction = true,
  bounds = true,
  scale = 1,
  locale,
}: {
  angle: number;
  dimension: string;
  construction?: boolean;
  bounds?: boolean;
  scale?: number;
  locale: Locale;
}) {
  const hatch = useId();
  const size = (side / 2) * scale;
  const end = size + 28;
  return (
    <svg
      className="wheel"
      viewBox="-223 -168 446 336"
      fill="none"
      aria-label={
        locale === "zh"
          ? `宽度为 ${dimension} 的勒洛三角形`
          : `Reuleaux triangle with a constant width of ${dimension}`
      }
      role="img"
    >
      <defs>
        <pattern
          id={hatch}
          width="5.5"
          height="5.5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(37)"
        >
          <path d="M0 0v6" stroke="var(--ws-accent)" strokeWidth="1.6" />
        </pattern>
      </defs>
      {construction && (
        <g stroke="var(--ws-rule-strong)" strokeWidth="0.8">
          <path d="M-186 0H186M0 -148V148" strokeDasharray="9 4 1 4" />
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((y) => (
              <path
                key={`${x}:${y}`}
                transform={`translate(${x * 176} ${y * 126})`}
                d="M-6 0H6M0-6V6"
              />
            )),
          )}
        </g>
      )}
      {bounds && (
        <g stroke="var(--ws-rule-strong)" strokeWidth={1}>
          <rect
            x={-size}
            y={-size}
            width={2 * size}
            height={2 * size}
            stroke="var(--ws-label)"
            strokeOpacity=".72"
          />
          <path
            d={
              "M" +
              -size +
              " " +
              (-size - 5) +
              "V" +
              (-end - 7) +
              "M" +
              size +
              " " +
              (-size - 5) +
              "V" +
              (-end - 7)
            }
          />
          <path
            transform={`translate(0 ${-end})`}
            d={`M${-size} 0H-36M36 0H${size}m-4 4 8-8M${-size - 4} 4l8-8`}
          />
          <text
            x="0"
            y={4 - end}
            stroke="none"
            fontSize={12}
            textAnchor="middle"
            fontFamily="var(--ws-font-mono)"
            fill="var(--ws-muted)"
          >
            {dimension}
          </text>
          <path
            transform={`translate(${end} 0)`}
            d={
              "M" +
              (5 + size - end) +
              " " +
              -size +
              "H7M" +
              (5 + size - end) +
              " " +
              size +
              "H7M0 " +
              -size +
              "V" +
              size +
              "m-4 4 8-8M-4 " +
              (4 - size) +
              "l8-8"
            }
          />
        </g>
      )}
      <g transform={`scale(${scale}) ${transform(angle)}`}>
        <path
          d={outline + cutout}
          fillRule="evenodd"
          fill={construction ? "var(--ws-bg)" : "var(--ws-ink)"}
          stroke="var(--ws-ink)"
          strokeWidth={construction ? 1.6 : 0}
        />
        {construction && (
          <>
            <path d="M-100 57.735A200 200 0 0 1 0 -115.47Z" fill={`url(#${hatch})`} />
            <path d={outline} stroke="var(--ws-ink)" strokeWidth="1.6" />
            <path
              d="M0 -115.47 100 57.735H-100Z"
              stroke="var(--ws-ink)"
              strokeDasharray="4 4"
              strokeOpacity=".65"
            />
            <circle r={77} stroke="var(--ws-rule-strong)" strokeDasharray="3 4" />
            <path stroke="var(--ws-rule-strong)" d="M0 -106V106M-95 -55 95 55M95 -55-95 55" />
            {vertices.map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="3.7"
                fill="var(--ws-bg)"
                stroke="var(--ws-ink)"
                strokeWidth="1.4"
              />
            ))}
            <path d={cutout} fill="var(--ws-bg)" stroke="var(--ws-ink)" strokeWidth="1.6" />
            <rect x="-19" y="-19" width="38" height="38" fill="var(--ws-accent)" />
            <path d="M-7 0H7M0-7V7" stroke="var(--ws-bg)" strokeWidth={1.2} />
          </>
        )}
      </g>
    </svg>
  );
}
