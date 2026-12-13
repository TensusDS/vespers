import {
  M,
  PI,
  abs,
  arch,
  atan2,
  box,
  brass,
  coal,
  col,
  cos,
  hoop,
  iron,
  local,
  panel,
  rand,
  rod,
  section,
  shell,
  sin,
  stone,
  steeple,
  tau,
  trim,
  vec,
} from './mason';
import { sides } from './gothic';
import { cathedral, earth } from './canopy';
import { pitch } from './pilgrimage';

const bay = 6000,
  half = bay / 2,
  spring = 2520,
  rise = 1480;
const ash = 0x514f62,
  lapis = 0x484966,
  bronze = 0x796256;

// A ceiling district has occupied terraces with upright roofs above them,
// galleries underneath, hanging counterweights, and smaller pendant needles.
function aerie(x: number, z: number, phase: number) {
  const floor = 1500 + phase * 280;
  local(x, floor, z, 0, () => {
    col(0, 0, 0, 223, 4000 - floor, coal, M.Rock, 0.54, 10);
    for (const y of [0, 270, 696]) {
      col(0, y - 54, 0, 280, 54, stone, M.Rock, 1.3, 12);
      col(0, y - 28, 0, 341, 9, brass, M.Gold, 1, 12);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12;
      local(0, 0, 0, a, () => {
        const r = rand() * 32 + 23,
          h = 110 + rand() * 380;
        steeple(0, 0, 282, r, h, ash, i % 3);
        steeple(0, 269, 228, r * 0.84, 312 + rand() * 272, bronze);
        steeple(0, 696, 250, 51, 491 + rand() * 630, lapis, 2);
        steeple(0, -48, 190, 43, -(130 + rand() * 610), ash, 1);
        if (i % 3 === 0) local(0, 195, 245, 0, () => cathedral(false), 0, 0, 3.2);
        for (const y of [60, 384, 835]) {
          arch(0, y, 303, 76, 146, 11, trim, M.Rock, 6);
          col(76, y - 122, 303, 9, 268, stone, M.Rock, 1, 6);
          box(0, y - 22, 310, 145, 11, 9, 0xfcac67, M.Lamp);
        }
        rod(vec(0, -42, 314), vec(0, 1700, 416), 5, iron, M.Metal, 5);
      });
    }
    col(0, -662, 0, 5, 630, iron, M.Metal);
    col(0, -750, 0, 21, 95, 0xffcb70, M.Lamp, 1.4);
    col(0, -939, 0, 0.4, 189, brass, M.Gold, 1.8);
  });
}

// A line of Gothic bridges, pierced walkways and colonnades between suspension points.
function aqueduct(x: number, y: number, z: number, angle: number, length: number, n: number) {
  local(x, y, z, angle, () => {
    const r = length / (n * 2);
    box(0, 0, 0, length, 32, 62, ash, M.Arcade);
    for (let i = 0; i < n; i++) {
      const u = (2 * i + 1 - n) * r;
      arch(u, -r * 0.91, 0, r, r * 0.89, 16, stone, M.Rock, 7);
      box(u - r, -r * 0.81, 0, 26, r * 1.6, 43, ash);
      if (i % 2 === 0) steeple(u - r, 8, 0, 26, 102 + rand() * 172, bronze);
      for (const s of sides) box(u - r, 12, 32 * s, 12, 21, 8, 0xf5b87f, M.Lamp);
    }
  });
}

function crossing(i: number, j: number) {
  const ring = Math.max(abs(i), abs(j));
  const x = bay * i,
    z = bay * j;
  local(x, spring, z, 0, () => {
    shell(half, rise, half, true);
    for (const s of sides) {
      local(0, 0, 0, (s * PI) / 4, () => arch(0, 0, 0, half * Math.SQRT2, rise, 46, trim, M.Rock, 12));
      local(0, 0, 0, s === 1 ? 0 : PI / 2, () => {
        arch(0, 0, -half, half, rise, 72, stone, M.Rock, 12);
        arch(0, 0, -half, half - 120, rise - 105, 19, brass, M.Gold, 12);
        box(0, rise - 6, 0, bay, 45, 46, trim);
      });
    }
    if (ring > 1) return;
    for (let t = 0; t < 8; t++) {
      const angle = (t * tau) / 8;
      local(0, 0, 0, angle, () => {
        const dist = t % 2 ? 1910 : 1950;
        const h = t % 2 ? 1016 : 1365;
        local(
          0,
          h,
          dist,
          0,
          () => {
            panel(0, 0, 0, 1040, 1040, 0xffffff, t % 2 ? M.Eclipse : M.Tesserae);
            for (const r of [506, 539]) hoop(0, 0, 0, r, 18, brass, M.Gold, r, 42);
            for (let k = 0; k < 12; k++) {
              const a = (k * tau) / 12;
              hoop(585 * cos(a), 585 * sin(a), 0, 51, 8, trim, M.Rock, 51, 10);
            }
          },
          PI / 2 - (t % 2 ? 0.42 : 0),
        );
        rod(vec(0, rise - 45, 80), vec(0, h - 50, dist - 440), 18, brass, M.Gold, 6);
      });
    }
  });
  const a = x - half,
    b = z - half;
  col(a, -2580, b, 312, spring + 2580, coal, M.Rock, 0.8, 10);
  for (let k = 0; k < 8; k++) {
    const u = a + cos((k * tau) / 8) * 309,
      v = b + sin((k * tau) / 8) * 309;
    steeple(u, -1800, v, 87, 4800, ash, 2);
  }
  if (ring > 1) return;
  for (const height of [-680, 640, 1270]) {
    col(a, height, b, 461, 100, ash, M.Arcade, 0.87, 12);
    for (let d = 0; d < 6; d++) {
      const t = (d * tau) / 6;
      local(a, height + 240, b, t, () => local(0, 0, 386, 0, () => cathedral(false), 0, 0, 3.1));
    }
  }
  aqueduct(x, 1320, b, 0, bay, 10);
  aqueduct(a, 1710, z, PI / 2, bay, 12);
  for (const s of sides) {
    const u = x + s * 1750;
    aerie(u, z - 1100, 1);
    aerie(u, z + 1410, 2);
    aqueduct(u, 1910, z + 155, PI / 2, 2510, 6);
    aqueduct(x + s * 2375, 2220, z - 1100, 0, 1250, 4);
  }
}

function block(x: number, z: number, r: number, h: number, rich: boolean) {
  const style = Math.floor(rand() * 3);
  const c = [ash, lapis, bronze][style];
  const base = h - 6 * r;
  col(x, -2550, z, r * 0.96, base + 2550, coal, M.Arcade, 0.86, 6);
  steeple(x, base - 2, z, r, 6 * r, c, style);
  const n = rich ? 6 : 3;
  for (let i = 0; i < n; i++) {
    const a = (tau * i) / n,
      w = r * (0.16 + rand() * 0.23);
    const u = x + cos(a) * r,
      v = z + sin(a) * r;
    steeple(u, base - 172, v, w, 172 + r * (rand() * 4.6 + 0.5), i % 2 ? c : ash);
    if (rich) {
      col(u, -2350, v, w * 0.82, base + 2180, coal, M.Arcade, 1, 5);
      local(x, base - 215, z, a, () => arch(0, 0, r * 0.87, r * 0.49, 223, 6, stone, M.Rock, 5));
    }
  }
  if (rich) {
    const angle = atan2(-x, -z);
    local(x, base, z, angle, () => {
      local(0, -r * 0.48, r, 0, () => cathedral(false), 0, 0, r * 0.034);
      for (const d of sides) box(d * r * 0.79, -273, r * 0.65, r * 0.11, 393, r * 0.13, stone, M.Arcade);
    });
  }
}
// Paired west fronts. Even the distant cathedrals have a nave over the lower
// city, side chapels, a clerestory, and individual illuminated windows.
function basilica(x: number, z: number, y: number, scale: number) {
  local(
    x,
    y,
    z,
    atan2(-x, -z),
    () => {
      cathedral(true);
      for (const d of sides) {
        for (const h of [-18, -29, -40]) {
          arch(10 * d, h, 3.8, 8, 7.44, 0.58, trim, M.Rock, 6);
          for (let i = 0; i < 5; i++) {
            const u = d * (4 + 3 * i);
            box(u, h + 1.4, 2.4, 1.1, 5.44, 0.7, i % 3 ? 0xdead70 : 0x9ec9fe, M.Lamp);
          }
        }
        for (let j = 0; j < 4; j++) {
          steeple(d * (23 + 4 * j), -85, -8 - j * 9, 3.5, 141 - j * 12, lapis);
          arch(d * (20 + j * 3), -5 - j * 7, -j * 8, 9, 16, 1, trim, M.Rock, 8);
        }
      }
      col(0, -242, -9, 24, 189, coal, M.Arcade, 1.21, 8);
    },
    0,
    0,
    scale,
  );
}
function avenues() {
  // Four clear sight lines over the roofs. Reserve the entire 20 km road lattice.
  for (let i = -16; i <= 16; i++) {
    section();
    for (let j = -16; j <= 16; j++) {
      const d = Math.hypot(i, j);
      if (d < 1 || d > 16.5) continue;
      const x = i * 930 + rand() * 520 - 260,
        z = j * 930 + rand() * 520 - 260;
      const r = 72 + rand() * 129,
        h = rand() ** 2 * 1530 + 130;
      const clearance = (q: number) => abs(q - pitch * Math.round(q / pitch));
      if (Math.min(clearance(x), clearance(z)) < r * 1.98 + 65) continue;
      block(x, z, r, h, d < 3.6);
      for (let k = 0; k < 8; k++) {
        const u = x + (rand() - 0.5) * 760,
          v = z + (rand() - 0.5) * 760;
        if (Math.min(clearance(u), clearance(v)) < 168) continue;
        const w = rand() * 51 + 19;
        const tip = rand() * 937 - 249;
        col(u, -1490, v, w * 0.96, tip + 1490 - 6 * w, coal, M.Arcade, 1, 6);
        steeple(u, tip - 6 * w, v, w, 6 * w, lapis, k % 3);
      }
    }
  }
  for (const s of sides) {
    for (const [x, z, r, h] of [
      [217, -440, 53, 366],
      [509, -212, 49, 260],
      [370, 440, 59, 311],
      [121, 516, 31, 171],
    ]) {
      block(x * s, z, r, h, true);
    }
    for (let i = 0; i < 19; i++) {
      const x = s * (112 + rand() * 496),
        z = -301 - rand() * 1514;
      steeple(x, -290, z, 7 + rand() * 24, rand() * 315 + 139, ash, i % 3);
    }
    // A lower city crosses the fissure below the player's bridge.
    for (let i = 0; i < 6; i++) aqueduct(0, -81 - i * 131, s * (138 + 230 * i), 0, 1620 + i * 320, 10);
  }
  for (const s of sides) {
    basilica(s * 941, -1160, s === 1 ? 196 : 415, 13);
    basilica(s * 738, 924, 98, 9.3);
    basilica(s * 8960, -1125, 186, 15);
    basilica(s * 1098, 8880, 123, 14);
  }
  basilica(11000, 960, 131, 12);
  for (let sector = 0; sector < 20; sector++) {
    section();
    for (let k = 0; k < 158; k++) {
      const angle = (tau * (sector + rand())) / 20,
        dist = 13700 + 51600 * rand();
      const x = dist * cos(angle),
        z = dist * sin(angle);
      if (abs(x) < 11100 && abs(z) < 11100) continue;
      if (Math.min(abs(x), abs(z)) < 900) continue;
      const r = 94 + rand() * 280;
      block(x, z, r, 80 + rand() ** 1.5 * 2600, false);
    }
  }
}
export function enclosure() {
  section();
  earth();
  for (let i = -5; i <= 5; i++) {
    section();
    for (let j = -5; j <= 5; j++) crossing(i, j);
  }
  avenues();
  section();
  box(0, -2510, 0, 67000, 20, 67000, 0x15151c);
  section();
}
