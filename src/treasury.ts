import {
  M,
  PI,
  abs,
  arch,
  at,
  box,
  brass,
  coal,
  col,
  cos,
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
  glow,
} from './mason';
import { banner, candle, cross, prayer, sides, torch } from './gothic';
import { bottle, desk, manuscript, scroll, shelf } from './chapels';
import { block } from './walk';

function piece(x: number, z: number, yaw: number, w: number, d: number, fn: () => void) {
  const center = at(x, 0, z),
    c = abs(cos(yaw)),
    s = abs(sin(yaw));
  block(center.x, center.z, (w * c + d * s) / 2, (d * c + w * s) / 2);
  local(x, 0, z, yaw, fn);
}

function seal(x: number, y: number, z: number, r: number) {
  orb(x, y, z, r, wine, M.Wax, r, r * 0.23);
  panel(x, y, z + r * 0.23, r * 2, r * 2, 0xffffff, M.Seal);
}

function frame(w: number, h: number, m: M) {
  box(0, 0, 0, w + 0.25, h + 0.25, 0.12, oak, M.Wood);
  panel(0, 0, 0.065, w, h, 0xffffff, m);
  for (const s of sides) {
    for (const v of [0.016, 0.106]) {
      box(s * (w / 2 + v), 0, 0.085, 0.044, h + 2 * v, 0.05, brass, M.Gold);
      box(0, s * (h / 2 + v), 0.085, w + 2 * v, 0.044, 0.05, brass, M.Gold);
    }
    for (const t of sides) orb(s * (w / 2 + 0.065), t * (h / 2 + 0.062), 0.097, 0.081, brass, M.Gold);
    if (m === M.Triptych) {
      const x = w * 0.274 * s;
      box(x, 0, 0.091, 0.058, h, 0.071, brass, M.Gold);
      for (const t of sides) box(x, t * h * 0.32, 0.113, 0.2, 0.13, 0.04, iron, M.Metal);
    }
  }
}

function boundBook() {
  const leather = pick([0x263953, 0x781829, 0x49271c, 0x27443f, 0x452a39]);
  for (const y of [0.014, 0.128]) box(0, y, 0, 0.43, 0.028, 0.59, leather, M.Wood);
  box(0, 0.068, 0, 0.394, 0.096, 0.552, 0xe5ca94, M.Wax);
  box(-0.205, 0.07, 0, 0.038, 0.12, 0.593, leather, M.Wood);
  for (const i of sides) {
    box(0, 0.144, i * 0.231, 0.354, 0.007, 0.012, brass, M.Gold);
    box(i * 0.169, 0.144, 0, 0.012, 0.007, 0.455, brass, M.Gold);
    for (const j of sides) box(-0.206, 0.071, i * (0.235 + j * 0.032), 0.05, 0.14, 0.013, brass, M.Gold);
  }
  local(0.012, 0.148, 0, 0, () => cross(0, 0, 0, 0.32), -PI / 2);
  box(0.192, 0.071, 0.019, 0.067, 0.153, 0.081, brass, M.Gold);
}
function books(n: number) {
  for (let i = 0; i < n; i++) local(rand() * 0.04, i * 0.157, 0, rand() * 0.41, boundBook);
}

function register(page: M) {
  desk();
  local(0, 1.012, 0, 0, () => {
    local(0.014, 0.02, 0.114, -0.115, () => manuscript(page), 0.218);
    local(-1.18, 0, -0.17, -0.28, () => books(3));
    for (let i = 0; i < 3; i++) local(1.13, 0.079, -0.44 + i * 0.162, -0.06, scroll);
    for (let i = 0; i < 2; i++) bottle(0.83 + i * 0.18, 0, 0.195, 0.069);
    for (const d of sides) {
      candle(d * 1.49, 0, 0.48, 0.42);
      candle(d * 1.32, 0, 0.57, 0.204, 0.062);
      glow(d * 1.418, 0.52, 0.52, 0.93);
      const x = 0.29 * d;
      rod(vec(x, 0.061, 0.55), vec(x, 0.011, 0.79), 0.014, wine, M.Cloth);
      rod(vec(x, 0.011, 0.79), vec(x - 0.027, -0.316, 0.806), 0.014, wine, M.Cloth);
      seal(x - 0.027, -0.326, 0.81, 0.132);
    }
    local(0.79, 0.013, 0.59, 0.22, () => seal(0, 0, 0, 0.113), -PI / 2);
  });
}

// A shrine in the shape of the building, with a gem suspended inside the arcades.
function shrine(tall: boolean) {
  for (const [y, h, w, c, m] of [
    [0, 0.14, 1.94, trim, M.Rock],
    [0.14, 0.73, 1.62, coal, M.Rock],
    [0.87, 0.14, 1.99, trim, M.Rock],
    [1.01, 0.026, 1.92, wine, M.Runner],
  ]) {
    box(0, y + h / 2, 0, w, h, w * 0.72, c, m);
  }
  for (const j of [-1, 0, 1]) box(j * 0.47, 0.527, 0.6, 0.043, 0.633, 0.032, brass, M.Gold);
  for (const y of [1.052, 1.145]) box(0, y, 0, 1.272, 0.062, 0.741, brass, M.Gold);
  box(0, 1.095, 0, 1.201, 0.067, 0.717, oak, M.Wood);
  const c = tall ? 0x4775a2 : 0xb41426;
  for (let i = 0; i < 9; i++) orb((i - 4) * 0.131, 1.102, 0.367, 0.036, c, M.Metal);
  for (const s of sides) {
    for (const j of [-3, -1, 1, 3]) {
      const x = j * 0.185,
        z = 0.306 * s;
      col(x, 1.166, z, 0.027, 0.57, brass, M.Gold);
      for (const y of [1.19, 1.25, 1.68, 1.73]) col(x, y, z, 0.048, 0.03, brass, M.Gold, 1, 6);
      col(x, 1.76, z, 0.082, 0.55, brass, M.Gold, 0, 6);
      orb(x, 2.32, z, 0.031, brass, M.Gold);
    }
    for (const j of [-1, 0, 1]) {
      arch(j * 0.37, 1.53, 0.306 * s, 0.185, 0.229, 0.026, brass, M.Gold, 8);
      hoop(j * 0.37, 1.721, 0.314 * s, 0.052, 0.014, brass, M.Gold, 0.052, 12);
    }
    local(0.554 * s, 0, 0, PI / 2, () => arch(0, 1.42, 0, 0.307, 0.36, 0.027, brass, M.Gold, 8));
    candle(s * 0.815, 1.047, 0.481, 0.32);
    candle(s * 0.82, 1.047, 0.27, 0.15);
    glow(s * 0.798, 1.487, 0.451, 0.64);
    if (tall) seal(s * 0.551, 0.771, 0.606, 0.151);
  }
  col(0, 1.175, 0, 0.247, 0.131, brass, M.Gold, 0.52);
  orb(0, 1.416, 0, 0.16, c, M.Metal, 0.203, 0.152);
  hoop(0, 1.428, 0, 0.213, 0.023, brass, M.Gold);
  box(0, 1.804, 0, 1.17, 0.085, 0.657, brass, M.Gold);
  const h = tall ? 0.997 : 0.59;
  for (const x of [-0.38, 0, 0.38]) {
    col(x, 1.84, 0, 0.232, x === 0 ? h : 0.461, 0x244775, M.Metal, 0, 8);
    for (let j = 0; j < 4; j++) col(x, 1.84 + j * 0.081, 0, 0.241 - j * 0.033, 0.022, brass, M.Gold);
  }
  cross(0, 1.92 + h, 0, 0.399);
}

function altarpiece() {
  local(0, 3.257, 0, 0, () => frame(4.44, 2.957, M.Triptych));
  arch(0, 3.71, -0.06, 2.63, 3.47, 0.112, brass, M.Gold);
  for (const d of sides) {
    col(2.62 * d, 0, 0, 0.13, 3.71, oak, M.Wood);
    torch(2.38 * d, 0, 0.714, 1.38);
    banner(d * 1.792, 1.175, 0.04, 0.68, 1.15);
  }
  box(0, 0.67, 0.234, 4.27, 1.34, 0.88, coal);
  box(0, 1.33, 0.234, 4.41, 0.148, 1.024, trim);
  for (const i of [-1.52, -0.72, 0.72, 1.52]) prayer(i, 1.407, 0.256, 8);
  cross(0, 2.074, 0.607, 1.29);
  glow(0, 2.17, 1.11, 1.64);
}

function wreckage() {
  local(0, 0.396, 1.25, 0.04, () => shelf(3.43, 2.64), -PI / 2 - 0.078);
  for (let i = 0; i < 11; i++) local(rand() * 4 - 2, 0.01, 1.5 + rand() * 0.78, rand() * tau, boundBook);
  for (let i = 0; i < 47; i++) rubble(rand() * 1.81, 0.59, rand() * 2 - 1.42, 0.09 + rand() ** 4 * 0.62, stone);
  local(-0.85, 0.866, 0.24, -0.242, () => frame(1.07, 1.53, M.Painting), -1.34, 0.1);
  for (let i = 0; i < 6; i++) local(rand() * 1.35, 0.081, 2.07 + rand() * 0.91, rand() * tau, scroll);
}
function collapse() {
  for (const [x, y, z, angle, h] of [
    [-0.85, 0.62, 0.27, -0.23, 1.91],
    [1.61, 0.71, 0.12, 0.33, 1.88],
    [2.5, 0.84, -0.09, 0.29, 0.45],
  ]) {
    local(
      x,
      y,
      z,
      angle,
      () => {
        col(0, 0, 0, 0.57, h, stone, M.Rock, 0.94, 12);
        for (let j = 0; j < 7; j++) {
          const a = (tau * j) / 7;
          col(0.5 * cos(a), 0, 0.5 * sin(a), 0.141, h, trim, M.Rock, 1, 7);
        }
        col(0, 0, 0, 0.68, 0.122, coal);
        col(0, 0.1, 0, 0.661, 0.043, brass, M.Gold);
      },
      0,
      PI / 2,
    );
  }
  for (let i = 0; i < 186; i++) {
    const r = 0.045 + 0.53 * rand() ** 4;
    rubble((rand() - 0.5) * 6.13, r * 0.26, rand() * 3 - 1.68, r, pick([trim, stone, coal]));
  }
  for (let i = 0; i < 19; i++) {
    const r = 0.039 + rand() * 0.034;
    const u = rand() * 3.2 - 1.6,
      v = rand() * 0.81 + 1.12,
      h = rand() * 0.27 + 0.041;
    col(u, 0, v, r, h, 0xbb965b, M.Wax, 0.91, 7);
    col(u, h, v, 0.009, 0.023, iron, M.Metal);
    orb(u, 0.016, v, r * 2.15, 0xc0ad89, M.Wax, 0.014, r * 1.72);
  }
  for (let i = 0; i < 13; i++)
    local(
      rand() * 4 - 2,
      0.016 + i * 0.001,
      rand() * 0.72 + 1.39,
      rand() * tau,
      () => panel(0, 0, 0, 0.29, 0.427, 0xffffff, i % 2 ? M.Music : M.Litany + (i % 6)),
      -PI / 2,
    );
}

function signs(first = 0) {
  box(0, 1.64, 0, 4.89, 2.48, 0.13, oak, M.Wood);
  for (const i of [-2, -1, 0, 1, 2]) {
    local(
      i * 0.88,
      1.786,
      0.083,
      0,
      () => {
        const leaf = first + (i + 2) / 2;
        panel(0, 0, 0, 0.79, 1.18, 0xffffff, i % 2 ? M.Music : M.Litany + leaf);
        for (const s of sides) {
          orb(s * 0.316, 0.54, 0.021, 0.027, brass, M.Gold);
          rod(vec(s * 0.118, -0.542, 0.016), vec(0.04, -0.83, 0.023), 0.012, wine, M.Cloth);
        }
        seal(0.04, -0.83, 0.027, 0.104);
      },
      0,
      (rand() - 0.5) * 0.136,
    );
  }
  for (const d of sides) torch(2.53 * d, 0, 0.414, 0.93);
}

function pew() {
  box(0, 0.492, 0, 3.28, 0.074, 0.489, oak, M.Wood);
  box(0, 0.72, -0.22, 3.28, 0.78, 0.08, oak, M.Wood);
  for (const d of sides) {
    box(d * 1.549, 0.381, 0, 0.132, 0.762, 0.564, oak, M.Wood);
    col(d * 1.518, 0, -0.18, 0.096, 1.36, oak, M.Wood, 1, 7);
    orb(d * 1.518, 1.386, -0.18, 0.106, brass, M.Gold);
  }
  box(0, 1.121, -0.215, 3.38, 0.053, 0.133, brass, M.Gold);
  for (const j of [-1, 0, 1]) arch(j, 0.63, 0.24, 0.42, 0.312, 0.035, oak, M.Wood, 6);
}
export function furnish(s: number) {
  const x = s * 25;
  // South transept, book of remembrance or sanctuary.
  piece(x, -60.47, 0, 5.45, 1.56, s > 0 ? signs : altarpiece);
  piece(x, -58.06, 0, 3.56, 1.6, s > 0 ? () => register(M.Memorial) : () => shrine(true));
  for (const d of sides) {
    if (s > 0) piece(x + 7.86 * d, -51.47, (-d * PI) / 2, 3.6, 0.64, () => shelf(3.6, 4.26));
    else piece(x + 4.26 * d, -51.5, PI, 3.3, 0.57, pew);
    piece(x + 7.1 * d, -58.51, -d * 0.61, 1.96, 1.46, () => shrine(d === 1));
  }
  piece(x, -50.23, PI, 3.56, 1.61, s > 0 ? () => register(M.Page) : () => register(M.Music));
  section();

  // Shorter central aisles allow two routes around the shrine or the fallen cases.
  piece(x, -61.61, PI, 5.17, 0.96, s > 0 ? altarpiece : () => signs(3));
  piece(x, -70.39, 0, 5.22, 0.91, s > 0 ? () => signs(3) : () => shelf(5.11, 4.82));
  if (s > 0) {
    piece(x, -66, 0, 1.98, 1.45, () => shrine(true));
    for (const d of sides) piece(x + 7.12 * d, -66, (-d * PI) / 2, 1.98, 1.44, () => shrine(false));
  } else {
    piece(x, -67.12, 0, 3.91, 2.92, wreckage);
    piece(x + s * 7.85, -66, (-s * PI) / 2, 5.26, 0.68, () => shelf(5.26, 5.54));
    piece(x - 7.12 * s, -66, (s * PI) / 2, 3.55, 1.63, () => register(M.Memorial));
  }
  section();

  // Picture gallery and abandoned choir face the city through an open grille.
  piece(x, -71.57, PI, 5.32, 1.19, s > 0 ? altarpiece : () => shelf(5.23, 5.64));
  for (const d of sides) {
    piece(x + d * 5.96, -81.41, -d * 0.55, 1.99, 1.45, s > 0 ? () => shrine(false) : () => books(5));
    if (s < 0) piece(x + d * 7.737, -74.18, (-d * PI) / 2, 3.24, 0.63, () => shelf(3.24, 4.36));
    else piece(x + d * 7.38, -74.3, (-d * PI) / 2, 3.33, 0.68, pew);
  }
  piece(x, -80.95, 0, 3.62, 1.6, s < 0 ? () => register(M.Music) : () => register(M.Memorial));
  piece(x, -74.06, PI, 3.63, 1.6, s > 0 ? () => shrine(true) : () => register(M.Page));
  section();

  // Long halls. A painting too large to move, its little study left propped below.
  const g = 34.55 * s;
  local(g, 4.074, -66, (s * PI) / 2, () => {
    if (s === 1) frame(3.84, 5.76, M.Painting);
    else frame(6.88, 4.57, M.Triptych);
    arch(0, 4.95, 0, 4, 5.64, 0.18, trim);
    for (const d of sides) banner(5.63 * d, 0.39, 0.04, 1.78, 7.99);
  });
  glow(s * 36.6, 3.55, -66, 3.33);
  for (const d of sides) {
    local(g, 0, -66 + d * 3.2, (s * PI) / 2, () => prayer(0, 0, 0.79, 14));
    piece(s * 45.22, -66 + d * 2.35, (-s * PI) / 2, 1.95, 1.4, () => shrine(d === 1));
    piece(
      s * 45.33,
      -66 + d * 12,
      (-s * PI) / 2,
      3.6,
      1.58,
      s > 0 ? () => register(d > 0 ? M.Music : M.Page) : pew,
    );
  }
  if (s > 0) piece(36.53, -66, PI / 2, 1.98, 1.44, () => shrine(true));
  else {
    piece(-36.25, -66, -PI / 2, 3.8, 2.87, wreckage);
    piece(-45.42, -57, PI / 2, 5.61, 2.35, collapse);
    piece(-36.85, -80.34, -PI / 2, 4.9, 1.91, collapse);
  }
  for (let i = 0; i < 13; i++) {
    const u = s * (35.62 + rand() * 2),
      z = -78.9 - rand() * 3;
    local(u, 0.01, z, rand() * 6.2, () => (i % 3 ? boundBook() : local(0, 0.065, 0, 0, scroll)));
  }
  piece(41 * s, -81.83, 0, 3.56, 1.62, s > 0 ? () => register(M.Memorial) : () => shrine(true));
}
