import * as T from 'three';

// A stable, local depth map. Refresh only after moving to the next patch of paving.
export function shadows(renderer: T.WebGLRenderer, scene: T.Scene) {
  const n = 2048;
  const target = new T.WebGLRenderTarget(n, n, { depthTexture: new T.DepthTexture(n, n) });
  const light = new T.OrthographicCamera(-27, 27, 27, -27, 1, 112);
  const origin = new T.Vector3(1e6, 0, 0);
  const matrix = new T.Matrix4();
  const depth = new T.ShaderMaterial({
    uniforms: { center: { value: origin } },
    vertexShader: `
    varying vec3 p;
    flat varying int k;
    void main(){
      k=int(floor(instanceColor.r*.5));
      p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    varying vec3 p;
    uniform vec3 center;
    flat varying int k;
    void main(){
      if(p.y>center.y+12.||k==5||k==6||k==8||k==9||k==13||k==15||k==18||k==23||k>=33&&k<=38||k==40||k==43||k==45)discard;
      gl_FragColor=vec4(1.);
    }`,
    side: T.DoubleSide,
    colorWrite: false,
  });
  return {
    map: { value: target.depthTexture },
    matrix: { value: matrix },
    update(eye: T.Vector3) {
      if (origin.distanceTo(eye) < 8) return;
      origin.set(Math.round(eye.x / 6) * 6, Math.round(eye.y / 3) * 3, Math.round(eye.z / 6) * 6);
      light.position.set(40, 32.16, -11.4).add(origin);
      light.lookAt(origin);
      light.updateMatrixWorld();
      matrix.multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse);
      scene.overrideMaterial = depth;
      renderer.setRenderTarget(target);
      renderer.render(scene, light);
      scene.overrideMaterial = null;
    },
  };
}
