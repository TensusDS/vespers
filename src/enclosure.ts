import {
  M,
  PI,
  abs,
  arch,
  atan2,
  archY,
  box,
  brass,
  coal,
  col,
  cos,
  hoop,
  infill,
  iron,
  local,
  panel,
  rand,
  rod,
  section,
  shell,
  sin,
  stone,
  tau,
  trim,
  vec,
} from './mason';
import { lancet, rose, sides } from './gothic';
import { cathedral, earth, sanctuaryZ } from './canopy';

const bay = 336,
  half = bay / 2,
  spring = 154,
  rise = 171;

// On the far banks the shape of the city matters more than individual mouldings.
function needle(x: number, z: number, r: number, y: number, h: number) {
  col(x, -144, z, r * 1.16, 144 + y, coal, M.Rock, 0.92, 6);
  col(x, y, z, r * 1.2, h, 0x3e4358, M.Slate, 0.012, 6);
  col(x, y - 1.6, z, r * 1.35, 1.66, stone, M.Rock, 0.87, 6);
  for (const s of sides) {
    col(x + s * r * 0.82, y - h * 0.51, z, r * 0.26, h * 0.55, stone, M.Rock, 1, 5);
    col(x + s * r * 0.82, y + h * 0.04, z, r * 0.33, h * 0.24, coal, M.Slate, 0, 5);
    if (rand() < 0.38) box(x + s * r * 0.44, y - 6, z + r * 0.91, 0.38, 4, 0.37, 0xf39b49, M.Light);
  }
}
function pendant() {
  col(0, 0, 0, 0.22, 248, iron, M.Metal);
  col(0, -2, 0, 2.4, 4, 0xa65828, M.Gold, 0.15, 8);
  col(0, -7, 0, 1.58, 5, 0xff9d46, M.Light, 1, 8);
  col(0, -14, 0, 0.11, 7, brass, M.Gold, 21, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8;
    col(1.7 * cos(a), -7, 1.7 * sin(a), 0.24, 5, coal, M.Metal, 1, 5);
  }
  for (const h of [-2, -6.8]) local(0, h, 0, 0, () => hoop(0, 0, 0, 2.25, 0.33, brass, M.Gold, 2.25, 12), PI / 2);
}
function buttress(x: number, z: number, near: boolean) {
  col(x, -146, z, 11, spring + 146, coal, M.Rock, 0.85, 12);
  for (const h of [41, 96, 142, 152]) {
    col(x, h, z, 13, 2.4, stone, M.Rock, 1.09);
    col(x, h + 2.42, z, 14, 0.62, brass, M.Gold);
  }
  if (!near) return;
  for (let j = 0; j < 12; j++) {
    const a = (tau * j) / 12;
    col(x + 10 * cos(a), -96, z + 10 * sin(a), 1.81, 248, stone, M.Rock, 1, 7);
    col(x + 11 * cos(a), 31, z + 11 * sin(a), 1.87, 8, trim, M.Rock, 0.17, 6);
  }
}
function transept(z: number, h: number, near: boolean) {
  box(0, h, z, 184, 3.8, 8, coal);
  for (let i = -2; i <= 2; i++) {
    const x = 36 * i;
    infill(x, h - 27, z, 18, 26, 6, stone);
    arch(x, h - 27, z, 18, 26, 1.88, trim, M.Rock, 8);
    col(x - 18, -135, z, 3.8, 112 + h, coal);
    if (!near) continue;
    arch(x, h - 27, z + 3.1, 16, 24, 1.02, trim, M.Rock, 8);
    for (const d of sides) {
      const tx = x + 13 * d;
      needle(tx, z, 2.1, h + 6 + rand() * 7, 9 + rand() * 14);
      col(tx, h + 2, z, 2.41, 1.09, brass, M.Gold);
    }
    for (let n = -4; n <= 4; n++) {
      col(x + n * 4, h + 1.9, z + 2.7, 0.49, 2.6, trim, M.Rock, 1, 5);
      if (n % 2 === 0) col(x + n * 4, h + 4.5, z + 2.7, 0.35, 1.7, 0xf5b173, M.Light, 1, 6);
    }
  }
  if (near) {
    box(0, h + 4.4, z + 2.7, 184, 0.65, 0.92, trim);
    for (const d of sides) {
      const x = d * 56;
      needle(x, z, 7.2, h + 42, 42);
      for (const j of sides) needle(x + 7.82 * j, z + 1, 2.18, h + 33, 24);
      rose(x, h + 33, z + 7.5, 4.73, false);
      for (let j = 0; j < 3; j++)
        arch(x - 16 * d, h - (3 + j * 4), z + 1, 16 - j, 35 - j * 5, 0.76, stone, M.Rock, 9);
    }
  }
}

// The crossing occupies one bay of a two-dimensional grid. Its axes stay open
// through the distant arcades instead of ending at an opaque outer wall.
function web(x: number, z: number, rich: boolean) {
  local(x, spring, z, 0, () => {
    shell(half, rise, half, true);
    for (const s of sides) {
      local(0, -1.7, 0, (s * PI) / 4, () =>
        arch(0, 0, 0, half * Math.SQRT2, rise, 3.8, trim, M.Rock, rich ? 20 : 8),
      );
      if (!rich) continue;
      for (const d of sides) {
        // Tiercerons from each pier to the two neighbouring ridge bosses.
        let a = vec(s * half, 0, d * half);
        for (let i = 1; i <= 13; i++) {
          const v = i / 13,
            u = cos(v * PI * 0.5);
          const b = vec(s * half * u, archY(u) * rise - 2, d * half * (u * 0.57 + 0.43));
          rod(a, b, 1.52, brass, M.Gold);
          rod(vec(a.z, a.y, a.x), vec(b.z, b.y, b.x), 1.21, stone);
          a = b;
        }
      }
    }
    if (!rich) return;
    for (const angle of [0, PI / 2]) {
      local(0, rise - 1.6, 0, angle, () => {
        box(0, 0, 0, bay, 3.7, 3.7, trim);
        for (const d of sides) col(d * half * 0.43, -6, 0, 6.1, 7, brass, M.Gold, 1.24);
      });
    }
    local(
      0,
      rise - 3,
      0,
      0,
      () => {
        panel(0, 0, 0, 45, 45, 0xffffff, M.Tesserae);
        hoop(0, 0, 0, 22.64, 1.4, brass, M.Gold);
      },
      -PI / 2,
    );
  });
}

function crossingWall(rich: boolean, glass: boolean) {
  arch(0, spring, 0, half, rise, 5.4, trim, M.Rock, rich ? 19 : 8);
  if (!rich) return;
  arch(0, spring, -2, half - 5, rise - 7, 1.33, brass, M.Gold, 16);
  if (!glass) return;
  // Triforium under a very high row of actual windows.
  for (const s of sides) {
    for (const h of [52, 112]) {
      arch(s * half * 0.5, h, 0, half * 0.5, 46, 3.8, stone);
      arch(s * half * 0.5, h, 0, half * 0.5 - 5, 43, 1.35, trim);
      box(s * half * 0.5, h + 46, 0, half, 6, 15, stone);
      for (let j = 0; j < 7; j++) {
        const x = (s * (j + 0.5) * half) / 7;
        col(x - 12, h + 48, 0, 1.23, 14, stone, M.Rock, 1, 7);
        arch(x, h + 52, 0, 12, 17, 1.1, trim, M.Rock, 7);
      }
    }
  }
  col(0, -195, 0, 9.3, 360, stone, M.Rock, 0.77, 10);
  for (const h of [40, 51, 99, 111, 157]) col(0, h, 0, 12, 3, trim, M.Rock, 1, 10);
  for (const h of [110, spring + 15]) box(0, h, 0, bay, 5, 16, coal);
  for (let i = -5; i <= 5; i++) {
    const u = i * 24,
      h = 116 - abs(i) * 12.6;
    lancet(u, spring + 18, 0, 20, h, 0x7487b1, false, true, undefined, i === 0 ? [0.51, 286, 0.096] : undefined);
    col(u - 12, spring + 15, 0, 2.1, h + 3, trim, M.Rock, 1, 6);
    for (let j = 1; j < 5; j++) box(u, spring + 18 + (j * (h - 15)) / 5, 0, 20, 0.86, 1.3, coal);
  }
  col(132, spring + 15, 0, 2.1, 56, trim, M.Rock, 1, 6);
}

function tile(i: number, j: number) {
  const x = i * bay,
    z = j * bay + sanctuaryZ;
  const ring = Math.max(abs(i), abs(j));
  const rich = ring <= 1;
  web(x, z, rich);
  local(x, 0, z - half, 0, () => crossingWall(rich, false));
  local(x - half, 0, z, -PI / 2, () => crossingWall(rich, (i === 1 || i === 0) && abs(j) <= 1));
  buttress(x - half, z - half, rich);
  if (ring > 2) {
    // Silhouettes through the outermost windows need only a few facets.
    for (const d of sides) needle(x + 91 * d, z + 42, 13, 51 + rand() * 65, 67);
    return;
  }
  for (const d of sides) {
    const u = x + d * (81 + rand() * 29),
      depth = z - 40 + rand() * 80;
    const ground = rand() * 41 + 14;
    if (ring > 0) {
      local(u, ground, depth, atan2(-u, -depth), () => cathedral(false), 0, 0, 1.6);
      col(u, -178, depth, 25, ground + 146, coal, M.Rock, 1, 8);
      local(u, 242, depth, atan2(-u, -depth), () => cathedral(false), 0, PI, 1.6);
    }
    for (let t = 0; t < (rich ? 15 : 6); t++) {
      const tx = x + d * (30 + rand() * 124),
        tz = z + rand() * bay - half;
      if (abs(tx) < 148 && abs(tz) < 158) continue;
      needle(tx, tz, 3 + rand() * 9, rand() * 62 - 27, 19 + rand() * 53);
    }
  }
}

function hangingCity() {
  // Suspended transepts on both sides of the Earth. Leave a cone of sight
  // from the two northern bridges to the full circumference of the mosaic.
  for (const s of sides) {
    for (const [x, z, y, k] of [
      [137, -99, 203, 1.81],
      [141, -249, 214, 1.79],
      [60, -321, 198, 1.48],
      [96, 50, 207, 2.08],
    ]) {
      const theta = atan2(-x * s, -78 - z);
      local(s * x, y, z, theta, () => cathedral(true), 0, PI, k);
      for (const d of sides) {
        rod(vec(s * x + 14 * d, y + 78, z), vec(s * x + 34 * d, 321, z + 32 * d), 1.91, iron, M.Metal);
      }
      local(s * x, y - 51 * k, z, 0, pendant);
    }
    for (const z of [-320, -235, -164, -68, 12, 114]) {
      const x = s * (111 + rand() * 29),
        h = rand() * 46 + 6;
      local(x, h, z, atan2(-x, -78 - z), () => cathedral(true), 0, 0, 1.3 + rand() * 0.45);
      col(x, -182, z, 21, 163 + h, coal, M.Rock, 1, 8);
    }
    for (const z of [-285, -6, 93]) {
      local(76 * s, 139, z, 0, pendant);
      local(108 * s, 112, z, 0, pendant);
    }
    section();
  }
  for (const z of [-292, -28, 98]) {
    const h = z === -28 ? 173 : 159;
    for (const d of sides) {
      local(
        110 * d,
        h,
        z,
        0,
        () => {
          // Inverted lancet arcade connecting the hanging steeples.
          for (let i = -2; i <= 2; i++) {
            const x = 22 * i;
            arch(x, 0, 0, 11, 23, 1.18, trim, M.Rock, 8);
            col(x - 11, -152, 0, 1.74, 152, coal, M.Rock, 1, 6);
            col(x - 11, 0, 0, 2.4, 11, trim, M.Rock, 0.02, 6);
          }
          col(55, -152, 0, 1.74, 152, coal, M.Rock, 1, 6);
          box(0, -6, 0, 113, 6.6, 11, stone);
        },
        0,
        PI,
      );
    }
  }
}

// Successive arcades narrow toward the vanishing point. Each tier has its own
// geometry and parallax, including the distant floors down in the fissure.
function processionalAxis() {
  for (let i = 0; i < 12; i++) {
    const z = -331 - i * 113,
      r = 56 - i * 2.83,
      y = 54 - i * 2;
    arch(0, y, z, r, 76 - i * 3.4, 2.38, stone, M.Rock, 10);
    for (const d of sides) {
      col(d * r, -166, z, 3.54, 166 + y, trim, M.Rock, 1, 7);
      col(d * r, y - 5, z, 4.59, 5, coal, M.Rock, 1.2, 8);
      for (let j = 0; j < 3; j++) col(d * (r - 3.1), y - 13 - j * 11, z + 2, 1.04, 5, 0xf5ae63, M.Light, 1, 5);
      if (i < 6) needle(d * (r - 10), z + 33, 4.2, 18 + i * 3, 26);
    }
    if (i === 2) {
      local(0, 70, z, 0, () => {
        rose(0, 0, 0, 24, false);
        for (const d of sides) {
          rod(vec(d * 17, 18, 0), vec(d * 34, 29, 0), 0.85, brass, M.Gold);
          rod(vec(d * 19, -16, 0), vec(d * 50, -33, 0), 1.25, trim);
        }
      });
    }
  }
  for (let i = 0; i < 6; i++) {
    const z = -121 - i * 46,
      h = -30 - i * 12,
      r = 22 + i * 3;
    box(0, h, z, 2.3 * r, 2.45, 3.6, stone);
    arch(0, h - 24, z, r, 23, 1.48, trim, M.Rock, 9);
    for (const s of sides) {
      col(s * r, -174, z, 2.16, 174 + h, coal, M.Rock, 0.76, 8);
      for (let j = 1; j <= 6; j++) {
        col((s * j * r) / 6, h, z, 0.34, 4, trim, M.Rock, 1, 6);
        col((s * j * r) / 6, h + 4, z, 0.31, 1.46, 0xd18c45, M.Light, 1, 5);
      }
    }
  }
}
export function enclosure() {
  section();
  for (let i = -5; i <= 5; i++) {
    for (let j = -5; j <= 5; j++) {
      if (i * i + j * j <= 30) tile(i, j);
    }
    if (i % 2 === 0) section();
  }
  for (const d of sides) {
    for (const z of [112, 254, 421, 672, 920]) {
      transept(d * z, z === 112 ? -9 : z === 254 ? 13 : z === 421 ? -7 : rand() * 43, z < 330);
      local(0, -11, 0, PI / 2, () => transept(d * (z + 29), z === 112 ? 7 : 29, false));
    }
  }
  section();
  for (let i = 0; i < 4; i++) local(0, 0, 0, (i * PI) / 2, processionalAxis);
  box(0, -153, 0, 4240, 10, 4240, coal);
  box(0, 352, 0, 4240, 10, 4240, coal);
  section();
  hangingCity();
  earth();
  section();
}
