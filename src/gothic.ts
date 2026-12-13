import {
  M,
  PI,
  abs,
  arch,
  archTop,
  at,
  atan2,
  box,
  brass,
  coal,
  col,
  cos,
  glow,
  hoop,
  hypot,
  infill,
  iron,
  local,
  max,
  orb,
  panel,
  rand,
  rod,
  shell,
  sin,
  stone,
  tau,
  trim,
  vec,
} from './mason';
export const sides = [-1, 1];
export function pier(x: number, z: number, r: number, h: number, rich = true, y = 0) {
  col(x, y, z, r, h, stone, M.Rock, 1, 12);
  for (const [a, b, k] of [
    [0, 0.21, 1.58],
    [0.21, 0.38, 1.42],
    [0.59, 0.18, 1.25],
    [0.77, 0.25, 1.16],
  ]) {
    col(x, y + a * r, z, k * r, b * r, coal);
    col(x, y + h - (a + b) * r, z, k * r, b * r, trim);
  }
  if (!rich) return;
  for (let i = 0; i < 8; i++) {
    const u = x + r * cos((i * PI) / 4),
      v = z + r * sin((i * PI) / 4);
    col(u, y + 0.8 * r, v, r * 0.218, h - 1.6 * r, i % 2 ? stone : trim, M.Rock, 1, 7);
    for (const dy of [1, h / r - 1.4]) {
      col(u, y + dy * r, v, 0.29 * r, r * 0.32, brass, M.Gold);
      col(u, y + (dy + 0.32) * r, v, 0.34 * r, r * 0.095, trim);
    }
    col(u, y + h - 1.02 * r, v, r * 0.09, 0.64 * r, trim, M.Rock, 0.94, 5);
  }
  for (const a of [0.23, 0.7, 0.9]) col(x, y + h * a, z, r * 1.23, r * 0.13, coal);
}
export function cross(x: number, y: number, z: number, h: number, c = brass, m = M.Gold) {
  box(x, y, z, h * 0.072, h, h * 0.072, c, m);
  box(x, y + 0.159 * h, z, h * 0.62, h * 0.072, h * 0.072, c, m);
  for (const s of sides) orb(x + 0.3 * h * s, y + 0.159 * h, z, h * 0.058, c, m);
  orb(x, y + 0.49 * h, z, h * 0.06, c, m);
  hoop(x, y + 0.159 * h, z, h * 0.164, h * 0.018, c, m, h * 0.164, 16);
}
export function pinnacle(x: number, y: number, z: number, r: number, h: number) {
  col(x, y, z, r, h * 0.36, stone, M.Rock, 0.86, 8);
  col(x, y + 0.32 * h, z, r * 1.22, h * 0.044, trim);
  col(x, y + 0.365 * h, z, r, h * 0.64, stone, M.Slate, 0.025, 8);
  for (let k = 1; k <= 4; k++)
    col(x, y + h * (0.37 + k * 0.115), z, r * (1.28 - k * 0.205), h * 0.03, trim, M.Rock, 0.73, 8);
  orb(x, y + h, z, r * 0.23, brass, M.Gold);
}
// Local arches face +Z.
export function portal(r: number, spring: number, rise: number, depth: number, rich = true) {
  for (const s of sides) pier(s * r, 0, rich ? 0.29 : 0.18, spring, rich);
  infill(0, spring, 0, r, rise, depth);
  for (const s of sides) {
    arch(0, spring, s * depth * 0.52, r, rise, 0.18, coal);
    arch(0, spring, s * depth * 0.62, r, rise, 0.112, trim);
    if (rich) arch(0, spring, s * depth * 0.53, r + 0.28, rise + 0.32, 0.083, trim);
  }
}
export function vault(w: number, d: number, h: number, rich = true) {
  shell(w, h, d, rich);
  for (const s of sides)
    local(0, -0.045, 0, s * atan2(d, w), () => arch(0, 0, 0, hypot(w, d), h, rich ? 0.172 : 0.092, trim));
  if (rich) {
    for (const s of sides)
      for (const k of [0.36, -0.36])
        local(0, -0.02, 0, atan2(d, s * w * k), () => arch(0, 0, 0, hypot(w * k, d), h, 0.063, stone));
    arch(0, 0, 0, w, h, 0.082, trim);
    local(0, 0, 0, PI / 2, () => arch(0, 0, 0, d, h, 0.085, trim));
  }
  col(0, h - 0.3, 0, 0.51, 0.37, brass, M.Gold, 1.6);
  orb(0, h - 0.3, 0, 0.28, brass, M.Gold);
}
export function rose(x: number, y: number, z: number, r: number, rich = true) {
  local(x, y, z, 0, () => {
    panel(0, 0, 0, 2 * r, 2 * r, 0xffffff, M.Rose);
    for (const [a, b] of [
      [1.12, 0.045],
      [1.04, 0.036],
      [0.993, 0.014],
      [0.69, 0.009],
      [0.22, 0.013],
    ])
      hoop(
        0,
        0,
        0.045,
        r * a,
        r * b,
        a === 1.04 ? brass : trim,
        a === 1.04 ? M.Gold : M.Rock,
        r * a,
        rich ? 72 : 28,
      );
    if (!rich) return;
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12;
      local(
        0,
        0,
        0.072,
        0,
        () => {
          rod(vec(0, r * 0.225, 0), vec(0, r * 0.69, 0), 0.009 * r, coal);
          hoop(0, 0.8 * r, 0.012, 0.157 * r, 0.012 * r, trim, M.Rock, 0.157 * r, 20);
          for (const s of sides)
            hoop(s * 0.078 * r, 0.53 * r, 0, 0.062 * r, 0.007 * r, brass, M.Gold, 0.15 * r, 14);
          orb(0, 1.12 * r, 0.1, 0.049 * r, trim);
        },
        0,
        a,
      );
    }
  });
}
// Origin, half-width, inward normal along X, length, power and height of each light.
export const glazing: number[] = [];
export function lancet(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  tint = 0xffffff,
  rich = true,
  moon = false,
  glass?: M,
  light?: [heightFraction: number, length: number, power: number],
) {
  const r = w * 0.5,
    rise = r * 1.54,
    shaft = h - rise;
  panel(x, y + shaft / 2, z, w, shaft, tint, glass ?? (moon ? M.Moon : M.Saint));
  if (light) {
    const [fraction, length, power] = light;
    const p = at(x, y + shaft * fraction, z);
    const inward = at(x, y + shaft * fraction, z + 1).sub(p);
    // West rooms have their own inward light, confined to their side of the partition.
    if (abs(inward.x) > 0.99 && (inward.x < 0 || p.x < -34)) {
      glazing.push(p.x, p.y, p.z, r, inward.x, length, power, shaft);
    }
  }
  archTop(x, y + shaft, z, r, rise, tint, M.Gem);
  for (const s of sides) col(x + s * r, y, z + 0.03, 0.072 * w, shaft, trim);
  arch(x, y + shaft, z + 0.04, r, rise, 0.064 * w, trim);
  if (!rich) return;
  arch(x, y + shaft, z + 0.1, r * 0.91, rise * 0.92, 0.023 * w, brass, M.Gold);
  for (let i = 1; i < 5; i++) box(x, y + (shaft * i) / 5, z + 0.022, w, 0.024, 0.044, iron, M.Metal);
  hoop(x, y + shaft + rise * 0.31, z + 0.082, r * 0.36, w * 0.031, coal, M.Rock, r * 0.36, 20);
}
export function candle(x: number, y: number, z: number, h = 0.32, r = 0.045) {
  col(x, y, z, r, h, 0xffdd97, M.Wax, 0.93, 7);
  col(x, y + h, z, 0.005, 0.034, iron, M.Metal, 0.56, 5);
  if (r >= 0.043) {
    const a = 31 * x + z * 13;
    col(x + 0.88 * r * cos(a), y + h * 0.66, z + 0.88 * r * sin(a), r * 0.132, h * 0.34, 0xfad495, M.Wax, 1.32, 5);
    col(x, y + h - 0.014, z, r, 0.014, 0xffcf84, M.Wax, 1.08, 9);
  }
  orb(x, y + h + 0.079, z, r * 0.76, 0xffcd74, M.Flame, 0.073);
}
export function prayer(x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a = rand() * tau,
      d = rand() * 0.52;
    candle(x + cos(a) * d, y, z + sin(a) * d, 0.08 + rand() * 0.42, 0.023 + rand() * 0.041);
  }
  glow(x, y + 0.43, z, 0.85);
}
export function torch(x: number, y: number, z: number, h: number) {
  col(x, y, z, 0.32, 0.18, iron, M.Metal, 0.6);
  col(x, y + 0.15, z, 0.068, h - 0.15, brass, M.Gold);
  for (const a of [0.17, 0.62, 0.94]) col(x, y + h * a, z, 0.146, 0.11, brass, M.Gold, 0.68);
  col(x, y + h - 0.16, z, 0.11, 0.21, brass, M.Gold, 2.4);
  for (let i = 0; i < 5; i++) {
    const a = (i * tau) / 5;
    candle(x + 0.17 * cos(a), y + h + 0.055, z + 0.17 * sin(a), 0.28 + rand() * 0.14);
  }
  candle(x, y + h, z, 0.64, 0.06);
  glow(x, y + h + 0.5, z, 1.63);
}
export function chandelier(y: number, r: number, top: number, n = 16) {
  col(0, y, 0, 0.037, top - y, iron, M.Metal);
  for (const k of [1, 0.59]) {
    local(
      0,
      y + (1 - k) * r,
      0,
      0,
      () => {
        hoop(0, 0, 0, r * k, 0.063, brass, M.Gold);
        hoop(0, 0, 0.22, r * k, 0.032, brass, M.Gold);
      },
      PI / 2,
    );
    const count = Math.floor(n * k);
    for (let i = 0; i < count; i++) {
      const x = r * k * cos((i * tau) / count),
        z = r * k * sin((i * tau) / count),
        h = y + (1 - k) * r;
      candle(x, h, z, 0.29, 0.036);
      col(x, h - 0.41, z, 0.034, 0.42, brass, M.Gold);
      orb(x, h - 0.46, z, 0.054, brass, M.Gold, 0.09);
      if (i % 4 === 0) rod(vec(x, h, z), vec(0, y + max(2, r * 1.4), 0), 0.024, iron, M.Metal);
    }
  }
  col(0, y - 0.9, 0, 0.095, 1.32, brass, M.Gold);
  orb(0, y - 0.9, 0, 0.165, brass, M.Gold, 0.33);
  for (const s of sides) glow(s * r * 0.46, y + 0.4, 0, 2.35);
}
export function banner(x: number, y: number, z: number, w: number, h: number, tint = 0xffffff) {
  panel(x, y, z, w, h, tint, M.Banner);
  rod(vec(x - w * 0.61, y + h / 2, z), vec(x + w * 0.61, y + h / 2, z), 0.065, brass, M.Gold);
  for (const s of sides) {
    orb(x + w * 0.61 * s, y + h / 2, z, 0.113, brass, M.Gold);
    col(x + w * 0.49 * s, y - h / 2 - 0.4, z, 0.03, 0.43, brass, M.Gold);
  }
}
export function organ(x: number, z: number) {
  for (let i = -9; i <= 9; i++) {
    const h = 4.8 + 0.41 * abs(i) + 1.62 * cos(i * 0.68);
    const u = x + 0.277 * i;
    col(u, 1.4, z, 0.131, h, 0xb69669, M.Gold);
    col(u, 1.1, z, 0.041, 0.37, brass, M.Gold, 3);
    col(u, h + 1.32, z, 0.153, 0.11, brass, M.Gold);
    box(u, 2.23, z + 0.13, 0.16, 0.3, 0.016, 0x15141d);
  }
  box(x, 0.65, z, 5.6, 1.3, 1, 0x56372b, M.Wood);
  for (const h of [0.16, 1.3, 3.8]) box(x, h, z + 0.19, 5.7, 0.11, 0.26, brass, M.Gold);
}
