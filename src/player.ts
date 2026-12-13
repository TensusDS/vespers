import { atlas, destinations } from './atlas';
import { MathUtils, PerspectiveCamera } from 'three';
import { advance, height } from './walk';
import { soundscape, type Echo } from './echo';
import { bells, PI, sin, cos, hypot, abs } from './mason';
export function player(canvas: HTMLCanvasElement, camera: PerspectiveCamera) {
  const element = (id: string) => document.getElementById(id)!;
  const keys = new Set<string>();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer:coarse)').matches;
  let audio: Echo | undefined;
  let playing = false,
    drag = false,
    map = false,
    focus = false;
  let yaw = 0,
    pitch = 0.257,
    steps = 0,
    stride = 0,
    near = -1,
    cooldown = -10,
    until = 0,
    t = 0,
    strike = -100;
  let moveX = 0,
    moveY = 0;
  const pos = camera.position;
  function home() {
    pos.set(0, 1.66, 6.6);
    yaw = 0;
    pitch = 0.257;
    if (location.hash === '#earth') {
      pos.set(-4.1, 11.66, -78.38);
      yaw = -0.045;
      pitch = 1.077;
    } else if (location.hash === '#north') {
      pos.set(-3.98, 11.66, -78.38);
      yaw = -0.042;
      pitch = 0.305;
    } else if (location.hash === '#scriptorium') {
      pos.set(39.3, 1.66, 18.55);
      yaw = -1.89;
      pitch = 0.033;
    }
  }
  home();
  function show(text: string, seconds: number) {
    element('hint').textContent = text;
    element('hint').classList.remove('gone');
    until = t + seconds;
  }
  let relock = false;
  function travel(index: number) {
    const place = destinations[index];
    if (!place) return;
    const [name, x, z, turn, angle] = place;
    pos.set(x, 1.66 + height(x, z), z);
    yaw = turn;
    pitch = angle;
    if (map) toggleMap();
    show(name, 2.1);
  }
  const plan = atlas(travel);
  function toggleMap() {
    map = !map;
    element('atlas').classList.toggle('gone', !map);
    if (!map && relock) canvas.requestPointerLock?.()?.catch(() => {});
    if (map) {
      relock = document.pointerLockElement === canvas;
      if (relock) document.exitPointerLock();
      plan.change(Math.abs(pos.x) > 113 || Math.abs(pos.z) > 93);
      element('hint').classList.add('gone');
      moveX = moveY = 0;
    }
    keys.clear();
    near = -1;
  }
  function begin() {
    const first = !playing;
    playing = true;
    document.body.classList.add('active');
    element('start').classList.add('gone');
    if (first)
      show(coarse ? 'Left thumb to walk · Right thumb to look' : 'WASD   ·   Walk      /      Tab   ·   Map', 4.2);
    if (window.AudioContext) {
      audio ??= soundscape();
      audio.resume();
    }
  }
  function ring() {
    if (near < 0 || t - cooldown < 1.6) return;
    cooldown = t;
    if (near === 5) {
      cooldown += 5;
      audio?.organ();
      show('Vespers', 1.45);
      return;
    }
    if (near === 4) strike = t;
    audio?.bell(near);
    element('hint').classList.add('gone');
    until = t + 3;
  }
  element('enter').textContent = coarse ? 'Touch to enter' : 'Click to enter';
  element('plan').onclick = toggleMap;
  element('chime').onclick = ring;
  const fingers = new Map<number, { x: number; y: number; move: boolean }>();
  canvas.addEventListener('pointerdown', (e) => {
    if (map) {
      toggleMap();
      return;
    }
    begin();
    if (e.pointerType === 'touch') {
      canvas.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, move: e.clientX < innerWidth * 0.45 });
      return;
    }
    if (e.button === 2) {
      focus = true;
      return;
    }
    drag = true;
    if (!document.pointerLockElement) canvas.requestPointerLock?.()?.catch(() => {});
  });
  function release(e: PointerEvent) {
    if (fingers.get(e.pointerId)?.move) {
      moveX = 0;
      moveY = 0;
    }
    fingers.delete(e.pointerId);
    drag = false;
    focus = false;
  }
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  addEventListener('contextmenu', (e) => e.preventDefault());
  const clamp = MathUtils.clamp;
  function look(dx: number, dy: number) {
    yaw -= dx;
    pitch = clamp(pitch - dy, -1.47, 1.52);
  }
  addEventListener('pointermove', (e) => {
    const f = fingers.get(e.pointerId);
    if (!f || map) return;
    if (f.move) {
      moveX = clamp((e.clientX - f.x) / 54, -1, 1);
      moveY = clamp((f.y - e.clientY) / 54, -1, 1);
    } else {
      look((e.clientX - f.x) * 0.004, (e.clientY - f.y) * 0.004);
      f.x = e.clientX;
      f.y = e.clientY;
    }
  });
  addEventListener('mousemove', (e) => {
    if (!playing || map || (!document.pointerLockElement && !drag)) return;
    const k = (0.00205 * camera.fov) / 73;
    look(e.movementX * k, e.movementY * k);
  });
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement) focus = drag = false;
  });
  addEventListener('blur', () => {
    keys.clear();
    moveX = moveY = 0;
    drag = focus = false;
    fingers.clear();
  });
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.code === 'Tab') e.preventDefault();
    if (e.repeat) return;
    if (!playing) begin();
    if (e.code === 'Tab' || e.code === 'KeyH' || (map && e.code === 'Escape')) {
      toggleMap();
      return;
    }
    if (map) {
      if (e.code === 'KeyG') plan.change();
      if (e.code.startsWith('Digit')) travel(Number(e.code.slice(5)) - 1);
      return;
    }
    keys.add(e.code);
    if (e.code === 'KeyR') home();
    if (e.code === 'KeyQ') show(canvas.dataset.resolution!, 1.4);
    if (e.code === 'KeyE') ring();
    if (e.code === 'KeyM') show(audio?.toggle() ? 'Sound off' : 'Sound on', 1.6);
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  const held = (s: string) => Number(keys.has(s));
  function update(dt: number) {
    t += dt;
    const run = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const move = map ? 0 : held('KeyW') - held('KeyS') + moveY,
      side = map ? 0 : held('KeyD') - held('KeyA') + moveX;
    const speed = ((run ? 6.6 : 2.86) * dt) / Math.max(1, hypot(move, side));
    if (!map) look((held('ArrowRight') - held('ArrowLeft')) * 1.6 * dt, (held('ArrowDown') - held('ArrowUp')) * dt);
    const dist = advance(
      pos,
      speed * (cos(yaw) * side - sin(yaw) * move),
      -speed * (cos(yaw) * move + sin(yaw) * side),
    );
    const previous = steps;
    steps += dist / (run ? 1.56 : 1.04);
    if (Math.floor(previous) !== Math.floor(steps)) audio?.step(abs(pos.x) < 1.64 && abs(pos.z) < 17, run);
    stride = MathUtils.damp(stride, reduced || dist < 0.001 ? 0 : 1, 8, dt);
    pos.y = height(pos.x, pos.z) + 1.66 + stride * sin(steps * PI * 2) * 0.028;
    const fov = focus || keys.has('KeyF') ? 33 : camera.aspect < 1 ? 87 : 73;
    camera.fov = MathUtils.damp(camera.fov, fov, 10, dt);
    camera.updateProjectionMatrix();
    camera.rotation.set(
      pitch,
      yaw + (!playing && !reduced ? 0.009 * sin(t * 0.23) : 0),
      stride * 0.005 * sin(steps * PI),
      'YXZ',
    );
    audio?.update(pos.x, pos.z);
    if (map) plan.update(pos.x, pos.z, yaw);
    const active =
      pos.z > 40 && hypot(pos.x, pos.z - 57) < 14.6
        ? 4
        : hypot(pos.x + 42.93, pos.z - 20) < 2.57
          ? 5
          : bells.findIndex((p) => hypot(pos.x - p.x, pos.z - p.z) < 3.05);
    if (!map && playing) {
      if (near !== active || t > until) {
        near = active;
        if (near >= 0) show((coarse ? '♢   ' : 'E   ·   ') + (near === 5 ? 'Play organ' : 'Ring bell'), 3600);
        else if (t > until || until - t > 100) element('hint').classList.add('gone');
      }
    }
    const age = t - strike;
    return reduced ? 0 : Math.sin(age * 1.7) * Math.exp(-age * 0.31) * 0.135;
  }
  return update;
}
