import * as T from 'three';
import { horizon } from './horizon';
import { shadows } from './shadows';
import { streaming, causeways } from './viaducts';
import { enclosure } from './enclosure';
import { lodging, suite } from './pilgrimage';
import canticles from '../art/canticles.webp';
import eclipse from '../art/eclipse.webp';
import { assemble, fires, rand } from './mason';
import { glazing } from './gothic';
import { litanies } from './litanies';
import vert from './lit.vert?raw';
import frag from './lit.frag?raw';
import library from './light.glsl?raw';
import mist from './mist.frag?raw';
import final from './final.frag?raw';
import saint from '../art/saint.webp';
import rose from '../art/rose.webp';
import wall from '../art/wall.webp';
import floor from '../art/floor.webp';
import book from '../art/book.webp';
import banner from '../art/banner.webp';
import moon from '../art/night.webp';
import music from '../art/music.webp';
import vault from '../art/vault.webp';
import memorial from '../art/memorial.webp';
import seal from '../art/seal.webp';
import paint from '../art/paint.webp';
import altarpiece from '../art/altarpiece.webp';
import thorns from '../art/thorns.webp';
import gaia from '../art/gaia.webp';
import slate from '../art/slate.webp';

// Keep the fragment shader below the WebGL 2 minimum of sixteen texture units.
function folios(tiles: T.Texture[], square = false) {
  const atlas = document.createElement('canvas');
  const w = square ? 1280 : 1536,
    h = square ? 1280 : 1024;
  atlas.width = w * 2;
  atlas.height = h * 2;
  const ctx = atlas.getContext('2d')!;
  tiles.forEach((tex, i) => {
    ctx.drawImage(tex.image as HTMLImageElement, (i % 2) * w, i < 2 ? h : 0, w, h);
    tex.dispose();
  });
  const value = new T.CanvasTexture(atlas);
  value.anisotropy = 4;
  return { value };
}
const full = `varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const blur = `
uniform sampler2D source;
uniform vec2 offset;
uniform bool first;
varying vec2 uv0;
void main(){
  vec3 c=vec3(0.);
  for(int i=-6;i<=6;i++){
    vec3 k=texture(source,uv0+offset*float(i)).rgb;
    if(first)k=max(vec3(0.),k-.37);
    c+=k*exp(-float(i*i)*.065);
  }
  gl_FragColor=vec4(c*.146,1.);
}`;
function lamps() {
  const data = new Float32Array(512 * 512 * 4),
    best = new Float32Array(512 * 512);
  for (const { p, w } of fires) {
    for (let i = -36; i <= 36; i++)
      for (let j = -36; j <= 36; j++) {
        const x = Math.floor(256 + 4 * p.x) + i,
          z = Math.floor(256 + 3 * p.z) + j;
        if (x < 0 || x >= 512 || z < 0 || z >= 512) continue;
        const k = z * 512 + x,
          score = w / (10 + i * i + 1.78 * j * j + (p.y - (p.z < -47 ? 10 : 0)) ** 2 * 2);
        if (score > best[k]) {
          best[k] = score;
          data.set([p.x, p.y, p.z, w], k * 4);
        }
      }
  }
  const lamp = new T.DataTexture(data, 512, 512, T.RGBAFormat, T.FloatType);
  lamp.needsUpdate = true;
  return lamp;
}
export async function makeView(canvas: HTMLCanvasElement, camera: T.PerspectiveCamera) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  const scene = new T.Scene();
  scene.background = new T.Color(0.05, 0.069, 0.141);
  const loader = new T.TextureLoader();
  async function load(url: string, anisotropy = 4, repeat = false) {
    const value = await loader.loadAsync(url);
    value.anisotropy = anisotropy;
    value.wrapT = value.wrapS = repeat ? T.RepeatWrapping : T.MirroredRepeatWrapping;
    return { value };
  }
  const [
    saintTex,
    roseTex,
    wallTex,
    floorTex,
    bookTex,
    bannerTex,
    moonTex,
    musicTex,
    vaultTex,
    memorialTex,
    sealTex,
    paintTex,
    altarpieceTex,
    thornsTex,
    gaiaTex,
    slateTex,
    canticleTex,
    eclipseTex,
  ] = await Promise.all([
    load(saint),
    load(rose),
    load(wall),
    load(floor),
    load(book),
    load(banner),
    load(moon),
    load(music),
    load(vault, 8),
    load(memorial),
    load(seal),
    load(paint),
    load(altarpiece),
    load(thorns),
    load(gaia),
    load(slate, 4, true),
    load(canticles),
    load(eclipse),
  ]);
  const shade = shadows(renderer, scene);
  const time = { value: 0 },
    swing = { value: 0 },
    ink = {
      time,
      swing,
      saintTex,
      roseTex,
      wallTex,
      floorTex,
      folioTex: folios([bookTex.value, musicTex.value, memorialTex.value, altarpieceTex.value]),
      bannerTex,
      moonTex,
      vaultTex,
      gaiaTex,
      artwork: folios([sealTex.value, paintTex.value, canticleTex.value, eclipseTex.value], true),
      houseSite: { value: new T.Vector4() },
      roomKinds: { value: new T.Vector2(-1, -1) },
      shadeTex: shade.map,
      lightMatrix: shade.matrix,
      skyline: horizon(),
      slateTex,
      thornsTex,
      lampMap: { value: lamps() },
      litanyTex: litanies(),
    };
  const stone = new T.ShaderMaterial({
    uniforms: ink,
    vertexShader: vert,
    fragmentShader: library + frag,
    side: T.DoubleSide,
  });
  const sanctuary = new T.Group(),
    districts = new T.Group(),
    roads = new T.Group();
  scene.add(sanctuary, districts, roads);
  assemble(sanctuary, stone);
  enclosure();
  assemble(districts, stone);
  causeways();
  assemble(roads, stone);
  const direction = new T.Vector3();
  const stream = streaming(scene, stone);
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 32, 12),
    new T.ShaderMaterial({
      uniforms: { skyline: ink.skyline },
      vertexShader: `varying vec3 v;void main(){v=position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*v,1.)).xyww;}`,
      fragmentShader: library + `varying vec3 v;void main(){gl_FragColor=vec4(infinity(normalize(v)),1.);}`,
      side: T.BackSide,
      depthWrite: false,
    }),
  );
  sky.frustumCulled = false;
  scene.add(sky);
  const hdr = () => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
  const target = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthTexture: new T.DepthTexture(1, 1) });
  const shafts = hdr(),
    halo = hdr(),
    temp = hdr();
  const quad = new T.PlaneGeometry(2, 2);
  const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  function post(source: string, uniforms: Record<string, T.IUniform>) {
    return new T.Mesh(
      quad,
      new T.ShaderMaterial({
        uniforms,
        vertexShader: full,
        fragmentShader: source,
        depthTest: false,
        depthWrite: false,
      }),
    );
  }
  const unproject = new T.Matrix4(),
    pixel = new T.Vector2();
  const depthTex = { value: target.depthTexture };
  const fog = post(library + mist.replace('PANE_COUNT', String(glazing.length / 8)), {
    ...ink,
    emitters: { value: new Float32Array(glazing) },
    depthTex,
    unproject: { value: unproject },
    eye: { value: camera.position },
  });
  const horizontal = post(blur, {
    offset: { value: new T.Vector2() },
    source: { value: target.texture },
    first: { value: true },
  });
  const vertical = post(blur, {
    offset: { value: new T.Vector2() },
    source: { value: temp.texture },
    first: { value: false },
  });
  const compose = post(final, {
    depthTex,
    time,
    pixel: { value: pixel },
    colorTex: { value: target.texture },
    shafts: { value: shafts.texture },
    halo: { value: halo.texture },
  });
  const dustGeometry = new T.BufferGeometry();
  dustGeometry.setAttribute(
    'position',
    new T.BufferAttribute(
      Float32Array.from({ length: 6500 * 3 }, () => rand()),
      3,
    ),
  );
  const dust = new T.Points(
    dustGeometry,
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
      uniform float time;
      varying float a;
      void main(){
        vec3 p=position*vec3(29.,24.,29.);
        p.x+=.43*sin(time*.45+p.z);
        p.y-=time*.083;
        p=mod(p-cameraPosition,vec3(29.,24.,29.))-vec3(14.5,12.,14.5);
        a=clamp(1.-length(p)*.084,0.,1.)*(.44+.36*sin(position.y*320.+time*.74));
        gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
        gl_Position.z=(log2(1.+gl_Position.w)*2./log2(50001.)-1.)*gl_Position.w;
        gl_PointSize=clamp(11./gl_Position.w,1.,4.);
      }`,
      fragmentShader: `varying float a;void main(){gl_FragColor=vec4(vec3(.94,.77,.57),a*(1.-smoothstep(.1,.49,length(gl_PointCoord-.5))));}`,
    }),
  );
  dust.frustumCulled = false;
  scene.add(dust);
  let low = false;
  function size() {
    const scale = low
      ? Math.min(0.86, Math.sqrt(850000 / (innerWidth * innerHeight)))
      : Math.min(Math.max(1.18, devicePixelRatio), 1.6, Math.sqrt(2350000 / (innerWidth * innerHeight)));
    const w = Math.round(innerWidth * scale),
      h = Math.round(innerHeight * scale);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    pixel.set(1 / w, 1 / h);
    target.samples = low ? 0 : Math.min(4, renderer.capabilities.maxSamples);
    target.setSize(w, h);
    shafts.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    halo.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
    temp.setSize(halo.width, halo.height);
    horizontal.material.uniforms.offset.value.set(5 / w, 0);
    vertical.material.uniforms.offset.value.set(0, 5 / h);
  }
  size();
  addEventListener('resize', size);
  addEventListener('keydown', (e) => {
    if (e.code === 'KeyQ' && !e.repeat && !e.metaKey && !e.ctrlKey) {
      low = !low;
      size();
      canvas.dataset.resolution = low ? 'Performance' : 'Quality';
    }
  });
  return (t: number, angle = 0) => {
    time.value = t;
    const eye = camera.position;
    stream(eye);
    const house = lodging(eye.x, eye.z);
    if (house) {
      ink.houseSite.value.set(house.x, house.y, house.z, house.north ? 1 : 0);
      ink.roomKinds.value.set(suite(house.house, -1), suite(house.house, 1));
    } else ink.roomKinds.value.set(-1, -1);
    const distance = Math.hypot(eye.x, eye.z);
    sanctuary.visible = distance < 800;
    districts.visible = roads.visible = false;
    dust.visible = sky.visible = false;
    shade.update(camera.position);
    // In a closed lodging the only sight line to the city is back through its doors.
    // Avoid drawing kilometre-scale geometry behind the walls and the stained glass.
    const facing = camera.getWorldDirection(direction);
    const offset = house ? (house.north ? eye.x - house.x : eye.z - house.z) : 0;
    const outward = house?.north ? facing.x : facing.z;
    const closed =
      Math.abs(offset) > 3.82 &&
      outward * Math.sign(offset) >
        Math.sin(Math.atan(Math.tan((camera.fov * Math.PI) / 360) * Math.hypot(1, camera.aspect)));
    sanctuary.visible = distance < 1250 && !closed;
    districts.visible = roads.visible = !closed;
    dust.visible = sky.visible = true;
    swing.value = angle;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    unproject.copy(camera.matrixWorld).setPosition(0, 0, 0).multiply(camera.projectionMatrixInverse);
    renderer.setRenderTarget(shafts);
    renderer.render(fog, flat);
    renderer.setRenderTarget(temp);
    renderer.render(horizontal, flat);
    renderer.setRenderTarget(halo);
    renderer.render(vertical, flat);
    renderer.setRenderTarget(null);
    renderer.render(compose, flat);
  };
}
