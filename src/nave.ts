import {
  M,
  PI,
  at,
  infill,
  sin,
  cos,
  arch,
  box,
  brass,
  coal,
  col,
  hoop,
  local,
  oak,
  orb,
  panel,
  rand,
  rubble,
  section,
  stone,
  trim,
  wine,
  vec,
  rod,
  iron,
} from './mason';
import {
  sides,
  banner,
  pier,
  pinnacle,
  vault,
  rose,
  lancet,
  portal,
  organ,
  cross,
  chandelier,
  prayer,
  torch,
} from './gothic';
import { block } from './walk';

function aisleWall(open: boolean) {
  if (open) {
    portal(2.64, 4.3, 4.55, 0.9);
    for (const s of sides) box(s * 3.82, 4.42, 0, 2.36, 8.84, 0.9);
    box(0, 17.42, 0, 10, 17.16, 0.9);
  } else box(0, 13, 0, 10, 26, 0.9);
  // A pierced triforium under the clerestory.
  const y = open ? 9 : 1.04;
  for (let i = -1; i <= 1; i++)
    lancet(
      2.5 * i,
      y,
      0.48,
      2.34,
      open ? 9 : 15,
      i === 0 ? 0xffe6c1 : 0x9bdfff,
      true,
      i !== 0,
      undefined,
      i === 0 ? [open ? 0.55 : 0.83, 22, open ? 0.42 : 0.74] : i === 1 && !open ? [0.69, 18, 0.27] : undefined,
    );
  for (const s of sides) pier(s * 4.74, 0.4, 0.42, 21, false);
  arch(0, 14.4, 0.51, 4.52, 7.23, 0.23, trim);
  rose(0, open ? 19 : 17.45, 0.53, open ? 1.27 : 1.85, false);
  for (const h of [y - 0.27, 21.6, 22.17]) box(0, h, 0.57, 10, 0.23, 0.54, trim);
  if (!open) for (const s of sides) prayer(s * 2.85, 0, 1.43, 10);
}
function wallEnd() {
  const south = at(0, 0, 0).z > 0;
  if (south) {
    box(0, 20, -0.51, 27, 26, 1);
    box(0, 3.5, -0.51, 6, 7, 1);
    for (const s of sides) {
      box(s * 10.25, 3.5, -0.51, 6.5, 7, 1);
      local(s * 5, 0, -0.51, 0, () => portal(2, 3.54, 3.46, 1, false));
    }
  } else box(0, 16.5, -0.51, 27, 33, 1);
  for (const y of [7.28, 7.7, 21.8, 29.4]) box(0, y, 0.1, 27, 0.29, 0.45, trim);
  rose(0, 14.47, 0.36, 6.11);
  for (const s of sides) {
    pier(s * 7.68, 0.37, 0.75, 21);
    for (let i = 0; i < 2; i++) lancet(s * (9.48 + i * 2.29), 2.1, 0.07, 2.12, 15.2, 0xafdeff);
    arch(s * 10.36, 15.37, 0.52, 2.62, 5.25, 0.21, trim);
    for (let i = 0; i < (south ? 2 : 5); i++) {
      const x = s * (i * 1.35 + 0.7);
      lancet(x, 1.24, 0.05, 1.22, 5.88, 0xffd699, false, i % 2 === 1);
      arch(x, 5.75, 0.15, 0.65, 1.43, 0.08);
    }
    for (let i = 0; i < 4; i++) {
      const x = s * (0.87 + i * 1.72);
      lancet(x, 22.43, 0.04, 1.36, 5.55 - i * 0.77, 0xace1ff, false);
    }
    organ(s * 9.85, 1.18);
  }
  arch(0, 15, 0.36, 7.25, 12.5, 0.36, coal);
  arch(0, 15, 0.62, 7.17, 12.5, 0.19, trim);
}
function pew() {
  box(0, 0.39, 0, 3.54, 0.1, 0.54, oak, M.Wood);
  box(0, 0.73, 0.208, 3.54, 0.64, 0.097, 0x562e20, M.Wood);
  for (const h of [0.46, 1.05]) box(0, h, 0.208, 3.64, 0.077, 0.156, 0x95633b, M.Wood);
  for (let j = -5; j <= 5; j++) box(j * 0.305, 0.741, 0.271, 0.039, 0.56, 0.052, 0xab7243, M.Wood);
  for (const s of sides) {
    box(s * 1.72, 0.5, 0, 0.135, 1, 0.62, oak, M.Wood);
    box(s * 1.72, 0.11, 0, 0.21, 0.2, 0.77, oak, M.Wood);
    orb(s * 1.72, 1.14, 0.2, 0.094, brass, M.Gold, 0.15);
  }
}
function abandoned() {
  // Fallen ribs, a snapped shaft and the displaced keystones of two bays.
  for (const s of sides) {
    const x = 10.76 * s,
      z = 10 * s;
    local(x, 0, z, 0, () => {
      pier(0, 0, 0.81, 2.1, false);
      local(
        -0.44 * s,
        0.69,
        -1.7,
        -0.28,
        () => {
          col(0, 0, 0, 0.62, 3.54, stone);
          for (let i = 0; i < 8; i++) col(0.56 * cos((i * PI) / 4), 0, 0.56 * sin((i * PI) / 4), 0.15, 3.34, trim);
          col(0, 2.91, 0, 0.75, 0.17, trim);
        },
        -PI * 0.48,
      );
      for (let j = 0; j < 79; j++)
        rubble(
          (rand() - 0.5) * 3.81,
          0.06,
          rand() * 8 - 4,
          0.04 + rand() ** 3 * 0.49,
          rand() < 0.3 ? trim : stone,
        );
      for (let i = 0; i < 7; i++)
        local(
          -0.66 * s,
          0.25,
          1.31 + i * 0.41,
          rand() * 0.63,
          () => box(0, 0, 0, 0.55, 0.44, 0.32, trim),
          rand() - 0.5,
        );
      for (let i = 0; i < 2; i++) {
        const n = 28 + i * 11;
        const u = (i - 0.5) * 1.13;
        rod(vec(u, 26, 0), vec(u, 18, 0), 0.035, iron, M.Metal);
        for (let j = 0; j < n; j++)
          local(u, 18 - j * 0.303, 0, j * 1.57, () => hoop(0, 0, 0, 0.092, 0.026, iron, M.Metal, 0.203, 10));
      }
    });
    block(x, z, 0.99, 1.18);
    block(x, z - 2.85, 1.07, 1.83);
  }
  for (const s of sides)
    for (const z of [-18.9, 18.9]) {
      local(s * 11.54, 0, z, (-s * PI) / 2, () => {
        for (let i = 0; i < 4; i++) {
          const x = (i - 1.5) * 0.24;
          col(x, 0, -0.8, 0.11, 0.25 + rand() * 0.8, coal);
        }
      });
    }
  for (let j = 0; j < 27; j++) {
    const x = (j % 2 ? 1 : -1) * (0.87 + rand() * 2.2),
      z = (rand() - 0.5) * 31;
    local(
      x,
      0.034 + rand() * 0.004,
      z,
      rand() * PI,
      () => {
        box(0, 0, 0, 0.36, 0.246, 0.006, 0xc0ad87, M.Wood);
        if (j % 4 === 0) panel(0, 0, 0.004, 0.364, 0.244, 0xffffff, M.Page);
      },
      -PI / 2,
    );
  }
}
function altar() {
  for (let i = 1; i <= 5; i++)
    box(0, i * 0.148 - 0.074, -20 - i * 0.34, 11 - i * 0.7, 0.148, 7.2 - i * 0.68, trim);
  box(0, 1.24, -20.4, 4.6, 1, 1.3, 0x797065);
  box(0, 1.85, -20.4, 5.2, 0.22, 1.6, trim);
  for (let j = -4; j <= 4; j++) {
    arch(j * 0.49, 1.34, -19.7, 0.24, 0.38, 0.032, brass, M.Gold);
    col(j * 0.49 - 0.24, 0.79, -19.7, 0.03, 0.57, brass, M.Gold);
  }
  cross(0, 4.47, -20.92, 5.02);
  for (const s of sides) {
    prayer(s * 1.65, 1.97, -20.4, 20);
    for (let i = 0; i < 4; i++) pinnacle((3.42 - i * 0.74) * s, 0.75, -22.82, 0.33, 3 + i * 0.92);
    for (let i = 0; i < 3; i++) prayer(s * (4.1 - 0.39 * i), 0.148 * (i + 1), -17.02 - 0.68 * i, 15);
    torch(s * 3.2, 0.74, -20, 2.2);
  }
  block(0, -20.98, 5.22, 3.98);
}
export function nave() {
  box(0, -1.1, 0, 27, 2.2, 51, 0x898483, M.Floor);
  box(0, -31, 0, 25.9, 59, 49.8, coal);
  for (const s of sides) {
    local(0, 0, s * 25.55, s === 1 ? PI : 0, wallEnd);
    for (let j = -2; j <= 2; j++) {
      local(13.45 * s, 0, j * 10, (-s * PI) / 2, () => aisleWall(j % 2 === 0));
      local(s * 10.35, 21, j * 10, 0, () => vault(2.91, 5, 4.68, false));
    }
    for (let i = -2; i <= 3; i++) {
      const z = 10 * i - 5,
        x = s * 7.43;
      pier(x, z, 0.81, 21);
      block(x, z, 1.21, 1.21);
      block(13.45 * s, z, 1.82, 1.72);
      for (const h of [7.6, 8, 15.55]) col(x, h, z, 1.18, 0.23, trim);
      for (let j = -1; j <= 1; j++) {
        const a = PI * 0.5 + j * 0.55;
        pinnacle(x - s * 1.06 * sin(a), 8.06, z + 1.06 * cos(a), 0.219, 2.1);
      }
      local(x, 0, z, PI / 2, () => {
        for (const k of sides) banner(0, 12.36, k * 1.29, 1.76, 6.4);
      });
      if (i > -2 && i < 3) {
        torch(x - s * 1.66, 0, z, 2.34);
        block(x - s * 1.66, z, 0.29, 0.29);
        prayer(x - s * 1.49, 0, z + 0.45, 13);
      }
    }
    for (let j = -2; j <= 2; j++)
      local(s * 7.43, 0, j * 10, PI / 2, () => {
        arch(0, 8.34, 0, 5, 7.91, 0.56, stone);
        for (const k of sides) arch(0, 8.34, 0.4 * k, 5, 7.91, 0.18, trim);
        for (let i = -3; i <= 3; i++) {
          col(i * 1.36, 16.78, 0, 0.12, 2.05, stone);
          if (i !== 3) arch(i * 1.36 + 0.68, 18.83, 0, 0.68, 1.14, 0.107);
        }
        for (const y of [16.32, 16.65, 20.2, 20.65]) box(0, y, 0, 10, 0.24, 1, trim);
      });
    for (const x of [1.71, 2.02, 6.03, 9.3]) {
      box(x * s, 0.008, 0, 0.133, 0.019, 49.9, coal, M.Floor);
      box((x + 0.108) * s, 0.015, 0, 0.032, 0.02, 49.9, brass, M.Gold);
    }
    for (const k of sides)
      for (let i = 0; i < 7; i++) {
        const z = k * (4.25 + i * 1.68),
          x = s * 4.01;
        const toppled = (x < 0 && k === 1 && i === 5) || (x > 0 && k === -1 && i === 2);
        if (toppled) local(x, 0.368, z + 0.51, 0.069, pew, -PI * 0.487);
        else local(x, 0, z, (rand() - 0.5) * 0.064, pew);
        block(x, z, 1.89, toppled ? 0.71 : 0.365);
      }
  }
  for (let j = -2; j <= 2; j++) local(0, 21, j * 10, 0, () => vault(7.43, 5, 10.3));
  for (const s of sides) {
    for (let i = -2; i <= 2; i++)
      local(s * 7.43, 21, i * 10, PI / 2, () => {
        infill(0, 0, 0, 5, 4.68, 0.56);
        arch(0, 0, 0, 5, 4.68, 0.23, trim);
      });
    box(s * 7.43, 28.5, 0, 0.65, 5.67, 50, coal);
    box(s * 13.3, 28.5, 0, 0.74, 6, 50, coal);
    for (const z of [-23.8, 23.8]) block(s * 9.85, z, 2.9, 0.86);
  }
  for (let j = -2; j <= 3; j++) arch(0, 21, j * 10 - 5, 7.43, 10.3, 0.32, trim);
  for (const z of [-10.54, 10.54]) box(0, 0.016, z, 2.97, 0.024, 14, wine, M.Runner);
  local(
    0,
    0.03,
    0,
    0,
    () => {
      panel(0, 0, 0, 6.46, 6.46, 0xffffff, M.Rose);
      for (let i = 0; i < 3; i++) hoop(0, 0, 0.017, 3.21 + 0.118 * i, 0.038, brass, M.Gold);
    },
    -PI / 2,
  );
  for (const z of [-12, 12]) local(0, 0, z, 0, () => chandelier(15.33, 2.36, 32, 28));
  local(0, 0, -0.7, 0, altar);
  for (let i = 0; i < 400; i++) {
    const s = i % 2 ? 1 : -1,
      z = rand() * 49 - 24.5;
    const r = 0.024 + rand() ** 3 * 0.17;
    rubble(s * (8 + rand() * 4.6), 0.015, z, r, stone);
  }
  abandoned();
  section();
}
