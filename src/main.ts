import * as T from 'three';
import { nave } from './nave';
import { chapels } from './chapels';
import { city } from './city';
import { belfry } from './belfry';
import { makeView } from './render';
import { player } from './player';
import { north } from './north';
import { height } from './walk';
const camera = new T.PerspectiveCamera(73, 1, 0.095, 50000);
const canvas = document.querySelector('canvas')!;
async function start() {
  nave();
  chapels();
  city();
  belfry();
  north();
  const draw = await makeView(canvas, camera);
  const params = new URLSearchParams(location.search);
  function set(x = 0, z = 17, yaw = 0, pitch = 0.215) {
    camera.position.set(x, 1.66 + height(x, z), z);
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    draw(1);
  }
  if (params.has('still')) {
    document.getElementById('start')!.remove();
    set(...(params.get('p')?.split(',').map(Number) ?? []));
    Object.assign(window, { shot: set });
    return;
  }
  const update = player(canvas, camera);
  let t = 0,
    last = performance.now();
  function frame(now: number) {
    const dt = Math.min(0.09, (now - last) / 1000);
    last = now;
    t += dt;
    const swing = update(dt);
    draw(t, swing);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
void start().catch((e) => {
  document.getElementById('enter')!.textContent = 'WebGL 2 unavailable · Enable hardware acceleration';
  console.error(e);
});
