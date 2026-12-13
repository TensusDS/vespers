import {
  M,
  PI,
  abs,
  arch,
  box,
  brass,
  coal,
  col,
  cos,
  infill,
  local,
  orb,
  rand,
  section,
  sin,
  stone,
  tau,
  trim,
  rod,
  vec,
  iron,
} from './mason';
import { shell, hoop } from './mason';
import { sides, pinnacle, torch, banner, rose, lancet, pier, cross } from './gothic';

function railing(length: number) {
  const n = Math.round(length / 0.9);
  for (const s of sides) {
    const z = s * 2.35;
    for (const y of [0.14, 1.05]) box(0, y, z, length + 0.12, 0.19, 0.36, stone);
    box(0, 1.164, z, length + 0.12, 0.049, 0.26, brass, M.Gold);
    for (let i = 0; i < n; i++) {
      const x = length * ((i + 0.5) / n - 0.5),
        r = length / (n * 2);
      col(x - r, 0.2, z, 0.085, 0.84, trim, M.Rock, 1, 6);
      arch(x, 0.44, z, r, 0.57, 0.07, trim, M.Rock, 5);
    }
    for (const x of [-length * 0.36, 0, length * 0.36]) {
      box(x, 0.74, z, 0.56, 1.48, 0.57, coal);
      box(x, 1.48, z, 0.69, 0.15, 0.68, trim);
      if (x === 0) torch(x, 1.555, z, 1.3);
      else pinnacle(x, 1.57, z, 0.31, 2.1);
    }
  }
}
function span(length: number) {
  box(0, -0.52, 0, length, 1.04, 5, 0xa69b8e, M.Floor);
  for (const s of sides) {
    box(0, -0.78, 2.48 * s, length, 0.42, 0.42, trim);
    box(0, 0.01, 1.67 * s, length, 0.022, 0.13, coal, M.Floor);
    for (let i = 0; i < 2; i++) {
      const x = ((i - 0.5) * length) / 2,
        r = length / 4;
      infill(x, -12, 1.8 * s, r, 11, 0.83, coal);
      arch(x, -12, s * 2.35, r, 11, 0.34, trim);
      arch(x, -12, s * 2.35, r - 0.52, 10.38, 0.13, trim);
    }
  }
  for (const x of [-length / 2, 0, length / 2]) {
    col(x, -77, 0, 3.8, 73, coal, M.Rock, 0.68);
    for (const s of sides) {
      col(x, -75, 2 * s, 1.05, 74, stone);
      col(x, -12, 2 * s, 1.38, 0.6, trim);
    }
  }
}
function bridge(length: number) {
  span(length);
  railing(length);
  for (const s of sides)
    for (const x of [-length * 0.36, length * 0.36]) {
      const z = s * 2.35;
      col(x, 1.21, z, 0.24, 4.57, stone);
      col(x, 5.63, z, 0.39, 0.45, trim);
      pinnacle(x, 6.08, z, 0.4, 3);
    }
  for (const x of [-length * 0.36, length * 0.36])
    local(x, 0, 0, PI / 2, () => {
      arch(0, 5.9, 0, 2.35, 3.96, 0.21, trim);
      arch(0, 5.9, 0, 2.16, 3.62, 0.077, brass, M.Gold);
      orb(0, 9.78, 0, 0.24, brass, M.Gold);
    });
}
function spire(w: number, y: number, h: number, rich: boolean) {
  col(0, -95, 0, w, 95 + y, 0x645e60, M.Rock, 0.86, 8);
  col(0, y, 0, w * 0.95, h, 0x384051, M.Slate, 0.016, 8);
  for (const k of [0.03, 0.34, 0.66]) col(0, y + h * k, 0, w * (1.09 - k), 0.38, stone, M.Rock, 0.94, 8);
  col(0, y + h, 0, 0.084, 2, brass, M.Gold, 0.15, 5);
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8,
      x = w * cos(a),
      z = w * sin(a);
    col(x, y - 15, z, 0.142 * w, 14.9, stone, M.Rock, 0.78, 5);
    col(x, y, z, 0.191 * w, h * (i % 2 ? 0.21 : 0.39), coal, M.Slate, 0, 6);
    if (rich) {
      rod(vec(x, y, z), vec(x * 0.016, y + h, z * 0.016), 0.081, stone, M.Rock, 5, 0.31);
      col(x, y - 0.8, z, 0.25 * w, 0.53, trim);
      col(x, y - 7, z, 0.224 * w, 0.37, trim);
      col(x, y - 17, z, 0.18 * w, 2, stone);
      local(0, y, 0, a + PI / 8, () => {
        for (let j = 0; j < 4; j++) box(0.22 * w, 0.61 - j * 5.5, w * 0.876, 0.43, 0.98, 0.14, 0xff963a, M.Light);
      });
    }
    if (i % 2 === 0 || rich) {
      local(0, y, 0, a + PI / 8, () => {
        const color = rand() < 0.77 ? 0xffac55 : 0x9dcfff;
        for (const k of rich ? [-1, 1] : [0]) {
          const u = k * w * 0.108;
          box(u, -3.6, 0.862 * w, w * 0.097, 3 + rand() * 1.7, 0.11, color, M.Light);
          if (rich) {
            arch(u, -1.88, w * 0.89, w * 0.111, 1.3, 0.102, trim, M.Rock, 5);
            for (let j = 0; j < 4; j++) box(u, -2.14 - j, w * 0.89, w * 0.13, 0.09, 0.16, coal);
          }
        }
        if (rich) box(0, -9.6, 0.89 * w, w * 0.42, 0.23, 0.22, brass, M.Gold);
      });
    }
  }
  col(0, y - 0.9, 0, w * 1.04, 0.69, stone);
  if (rich) col(0, y - 7, 0, w * 1.04, 0.67, trim);
}
function facade() {
  box(0, -29, -3, 27, 84, 6, coal);
  for (const s of sides) {
    local(12.4 * s, 0, -1.6, 0, () => spire(3.88, 16, 24, true));
    for (let i = 0; i < 3; i++) lancet(s * (2.27 + i * 2.35), -7, 0.1, 1.69, 9.21, 0xffb378, false);
    for (let i = 0; i < 5; i++) pinnacle((i * 1.9 + 0.9) * s, 13, 0, 0.33, 5 - i * 0.92);
  }
  for (const x of [-9, 9]) pier(x, 0.18, 0.84, 30, false, -17);
  arch(0, 3, 0.44, 8.48, 10, 0.64, trim);
  rose(0, 7, 0.2, 4.2, false);
  cross(0, 17, 0, 4);
  for (const y of [-8, 2.52, 12.76]) box(0, y, 0.34, 24, 0.34, 0.91, trim);
}
function exteriorWall() {
  for (const s of sides) {
    for (const z of [-20, 0, 20]) {
      local(13.96 * s, 0, z, (s * PI) / 2, () => {
        arch(0, 4.32, 0.19, 3.04, 5.48, 0.21, trim);
        for (const k of sides) {
          pier(3.41 * k, 0.15, 0.41, 10);
          pinnacle(3.41 * k, 10, 0.22, 0.46, 6);
          lancet(2.14 * k, 10, 0.17, 1.81, 8.92, 0xb6ccff, false);
        }
        rose(0, 13, 0.4, 1.08, false);
        arch(0, 15, 0.22, 4.63, 7.47, 0.43, trim);
      });
    }
    for (const k of sides) {
      local(34.01 * s, 0, 20 * k, (-s * PI) / 2, () => {
        for (const j of sides) {
          banner(j * 3.67, 4.28, 0.39, 1.65, 5.85);
          pier(j * 2.61, 0.39, 0.39, 8);
          pinnacle(j * 2.61, 8, 0.39, 0.61, 6.83);
        }
        rose(0, 8.57, 0.43, 1.67, false);
        arch(0, 4.71, 0.44, 4.77, 6.62, 0.28, trim);
        box(0, 11.44, 0.38, 12, 0.43, 0.91, trim);
        for (const j of sides) col(j * 5, -52, 0, 0.78, 64, coal);
      });
      local(40 * s, 0, k * 14, -k === 1 ? 0 : PI, () => {
        for (const j of sides) {
          arch(3.85 * j, 2.1, 0.46, 1.47, 3.51, 0.207, trim);
          lancet(3.85 * j, 2.18, 0.37, 1.69, 6.76, 0xffc28c);
        }
        rose(0, 8.37, 0.46, 1.48, false);
        box(0, 11.56, 0, 12.8, 0.66, 1, trim);
      });
    }
    local(88 * s, -8, 17, (-s * PI) / 2, facade);
    local(90 * s, -2, -18, (-s * PI) / 2, facade);
    local(41 * s, -3, -63, 0, facade);
    local(37 * s, 5, 85, PI, facade);
    for (const z of [-10, 10]) {
      local(13.98 * s, 0, z, (PI / 2) * s, () => {
        for (const j of [-2, 0, 2]) lancet(j, 1, 0.12, 1.78, 15.48, 0xb3d1fa, false);
        arch(0, 13, 0.12, 4.75, 8.36, 0.27, trim);
        rose(0, 17.92, 0.17, 1.58, false);
      });
    }
  }
  section();
}
export function city() {
  exteriorWall();
  for (const s of sides) {
    for (const z of [-20, 0, 20]) {
      local(23.9 * s, 0, z, 0, () => bridge(21.3));
    }
    // Two short galleries meet the central crossing on a lamp-lit landing.
    for (const k of sides) local(s * 40, 0, k * 8.15, PI / 2, () => bridge(11.9));
    box(s * 37.2, -0.53, 0, 10.62, 1.06, 5, stone, M.Floor);
    col(40 * s, -89, 0, 3.56, 88, coal);
    local(42.32 * s, 0, 0, PI / 2, () => {
      box(0, 0.52, 0, 5, 1.04, 0.37, trim);
      torch(0, 1.04, 0, 1.27);
    });
    for (const k of sides)
      for (const x of [36, 37.5]) {
        box(s * x, 0.54, k * 2.35, 1.6, 1.08, 0.3, stone);
      }
    // Colossal flying buttresses inside the abyss.
    for (const z of [-25.1, -15, -5, 5, 15, 25.1]) {
      col(13.45 * s, -72, z, 1.81, 100, coal);
      pinnacle(13.45 * s, 27, z, 1.59, 16);
      col(16.6 * s, -84, z, 0.95, 101, stone);
      arch(14.98 * s, 17, z, 1.61, 4, 0.58, stone);
    }
    for (const k of sides)
      for (const x of [3.8, 8.3, 12.4]) {
        if (k === 1 && x < 10) continue;
        local(s * x, 0, k * 29.35, 0, () => spire(1.95, 29, 18 + rand() * 13, false));
      }
    for (const z of [-10, 10]) local(s * 27, 0, z, 0, () => spire(2.42, -16 + rand() * 6, 14 + rand() * 9, true));
    for (const k of sides)
      for (const z of [33, 52]) {
        local(s * (25 + rand() * 9), 0, k * z, 0, () => spire(3.33, rand() * 17 - 21, 23 + rand() * 15, true));
      }
    section();
  }
  for (let j = 0; j < 4; j++) {
    const n = 24 + j * 11;
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n + 0.12 * j,
        r = 66 + j * 25 + rand() * 12;
      if (abs(r * cos(a)) > 26 || r * sin(a) < 28 || r * sin(a) > 83)
        local(r * cos(a), 0, r * sin(a), a, () =>
          spire(2.6 + rand() * 3.92, rand() * 45 - 28, 12 + rand() * 42, j === 0),
        );
    }
    section();
  }
  for (const s of sides) {
    for (const z of [-64, -32, 0, 32, 64, 96])
      local(0, 0, z, 0, () => {
        const x = s * 67;
        col(x, -88, 0, 4.7, 148, coal);
        for (const h of [26, 54, 59]) col(x, h, 0, 6.4, 1.68, trim);
        for (let i = 0; i < 8; i++)
          col(x + 4.6 * sin((i * PI) / 4), -75, 4.6 * cos((i * PI) / 4), 0.84, 134, stone);
        if (s > 0) arch(0, 59, 0, 67, 54, 2.63, trim);
        if (z !== 96)
          local(x, 58, 16, PI / 2, () => {
            arch(0, 0, 0, 16, 23, 1.66, stone);
            infill(0, 0, 0, 16, 23, 3.1, coal);
            box(0, 29, 0, 32, 12.1, 4, coal);
            for (const i of [-2, -1, 0, 1, 2])
              lancet(5.43 * i, 23.41, -s * 2.08, 4.7, 11.46, 0x899bc9, false, true);
          });
      });
    local(0, -9.5, 53 * s, 0, () => span(94));
    for (const k of sides) {
      local(76 * s, -17, k * 23, PI / 2, () => span(47));
    }
  }
  for (const x of [-134, 0, 134])
    for (let i = -4; i <= 4; i++)
      local(x, 59, i * 32 + 16, 0, () => {
        shell(67, 16, 54, false);
        for (const k of sides) local(0, -0.2, 0, k * 0.234, () => arch(0, 0, 0, 68.89, 54, 2.3, stone));
        col(0, 47, 0, 4, 8, brass, M.Gold, 1.6);
        if (x === 0)
          for (const k of sides) {
            col(k * 47, -14, 0, 0.19, 91, iron, M.Metal);
            col(k * 47, 28, 0, 1.55, 2.44, brass, M.Gold, 0.38);
            col(k * 47, 26.8, 0, 1.12, 1.19, 0xffb360, M.Light);
          }
      });
  // The vault above the whole city. The suspended lights repeat the floor medallion.
  for (const s of sides)
    for (const z of [-39, 4, 47]) {
      local(33 * s, 51, z, 0, () => {
        for (let j = 0; j < 12; j++) {
          const a = (tau * j) / 12;
          const x = 8 * cos(a),
            v = 8 * sin(a);
          if (j % 3 === 0) rod(vec(x, 0, v), vec(0, 19, 0), 0.142, iron, M.Metal);
          col(x, -2.16, v, 0.129, 2.29, brass, M.Gold);
          col(x, -2.54, v, 0.29, 0.88, 0xffbb60, M.Light, 0.76);
        }
        col(0, 18, 0, 0.193, 47, iron, M.Metal);
        local(
          0,
          0,
          0,
          0,
          () => {
            hoop(0, 0, 0, 8, 0.35, brass, M.Gold);
            hoop(0, 0, -0.92, 8, 0.22, brass, M.Gold);
            rose(0, 0, 0, 6.99, false);
          },
          PI / 2,
        );
      });
    }
  box(0, 117, 0, 600, 5, 600, coal);
  section();
}
