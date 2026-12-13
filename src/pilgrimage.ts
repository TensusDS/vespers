// The same landings and graded spans drive masonry, sound and collision.
export const edge = 10000,
  pitch = 2000;
const { abs, sin, cos, max, round, hypot } = Math;
export type Landing = {
  x: number;
  z: number;
  y: number;
  north: boolean;
  doors: number;
  house: number;
  variant: number;
};
export type Span = { a: Landing; b: Landing; north: boolean; length: number; slope: number };
export const landings: Landing[] = [],
  spans: Span[] = [];
const points = new Map<string, Landing>();
const bins = new Map<number, { nodes: Landing[]; links: Span[] }>();
const cell = (x: number) => Math.floor(x / 100);
function bin(x: number, z: number) {
  const key = x * 512 + z;
  let b = bins.get(key);
  if (!b) {
    b = { nodes: [], links: [] };
    bins.set(key, b);
  }
  return b;
}
function altitude(x: number, z: number) {
  const d = hypot(x, z);
  return round(
    Math.min(1, max(0, (d - 400) / 3200)) * (232 * sin(x / 2100) + 178 * cos(z / 1900) + 69 * sin((x + z) / 870)),
  );
}
function node(x: number, z: number, north: boolean) {
  const key = x + ',' + z;
  let p = points.get(key);
  if (!p) {
    const variant = Math.floor(100000 * abs(sin(x * 0.1234 + z * 0.7341)));
    p = { x, z, y: altitude(x, z), north, doors: 0, house: -1, variant };
    points.set(key, p);
    landings.push(p);
    for (let i = cell(x - 18); i <= cell(x + 18); i++)
      for (let j = cell(z - 18); j <= cell(z + 18); j++) bin(i, j).nodes.push(p);
  }
  return p;
}
export function apron(p: Landing) {
  return abs(p.x) === 42 ? 0 : 10;
}
function street(start: number, end: number, cross: number, north: boolean) {
  const count = Math.ceil((end - start) / 250);
  const mark = (v: number) => node(north ? cross : v, north ? v : cross, north);
  let a = mark(start);
  for (let i = 1; i <= count; i++) {
    const b = mark(round(start + ((end - start) * i) / count));
    a.doors |= north ? 4 : 1;
    b.doors |= north ? 8 : 2;
    const length = b.x - a.x + b.z - a.z - apron(a) - apron(b);
    const link = { a, b, north, length, slope: (b.y - a.y) / length };
    spans.push(link);
    for (let u = cell(a.x - 4); u <= cell(b.x + 4); u++)
      for (let v = cell(a.z - 4); v <= cell(b.z + 4); v++) bin(u, v).links.push(link);
    a = b;
  }
}
for (const north of [true, false]) {
  for (let i = -edge; i <= edge; i += pitch) {
    if (i === 0) {
      street(-edge, -250, 0, north);
      street(250, edge, 0, north);
    } else street(-edge, edge, i, north);
  }
  for (const s of [-250, 250]) street(-250, 250, s, north);
}
for (const [a, b] of [
  [-250, -96],
  [-96, -42],
  [42, 96],
  [96, 250],
])
  street(a, b, 0, false);
for (const p of landings) {
  if (p.doors === 3 || p.doors === 12) {
    p.house = abs(p.x) === 96 ? (p.x > 0 ? 0 : 1) : p.variant % 8;
  }
}
function nearby(x: number, z: number) {
  return bins.get(cell(x) * 512 + cell(z));
}
export function lodging(x: number, z: number) {
  return nearby(x, z)?.nodes.find((p) => p.house >= 0 && abs(p.x - x) < 12 && abs(p.z - z) < 12);
}
// Each house straddles the road. Both doors connect to the common covered walk.
export function suite(house: number, side: number) {
  return (house * 3 + (side > 0 ? 4 : 0)) % 8;
}
function inside(p: Landing, u: number, v: number) {
  const side = Math.sign(v);
  u *= -side;
  v = abs(v);
  if (abs(u) > 5.76 || v > 11.26) return false;
  if (v < 3.36) return abs(abs(u) - 3.4) < 1.07;
  const type = suite(p.house, side);
  if (v > 10.38 && abs(u) < 2.1) return false;
  if (abs(u) < 1.74 && v < 4.25) return false;
  if (type < 4) {
    if (u < -3.76 && v > 6.58) return false;
    if (u > 4.67 && v > (type % 2 === 1 ? 4.13 : 6.25)) return false;
    if (u > 1.91 && u < 3.95 && v > 9.98) return false;
  } else {
    if (u * u + (v - 7.5) ** 2 < (type === 6 ? 2.45 : 1.75)) return false;
    if (abs(u) > 4.68 && v > (type % 2 === 1 ? 4.64 : 5.47)) return false;
  }
  return true;
}
export function roadHeight(x: number, z: number): number | undefined {
  const area = nearby(x, z);
  if (!area) return;
  for (const p of area.nodes) {
    const dx = x - p.x,
      dz = z - p.z;
    if (p.house >= 0) {
      const u = p.north ? dz : dx,
        v = p.north ? -dx : dz;
      if (abs(u) <= 10 && (abs(v) <= 2.79 || inside(p, u, v))) return p.y;
    } else if (apron(p)) {
      if (abs(dx) <= 9.55 && abs(dz) <= 9.55) return p.y;
    }
  }
  for (const { a, north, length, slope } of area.links) {
    const u = (north ? z - a.z : x - a.x) - apron(a),
      v = north ? x - a.x : z - a.z;
    if (abs(v) <= 2.72 && u >= -0.54 && u <= length + 0.54) return a.y + u * slope;
  }
}
