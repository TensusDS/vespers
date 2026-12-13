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
  panel,
  rod,
  sin,
  stone,
  tau,
  trim,
  vec,
} from './mason';
import { cross, lancet, sides } from './gothic';

export const sanctuaryZ = -1320;
const radius = 98,
  tilt = 1.13,
  center = 2910;
const enamel = 0x5d809a;

// The inner ring is a procession of gilded trefoils, forming a deep moulding in silhouette.
function tracery() {
  for (const [r, t, z, m] of [
    [98, 0.83, -0.4, M.Gold],
    [100, 1.43, 0.25, M.Rock],
    [102, 0.42, -0.8, M.Gold],
    [112.5, 1.12, -0.33, M.Gold],
    [115, 1.85, 0.04, M.Rock],
    [117.4, 0.51, -1, M.Gold],
  ]) {
    hoop(0, 0, -z, r, t, m === M.Gold ? brass : trim, m, r, 144);
  }
  for (let i = 0; i < 48; i++) {
    local(
      0,
      0,
      0,
      0,
      () => {
        hoop(0, 107.3, 1, 5.63, 0.65, brass, M.Gold, 5.64, 16);
        for (let k = 0; k < 3; k++) {
          const a = (tau * k) / 3;
          hoop(2.42 * sin(a), 107.3 + 2.42 * cos(a), 1.42, 2.52, 0.38, trim, M.Rock, 2.52, 10);
        }
        orb(0, 107.33, 1.85, 1.13, enamel, M.Metal);
        if (i % 2 === 0) {
          hoop(0, 118, 0.82, 5.41, 0.63, trim, M.Rock, 6, 16);
          arch(0, 116, 0, 8.48, 12.41, 0.85, brass, M.Gold, 8);
          orb(0, 128.61, 0, 1.31, brass, M.Gold);
          rod(vec(0, 118, -0.51), vec(0, 128, -12), 0.72, coal, M.Metal);
        }
      },
      0,
      (i * tau) / 48,
    );
  }
}

// A stepped stone drum is set into the crossing, tilted towards the two bridges.
export function earth() {
  local(
    0,
    center,
    sanctuaryZ,
    0,
    () => {
      local(
        0,
        0,
        -1,
        0,
        () => {
          col(0, 0, 0, 116.7, 7, coal, M.Rock, 0.996, 96);
          col(0, 7, 0, 114.3, 9, stone, M.Rock, 0.95, 72);
        },
        -PI / 2,
      );
      panel(0, 0, 0, radius * 2, radius * 2, 0xffffff, M.Earth);
      tracery();
      for (let i = 0; i < 16; i++) {
        const a = (i * tau) / 16;
        const x = 109 * sin(a),
          y = 109 * cos(a);
        // Suspension rods run vertically through the web above the roundel.
        local(
          x,
          y,
          -9,
          0,
          () => {
            col(0, 0, 0, 1.48, 205, iron, M.Metal, 1, 6);
            for (const d of sides)
              rod(vec(0, 0, 0), vec(42 * sin(a + d * 0.27), 90, 42 * cos(a + d * 0.27)), 0.57, brass, M.Gold);
          },
          -tilt,
        );
      }
    },
    tilt, 0, 10.8,
  );
}

function turret(x: number, z: number, r: number, h: number, rich: boolean) {
  col(x, -62, z, r, 62 + h, coal, M.Rock, 0.91, 8);
  col(x, h, z, r * 1.14, r * 4.86, 0x697189, M.Slate, 0, 8);
  for (const y of [h - 10, h - 1]) col(x, y, z, r * 1.27, 1.25, trim, M.Rock, 1, 8);
  if (!rich) return;
  for (let i = 0; i < 8; i++) {
    local(x, h, z, (tau * i) / 8 + PI / 8, () => {
      col(0, -16, r, 0.113 * r, 18, trim, M.Rock, 0.91, 5);
      col(0, 2, r, 0.18 * r, r * 1.5, coal, M.Slate, 0, 5);
      box(-r * 0.31, -5, r * 0.874, r * 0.136, 5, 0.3, i % 2 ? 0xa9d2fa : 0xff9a52, M.Light);
      rod(vec(0, 0, r * 1.17), vec(0, r * 4.8, 0), r * 0.034, trim, M.Rock, 5);
    });
  }
  cross(x, h + r * 4.86 + 1.54, z, 3.8);
}

// Shared facade for the upright cities and the ones built down from the ceiling.
// The roof is pointed towards local +Y, and the rose looks along local +Z.
export function cathedral(rich: boolean) {
  box(0, -21, -9, 39, 81, 22, 0x625e61);
  col(0, 17, -8, 17, 31, coal, M.Slate, 0, 8);
  for (const d of sides) {
    turret(19 * d, 1, 4.73, 23, rich);
    turret(13 * d, -12, 4.1, 14, false);
    arch(12.4 * d, 0, 2.9, 6.6, 14, 0.91, trim, M.Rock, 7);
    if (rich) {
      for (const j of [7, 11, 15]) {
        col(j * d, 17, 2, 1.49, 8 - j * 0.24, trim, M.Rock, 0.72, 6);
        col(j * d, 25 - j * 0.24, 2, 1.19, 7, coal, M.Slate, 0, 6);
      }
      for (const j of [7.6, 11.3]) lancet(d * j, -8, 2.22, 2.96, 16.3, 0x8e99c2, false, true);
    }
  }
  panel(0, 8, 2.42, 14, 14, 0xffffff, M.Rose);
  hoop(0, 8, 2.62, 7.36, 0.77, trim, M.Rock, 7.36, 26);
  arch(0, 10, 2.43, 11.7, 14, 0.78, trim, M.Rock, 8);
  if (!rich) return;
  cross(0, 51, -8, 7);
  for (const h of [-12, -8, 18]) box(0, h, 1, 38, 1.12, 4, trim);
  for (const j of [-2, -1, 0, 1, 2]) lancet(2.45 * j, -8, 2.34, 2, 8.31, 0xbca385, false);
  for (const d of sides) {
    arch(26 * d, -9, 1, 7, 16, 0.91, trim, M.Rock, 8);
    turret(33 * d, 1, 2.27, 1, true);
  }
}
