import {
  M,
  PI,
  arch,
  box,
  brass,
  coal,
  col,
  iron,
  local,
  rand,
  rod,
  rubble,
  section,
  stone,
  trim,
  vec,
  wine,
} from './mason';
import { banner, chandelier, lancet, pier, pinnacle, portal, prayer, rose, sides, torch, vault } from './gothic';
import { bridge } from './city';
import { furnish } from './treasury';
import { block } from './walk';

function flight() {
  box(0, -0.55, -25.92, 4.9, 1.08, 1.66, stone, M.Floor);
  box(0, 9.45, -47.6, 4.9, 1.08, 1.7, stone, M.Floor);
  for (let i = 0; i < 60; i++) {
    const y = (i + 0.5) / 6,
      z = -26.75 - (i + 0.5) / 3;
    box(0, y - 0.54, z, 4.85, 1.08, 0.34, stone, M.Floor);
    box(0, y - 0.04, z + 0.14, 4.86, 0.079, 0.102, trim);
    if (i % 3 === 0) for (const d of sides) col(d * 2.28, y - 0.22, z, 0.084, 1.32, trim, M.Rock, 1, 6);
  }
  for (const d of sides) {
    const x = d * 2.28;
    for (const y of [-0.24, 1.03, 1.18])
      rod(
        vec(x, y, -26.75),
        vec(x, y + 10, -46.75),
        y > 1.1 ? 0.044 : 0.16,
        y > 1.1 ? brass : trim,
        y > 1.1 ? M.Gold : M.Rock,
        8,
      );
    for (let i = 0; i <= 4; i++) {
      const y = 2.5 * i,
        z = -26.75 - i * 5;
      box(x, y + 0.31, z, 0.49, 2.14, 0.49, coal);
      col(x, y + 1.31, z, 0.44, 0.17, trim);
      if (i % 2 === 1) torch(x, y + 1.48, z, 1.06);
      else pinnacle(x, y + 1.48, z, 0.25, 1.54);
    }
    col(x, -87, -36.75, 0.91, 91, coal);
    for (const i of [0, 1]) local(x, -10 + 5 * i, -31.75 - 10 * i, PI / 2, () => arch(0, 0, 0, 5, 9, 0.71, stone));
  }
  section();
}

function endWall(s: number) {
  box(25 * s, 6.6, -48, 18, 13.2, 0.72);
  for (const i of [-1, 0, 1])
    lancet(25 * s + 4.4 * i, 2, -48.42, 2.6, i === 0 ? 9 : 7, 0xdac6ff, true, false, i === 0 ? M.Thorns : M.Moon);
  const x = s * 40;
  local(x, 0, -48, 0, () => portal(2.24, 4, 4, 0.72));
  box(41 * s, 13, -48, 14, 10, 0.72);
  box(35.88 * s, 4, -48, 3.76, 8, 0.72);
  box(45.12 * s, 4, -48, 5.76, 8, 0.72);
  rose(x, 11.18, -47.59, 2.24, false);
  for (const i of sides) {
    banner(x + i * 3.76, 4.85, -47.57, 1.38, 6.59);
    banner(x + i * 3.46, 5.32, -48.43, 1.78, 7.12);
  }
  box(41 * s, 9, -84, 14, 18, 0.74);
  rose(41 * s, 9.44, -83.58, 5.28);
  arch(41 * s, 7.18, -83.47, 6.5, 10, 0.31, trim);
  // A low open loggia framed against the next immense bay.
  for (const d of sides) {
    const u = s * 25 + d * 6.92;
    box(u, 6.58, -84, 4.16, 13.16, 0.72);
    banner(u, 5.13, -83.6, 1.78, 6.95);
    lancet(s * 25 + d * 3.6, 0.89, -84, 2.42, 8.8, 0xffffff, true, false, s > 0 ? M.Thorns : M.Saint);
    arch(s * 25 + d * 1.18, 5.36, -84, 1.2, 2.84, 0.119, trim);
  }
  for (let i = -5; i <= 5; i++)
    col(s * 25 + i * 0.47, 0.88, -84, i % 5 === 0 ? 0.1 : 0.025, i % 5 === 0 ? 4.6 : 5.82, iron, M.Metal);
  for (let i = 1; i <= 5; i++) box(s * 25, i * 0.9 + 0.9, -84, 4.85, 0.042, 0.065, iron, M.Metal);
  box(s * 25, 11.38, -84, 10, 3.6, 0.7);
  box(s * 25, 0.39, -84, 10, 0.78, 0.72);
  box(s * 25, 0.81, -84, 10, 0.17, 1.26, trim);
  arch(s * 25, 5.3, -83.96, 4.94, 6.21, 0.26, trim);
  for (const d of sides) prayer(s * 25 + d * 3.39, 0.9, -83.66, 10);
}
function gallery(s: number) {
  for (const z of [-54, -66, -78]) {
    local(41 * s, 10, z, 0, () => vault(7, 6, 8));
    local(48 * s, 0, z, (-s * PI) / 2, () => {
      box(0, 9, 0, 12, 18, 0.7);
      arch(0, 8.4, 0.4, 5.8, 9.03, 0.22, trim);
      for (const i of [-1, 0, 1]) {
        lancet(
          3.21 * i,
          2,
          0.43,
          2.98,
          i === 0 ? 13.5 : 10.4,
          0xffeeff,
          true,
          false,
          i === 0 ? M.Thorns : s === 1 ? M.Moon : M.Saint,
          i === 0 ? [0.68, 16.9, 0.75] : undefined,
        );
        box(3.21 * i, 1.86, 0.53, 3.09, 0.28, 1.45, trim);
      }
    });
    if (z !== -66 && (s > 0 || z === -78)) local(41 * s, 0, z, 0, () => chandelier(6.7, 1.85, 17.92, 18));
  }
  for (const z of [-48, -60, -72, -84]) {
    for (const u of [34, 48]) {
      pier(u * s, z, 0.6, 10);
      block(u * s, z, 0.77, 0.77);
    }
    arch(41 * s, 10, z, 7, 8, 0.25, trim);
    if (z === -60 || z === -72) {
      for (const u of [36, 46]) {
        pier(s * u, z, 0.52, 6.8);
        block(s * u, z, 0.8, 0.8);
        torch(s * (u === 36 ? 37.1 : 44.9), 0, z, 1.7);
        block(s * (u === 36 ? 37.1 : 44.9), z, 0.28, 0.28);
      }
      arch(41 * s, 6.8, z, 5, 7.62, 0.31, trim);
      arch(41 * s, 6.8, z, 4.82, 7.33, 0.092, brass, M.Gold);
    }
  }
  box(s * 40, 0.01, -66, 2.63, 0.02, 35.81, s > 0 ? wine : 0x233d51, M.Runner);
}

function partitions(s: number) {
  for (const u of [16, 34]) {
    const x = s * u,
      h = u === 34 ? 18 : 13.12;
    local(x, 0, -66, PI / 2, () => {
      for (const d of sides) {
        local(d * 11, 0, 0, 0, () => portal(2.34, 3.54, 3.66, 0.72));
        box(d * 15.67, 3.6, 0, 4.66, 7.2, 0.72);
        for (const k of sides) arch(11 * d, 3.54, k * 0.4, 2.73, 4.61, 0.14, trim);
        if (u === 16) {
          rose(11 * d, 9.98, -s * 0.44, 1.98, false);
          rose(11 * d, 9.98, s * 0.44, 1.98, false);
          lancet(4 * d, 1.61, -s * 0.45, 2.89, 8.16, 0xd1e8ff, true, true);
        } else rose(11 * d, 10.32, s * 0.45, 1.74, false);
      }
      box(0, 3.6, 0, 17.32, 7.2, 0.72);
      box(0, (h + 7.2) / 2, 0, 36, h - 7.2, 0.72);
      if (u === 16)
        for (const j of [-2, -1, 0, 1, 2])
          lancet(j * 3.1, 1.38, s * 0.43, 2.17, 8, 0xffffff, true, false, j === 0 ? M.Thorns : M.Moon);
    });
  }
  for (const [z, r] of [
    [-61, 1.86],
    [-71, 1.65],
  ]) {
    const x = s * 25;
    for (const d of sides) {
      const offset = 4.8 * d;
      local(x + offset, 0, z, 0, () => portal(r, 2.95, 3.12, 0.66, false));
      box(x + d * (6.9 + r * 0.5), 3.035, z, 4.2 - r, 6.07, 0.66);
      block(x + d * (6.9 + r * 0.5), z, (4.2 - r) / 2 + 0.18, 0.39);
      for (const k of sides) arch(x + offset, 2.9, z + k * 0.39, r + 0.29, 3.84, 0.095, trim);
    }
    box(x, 3.035, z, 9.6 - 2 * r, 6.07, 0.66);
    block(x, z, 4.8 - r + 0.18, 0.4);
    box(x, 9.59, z, 18, 7.04, 0.66);
  }
  for (const [z, r] of [
    [-54.5, 6.5],
    [-66, 5],
    [-77.5, 6.5],
  ]) {
    local(s * 25, 7, z, 0, () => vault(9, r, 6));
    if (z !== -66) local(s * 25, 0, z, 0, () => chandelier(5.5, 1.46, 12.97));
    for (const i of sides) {
      const x = s * 25 + 8.41 * i;
      for (const d of sides) {
        pier(x, z + d * (r - 0.48), 0.36, 7, false);
        block(x, z + d * (r - 0.48), 0.43, 0.43);
      }
    }
  }
}

function wing(s: number) {
  const x = s * 32;
  box(x, -0.75, -66, 32.7, 1.5, 36.73, stone, M.Floor);
  col(x, -124, -66, 17.6, 123, coal, M.Rock, 1, 8);
  for (const i of [-84, -72, -60, -48])
    for (const u of [16, 34, 48]) {
      const h = (u === 16 ? 14 : 19) + rand() * 3;
      col(u * s, -108, i, 0.89, 108 + h, coal);
      pinnacle(u * s, h, i, 1.1, 6 + rand() * 9);
    }
  for (const z of [-54, -66, -78]) {
    col(41 * s, 16, z, 8.8, 16 + rand() * 12, coal, M.Slate, 0, 8);
    col(25 * s, 12.34, z, 9, 11 + rand() * 11, coal, M.Slate, 0, 8);
  }
  section();
  endWall(s);
  gallery(s);
  partitions(s);
  section();
  for (let i = 0; i < 226; i++)
    rubble(s * (16.9 + rand() * 30.2), 0.019, -49 - rand() * 34, 0.018 + rand() ** 5 * 0.16, stone);
  furnish(s);
  section();
}
export function north() {
  for (const z of [-55, -77]) local(0, 10, z, 0, () => bridge(32.8));
  section();
  for (const s of sides) {
    local(40 * s, 0, 0, 0, flight);
    local(0, 10, 0, 0, () => wing(s));
  }
}
