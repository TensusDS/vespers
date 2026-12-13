import { describe, expect, it } from 'vitest';
import { edge, landings, spans, type Landing } from '../src/pilgrimage';
import { advance, fits, height } from '../src/walk';
import { destinations } from '../src/atlas';

describe('Roads under the great vault', () => {
  it('connects both exits, the outer ring and every landing with walkable spans', () => {
    const adjacent = new Map<Landing, Landing[]>(landings.map((p) => [p, []]));
    for (const { a, b } of spans) {
      adjacent.get(a)!.push(b);
      adjacent.get(b)!.push(a);
      const n = b.x - a.x + b.z - a.z;
      let y = a.y;
      for (let i = 0; i <= n; i++) {
        const x = a.x + ((b.x - a.x) * i) / n,
          z = a.z + ((b.z - a.z) * i) / n;
        const h = height(x, z);
        if (!fits(x, z) || Math.abs(h - y) > 0.22) throw Error('Broken span at ' + [x, z, h, y]);
        y = h;
      }
    }
    const seen = new Set([landings.find((p) => p.x === 42 && p.z === 0)!]);
    for (const a of seen) for (const b of adjacent.get(a)!) seen.add(b);
    expect(seen.size).toBe(landings.length);
    for (const d of [-edge, edge]) {
      expect([...seen].some((p) => p.x === d && p.z === 0)).toBe(true);
      expect([...seen].some((p) => p.z === d && p.x === 0)).toBe(true);
    }
    expect(fits(edge + 15, 0)).toBe(false);
  });
  it('lets the walker enter every lodging and return via the other door', () => {
    for (const p of landings) {
      if (p.house < 0) continue;
      for (const d of [-1, 1]) {
        const position = { x: p.x, z: p.z };
        for (const [u, v] of [
          [-3.4, 0],
          [-3.4, 5],
          [3.4, 5],
          [3.4, 0],
        ]) {
          const x = p.x + (p.north ? -v * d : u),
            z = p.z + (p.north ? u : v * d);
          advance(position, x - position.x, z - position.z);
          if (Math.hypot(position.x - x, position.z - z) > 0.001) throw Error('Blocked at ' + [x, z]);
        }
      }
    }
  });
  it('keeps both new exits open between the centre and the first intersection', () => {
    for (const d of [-1, 1]) {
      const position = { x: 40 * d, z: 0 };
      advance(position, 210 * d, 0);
      expect(position.x).toBeCloseTo(d * 250);
    }
  });
  it('admits each atlas location', () => {
    for (const [, x, z] of destinations) expect(fits(x, z)).toBe(true);
  });
});
