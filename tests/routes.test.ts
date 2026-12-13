import { describe, expect, it, beforeAll } from 'vitest';
import { north } from '../src/north';
import { nave } from '../src/nave';
import { chapels } from '../src/chapels';
import { belfry } from '../src/belfry';
import { bells } from '../src/mason';
import { glazing } from '../src/gothic';
import { advance, fits, height } from '../src/walk';

function follow(points: [number, number][]) {
  const pos = { x: points[0][0], z: points[0][1] };
  expect(fits(pos.x, pos.z)).toBe(true);
  for (const [x, z] of points.slice(1)) {
    const dx = x - pos.x,
      dz = z - pos.z;
    const steps = Math.ceil(Math.hypot(dx, dz) / 0.14);
    for (let i = 0; i < steps; i++) {
      const y = height(pos.x, pos.z);
      advance(pos, dx / steps, dz / steps);
      if (Math.abs(height(pos.x, pos.z) - y) > 0.08) throw Error('Discontinuous stair');
    }
    expect(pos.x).toBeCloseTo(x);
    expect(pos.z).toBeCloseTo(z);
  }
}
describe('Connected paths through the cathedral', () => {
  beforeAll(() => {
    nave();
    chapels();
    belfry();
    north();
  });
  for (const s of [-1, 1])
    for (const k of [-1, 1]) {
      it('links the crossing to the chapel at ' + [s * 40, k * 20], () => {
        const via: [number, number][] =
          k < 0
            ? [
                [8 * s, -20],
                [6 * s, -16.53],
                [5.87 * s, -16.51],
                [0, -16.51],
              ]
            : [[0, k * 20]];
        follow([[0, 0], [40 * s, 0], [40 * s, k * 20], ...via, [0, 0]]);
      });
    }
  it('crosses the upper bridges and returns by the opposite flight', () => {
    expect(fits(-4.1, -78.38)).toBe(true);
    follow([
      [40, -20],
      [40, -55],
      [-40, -55],
      [-40, -77],
      [40, -77],
      [40, -55],
      [40, -20],
    ]);
    for (const s of [-1, 1])
      for (const x of [20.2, 29.8])
        follow([
          [s * x, -55],
          [s * x, -77],
        ]);
    expect(height(0, -77)).toBe(10);
  });
  it('lights the nave from inside the east lancets and confines opposing light to the west rooms', () => {
    const east: number[] = [];
    for (let i = 0; i < glazing.length; i += 8) {
      const [x, y, z, halfWidth, normal, range, power, shaft] = glazing.slice(i, i + 8);
      expect(power).toBeGreaterThan(0);
      expect(Math.abs(normal)).toBeCloseTo(1);
      if (normal > 0) expect(x + range / Math.hypot(1, 0.804, 0.285)).toBeLessThan(-34);
      if (Math.abs(z) > 25 || Math.abs(x) > 14) continue;
      expect(x).toBeCloseTo(12.97);
      expect(halfWidth).toBeCloseTo(1.17);
      const bay = Math.round(z / 10);
      const foot = Math.abs(bay) === 1 ? 1.04 : 9;
      expect(y).toBeGreaterThan(foot);
      expect(y).toBeLessThan(foot + shaft);
      east.push(bay);
    }
    expect(new Set(east)).toEqual(new Set([-2, -1, 0, 1, 2]));
  });
  it('links both stairs around the great bell', () => {
    follow([
      [0, 18],
      [5, 18],
      [5, 41],
      [12, 45],
      [13, 57],
      [12, 68],
      [0, 71],
      [-12, 68],
      [-13, 57],
      [-12, 45],
      [-5, 41],
      [-5, 18],
      [0, 18],
    ]);
    expect(fits(0, 57)).toBe(false);
  });
  it('leaves no isolated walkable islands at quarter-metre resolution', () => {
    const width = 400,
      cells = new Uint8Array(width * 680);
    const queue = [350 * width + 200];
    for (let i = 0; i < cells.length; i++)
      cells[i] = Number(fits(((i % width) - 200) / 4, (Math.floor(i / width) - 350) / 4));
    cells[queue[0]] = 0;
    for (let i = 0; i < queue.length; i++)
      for (const d of [1, -1, width, -width]) {
        const next = queue[i] + d;
        if (cells[next]) {
          cells[next] = 0;
          queue.push(next);
        }
      }
    expect(cells.includes(1)).toBe(false);
    expect(bells).toHaveLength(4);
    for (const b of bells) expect(fits(b.x, b.z - Math.sign(b.z) * 2)).toBe(true);
  });
  it('stops at a bridge parapet and walks back out', () => {
    const p = { x: 25, z: 0 };
    advance(p, 0, 50);
    expect(p.z).toBeLessThan(2);
    expect(advance(p, 0, -1)).toBeCloseTo(1);
  });
});
