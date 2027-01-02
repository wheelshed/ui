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

export const defaultTheme = { accent: "#e54d1f", radius: 8 };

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
  // 保持信号橙鲜明的同时，确保在中性浮层、轨道与焦点环上具备足够对比度。
  const light = readable(seed, "#ffffff", "#000000", 3);
  const dark = readable(mix(seed, "#ffffff", 0.1), "#18181b", "#ffffff", 3);
  const pair = (a: string, b: string) => `light-dark(${a}, ${b})`;
  const variables = {
    "--ws-accent": pair(light, dark),
    "--ws-indicator": pair(
      readable(light, "#e4e4e7", "#000000", 3),
      readable(dark, "#27272a", "#ffffff", 3),
    ),
    "--ws-accent-subtle": pair(mix(light, "#ffffff", 0.91), mix(dark, "#18181b", 0.86)),
    "--ws-focus": pair(
      readable(light, "#f4f4f5", "#000000", 4.8),
      readable(dark, "#18181b", "#ffffff", 5.5),
    ),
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
