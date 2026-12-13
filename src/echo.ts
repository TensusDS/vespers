import { lodging } from './pilgrimage';
import { abs, rand, sin, cos } from './mason';
export type Echo = ReturnType<typeof soundscape>;

// All sources are synthesized locally. Long, diffuse stone reflections and
// discrete echoes from the opposite bank are separate sends.
export function soundscape() {
  const c = new AudioContext(),
    master = c.createGain(),
    dry = c.createGain(),
    rev = c.createGain();
  const limit = c.createDynamicsCompressor();
  limit.threshold.value = -16;
  limit.ratio.value = 5;
  limit.attack.value = 0.012;
  limit.release.value = 0.28;
  master.gain.value = 0;
  master.connect(limit).connect(c.destination);
  dry.connect(master);
  const ir = c.createBuffer(2, Math.floor(c.sampleRate * 5.8), c.sampleRate);
  const noise = c.createBuffer(1, c.sampleRate * 6, c.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = rand() * 2 - 1;
  for (let j = 0; j < 2; j++) {
    const channel = ir.getChannelData(j);
    let last = 0;
    for (let i = 0; i < channel.length; i++) {
      const t = i / c.sampleRate;
      last = 0.72 * last + 0.28 * (rand() * 2 - 1);
      channel[i] = last * Math.exp(-t * 1.17) * Math.min(t * 21, 1);
    }
  }
  const convolver = c.createConvolver();
  convolver.buffer = ir;
  const dark = c.createBiquadFilter();
  dark.frequency.value = 4000;
  convolver.connect(dark).connect(rev).connect(master);
  const air = c.createGain();
  air.gain.value = 0.18;
  for (const [t, pan] of [
    [0.147, -0.73],
    [0.376, 0.64],
    [0.542, -0.33],
  ]) {
    const delay = c.createDelay(1),
      pos = c.createStereoPanner(),
      lowpass = c.createBiquadFilter();
    lowpass.frequency.value = 1500;
    pos.pan.value = pan;
    delay.delayTime.value = t;
    air.connect(delay).connect(lowpass).connect(pos).connect(master);
    delay.connect(convolver);
  }
  const source = (pan: number) => {
    const node = c.createStereoPanner();
    node.pan.value = Math.min(1, Math.max(-1, pan));
    node.connect(dry);
    node.connect(convolver);
    node.connect(air);
    return node;
  };
  function noiseBand(freq: number, q: number, out: AudioNode, volume: number, duration = 0, start = c.currentTime) {
    const src = c.createBufferSource(),
      filter = c.createBiquadFilter(),
      gain = c.createGain();
    src.buffer = noise;
    src.loop = true;
    src.playbackRate.value = 0.88 + rand() * 0.23;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    gain.gain.value = volume;
    if (duration) {
      gain.gain.setValueAtTime(0.00001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.00001, start + duration);
    }
    src.connect(filter).connect(gain).connect(out);
    src.start(start, rand() * 4);
    if (duration) src.stop(start + duration + 0.01);
    return { f: filter.frequency, g: gain.gain };
  }
  function partial(out: AudioNode, hz: number, vol: number, start: number, attack: number, tail: number, drop = 0) {
    const o = c.createOscillator(),
      g = c.createGain();
    o.frequency.value = hz;
    if (drop) {
      o.frequency.setValueAtTime(hz, start);
      o.frequency.exponentialRampToValueAtTime(hz * drop, start + tail * 0.67);
    }
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(vol, start + attack);
    g.gain.exponentialRampToValueAtTime(0.00001, start + tail);
    o.connect(g).connect(out);
    o.start(start);
    o.stop(start + tail + 0.012);
  }
  const wind = noiseBand(178, 0.76, source(0.12), 0.23);
  noiseBand(516, 5.2, source(-0.7), 0.033);
  noiseBand(84, 1.27, source(0.64), 0.25);
  const choir = c.createGain();
  choir.gain.value = 0.52;
  choir.connect(source(-0.2));
  for (const [pitch, level, lfo] of [
    [36.71, 0.075, 0.048],
    [54.93, 0.038, 0.033],
    [73.52, 0.045, 0.089],
    [110, 0.026, 0.057],
    [146.7, 0.019, 0.083],
    [174.61, 0.011, 0.031],
    [220.4, 0.009, 0.045],
    [293.66, 0.008, 0.063],
  ]) {
    const o = c.createOscillator(),
      g = c.createGain(),
      wave = c.createOscillator(),
      e = c.createGain();
    o.frequency.value = pitch;
    wave.frequency.value = lfo;
    g.gain.value = level;
    e.gain.value = level * 0.91;
    wave.connect(e).connect(g.gain);
    o.connect(g).connect(choir);
    wave.start();
    o.start();
  }
  let muted = false;
  function volume() {
    master.gain.setTargetAtTime(muted || document.hidden ? 0 : 0.79, c.currentTime, 0.13);
  }
  document.addEventListener('visibilitychange', volume);
  volume();
  let nextFall = 3.6,
    nextTimber = 5.8,
    nextTick = 2.2,
    stepId = 0,
    zone = '';
  function bell(index: number, pan = 0, volume = 1) {
    const t = c.currentTime,
      out = source(pan);
    const f = [293.66, 220, 174.61, 146.83, 55][index];
    for (const [ratio, strength, decay] of [
      [0.5, 0.138, 12],
      [1, 0.149, 10],
      [1.003, 0.075, 9],
      [1.19, 0.079, 6],
      [1.5, 0.052, 6],
      [2.001, 0.094, 5],
      [2.52, 0.033, 3],
      [2.99, 0.018, 2],
      [4.12, 0.017, 1.4],
      [5.41, 0.016, 1.7],
      [8.03, 0.011, 0.72],
      [10.23, 0.008, 0.8],
    ]) {
      partial(out, f * ratio, strength * volume, t, 0.014, decay * (index === 4 ? 1.87 : 1));
    }
    noiseBand(f * 1.7, 1.98, out, 0.52 * volume, 0.39, t);
    noiseBand(2600, 1.2, out, 0.096 * volume, 0.1, t);
  }
  function step(onRug: boolean, run: boolean) {
    const node = source(stepId++ % 2 === 0 ? 0.12 : -0.12),
      t = c.currentTime;
    const gain = (run ? 1.13 : 0.85) * (onRug ? 0.48 : 1);
    partial(node, 101 + rand() * 12, 0.094 * gain, t, 0.007, 0.21, 0.53);
    noiseBand(266 + rand() * 90, 1, node, 0.41 * gain, 0.135, t);
    noiseBand(1380 + rand() * 340, 0.72, node, 0.081 * gain, 0.07, t);
    noiseBand(830, 0.6, node, 0.093 * gain, 0.182, t + 0.063);
  }
  function update(x: number, z: number) {
    const u = abs(x),
      v = abs(z);
    const house = lodging(x, z);
    const inside = house && abs(house.north ? x - house.x : z - house.z) > 3.15;
    const type = inside
      ? 'room'
      : u > 50 || v > 88
        ? 'arch'
        : z > 39
          ? 'bell'
          : z < -48
            ? u < 16
              ? 'arch'
              : u > 34
                ? 'hall'
                : 'room'
            : u > 34 && v > 14 && v < 26
              ? 'room'
              : u < 13.2 && v < 25.5
                ? 'hall'
                : 'arch';
    const t = c.currentTime;
    if (zone !== type) {
      zone = type;
      rev.gain.setTargetAtTime(type === 'room' ? 0.39 : type === 'arch' ? 0.94 : 1.75, t, 0.41);
      air.gain.setTargetAtTime(type === 'room' ? 0.042 : type === 'arch' ? 0.24 : 0.124, t, 0.36);
      dry.gain.setTargetAtTime(type === 'room' ? 1 : 0.86, t, 0.25);
      choir.gain.setTargetAtTime(type === 'bell' ? 0.62 : type === 'room' ? 0.09 : 0.31, t, 1.8);
    }
    wind.g.setTargetAtTime(
      (type === 'arch' ? 0.48 : type === 'room' ? 0.084 : 0.17) *
        (0.84 + 0.25 * sin(t * 0.4) + 0.13 * cos(t * 1.17)),
      t,
      0.34,
    );
    wind.f.setTargetAtTime(224 + 71 * sin(0.78 * t), t, 0.45);
    if (t > nextTimber) {
      nextTimber = t + (type === 'room' ? 5 : 15) + rand() * 22;
      const out = source(rand() * 1.8 - 0.9);
      const volume = type === 'room' ? 0.072 : 0.031;
      const f = 104 + rand() * 173,
        sign = rand() > 0.5 ? 1.31 : 0.68;
      const length = 0.28 + rand() * 0.65;
      // A beam twists, slips, then settles with a few short clicks.
      for (const ratio of [1, 1.93, 3.17]) {
        partial(out, f * ratio, volume / ratio, t, 0.085, length, sign);
      }
      noiseBand(537, 4.2, out, volume * 1.6, length, t + 0.03);
      for (let k = 0; k < 6; k++) {
        const start = t + 0.12 + k * k * length * 0.029;
        noiseBand(f * 4 + rand() * 610, 2.1, out, volume * (1.71 - k * 0.22), 0.082, start);
        partial(out, f * 0.59, volume * 0.43, start, 0.003, 0.095, 0.8);
      }
    }
    if (t > nextTick) {
      nextTick = t + 2.6 + rand() * 9.1;
      const out = source(rand() * 1.84 - 0.92);
      const pitch = type === 'arch' ? 1210 : 2450;
      for (let i = 0; i < 5; i++) {
        const at = t + 0.21 * (1 - 0.63 ** i);
        noiseBand(pitch + rand() * 1920, 3, out, 0.083 * 0.72 ** i, 0.068, at);
        partial(out, pitch * 0.9, 0.008 * 0.64 ** i, at, 0.001, 0.12);
      }
    }
    if (t > nextFall) {
      nextFall = t + 13 + rand() * 26;
      const pos = source(rand() * 1.7 - 0.85);
      let at = t + 0.05;
      noiseBand(810, 0.71, pos, 0.139, 0.76, at);
      for (let i = 0; i < 13; i++) {
        const f = 937 + rand() * 3183,
          v = (1 - i / 15) * (0.07 + rand() * 0.146);
        noiseBand(f, 3.8, pos, v, 0.09, at);
        partial(pos, f * 0.61, 0.13 * v, at, 0.002, 0.091);
        at += 0.026 + rand() * 0.142;
      }
    }
  }
  function organ() {
    const out = source(0.11);
    const line = [293.66, 220, 261.63, 246.94, 196, 220, 146.83];
    for (let i = 0; i < line.length; i++) {
      const start = c.currentTime + i * 0.86;
      for (const ratio of [0.5, 1, 2.008, 3.012, 4.01]) {
        partial(out, line[i] * ratio, 0.078 / (0.56 + ratio), start, 0.17, i === 6 ? 6.4 : 2.81);
      }
    }
    for (const root of [73.42, 110, 174.61]) partial(out, root, 0.056, c.currentTime, 0.76, 9.3);
  }
  return {
    update,
    step,
    bell,
    organ,
    resume: () => void c.resume(),
    toggle() {
      muted = !muted;
      volume();
      return muted;
    },
  };
}
