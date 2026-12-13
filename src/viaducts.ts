import * as T from 'three';
import {
  M,
  PI,
  arch,
  assemble,
  box,
  brass,
  coal,
  col,
  fires,
  panel,
  patterned,
  local,
  section,
  steeple,
  stone,
  trim,
} from './mason';
import { cross, pinnacle, sides, torch, chandelier, lancet, vault } from './gothic';
import { apron, landings, spans, type Span } from './pilgrimage';
import { lodgingPair } from './lodgings';

function center({ a, b, north, length, slope }: Span) {
  const u = apron(a) + length * 0.5;
  return {
    x: a.x + (north ? 0 : u),
    y: (a.y + b.y) * 0.5,
    z: a.z + (north ? u : 0),
    angle: north ? -PI / 2 : 0,
    tilt: Math.atan(slope),
    width: length * Math.hypot(1, slope),
  };
}
export function causeways() {
  section();
  for (const [i, s] of spans.entries()) {
    if (i % 120 === 0) section();
    const { x, y, z, angle, tilt, width: w } = center(s);
    local(
      x,
      y,
      z,
      angle,
      () => {
        box(0, -1.06, 0, w, 2.12, 6.42, stone, M.Paving);
        for (const d of sides) {
          box(0, 1.04, d * 3.07, w, 0.19, 0.32, trim);
          box(0, 0.15, d * 3.07, w, 0.29, 0.38, coal);
          box(0, -1.67, d * 3.22, w, 0.4, 0.4, trim);
        }
      },
      0,
      tilt,
    );
  }
  for (const [i, p] of landings.entries()) {
    if (!apron(p)) continue;
    if (i % 120 === 0) section();
    local(p.x, p.y, p.z, p.house >= 0 && p.north ? -PI / 2 : 0, () => {
      const house = p.house >= 0;
      box(0, -1.33, 0, 20, 2.66, house ? 6.31 : 20, stone, M.Paving);
      col(0, -1910, 0, 6.3, 1907.8, coal, M.Arcade, 1.41, 8);
      col(0, -21, 0, 7, 18.77, stone, M.Rock, 1.64, 8);
      if (house) {
        for (const d of sides) {
          box(0, -1.44, d * 7.31, 13, 2.6, 8.52, coal);
          steeple(0, 8.2, d * 7.51, 7.85, 13 + (p.variant % 21), coal, 1);
          box(0, 7.96, d * 7.32, 12.58, 2.69, 9.12, coal, M.Arcade);
          for (const k of sides) {
            box(8 * k, 0.55, d * 3.05, 4, 1.1, 0.38, trim);
            steeple(k * 5.96, 0, d * 11.11, 1.18, 13 + (p.variant % 16), stone);
          }
        }
      } else {
        for (let k = 0; k < 4; k++)
          local(0, 0, 0, (-k * PI) / 2, () => {
            const flag = [1, 4, 2, 8][k];
            const open = p.doors & flag;
            for (const d of sides) box(9.84, 0.58, d * (open ? 6.54 : 5), 0.38, 1.16, open ? 6.9 : 10, trim);
            steeple(9.76, 0, 9.76, 0.81, 12 + 5 * (p.variant % 5), trim);
          });
      }
    });
  }
  section();
}

// Local detail is shared across hundreds of kilometres of roads. Mesh buffers are
// created once per pattern, then moved between active landings as the player travels.
function lace(w: number, id: number) {
  const n = Math.max(2, Math.round(w / 14)),
    step = w / n;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) * step - w / 2;
    local(u, 0, 0, PI / 2, () => {
      for (const d of sides) {
        col(d * 3.08, 0.04, 0, 0.26, 1.52, stone, M.Rock, 1, 6);
        for (let j = -5; j <= 5; j++) {
          if (!j) continue;
          const z = (j * step) / 11;
          col(d * 3.08, 0.21, z, 0.073, 0.82, trim, M.Rock, 0.94, 5);
          box(2.44 * d, 0.012, z, 0.071, 0.032, step / 11, brass, M.Gold);
        }
        if (i % 3 === 0) torch(d * 3.08, 1.54, 0, 1.18);
        else pinnacle(d * 3.08, 1.54, 0, 0.26, 1.6);
      }
      if (i % 3 === 1 || id === 1) {
        const h = id === 2 ? 14 : 7.3;
        for (const d of sides) {
          col(d * 3.06, 0, 0, 0.3, h, stone, M.Rock, 0.8, 8);
          col(d * 3.06, h - 0.15, 0, 0.41, 0.42, trim);
          pinnacle(d * 3.06, h + 0.27, 0, 0.48, 4.6);
          col(d * 3.06, 1.2, 0, 0.34, 0.12, brass, M.Gold);
        }
        arch(0, h, 0, 3.06, 5.1, 0.29, trim);
        arch(0, h, 0, 2.83, 4.87, 0.071, brass, M.Gold);
        cross(0, h + 5.33, 0, 1.61);
        if (id === 1) box(0, h + 0.5, 0, 0.21, 4.42, 0.19, brass, M.Gold);
      }
    });
  }
  const r = w * 0.25;
  for (const s of sides) {
    for (const d of sides) arch(s * r, -r * 0.78 - 2.1, d * 2.37, r, r * 0.79, 1.3, trim, M.Rock, 12);
    col(0, -171, 2.32 * s, 2.24, 169, stone, M.Arcade, 0.8, 7);
  }
}
function court(style: number) {
  for (let i = 0; i < 4; i++)
    local(0, 0, 0, (i * PI) / 2, () => {
      for (const s of sides) torch(9.83, 1.17, 3.51 * s, 1.56);
      arch(0, 9.82, 9.1, 9.1, 10.2, 0.46, stone);
      col(9.1, 0.02, 9.1, 0.43, 10.1, trim);
      arch(0, 9.82, 9.11, 8.63, 9.75, 0.15, brass, M.Gold);
    });
  if (style === 0) {
    local(0, 10, 0, 0, () => vault(9.14, 9.14, 10.36, true));
    chandelier(12, 2.52, 20, 20);
  }
  if (style === 1) {
    for (let i = 0; i < 4; i++)
      local(0, 0, 0, (i * PI) / 2, () => {
        for (const d of sides) {
          lancet(6.51 * d, 0.75, 9.6, 4.87, 9.36, 0xffffff, true, false, M.Cantor + i);
        }
      });
  }
  local(0, 0.023, 0, 0, () => panel(0, 0, 0, 13, 13, trim, style === 0 ? M.Eclipse : M.Seal), -PI / 2);
}
export function streaming(scene: T.Scene, material: T.Material) {
  const templates = new Map<string, T.Group>(),
    pools = new Map<string, T.Group[]>();
  function place(id: string, build: () => void, x: number, y: number, z: number, angle = 0, tilt = 0) {
    let sample = templates.get(id);
    if (!sample) {
      const offset = fires.length;
      patterned(id, build);
      fires.length = offset;
      sample = new T.Group();
      assemble(sample, material);
      templates.set(id, sample);
      pools.set(id, []);
    }
    const pool = pools.get(id)!;
    let group = pool.find((g) => !g.visible);
    if (!group) {
      group = pool.length ? sample.clone() : sample;
      pool.push(group);
      scene.add(group);
    }
    group.position.set(x, y, z);
    group.rotation.set(0, angle, tilt, 'YXZ');
    group.visible = true;
    return group;
  }
  let lastX = Infinity,
    lastZ = Infinity;
  return (eye: T.Vector3) => {
    if (Math.hypot(eye.x - lastX, eye.z - lastZ) < 12) return;
    lastX = eye.x;
    lastZ = eye.z;
    for (const pool of pools.values()) for (const g of pool) g.visible = false;
    for (const p of landings) {
      if (!apron(p) || Math.hypot(p.x - eye.x, p.z - eye.z) > 185) continue;
      if (p.house < 0) {
        const style = p.variant % 3;
        place('court' + style, () => court(style), p.x, p.y, p.z);
      } else place('house' + p.house, () => lodgingPair(p.house), p.x, p.y, p.z, p.north ? -PI / 2 : 0);
    }
    for (const s of spans) {
      if (Math.abs(s.a.x - eye.x) > 563 || Math.abs(s.a.z - eye.z) > 563) continue;
      const { x, y, z, angle, tilt, width } = center(s);
      if (Math.hypot(x - eye.x, z - eye.z) > 314) continue;
      const id = s.a.variant % 3;
      const group = place('span' + s.length + ':' + id, () => lace(s.length, id), x, y, z, angle, tilt);
      group.scale.x = width / s.length;
    }
  };
}
