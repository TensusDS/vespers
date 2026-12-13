uniform sampler2D depthTex;
uniform mat4 unproject;
uniform vec3 eye;
varying vec2 uv0;
void main(){
  float z=texture(depthTex,uv0).r;
  vec4 v=unproject*vec4(uv0*2.-1.,z*2.-1.,1.);
  vec3 ray=v.xyz/v.w-eye;
  float d=length(ray);
  ray/=d;
  vec3 a=(vec3(-12.98,0.,-24.98)-eye)/ray;
  vec3 b=(vec3(12.98,23.,24.98)-eye)/ray;
  vec3 nearT=min(a,b),farT=max(a,b);
  float from=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
  float to=min(d,min(farT.x,min(farT.y,farT.z)));
  vec3 mist=vec3(0.);
  if(to>from){
    float delta=(to-from)/32.;
    float t=from+hash(gl_FragCoord.xy)*delta;
    float phase=pow(sat(dot(normalize(vec3(1.,.804,-.285)),ray)),4.);
    for(int i=0;i<32;i++){
      vec3 p=eye+ray*t;
      vec3 l=castSide(p,4.58);
      vec3 ro=castRose(p,4.85);
      float falloff=sat(.69+p.x*.05);
      float g=.83+.17*sin(1.88*p.z+time*.37+p.x*.47);
      float occlusion=.07+.93*smoothstep(.35,2.7,abs(mod(p.z-.285*(13.-p.x),10.)-5.));
      float band=1.-smoothstep(.85,1.61,abs(mod(p.z-.285*(13.-p.x),2.5)-1.25));
      mist+=((l*vec3(.54,.87,1.44)+vec3(.68,.89,1.)*length(l)*.16)*falloff*occlusion*(1.+phase*2.)*band+ro*.46)*g;
      t+=delta;
    }
    mist*=delta*.024;
  }
  // Narrow, dusty cones of coloured light from the belfry's highest lancets.
  if(eye.z>32.){
    float stepLen=min(d,39.)/24.;
    for(int i=0;i<24;i++){
      vec3 p=eye+ray*(float(i)+.5)*stepLen;
      float q=p.y-(p.x+18.)*.872;
      float a=abs(mod(p.z+p.x*.23,7.)-3.5);
      mist+=stepLen*.005*vec3(1.,.51,.19)*exp(-a*a*.74-q*q*.107)*smoothstep(39.,41.,p.z);
    }
  }
  gl_FragColor=vec4(mist,1.);
}
