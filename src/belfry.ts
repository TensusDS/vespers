import {
  M,
  PI,
  arch,
  box,
  brass,
  coal,
  col,
  cos,
  hoop,
  iron,
  local,
  orb,
  rod,
  section,
  sin,
  stone,
  tau,
  trim,
  vec,
} from './mason';
import { banner, cross, lancet, pier, portal, prayer, rose, sides, torch, vault } from './gothic';
import { block } from './walk';

function stair() {
  for (let i = 0; i < 36; i++) {
    box(0, (i + 1) / 6 - 0.23, 26.5 + (i + 0.5) / 3, 4.52, 0.46, 0.344, trim, M.Floor);
    box(0, (i + 1) / 6 - 0.039, 26.5 + i / 3, 4.6, 0.062, 0.054, brass, M.Gold);
  }
  for (const z of [25, 38.5]) box(0, z > 26 ? 5.56 : -0.44, z, 4.6, 0.88, 3, stone, M.Floor);
  for (const s of sides) {
    const x = 2.04 * s;
    for (const dy of [-0.54, 0.21, 1.04]) {
      rod(
        vec(x, dy, 26.5),
        vec(x, dy + 6, 38.5),
        dy === 1.04 ? 0.079 : 0.14,
        dy === 1.04 ? brass : stone,
        dy === 1.04 ? M.Gold : M.Rock,
      );
    }
    for (let i = 0; i <= 18; i++) col(x, i / 3 - 0.16, 26.5 + (i * 2) / 3, 0.075, 1.22, trim);
    for (let i = 0; i <= 3; i++) pier(x, 26.5 + i * 4, 0.217, 4.41, false, i * 2);
  }
  for (let i = 0; i <= 3; i++) arch(0, 4.41 + i * 2, 26.5 + i * 4, 2.04, 3.54, 0.21, trim);
}
function greatBell() {
  const bronze = 0x9b7855;
  const profile = [
    [0, 4.65],
    [0.21, 4.75],
    [0.79, 4.56],
    [1.3, 3.87],
    [2.5, 3.26],
    [4.3, 2.91],
    [7.24, 2.59],
    [7.7, 2.42],
    [8.37, 1.68],
    [8.57, 0.96],
    [8.8, 0.89],
  ];
  for (let i = 1; i < profile.length; i++) {
    const [y, r] = profile[i - 1],
      [top, r2] = profile[i];
    col(0, y, 0, r, top - y, bronze, M.Gold, r2 / r, 64);
    col(0, y, 0, r + 0.056, 0.11, brass, M.Gold, 1, 64);
  }
  col(0, -0.078, 0, 4.13, 0.14, 0x141019, M.Metal, 1, 64);
  col(0, -2.14, 0, 0.24, 2.05, iron, M.Metal);
  orb(0, -2.2, 0, 0.83, bronze, M.Gold, 1.1);
  for (let i = 0; i < 24; i++)
    local(0, 0, 0, (tau * i) / 24, () => {
      hoop(0, 3.51, 3.13, 0.207, 0.04, brass, M.Gold, 0.55, 14);
      if (i % 3 === 0) cross(0, 5.75, 2.83, 1.76);
      else col(0, 4.3, 2.81, 0.062, 2.55, brass, M.Gold);
      if (i % 4 === 0) {
        hoop(0, 9.3, 0.51, 0.51, 0.16, brass, M.Gold, 1, 17);
        rod(vec(0, 9.86, 0.51), vec(0, 29, 6.41), 0.129, iron, M.Metal);
      }
    });
  box(0, 10.36, 0, 13, 0.83, 0.94, iron, M.Metal);
  for (const x of [-5, 5]) col(x, 10.38, 0, 0.26, 32, iron, M.Metal);
}
function gallery(door: boolean) {
  if (door) {
    box(0, 28, -0.48, 36, 39, 1);
    box(0, 4.25, -0.48, 6, 8.5, 1);
    for (const s of sides) {
      box(12.5 * s, 4.25, -0.48, 11, 8.5, 1);
      local(5 * s, 0, -0.48, 0, () => portal(2, 4.8, 3.7, 1, false));
    }
  } else box(0, 23.5, -0.48, 36, 47, 1);
  for (let i = -2; i <= 2; i++) {
    const x = 7 * i;
    pier(x, 0.29, 0.66, 30);
    for (let k = 0; k < 3; k++) {
      const y = k * 9;
      col(x, y + 8.8, 0.24, 1.17, 0.54, trim);
      if (i < 2) {
        arch(x + 3.5, y + 3.07, 0.19, 3.5, 5.76, 0.36, trim);
        if (k === 2) {
          for (let j = -1; j <= 1; j++)
            lancet(
              x + 3.5 + 1.84 * j,
              y + 0.7,
              0.11,
              1.63,
              j === 0 ? 7.1 : 5.27,
              0xffbb62,
              false,
              false,
              undefined,
              j === 0 ? [0.67, 32, 0.43] : undefined,
            );
        } else if (!door || k === 1) {
          banner(x + 3.5, y + 3.94, 0.13, 2.62, 6.2, 0xa9d2ee);
        }
      }
    }
  }
  for (const y of [9, 18, 27]) box(0, y, 0, 36, 0.37, 1.41, stone);
  rose(0, 34, 0.16, 5.62, false);
}
export function belfry() {
  section();
  for (const s of sides) local(5 * s, 0, 0, 0, stair);
  local(0, 6, 57, 0, () => {
    box(0, -0.55, 0, 36, 1.1, 36, 0x766c69, M.Floor);
    for (let i = 0; i < 4; i++) local(0, 0, 0, (i * PI) / 2, () => local(0, 0, -17.94, 0, () => gallery(i === 0)));
    local(0, 30, 0, 0, () => vault(18, 18, 18));
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * tau;
      local(0, 0, 0, a, () => {
        box(0, 0.15, 10.12, 2.12, 0.3, 0.38, stone);
        box(0, 1.01, 10.12, 2.12, 0.144, 0.23, brass, M.Gold);
        col(-1, 0.23, 10.12, 0.083, 0.84, trim);
        arch(0, 0.38, 10.12, 1, 0.65, 0.064, trim);
        col(0, -92, 9.89, 0.71, 91.85, coal);
        if (i % 4 === 0) torch(0, 1.13, 10.12, 0.86);
        if (i % 2 === 0) prayer(0, 0, 10.59, 14);
      });
      if (i % 4 === 2 && i !== 22 && i !== 26) {
        const x = 15.6 * cos(a),
          z = 15.6 * sin(a);
        pier(x, z, 0.86, 25);
        block(x, z + 57, 1.21, 1.21);
      }
    }
    local(0, 6.15, 0, -0.42, greatBell);
  });
  section();
}
