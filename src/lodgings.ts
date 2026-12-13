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
  infill,
  iron,
  local,
  oak,
  orb,
  panel,
  rand,
  rod,
  rubble,
  sin,
  stone,
  tau,
  trim,
  vec,
} from './mason';
import { banner, candle, chandelier, cross, lancet, portal, prayer, sides, vault } from './gothic';
import { bottle, manuscript, scroll, shelf } from './chapels';
import { suite } from './pilgrimage';

function candelabrum(n: number) {
  col(0, 0, 0, 0.24, 0.14, brass, M.Gold, 0.42);
  col(0, 0.14, 0, 0.044, 0.76, brass, M.Gold);
  for (const y of [0.22, 0.42, 0.71]) orb(0, y, 0, 0.08, brass, M.Gold, 0.12);
  for (let i = 0; i < n; i++)
    local(0, 0, 0, (i * tau) / n, () => {
      rod(vec(0, 0.32, 0), vec(0.29, 0.54, 0), 0.021, brass, M.Gold);
      col(0.29, 0.54, 0, 0.025, 0.17, brass, M.Gold);
      col(0.29, 0.68, 0, 0.048, 0.067, brass, M.Gold, 2.1);
      candle(0.29, 0.75, 0, 0.14 + rand() * 0.36);
    });
  candle(0, 0.9, 0, 0.48);
}
function icon(w: number, h: number, m: M) {
  box(0, 0, -0.055, w + 0.22, h + 0.22, 0.115, oak, M.Wood);
  panel(0, 0, 0.012, w, h, 0xffffff, m);
  for (const d of sides) {
    box(0, d * (h * 0.5 + 0.039), 0.04, w + 0.16, 0.062, 0.083, brass, M.Gold);
    box(d * (w * 0.5 + 0.039), 0, 0.04, 0.062, h, 0.083, brass, M.Gold);
    for (const k of sides) orb(d * (w * 0.5 + 0.039), k * (h * 0.5 + 0.039), 0.08, 0.063, brass, M.Gold);
  }
  arch(0, h / 2 + 0.11, 0, w / 2 + 0.12, 0.51, 0.047, trim, M.Rock, 7);
}
function hearth(hot: boolean) {
  box(0, 1.08, -0.14, 3.16, 2.16, 0.41, coal);
  box(0, 0.075, 0.29, 3.36, 0.15, 1.14, trim);
  box(0, 1.05, 0.072, 2.1, 1.8, 0.07, 0x151219);
  for (const s of sides) {
    col(1.22 * s, 0.1, 0.54, 0.24, 1.86, stone, M.Rock, 0.84, 8);
    box(s * 1.21, 0.95, 0.25, 0.43, 1.9, 0.55, stone);
    candle(s * 1.34, 2.14, 0.42, 0.19 + rand() * 0.34);
  }
  arch(0, 1.21, 0.6, 1.19, 0.66, 0.16, trim);
  box(0, 2.03, 0.22, 3.32, 0.22, 1.12, trim);
  for (let i = 0; i < 6; i++)
    local(0, 0.25 + i * 0.06, 0.26 + rand() * 0.28, rand() * 0.67 - 0.3, () => {
      rod(vec(-0.8, 0, 0), vec(0.8, 0, 0), 0.093, 0x331e18, M.Wood, 7);
    });
  for (let i = 0; i < 42; i++) {
    const x = (rand() - 0.5) * 1.76;
    rubble(x, 0.18 + rand() * 0.22, 0.19 + rand() * 0.48, 0.163, hot ? 0xfe470c : coal, hot ? M.Ember : M.Rock);
    if (hot && i % 3 === 0)
      orb(x, 0.47 + rand() * 0.12, 0.33 + rand() * 0.26, 0.113, 0xff8821, M.Fire, 0.17 + rand() * 0.32);
  }
  for (let j = -4; j <= 4; j++) col(j * 0.2, 0.11, 0.73, 0.02, 0.51, iron, M.Metal);
  box(0, 0.51, 0.73, 1.7, 0.037, 0.04, iron, M.Metal);
  local(0, 2.91, 0.094, 0, () => icon(1.75, 1.32, M.Painting));
}
function bed(type: number) {
  const dye = [0x721d29, 0x224956, 0x684f37, 0x39293e][type];
  for (const d of sides) {
    for (const k of sides) {
      col(0.724 * d, 0, k * 1.29, 0.072, 1.18 - k * 0.36, oak, M.Wood, 0.8, 8);
      orb(0.724 * d, 1.22 - k * 0.36, k * 1.29, 0.084, brass, M.Gold);
    }
    box(0.735 * d, 0.42, 0, 0.12, 0.27, 2.53, oak, M.Wood);
  }
  box(0, 0.93, -1.29, 1.42, 0.97, 0.12, oak, M.Wood);
  for (let j = -2; j <= 2; j++) arch(j * 0.27, 0.98, -1.22, 0.13, 0.3, 0.027, brass, M.Gold, 6);
  box(0, 0.72, 1.28, 1.44, 0.22, 0.11, oak, M.Wood);
  box(0, 0.596, 0, 1.37, 0.31, 2.55, 0xdac6a6, M.Cloth);
  local(0.064, 0.8, -0.89 + type * 0.19, type * 0.19, () => orb(0, 0, 0, 0.545, 0xf2e5c7, M.Cloth, 0.138, 0.34));
  local(0, 0.817, 0.29 + type * 0.108, 0.063 * type, () => {
    box(0, 0, 0, 1.51, 0.112, 1.647 - type * 0.16, dye, M.Cloth);
    for (const d of sides) {
      box(d * 0.758, -0.148, 0, 0.045, 0.36, 1.631 - type * 0.16, dye, M.Cloth);
      box(0, 0.063, d * (0.7 - type * 0.08), 1.52, 0.012, 0.05, brass, M.Gold);
    }
    for (let i = 0; i < 7; i++)
      orb(-0.61 + i * 0.2, 0.042, 0.04, 0.114, dye, M.Cloth, 0.037 + rand() * 0.05, 0.66 - type * 0.074);
  });
}
function cell(type: number) {
  local(-4.83, 0, -9.41, 0, () => bed(type));
  local(-4.87, 0, -7.21, 0, () => {
    box(0, 0.447, 0, 1.09, 0.874, 0.86, oak, M.Wood);
    box(0, 0.928, 0, 1.2, 0.1, 0.93, oak, M.Wood);
    for (let i = 0; i < 3; i++) {
      const dz = type === 2 && i === 1 ? 0.26 : 0;
      box(0, 0.19 + i * 0.25, 0.45 + dz, 0.99, 0.206, 0.066 + dz * 2, 0x974f32, M.Wood);
      orb(0, 0.19 + i * 0.25, 0.51 + dz * 2, 0.056, brass, M.Gold);
    }
    local(0.19, 0.984, 0, 0, () => candelabrum(3), 0, 0, 0.72);
    bottle(-0.3, 0.99, 0.09, 0.087);
  });
  local(5.43, 0, -8.79, -PI / 2, () => shelf(3.62, 2.94));
  local(2.98, 0, -10.71, 0, () => {
    box(0, 0.925, 0, 1.94, 0.104, 0.904, oak, M.Wood);
    for (const s of sides) for (const d of sides) col(0.84 * s, 0, d * 0.37, 0.058, 0.9, oak, M.Wood);
    local(0, 0.982, 0, 0.18, () => manuscript(M.Litany + type), 0, 0, 0.83);
    bottle(0.752, 0.978, -0.1, 0.075);
    candle(-0.76, 0.98, -0.21, 0.37);
  });
  local(-5.77, 2.61, -8.8, PI / 2, () => icon(2.61, 1.82, type % 2 ? M.Triptych : M.Painting));
  for (let i = 0; i < type * 9; i++) {
    const x = rand() * 4 + 1.09,
      z = -7.65 + rand() * 3.6;
    local(x, 0.016 + i * 0.0007, z, rand() * tau, () => {
      if (i % 4 === 0) local(0, 0.072, 0, 0, scroll);
      else if (i % 3 === 0) box(0, 0.033, 0, 0.31, 0.069, 0.48, 0x573321, M.Wood);
      else local(0, 0, 0, 0, () => panel(0, 0, 0, 0.44, 0.302, trim, i % 2 ? M.Music : M.Page), -PI / 2);
    });
  }
  if (type === 1 || type === 3) {
    local(5.43, 0, -5.43, -PI / 2, () => shelf(2.55, 3.8));
    local(-4.81, 0, -9.41, 0, () => {
      for (const d of sides) {
        col(0.74 * d, 0.37, 1.28, 0.053, 2.51, oak, M.Wood);
        box(0.74 * d, 2.84, 0, 0.079, 0.13, 2.68, oak, M.Wood);
        box(0.66 * d, 1.76, -0.81, 0.12, 2.26, 0.98, 0x561735, M.Cloth);
      }
      box(0, 2.99, 0, 1.72, 0.23, 2.76, 0x681b26, M.Cloth);
    });
  }
  if (type === 3) {
    for (let i = 0; i < 30; i++) rubble(-4.76 + rand() * 2, 0.067, -5.71 + rand(), 0.14, coal);
    local(
      -2.51,
      0.33,
      -6.54,
      0.81,
      () => {
        box(0, 0, 0, 0.73, 0.08, 0.56, oak, M.Wood);
        for (const s of sides)
          for (const d of sides) box(s * 0.31, -0.23, d * 0.21, 0.062, 0.46, 0.062, oak, M.Wood);
      },
      PI / 2,
    );
  }
}

function crystal(h: number, c: number) {
  col(0, 0, 0, h * 0.167, h * 0.72, c, M.Prism, 0.74, 5);
  col(0, h * 0.72, 0, h * 0.124, h * 0.28, c, M.Prism, 0.02, 5);
  col(0, -h * 0.23, 0, 0.005, h * 0.23, c, M.Prism, 32, 5);
}
// Invented votive artefacts. A reliquary in the silhouette of a ceremonial long arm.
function exVoto(variant: number) {
  const gilt = variant ? brass : 0x9ba6bd;
  local(
    0,
    0,
    0,
    0,
    () => {
      box(-0.97, -0.083, 0, 0.9, 0.27, 0.112, oak, M.Wood);
      box(0.28, 0.067, 0, 1.94, 0.09, 0.09, gilt, M.Gold);
      for (const d of sides) box(0.26, 0.067, d * 0.064, 1.89, 0.025, 0.031, iron, M.Metal);
      for (let i = 0; i < 9; i++) {
        const x = -0.66 + i * 0.212;
        arch(x, 0.088, 0, 0.1, 0.15, 0.019, gilt, M.Gold, 5);
        col(x, 0.084, 0, 0.028, 0.27 - i * 0.016, gilt, M.Gold, 0.14, 5);
      }
      hoop(-0.49, -0.091, 0.011, 0.178, 0.018, gilt, M.Gold, 0.102, 18);
      cross(1.266, 0.04, 0, 0.31, gilt, M.Gold);
      orb(-0.49, 0.077, 0.09, 0.125, variant ? 0xa71305 : 0x217dea, M.Prism);
      for (let i = 0; i < 5; i++) hoop(-1.32 + 0.14 * i, -0.083, 0.076, 0.059, 0.009, brass, M.Gold, 0.084, 12);
    },
    0,
    0.21,
  );
}
function rite(type: number) {
  const pigment = [0x52edff, 0xd341ff, 0xffc362, 0x61ffc3][type - 4];
  local(0, 0, -7.45, 0, () => {
    local(
      0,
      0.018,
      0,
      0,
      () => {
        panel(0, 0, 0, 6.42, 6.42, trim, type === 5 ? M.Eclipse : M.Seal);
        for (const r of [2.78, 3.29]) hoop(0, 0, 0.023, r, 0.029, brass, M.Gold, r, 60);
      },
      -PI / 2,
    );
    col(0, 0.02, 0, 1.04, 0.28, coal, M.Rock, 0.82, 8);
    col(0, 0.3, 0, 0.8, 0.67, stone, M.Rock, 0.56, 8);
    col(0, 0.94, 0, 0.96, 0.13, brass, M.Gold, 1.12, 10);
    if (type === 5) local(0, 1.075, 0, 0, () => manuscript(M.Litany + 5));
    else local(0, 1.92, 0, 0, () => crystal(type === 6 ? 1.64 : 1.04, pigment));
    for (let j = 0; j < 12; j++) {
      const a = (j * tau) / 12;
      const x = cos(a),
        z = sin(a);
      candle(x * 2.7, 0.051, z * 2.7, 0.135 + rand() * 0.36);
      if (type === 5) {
        local(x * 1.12, 2 + sin(a * 2) * 0.7, z * 1.12, -a, () => scroll(), a);
      } else if (type === 7) {
        col(x * 1.19, 1.73, z * 1.19, 0.012, 6.7, brass, M.Gold);
        orb(x * 1.19, 1.64, z * 1.19, 0.12, pigment, M.Prism, 0.25);
      } else if (j % 2 === 0) local(x * 0.75, 1.14, z * 0.75, 0, () => crystal(0.43, pigment), z * 0.49, -x * 0.49);
    }
    for (const d of sides) local(0, 2.19, 0, 0, () => hoop(0, 0, 0, 1.32, 0.029, brass, M.Gold), 0.5, d * 0.74);
  });
  if (type === 5 || type === 7) {
    for (const d of sides) {
      for (const k of [-1, 0, 1]) {
        const z = k * 1.78 - 7.5;
        local(d * 4.91, 0, z, PI / 2, () => {
          arch(0, 3.37, 0, 0.89, 2.64, 0.09, trim);
          for (const j of sides) col(0.89 * j, 0, 0, 0.129, 3.51, stone, M.Rock, 0.77, 7);
        });
      }
    }
  }
  for (const d of sides) {
    local(d * 5.72, 2.31, -8.32, (-d * PI) / 2, () => {
      icon(3.78, 2.13, type % 2 === 0 ? M.Triptych : M.Painting);
      if (type >= 6) {
        box(0, 0, 0.11, 3.29, 1.44, 0.18, coal);
        local(0, 0, 0.31, 0, () => exVoto(d > 0 ? 1 : 0));
      }
    });
    local(d * 5.38, 0, -8.1, 0, () => candelabrum(type + 1), 0, 0, 1.57);
    local(d * 4.83, 0, -10.42, 0, () => prayer(0, 0, 0, 6));
  }
}

function chamber(type: number) {
  const high = type >= 4;
  const h = high ? 6.55 : 4.59;
  box(0, -0.52, -7.42, 12.58, 1.04, 8.74, trim, M.Paving);
  box(0, h + 2.15, -7.3, 12.32, 0.26, 8.85, coal);
  for (const d of sides) {
    box(6.11 * d, h * 0.5 + 1, -7.32, 0.42, h + 2, 9, stone);

    for (const z of [-3.48, -11.18]) {
      col(d * 5.73, 0, z, 0.214, h, trim, M.Rock, 1, 8);
      for (const y of [0.26, h - 0.25]) col(d * 5.73, y, z, 0.281, 0.213, brass, M.Gold);
    }
    const w = 2.06;
    box(d * 4.22, h * 0.5 + 1, -11.57, 4.14, h + 2, 0.46, stone);
    box(d * 5.26, h * 0.5 + 0.7, -3.11, w, h + 1.4, 0.48, stone);
    local(3.4 * d, 0, -3.11, 0, () => portal(1.11, 2.38, 1.49, 0.46, false));
    if (high) banner(d * 4.67, 3.62, -11.29, 1.49, 4.87);
  }
  box(0, h * 0.5 + 0.7, -3.11, 4.66, h + 1.4, 0.48, stone);
  box(0, (h + 5.73) / 2, -3.11, 12.16, h - 2.03, 0.49, stone);
  box(0, 0.39, -11.57, 4.56, 0.78, 0.46, stone);
  box(0, h + 1.11, -11.57, 4.43, 2.24, 0.46, coal);
  for (let i = -1; i <= 1; i++) {
    const y = h - 0.78 - Math.abs(i) * 0.45;
    lancet(i * 1.52, 0.76, -11.54, 1.52, y, 0xffffff, true, false, M.Cantor + ((type + i + 5) % 4));
    infill(i * 1.52, y + 0.76 - 1.52 * 0.77, -11.54, 0.76, 1.52 * 0.77, 0.31);
    if (i) box(i * 1.52, h - 0.23, -11.54, 1.52, 0.48, 0.42, coal);
    if (type === 1 || type === 5) {
      for (const d of sides) col(i * 1.52 + 0.42 * d, 0.82, -11.36, 0.025, h - 0.9, brass, M.Gold);
    }
  }
  box(0, 0.77, -11.26, 4.98, 0.12, 0.58, trim);
  for (const s of sides) candle(1.91 * s, 0.83, -11.13, 0.37);
  local(0, h, -7.32, 0, () => vault(6.09, 4.31, 2.05, true));
  local(0, h + 1.69, -7.32, 0, () => panel(0, 0, 0, 3.6, 3.6, trim, M.Eclipse), PI / 2);
  local(0, 0, -7.32, 0, () => chandelier(h - 0.82, high ? 1.86 : 0.98, h + 1.85, high ? 16 : 9));
  if (high) {
    local(0, 2.69, -3.41, PI, () => icon(2.84, 2.77, M.EclipseTile));
    rite(type);
  } else {
    local(0, 0, -3.55, PI, () => hearth(type !== 3));
    cell(type);
  }
}
export function lodgingPair(id: number) {
  for (const d of sides) {
    local(0, 0, 0, d < 0 ? 0 : PI, () => chamber(suite(id, d)));
  }
  for (const x of [-6.1, 6.1])
    local(x, 0, 0, PI / 2, () => {
      arch(0, 4.4, 0, 3, 3.1, 0.29, trim);
      arch(0, 4.4, 0, 2.76, 2.81, 0.062, brass, M.Gold);
      for (const d of sides) col(3 * d, 0, 0, 0.29, 4.42, stone);
    });
}
