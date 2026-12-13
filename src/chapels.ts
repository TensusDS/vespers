import {
  M,
  PI,
  arch,
  at,
  bells,
  box,
  brass,
  coal,
  col,
  cos,
  glow,
  hoop,
  iron,
  local,
  oak,
  orb,
  panel,
  pick,
  rand,
  rod,
  rubble,
  section,
  sin,
  stone,
  tau,
  trim,
  vec,
  wine,
} from './mason';
import {
  banner,
  candle,
  chandelier,
  cross,
  lancet,
  organ,
  pier,
  portal,
  prayer,
  rose,
  sides,
  torch,
  vault,
} from './gothic';
import { block } from './walk';

const leather = [0x772a21, 0x93492b, 0x35222c, 0x304455, 0x503428, 0x374134];
export function shelf(w: number, h: number) {
  box(0, h / 2, -0.18, w, h, 0.28, oak, M.Wood);
  const rows = Math.floor(h / 0.54);
  for (let i = 0; i < rows; i++) {
    const y = (h * i) / rows;
    box(0, y + 0.045, 0, w, 0.09, 0.58, oak, M.Wood);
    box(0, y + 0.068, 0.291, w, 0.011, 0.014, brass, M.Gold);
    let x = -w / 2 + 0.088;
    while (x < w / 2 - 0.23) {
      const size = 0.07 + rand() * 0.134;
      if (rand() < 0.09) {
        x += 0.18;
        continue;
      }
      const ht = 0.242 + rand() * 0.186,
        z = 0.234 + rand() * 0.049;
      box(x + size / 2, y + 0.09 + ht / 2, z - 0.16, size * 0.95, ht, 0.32, pick(leather), M.Wood);
      for (const a of [0.24, 0.76])
        box(x + size / 2, y + 0.09 + ht * a, z + 0.004, size, 0.014, 0.017, brass, M.Gold);
      x += size;
    }
  }
  for (const s of sides) box((w / 2 - 0.037) * s, h / 2, 0, 0.09, h, 0.64, oak, M.Wood);
  box(0, h, 0, w + 0.12, 0.14, 0.67, oak, M.Wood);
  for (let j = 0; j < 3; j++) arch(((j - 1) * w) / 3, h + 0.07, 0, w / 6, 0.93, 0.062, brass, M.Gold);
}
export function desk() {
  box(0, 0.935, 0, 3.54, 0.15, 1.56, oak, M.Wood);
  box(0, 0.81, 0, 3.32, 0.16, 1.36, 0x4c2517, M.Wood);
  for (const s of sides) {
    for (const k of sides) {
      col(s * 1.52, 0, k * 0.57, 0.1, 0.84, oak, M.Wood, 0.63, 8);
      for (const y of [0.063, 0.622]) col(s * 1.52, y, k * 0.57, 0.115, 0.084, brass, M.Gold);
    }
    box(s * 1.52, 0.18, 0, 0.125, 0.11, 1.4, oak, M.Wood);
  }
  box(0, 0.16, 0, 3.22, 0.13, 0.11, oak, M.Wood);
}
function keyboard() {
  box(0, 0.32, 0, 3.39, 0.65, 1.47, oak, M.Wood);
  box(0, 0.84, -0.572, 3.48, 1.64, 0.29, 0x431e13, M.Wood);
  for (let row = 0; row < 2; row++) {
    const h = 1.054 + row * 0.118;
    for (let i = 0; i < 35; i++) {
      const x = (i - 17) * 0.074,
        z = 0.56 - 0.4 * row;
      box(x, h, z, 0.07, 0.07, 0.389, 0xe5ca9d, M.Wax);
      if (i % 7 !== 2 && i % 7 !== 6) box(x + 0.037, h + 0.061, z - 0.084, 0.034, 0.065, 0.192, 0x120c10, M.Metal);
    }
    box(0, h - 0.05, 0.56 - 0.4 * row, 2.63, 0.068, 0.418, oak, M.Wood);
  }
  for (let i = 0; i < 16; i++) {
    box((i - 7.5) * 0.136, 0.064, 0.79, 0.091, 0.092, 0.74, oak, M.Wood);
    for (const s of sides) {
      const x = s * (1.46 + (i % 2) * 0.16),
        y = 1.23 + Math.floor(i / 2) * 0.164;
      if (i === 0) box(s * 1.521, 1.79, -0.23, 0.37, 1.52, 0.42, oak, M.Wood);
      rod(vec(x, y, -0.041), vec(x, y, 0.111), 0.046, brass, M.Gold);
      orb(x, y, 0.131, 0.065, 0xeecf9e, M.Wax, 0.065, 0.031);
    }
  }
  local(
    0,
    1.84,
    -0.285,
    0,
    () => {
      box(0, 0, -0.055, 1.96, 1.25, 0.092, oak, M.Wood);
      panel(0, 0, 0.022, 1.81, 1.18, 0xffffff, M.Music);
      box(0, -0.591, 0.026, 1.87, 0.044, 0.154, brass, M.Gold);
    },
    -0.272,
  );
  for (const s of sides) {
    candle(s * 1.53, 1.019, 0.52, 0.32);
    glow(s * 1.47, 1.5, 0.57, 0.71);
  }
}
export function scroll() {
  rod(vec(-0.38, 0, 0), vec(0.38, 0, 0), 0.075, 0xb99365, M.Wax, 13);
  for (const s of sides) {
    rod(vec(0.38 * s, 0, 0), vec(0.42 * s, 0, 0), 0.045, oak, M.Wood);
    rod(vec(0.13 * s, 0, 0), vec(0.156 * s, 0, 0), 0.078, wine, M.Cloth);
  }
  orb(0, 0.057, 0.032, 0.066, 0xb23210, M.Wood, 0.041, 0.046);
}
function archives() {
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 4 - i; j++)
      local(-1.19, i * 0.146 + 0.078, -0.44 + j * 0.167 + i * 0.079, rand() * 0.094, scroll);
  for (let i = 0; i < 7; i++) local(0.76 + rand() * 0.27, 0.078, rand() * 0.95 - 0.58, rand() * 2.2, scroll);
}
export function manuscript(page = M.Page) {
  for (const s of sides) {
    local(
      0.321 * s,
      0.08,
      0,
      0,
      () => {
        box(0, 0, 0, 0.67, 0.067, 0.88, 0x482525, M.Wood);
        box(0, 0.06, 0, 0.64, 0.084, 0.832, 0xe0c487, M.Wax);
        for (let j = 0; j < 4; j++) box(0, 0.037 + 0.014 * j, 0.415, 0.638, 0.002, 0.006, 0xa1804e, M.Wood);
      },
      0,
      s * 0.081,
    );
  }
  local(0, 0.21, 0, 0, () => panel(0, 0, 0, 1.305, 0.835, 0xffffff, page), -PI / 2);
  box(0.236, 0.213, 0.316, 0.036, 0.006, 0.48, wine, M.Cloth);
}
export function bottle(x: number, y: number, z: number, r: number) {
  const c = pick([0x4d8177, 0x8c4a26, 0x294453, 0x755239]);
  col(x, y, z, r, 2.1 * r, c, M.Metal);
  col(x, y + 2.1 * r, z, r, 0.61 * r, c, M.Metal, 0.36);
  col(x, y + 2.71 * r, z, r * 0.37, r, c, M.Metal);
  col(x, y + 3.46 * r, z, r * 0.51, r * 0.38, brass, M.Gold);
  col(x, y + 3.84 * r, z, r * 0.31, r * 0.36, oak, M.Wood);
  col(x, y + 0.67 * r, z, 1.01 * r, 0.72 * r, 0xcbad79, M.Wax);
}
function astrolabe(r: number) {
  col(0, 0, 0, r * 0.64, 0.12, brass, M.Gold, 0.68);
  col(0, 0.12, 0, 0.053, r * 0.7, iron, M.Metal);
  local(
    0,
    r * 1.28 + 0.13,
    0,
    0.38,
    () => {
      orb(0, 0, 0, 0.22 * r, brass, M.Gold);
      for (let i = 0; i < 6; i++)
        local(0, 0, 0, i * 0.73, () => hoop(0, 0, 0, r * (1 - i * 0.065), 0.023, brass, M.Gold), i * 0.36);
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * tau;
        orb(r * cos(a), r * sin(a), 0, 0.035, brass, M.Gold);
      }
      rod(vec(0, -r * 1.16, 0), vec(0, r * 1.16, 0), 0.026, brass, M.Gold);
    },
    0,
    0.35,
  );
}
function writingDesk(id: number) {
  desk();
  if (id === 2) {
    keyboard();
    return;
  }
  local(0, 1.016, 0, 0, () => {
    if (id === 1) astrolabe(0.74);
    else local(0, 0, 0.14, -0.1, manuscript, 0.153);
    if (id === 3) archives();
    else
      for (let i = 0; i < 4; i++)
        local(-1.24, i * 0.106 + 0.05, -0.2, rand() * 0.37, () => {
          box(0, 0, 0, 0.59, 0.099, 0.411, pick(leather), M.Wood);
          box(0, 0, 0.018, 0.57, 0.076, 0.39, 0xdaba82, M.Wax);
        });
    if (id !== 3) for (let i = 0; i < 3; i++) bottle(0.83 + i * 0.269, 0, -0.52, 0.084 + rand() * 0.037);
    for (const s of sides) {
      candle(1.48 * s, 0, 0.53, 0.39);
      candle(1.27 * s, 0, 0.43, 0.21);
      glow(1.39 * s, 0.47, 0.47, 0.85);
    }
    if (id !== 3) {
      col(0.954, 0, 0.32, 0.091, 0.114, iron, M.Metal);
      rod(vec(0.954, 0.092, 0.32), vec(1.21, 0.56, 0.27), 0.009, brass, M.Gold);
      for (let i = 0; i < 12; i++) {
        const u = 0.14 + i * 0.032;
        rod(
          vec(0.954 + u * 0.53, u + 0.097, 0.32 - u * 0.11),
          vec(0.954 + u * 0.53 + 0.094, 0.139 + u, 0.32 - u * 0.11),
          0.014,
          0xdac393,
          M.Wax,
        );
      }
    }
  });
}
function bellStand() {
  bells.push(at(0, 1.6, 0));
  for (const s of sides) {
    box(s * 0.73, 1.43, 0, 0.15, 2.86, 0.24, oak, M.Wood);
    box(s * 0.73, 0.108, 0, 0.36, 0.216, 1.05, oak, M.Wood);
    for (const h of [0.3, 1.52, 2.62]) box(s * 0.73, h, 0, 0.18, 0.092, 0.28, brass, M.Gold);
  }
  box(0, 2.57, 0, 1.84, 0.22, 0.33, oak, M.Wood);
  arch(0, 2.7, 0, 0.73, 1.21, 0.074, brass, M.Gold);
  const bell = 0xb78445;
  for (const [y, r, t, h] of [
    [1.14, 0.596, 0.97, 0.083],
    [1.223, 0.58, 0.67, 0.2],
    [1.423, 0.387, 0.8, 0.44],
    [1.863, 0.31, 0.64, 0.192],
    [2.055, 0.199, 0.31, 0.1],
  ])
    col(0, y, 0, r, h, bell, M.Gold, t, 24);
  for (const y of [1.29, 1.36, 1.79, 1.835])
    col(0, y, 0, y === 1.29 ? 0.541 : y === 1.36 ? 0.47 : 0.342, 0.026, brass, M.Gold, 1, 24);
  orb(0, 1.07, 0, 0.127, iron, M.Metal);
  hoop(0, 2.28, 0, 0.173, 0.055, brass, M.Gold);
  col(0.546, 0.44, 0.47, 0.021, 2.1, 0xc3a475, M.Wood);
  orb(0.546, 0.42, 0.47, 0.078, brass, M.Gold, 0.162);
  prayer(-0.47, 0.025, 0.42, 5);
}
function doorway() {
  portal(2.19, 3.03, 3.28, 0.6, false);
  for (const s of sides) box(4.095 * s, 3.15, 0, 3.81, 6.3, 0.6);
  box(0, 8.94, 0, 12, 5.28, 0.6);
  arch(0, 3.03, 0.31, 2.48, 3.81, 0.108, trim);
}
function exterior(moon: boolean) {
  for (const s of sides) {
    box(s * 4.68, 5.78, 0, 2.64, 11.56, 0.64);
    pier(s * 3.34, 0.31, 0.255, 5.26);
    lancet(s * 2.7, 0.74, 0.1, 1.19, 5.11, 0xbfdfff, true, moon, undefined, s > 0 ? [0.86, 7.7, 0.61] : undefined);
  }
  box(0, 0.34, 0, 7, 0.68, 0.67, trim);
  box(0, 0.68, 0, 7.44, 0.115, 1.04, trim);
  box(0, 8.95, 0, 7, 5.31, 0.65);
  // A pair of clear lights between the stained lancets.
  for (const x of [-1.04, 1.04]) {
    arch(x, 4.24, 0, 1.05, 2, 0.095, trim);
    for (const s of sides) col(x + s * 1.05, 0.72, 0, 0.072, 3.53, trim);
    for (let i = 1; i <= 4; i++) box(x, i * 0.87 + 0.66, 0, 2.1, 0.027, 0.04, iron, M.Metal);
    for (let i = -1; i <= 1; i++) box(x + i * 0.49, 2.86, 0, 0.024, 4.36, 0.034, iron, M.Metal);
  }
  rose(0, 7.8, 0.34, 1.18, false);
  arch(0, 4, 0.32, 3.39, 5.64, 0.173, trim);
}
function chamber(x: number, z: number, id: number) {
  const s = Math.sign(x),
    k = Math.sign(z),
    b = s * k;
  local(x, 0, z, (-s * PI) / 2, () => {
    box(0, -0.61, 0, 12.5, 1.22, 12.5, stone, M.Floor);
    col(0, -86, 0, 7.65, 85, coal, M.Rock, 0.89, 8);
    local(0, 0, -5.95, 0, () => exterior(id === 1 || id === 2));
    local(0, 0, 5.95, PI, doorway);
    local(-b * 5.95, 0, 0, (b * PI) / 2, doorway);
    local(b * 5.95, 0, 0, (-b * PI) / 2, () => {
      if (k < 0) doorway();
      else box(0, 5.73, 0, 12, 11.46, 0.63);
      if (k < 0) {
        local(-3.65, 0, 0.62, 0, () => shelf(2.34, 4.23));
        local(3.43, 0, 1.15, 0, bellStand);
        rose(0, 8.35, 0.35, 1.54, false);
      } else if (id === 2) organ(0, 0.69);
      else {
        for (const a of sides) local(3.14 * a, 0, 0.64, 0, () => shelf(3.06, id === 0 ? 4.71 : 3.34));
        banner(0, 4.1, 0.39, 2.48, 7.74);
      }
      if (k > 0) local(0, 0, 1.86, 0, bellStand);
    });
    local(0, 7, 0, 0, () => vault(5.96, 5.96, 5.55));
    for (const i of sides)
      for (const j of sides) {
        pier(i * 5.36, j * 5.36, 0.346, 7);
        if (j === 1) torch(i * 3.64, 0, j * 4.94, 1.44);
      }
    chandelier(5.36, 1.29, 12.7);
    local(0, 0, -2.93, 0, () => writingDesk(id));
    if (id === 0 || id === 3) local(-b * 4.69, 0, -3.86, 0.94 * b, () => shelf(2.48, 3.2));
    else {
      local(-b * 4.46, 0, -3.89, 0.62, () => {
        col(0, 0, 0, 0.765, 1.09, coal);
        if (id === 2) cross(0, 2.23, 0, 2.12);
        else local(0, 1.1, 0, 0, () => astrolabe(0.63));
      });
    }
    box(0, 0.017, 0.19, 3.22, 0.034, 4.63, id === 1 ? 0x264f66 : wine, M.Runner);
    for (let i = 0; i < 50; i++)
      rubble(rand() * 9.92 - 4.96, 0.025, rand() * 9.92 - 4.96, 0.02 + rand() ** 4 * 0.088, stone);
    for (const i of sides) {
      prayer(i * 2.53, 0.744, -5.57, 9);
      banner(i * 4.56, 4.18, -5.57, 1.26, 5.84);
      for (const j of sides) {
        col(i * 5.67, 0, j * 5.67, 0.67, 13, stone);
        col(i * 5.67, 13, j * 5.67, 0.97, 9.21, coal, M.Slate, 0);
      }
    }
    col(0, 11.3, 0, 8.7, 16 + id * 3, coal, M.Slate, 0, 8);
  });
  block(x + s * 2.93, z, 0.8, 1.78);
  if (k < 0) {
    block(x + 3.94, z - 4.8, 1.51, 0.61);
    block(x - 3.65, z - 5.3, 1.35, 0.52);
  } else {
    block(x, z + 4.05 * k, 0.96, 0.73);
    block(x, z + 5.25 * k, 5.5, 0.57);
  }
  block(x + 3.94 * s, z - 4.64 * k, 1.46, 1);
  block(x - 4.78 * s, z - 4.78 * k, 0.71, 0.71);
  block(x - 4.97 * s, z - 3.64 * k, 0.31, 0.29);
  block(x - 4.97 * s, z + 3.64 * k, 0.31, 0.29);
  section();
}
export function chapels() {
  chamber(40, 20, 0);
  chamber(-40, -20, 1);
  chamber(-40, 20, 2);
  chamber(40, -20, 3);
}
