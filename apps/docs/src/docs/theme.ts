const channel = (hex: string, index: number) => Number.parseInt(hex.slice(index, index + 2), 16);

function mix(hex: string, target: string, amount: number) {
  const rgb = [1, 3, 5].map((i) => {
    const value = channel(hex, i);
    return Math.round(value + (channel(target, i) - value) * amount)
      .toString(16)
      .padStart(2, "0");
  });
  return `#${rgb.join("")}`;
}

// https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
function luminance(hex: string) {
  function linear(i: number) {
    const value = channel(hex, i) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

export function contrast(a: string, b: string) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function readable(seed: string, surface: string, target: string, ratio: number) {
  for (let i = 0; i <= 100; i++) {
    const result = mix(seed, target, i / 100);
    if (contrast(result, surface) >= ratio) return result;
  }
  return mix(seed, target, 1);
}

export const defaultTheme = { accent: "#ff4d00", radius: 2 };

export function parseTheme(search: string) {
  const params = new URLSearchParams(search);
  const color = params.get("accent") ?? "";
  const radius = params.get("radius") ?? "";
  return {
    accent: /^[\da-f]{6}$/i.test(color) ? `#${color.toLowerCase()}` : defaultTheme.accent,
    radius: /^(?:[0-9]|1[0-6])$/.test(radius) ? Number(radius) : defaultTheme.radius,
  };
}

export function makeTheme(seed: string, radius: number) {
  // Keep the signal color vivid. A slider needs more contrast against its unfilled track.
  const light = readable(seed, "#f7f5ef", "#000000", 3);
  const dark = readable(mix(seed, "#ffffff", 0.1), "#232320", "#ffffff", 3);
  const pair = (a: string, b: string) => `light-dark(${a}, ${b})`;
  const variables = {
    "--ws-accent": pair(light, dark),
    "--ws-indicator": pair(
      readable(light, "#d6d3ca", "#000000", 3),
      readable(dark, "#383833", "#ffffff", 3),
    ),
    "--ws-accent-subtle": pair(mix(light, "#f7f5ef", 0.88), mix(dark, "#232320", 0.86)),
    "--ws-focus": pair(
      readable(light, "#eae7de", "#000000", 5),
      readable(dark, "#232320", "#ffffff", 5.5),
    ),
    "--ws-radius-sm": `${radius}px`,
    "--ws-radius-md": `${radius ? radius + 2 : 0}px`,
  };
  const css = [
    ":root {",
    ...Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`),
    "}",
  ].join("\n");
  return { css, variables, light, dark };
}
