const channel = (hex: string, index: number) => Number.parseInt(hex.slice(index, index + 2), 16);

function mix(hex: string, target: number, amount: number) {
  const rgb = [1, 3, 5].map((i) => {
    const value = channel(hex, i);
    return Math.round(value + (target - value) * amount)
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

function readable(seed: string, surface: string, target: number, ratio: number) {
  for (let i = 0; i <= 100; i++) {
    const result = mix(seed, target, i / 100);
    if (contrast(result, surface) >= ratio) return result;
  }
  return mix(seed, target, 1);
}

export const defaultTheme = { accent: "#f05414", radius: 6 };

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
  // Compare the slider fill with its track and the focus outline with the surface.
  const light = readable(seed, "#e4e4e0", 0, 3);
  const dark = readable(mix(seed, 255, 0.15), "#373735", 255, 3);
  const pair = (a: string, b: string) => `light-dark(${a}, ${b})`;
  const variables = {
    "--ws-accent": pair(light, dark),
    "--ws-accent-subtle": pair(mix(light, 255, 0.9), mix(dark, 0, 0.77)),
    "--ws-focus": pair(readable(light, "#f3f3f1", 0, 4.5), readable(dark, "#292928", 255, 4.5)),
    "--ws-radius-sm": `${radius}px`,
    "--ws-radius-md": `${radius ? radius + 4 : 0}px`,
  };
  const css = [
    ":root {",
    ...Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`),
    "}",
  ].join("\n");
  return { css, variables, light, dark };
}
