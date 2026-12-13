import { spans } from './pilgrimage';
import { height } from './walk';

export const destinations: [string, number, number, number, number][] = [
  ['High Nave', 0, 6.6, 0, 0.257],
  ['Earth', -4.1, -78.38, -0.045, 1.077],
  ['East cell', 98.88, -4.95, 0.77, 0.13],
  ['Vigil', 93, 4.76, -2.39, 0.26],
  ['West cell', -93.4, -5.24, 0.79, 0.036],
  ['Long bridge', 421, 0, -1.57, 0.14],
  ['Upper city', 2000, -615, 0.24, 1.1],
  ['The Verge', 10005, 0, -1.52, 0.04],
];
export function atlas(travel: (index: number) => void) {
  const local = document.getElementById('map')!;
  const whole = document.getElementById('world')!;
  const line = document.getElementById('ways')!;
  const info = document.getElementById('position')!;
  const switcher = document.getElementById('layer')!;
  const links = document.getElementById('waypoints')!;
  const arrow = document.getElementById('marker')!;
  const needle = arrow.cloneNode(true) as SVGElement;
  needle.removeAttribute('id');
  whole.append(needle);
  line.setAttribute('d', spans.map(({ a, b }) => 'M' + a.x + ' ' + a.z + 'L' + b.x + ' ' + b.z).join(''));
  let world = false;
  function change(wide = !world) {
    world = wide;
    local.style.display = wide ? 'none' : 'block';
    whole.style.display = wide ? 'block' : 'none';
    switcher.textContent = wide ? 'View sanctuary' : 'View city · 20 km';
  }
  switcher.onclick = () => change();
  destinations.forEach(([name], i) => {
    const button = document.createElement('button');
    button.innerHTML = '<kbd>' + (i + 1) + '</kbd>' + name;
    button.onclick = () => travel(i);
    links.append(button);
  });
  return {
    change,
    update(x: number, z: number, yaw: number) {
      const t = 'translate(' + x + ' ' + z + ') rotate(' + (-yaw * 180) / Math.PI + ')';
      needle.setAttribute('transform', t + ' scale(152)');
      arrow.setAttribute('transform', t);
      info.textContent =
        Math.round(x) + ' E   /   ' + Math.round(-z) + ' N   /   ' + Math.round(height(x, z)) + ' m';
    },
  };
}
