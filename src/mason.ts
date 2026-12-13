import * as T from 'three';
export const { PI, sin, cos, abs, atan2, hypot, sqrt, min, max } = Math;
export const tau = PI * 2;
let seed = 51423;
export function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
// Visiting a waypoint first must not change another district's props or the soundscape.
export function patterned(key: string, build: () => void) {
  const before = seed;
  seed = 31687;
  for (const ch of key) seed = (Math.imul(seed, 31) + ch.charCodeAt(0)) >>> 0;
  try {
    build();
  } finally {
    seed = before;
  }
}
export const pick = <V>(a: V[]) => a[Math.floor(rand() * a.length)];
export const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export enum M {
  Rock,
  Floor,
  Gold,
  Wood,
  Cloth,
  Saint,
  Rose,
  Page,
  Flame,
  Light,
  Banner,
  Slate,
  Wax,
  Gem,
  Runner,
  Moon,
  Metal,
  Music,
  Vault,
  Memorial,
  Seal,
  Painting,
  Triptych,
  Thorns,
  OuterVault,
  Litany, // Six successive panels share a single folio atlas.
  LastLitany = Litany + 5,
  Earth,
  Tesserae,
  Cantor,
  Whale,
  Seraph,
  Vigil,
  Eclipse,
  Prism,
  Tenement,
  Fire,
  Arcade,
  Paving,
  Ember,
  EclipseTile,
  Lamp,
}
export const stone = 0x9d9690,
  trim = 0xcabda6,
  coal = 0x494754,
  brass = 0xe0a44c,
  iron = 0x48434a,
  oak = 0x71442b,
  wine = 0x781829;
const dummy = new T.Object3D();
const up = vec(0, 1, 0);
const boxG = new T.BoxGeometry(),
  planeG = new T.PlaneGeometry(),
  ballG = new T.SphereGeometry(1, 10, 7),
  chunkG = new T.DodecahedronGeometry(1);
const shapes = new Map<string, T.BufferGeometry>();
function cache(name: string, make: () => T.BufferGeometry) {
  if (!shapes.has(name)) shapes.set(name, make());
  return shapes.get(name)!;
}
type Entry = { matrix: T.Matrix4; tint: T.Color };
let group = new Map<T.BufferGeometry, Entry[]>();
const groups = [group];
export function section() {
  group = new Map();
  groups.push(group);
}
let base = new T.Matrix4();
export function local(x: number, y: number, z: number, ry: number, fn: () => void, rx = 0, rz = 0, scale = 1) {
  const before = base;
  base = base
    .clone()
    .multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z));
  if (scale !== 1) base.scale(vec(scale, scale, scale));
  fn();
  base = before;
}
export function at(x: number, y: number, z: number) {
  return vec(x, y, z).applyMatrix4(base);
}
export const fires: { p: T.Vector3; w: number }[] = [];
export function glow(x: number, y: number, z: number, w: number) {
  fires.push({ p: at(x, y, z), w });
}
export const bells: T.Vector3[] = [];
export function assemble(scene: T.Object3D, mat: T.Material) {
  let count = 0,
    tris = 0;
  for (const rows of groups)
    for (const [g, instances] of rows) {
      const mesh = new T.InstancedMesh(g, mat, instances.length);
      instances.forEach(({ matrix, tint }, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, tint);
      });
      scene.add(mesh);
      tris += ((g.index?.count ?? g.attributes.position.count) / 3) * instances.length;
      count += instances.length;
    }
  groups.length = 0;
  section();
  return { count, tris };
}
// A ribbed shaft, two string courses and a roof, in one draw batch.
export function steeple(x: number, y: number, z: number, r: number, h: number, tint: number, style = 0) {
  const g = cache('tower' + style, () => {
    const roof = [0.68, 0.42, 0.8][style];
    const profile = [
      [1.14, 0],
      [0.96, roof - 0.086],
      [1.025, roof - 0.084],
      [1.025, roof - 0.074],
      [0.88, roof - 0.071],
      [0.88, roof],
      [1.06, roof + 0.008],
      [0.02, 1],
    ];
    const count = style === 2 ? 4 : 6;
    const xyz: number[] = [],
      uv: number[] = [],
      idx: number[] = [];
    for (let i = 0; i < count; i++) {
      const start = xyz.length / 3;
      profile.forEach(([w, v], j) => {
        for (let t = 0; t <= 1; t++) {
          const a = (tau * (i + t + 0.5)) / count;
          xyz.push(cos(a) * w, v, sin(a) * w);
          uv.push(t, j < 6 ? (v / roof) * 0.79 : j === 6 ? 0.8 : 1);
        }
        const k = start + j * 2;
        if (j) idx.push(k - 2, k, k - 1, k, k + 1, k - 1);
      });
    }
    const mesh = new T.BufferGeometry();
    mesh.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    mesh.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    mesh.setIndex(idx);
    mesh.computeVertexNormals();
    return mesh;
  });
  draw(g, x, y, z, r, h, r, tint, M.Tenement);
}
function draw(
  g: T.BufferGeometry,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  col: number,
  m: M,
  q?: T.Quaternion,
) {
  dummy.position.set(x, y, z);
  dummy.scale.set(w, h, d);
  if (q) dummy.quaternion.copy(q);
  else dummy.quaternion.identity();
  dummy.updateMatrix();
  const tint = new T.Color(col);
  tint.r += m * 2;
  if (!group.has(g)) group.set(g, []);
  group.get(g)!.push({ matrix: new T.Matrix4().multiplyMatrices(base, dummy.matrix), tint });
}
export function box(x: number, y: number, z: number, w: number, h: number, d: number, c = stone, m = M.Rock) {
  draw(boxG, x, y, z, w, h, d, c, m);
}
export function panel(x: number, y: number, z: number, w: number, h: number, c: number, m: M) {
  draw(planeG, x, y, z, w, h, 1, c, m);
}
export function orb(x: number, y: number, z: number, r: number, c = stone, m = M.Rock, h = r, d = r) {
  draw(ballG, x, y, z, r, h, d, c, m);
}
export function rubble(x: number, y: number, z: number, r: number, c: number, material = M.Rock) {
  draw(
    chunkG,
    x,
    y,
    z,
    r,
    r * (0.3 + rand() * 0.45),
    r * (0.5 + rand()),
    c,
    material,
    new T.Quaternion().setFromAxisAngle(up, rand() * tau),
  );
}
function cylinder(sides: number, taper: number) {
  return cache('c' + sides + ':' + taper, () => new T.CylinderGeometry(taper, 1, 1, sides));
}
// Column bases are measured from the pavement.
export function col(
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  c = stone,
  m = M.Rock,
  taper = 1,
  n = 10,
) {
  draw(cylinder(n, taper), x, y + h / 2, z, r, h, r, c, m);
}
export function rod(a: T.Vector3, b: T.Vector3, r: number, c = stone, m = M.Rock, n = 6, taper = 1) {
  const len = a.distanceTo(b);
  if (len < 0.0001) return;
  const mid = a.clone().lerp(b, 0.5);
  draw(
    cylinder(n, taper),
    mid.x,
    mid.y,
    mid.z,
    r,
    len,
    r,
    c,
    m,
    new T.Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize()),
  );
}
export function hoop(x: number, y: number, z: number, r: number, t: number, c = trim, m = M.Rock, h = r, n = 40) {
  const ratio = Number((t / r).toFixed(3));
  draw(
    cache('r' + ratio + ':' + n, () => new T.TorusGeometry(1, ratio, 6, n)),
    x,
    y,
    z,
    r,
    h,
    r,
    c,
    m,
  );
}
export const archY = (u: number) => sqrt(max(0, (4 - (1 + abs(u)) ** 2) / 3));
function strip(points: (u: number) => [number, number, number, number, number, number], n: number) {
  const xyz: number[] = [],
    indices: number[] = [],
    uv: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      k = i * 2;
    xyz.push(...points(u));
    uv.push(u, 0, u, 1);
    if (i) indices.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function ax(f: number) {
  return (f < 0.5 ? -1 : 1) * (2 * cos(((1 - abs(f * 2 - 1)) * PI) / 3) - 1);
}
const spandrel = strip((f) => {
  const x = ax(f);
  return [x, archY(x), 0, x, 1.005, 0];
}, 32);
const soffit = strip((f) => {
  const x = ax(f);
  return [x, archY(x), -0.5, x, archY(x), 0.5];
}, 32);
const glazing = strip((f) => {
  const x = ax(f);
  return [x, 0, 0, x, archY(x), 0];
}, 32);
export function infill(x: number, y: number, z: number, r: number, h: number, d: number, c = stone) {
  for (const s of [-1, 1]) draw(spandrel, x, y, z + (s * d) / 2, r, h, 1, c, M.Rock);
  draw(soffit, x, y, z, r, h, d, c, M.Rock);
}
export function archTop(x: number, y: number, z: number, r: number, h: number, c: number, m: M) {
  draw(glazing, x, y, z, r, h, 1, c, m);
}
export function arch(
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  t: number,
  c = trim,
  m = M.Rock,
  n = 12,
) {
  const ratio = Number((t / r).toFixed(3));
  const g = cache('a' + ratio + ':' + n, () => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      pts.push(vec(2 * cos((f * PI) / 3) - 1, (sin((f * PI) / 3) * 2) / sqrt(3), 0));
    }
    return new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, ratio, 7, false);
  });
  for (const s of [-1, 1]) draw(g, x, y, z, s * r, h, r, c, m);
}
export function shell(w: number, h: number, d: number, axis: boolean) {
  // Four curved webs meet at the diagonal ribs of a pointed groin vault.
  const steps = w > 40 ? 20 : 48;
  const g = cache('vault' + steps, () => {
    const geo = new T.PlaneGeometry(2, 2, steps, steps);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = sin((p.getX(i) * PI) / 2),
        z = sin((p.getY(i) * PI) / 2);
      p.setXYZ(i, x, archY(min(abs(x), abs(z))), z);
      geo.attributes.uv.setXY(i, x * 0.5 + 0.5, z * 0.5 + 0.5);
    }
    // Both groins must follow an edge of the tessellation, never a triangle's interior.
    const indices = geo.getIndex()!;
    for (let i = 0; i < steps; i++) {
      const a = i * (steps + 1) + i,
        b = a + steps + 1;
      indices.array.set([a, b, b + 1, a, b + 1, a + 1], 6 * (i * steps + i));
    }
    geo.computeVertexNormals();
    return geo;
  });
  draw(g, 0, 0, 0, w, h, d, axis ? 0x756d68 : 0x928571, w > 40 ? M.OuterVault : M.Vault);
}
