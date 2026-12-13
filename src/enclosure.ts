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
  hypot,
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
import { rose, sides } from './gothic';

const bay = 112,
  half = 92,
  spring = 94,
  rise = 109;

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
  col(0, 0, 0, 0.22, 166, iron, M.Metal);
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
  for (const h of [25, 75, 89, 93]) {
    col(x, h, z, 13, 2.4, stone, M.Rock, 1.09);
    col(x, h + 2.42, z, 14, 0.62, brass, M.Gold);
  }
  if (!near) return;
  for (let j = 0; j < 12; j++) {
    const a = (tau * j) / 12;
    col(x + 10 * cos(a), -96, z + 10 * sin(a), 1.81, 188, stone, M.Rock, 1, 7);
    col(x + 11 * cos(a), 31, z + 11 * sin(a), 1.87, 8, trim, M.Rock, 0.17, 6);
  }
}
// Every upper bay rests on another two-storey arcade in the side aisles.
function farAisle(s: number, z: number) {
  const center = half * 2 * s;
  local(center, spring, z + bay * 0.5, 0, () => shell(half, bay * 0.5, rise, false));
  arch(center, spring, z, half, rise, 3.8, coal, M.Rock, 12);
  col(s * half * 3, -150, z, 14, 244, coal, M.Rock, 1, 8);
  box(s * half * 3, 26, z + 56, 7, 359, bay, coal);
  for (const a of [132, 202]) {
    const x = s * a;
    col(x, -144, z, 6, 204, stone, M.Rock, 1, 8);
    col(x, 57, z, 7, 44, coal, M.Slate, 0, 8);
    for (const y of [16, 54]) {
      box(x, y, z + 56, 9, 3, 112, coal);
      for (const d of [14, 42, 70, 98]) {
        local(x, y - 25, z + d, PI / 2, () => arch(0, 0, 0, 14, 24, 1.3, trim, M.Rock, 7));
        col(x, -144, z + d - 14, 2, 144 + y, coal, M.Rock, 1, 6);
      }
    }
  }
  for (let i = 0; i < 8; i++) {
    const u = (i + 0.5) * 14;
    if (abs(z) < 350) needle((110 + rand() * 141) * s, z + u, 3 + rand() * 7, rand() * 63 - 21, 24 + rand() * 63);
    local(269 * s, 0, z + u, PI / 2, () => {
      panel(0, 48, 0, 9, 90, 0x646e99, M.Moon);
      arch(0, 93, 0, 5, 11, 1, trim, M.Rock, 6);
    });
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

function aisle(z: number, near: boolean) {
  for (const s of sides) {
    const x = s * half;
    buttress(x, z, near);
    local(x, spring, z + bay / 2, PI / 2, () => {
      infill(0, 0, 0, bay / 2, rise, 5.6, coal);
      arch(0, 0, 0, bay / 2, rise, 4.6, stone, M.Rock, 16);
      if (!near) return;
      for (let j = -3; j <= 3; j++) {
        const h = 78 - abs(j) * 11,
          u = j * 13;
        panel(u, h * 0.5 - 13, -s * 4, 9.78, h, 0x898aaa, M.Moon);
        arch(u, h - 13, -s * 4, 5.3, 9, 0.88, trim);
        col(u - 5.5, -15, -s * 4, 0.84, h + 3, stone);
        for (let l = 0; l < 4; l++) box(u, l * h * 0.25 - 13, -s * 4, 10, 0.64, 1, coal);
      }
      for (const h of [-18, -14, 58]) {
        box(0, h, 0, bay, 3, 14, stone);
        box(0, h + 1.6, 0, bay, 0.48, 15, brass, M.Gold);
      }
      for (const sign of sides) arch(sign * 28, -46, 0, 28, 30, 2.17, trim);
      col(0, -232, 0, 4.52, 186, coal, M.Rock, 0.84, 10);
      for (const v of [-105, -72, -51, -47]) {
        col(0, v, 0, 5.63, 2.4, stone, M.Rock, 1.14, 10);
        col(0, v + 2.4, 0, 6.53, 0.61, brass, M.Gold);
      }
      for (const d of sides) {
        col(3.62 * d, -177, -s * 2.7, 1.32, 131, trim, M.Rock, 1, 7);
        arch(d * 28, -46, -s * 1.1, 25.44, 26.88, 1.03, trim);
      }
    });
  }
  arch(0, spring, z, half, rise, 4.02, stone, M.Rock, 18);
  local(0, spring, z + bay * 0.5, 0, () => {
    shell(half, bay * 0.5, rise, true);
    for (const s of sides) {
      local(0, -1.44, 0, s * atan2(bay * 0.5, half), () =>
        arch(0, 0, 0, hypot(half, bay * 0.5), rise, 2.64, trim, M.Rock, 19),
      );
      if (near) {
        local(0, -0.8, 0, s * 0.27, () => arch(0, 0, 0, 95.52, rise, 1.26, brass, M.Gold, 16));
        local(0, -0.8, 0, s * 0.95, () => arch(0, 0, 0, 68.83, rise, 1.26, brass, M.Gold, 16));
        // The tips of adjacent ribs share a pendant at the transverse arch.
        local(s * 40, 0, -bay * 0.5, 0, pendant);
        rod(vec(s * 40, -1, -56), vec(s * 70, 54, -56), 0.27, brass, M.Gold);
        rod(vec(s * 40, -1, -56), vec(s * 12, 102, -56), 0.27, brass, M.Gold);
      }
    }
    col(0, rise - 6, 0, 5.3, 6, brass, M.Gold, 1.54);
    if (near) {
      local(0, rise - 6, 0, 0, () => hoop(0, 0, 0, 14.4, 1.2, brass, M.Gold), PI / 2);
      for (const s of sides) {
        local(43 * s, -24, 0, 0, pendant);
        for (const d of sides) rod(vec(half * s, -14, 56 * d), vec(43 * s, -6, 0), 0.21, iron, M.Metal);
      }
    }
  });
  // Bridges cross at different heights and vanish into the side aisles.
  if (abs(z) > 110) transept(z, z === -112 ? -9 : z < 0 ? ((-z / 112) % 3) * 16 - 14 : 4, near);
}

export function enclosure() {
  section();
  // Twenty-two bays, 2.46 km along the central axis.
  for (let i = -11; i < 11; i++) {
    const z = i * bay;
    aisle(z, abs(i) <= 3);
    for (const s of sides)
      for (let j = 0; j < 16; j++) {
        const v = z + rand() * bay;
        if (abs(v) < 149) continue;
        needle(s * (19 + rand() * 68), v, 2 + rand() * 5, rand() * 47 - 20, 14 + rand() * 54);
      }
    if (i % 3 === 0) section();
  }
  for (const s of sides) {
    for (let i = -5; i < 5; i++) {
      farAisle(s, i * bay);
      if (i === -1) section();
    }
    // A bronze astronomical rose suspended between two distant towers.
    local(0, 77, s * 512, s < 0 ? 0 : PI, () => {
      rose(0, 0, 0, 34, false);
      for (const d of sides) {
        needle(d * 43, 0, 6, 30, 43);
        arch(d * 23, -72, 0, 22, 37, 2.3, trim);
        rod(vec(32 * d, 11, 0), vec(68 * d, 75, 0), 0.74, iron, M.Metal);
      }
      hoop(0, 0, 0, 38, 1.1, brass, M.Gold);
    });
    // Lanterns hang far beyond the reachable towers.
    for (let i = -2; i <= 2; i++) local(s * 67, 42, bay * (i + 0.22), 0, pendant);
  }
  box(0, 218, 0, 740, 14, 2700, coal);
  box(0, -154, 0, 740, 9, 2700, coal);
  section();
}
