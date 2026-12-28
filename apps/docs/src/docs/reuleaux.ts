// All drawing coordinates use a 200-unit square centred on (0, 0).
export const side = 200;
const radius = side / Math.sqrt(3);
const turn = (degrees: number) => (degrees * Math.PI) / 180;

function triangle(angle: number) {
  return [-90, 30, 150].map((v) => {
    const a = turn(v + angle);
    return { x: Math.cos(a) * radius, y: Math.sin(a) * radius };
  });
}

export const vertices = triangle(0);
export const polygon = vertices.map(({ x, y }) => [x, y].join(" ")).join(" ");
export const outline =
  `M${vertices[0]!.x} ${vertices[0]!.y}` +
  [...vertices.slice(1), vertices[0]!]
    .map(({ x, y }) => `A${side} ${side} 0 0 1 ${x} ${y}`)
    .join("") +
  "Z";
// Square drive measures 15% of the finished width.
export const bore = "M-15 -15H15V15H-15Z";

export function pose(angle: number) {
  const points = triangle(angle);
  // For each pair of parallel jaws one side touches a vertex. Its opposite
  // touches the circular arc centred on that vertex, exactly one side away.
  function pair(axis: "x" | "y") {
    const tip = points.reduce((a, b) => (Math.abs(a[axis]) > Math.abs(b[axis]) ? a : b));
    const opposite = { ...tip, [axis]: tip[axis] - Math.sign(tip[axis]) * side };
    return tip[axis] > 0 ? ([opposite, tip] as const) : ([tip, opposite] as const);
  }
  const [left, right] = pair("x");
  const [top, bottom] = pair("y");
  const x = side / 2 - right.x;
  const y = side / 2 - bottom.y;
  return {
    x,
    y,
    transform: `translate(${x} ${y}) rotate(${angle})`,
    contacts: [top, right, bottom, left].map((p) => ({ x: p.x + x, y: p.y + y })),
  };
}

export function wheelFile(angle: number, mm: number) {
  const size = `${Number(mm.toFixed(5))}mm`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" width="${size}" height="${size}">
  <title>Reuleaux triangle, ${size}</title>
  <path fill="#1b1b1a" fill-rule="evenodd" transform="${pose(angle).transform}" d="${outline}${bore}"/>
</svg>
`;
}
