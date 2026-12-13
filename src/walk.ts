import { abs, hypot, min, max } from './mason';
import { roadHeight } from './pilgrimage';
type Bounds = [number, number, number, number];
const solid: Bounds[] = [];
export function block(x: number, z: number, halfX: number, halfZ: number) {
  solid.push([x, z, halfX, halfZ]);
}
// Union of the crossing, bridges, stairs, cloisters and the upper galleries.
// The radius is applied to the walking surface as well as to its furniture.
export function onFloor(x: number, z: number) {
  const u = abs(x),
    v = abs(z);
  return (
    roadHeight(x, z) !== undefined ||
    (z < -24 && z > -50 && abs(u - 40) < 1.86) ||
    (z < -48.42 && z > -83.58 && u > 34.42 && u < 47.57) ||
    (z < -48.42 && z > -83.58 && u > 16.42 && u < 33.58) ||
    (u < 35 && (abs(z + 55) < 1.97 || abs(z + 77) < 1.97)) ||
    (u < 12.97 && v < 24.42) ||
    (abs(u - 5) < 1.76 && z > 23 && z < 41) ||
    (u < 17.15 && z > 39.52 && z < 74.47 && hypot(x, z - 57) > 10.55) ||
    (u < 42 && (v < 2.04 || abs(v - 20) < 2.04)) ||
    (abs(u - 40) < 2.04 && v < 20) ||
    (abs(u - 40) < 5.51 && abs(v - 20) < 5.51)
  );
}
export function fits(x: number, z: number) {
  if (
    !onFloor(x - 0.24, z - 0.24) ||
    !onFloor(x + 0.24, z - 0.24) ||
    !onFloor(x - 0.24, z + 0.24) ||
    !onFloor(x + 0.24, z + 0.24)
  )
    return false;
  if (abs(x) > 52 || abs(z) > 88) return true;
  for (const [a, b, w, d] of solid) {
    if (abs(x - a) < w + 0.25 && abs(z - b) < d + 0.25) return false;
  }
  return true;
}
export function advance(p: { x: number; z: number }, dx: number, dz: number) {
  const n = max(1, Math.ceil(hypot(dx, dz) / 0.095)),
    x = p.x,
    z = p.z;
  for (let i = 0; i < n; i++) {
    if (fits(p.x + dx / n, p.z)) p.x += dx / n;
    if (fits(p.x, p.z + dz / n)) p.z += dz / n;
  }
  return hypot(x - p.x, z - p.z);
}
export function height(x: number, z: number) {
  const street = roadHeight(x, z);
  if (street !== undefined) return street;
  if (z < -26) return max(0.014, min(10, (-z - 26.75) * 0.5));
  if (z > 26) return max(0, min(6, (z - 26.55) * 0.5));
  const bridge = min(1, max(0, (abs(x) - 12.9) * 0.95));
  return 0.008 + 0.006 * bridge;
}
