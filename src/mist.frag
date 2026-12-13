uniform sampler2D depthTex;
uniform mat4 unproject;
uniform vec3 eye;
varying vec2 uv0;
const int panes=PANE_COUNT;
uniform vec4 emitters[2*panes];

// Integral of a narrow shaft, clipped to the glass plane and the scene depth.
float shaft(vec3 ray,vec2 span,vec3 source,vec3 axis,float radius,float extent){
  vec3 o=eye-source;
  vec3 side=o-axis*dot(o,axis),slope=ray-axis*dot(ray,axis);
  float aa=max(.0004,dot(slope,slope));
  float t=-dot(side,slope)/aa;
  float l=dot(o+ray*t,axis);
  float r=radius*(1.+max(l,0.)*.29/extent);
  vec3 q=side+slope*t;
  float d2=dot(q,q)/(r*r);
  if(d2>11.||l< -r||l>extent+r)return 0.;
  float width=r*inversesqrt(aa);
  float through=smoothstep(-width,width,t-span.x)-smoothstep(-width,width,t-span.y);
  float fade=smoothstep(-r,r,l)*(1.-smoothstep(extent*.36,extent,l));
  float speck=.95+.05*sin(l*1.6+time*.41+source.z*1.6);
  return through*fade*speck*(exp(-d2*1.53)+.145*exp(-d2*.4))*min(2.,inversesqrt(aa));
}
vec3 glassLight(vec3 ray,float d,vec4 pane,vec4 light){
  vec3 o=pane.xyz;
  float r=pane.w;
  vec3 axis=normalize(vec3(light.x,-.804,.285));
  vec3 mid=o+axis*(light.y*.5)-eye;
  vec3 nearest=mid-ray*clamp(dot(mid,ray),0.,d);
  if(length(nearest)>light.y*.5+3.*r)return vec3(0.);
  vec2 span=vec2(0.,d);
  float t=(o.x-eye.x)/(abs(ray.x)<.00001?.00001:ray.x);
  if(ray.x*light.x<0.)span.y=min(d,t);else span.x=max(t,0.);
  if(span.x>=span.y)return vec3(0.);
  // Offsets are parallel to the actual glass surface. Each strip fits between its mullions.
  vec3 a=vec3(0.,0.,r),b=vec3(0.,min(r,.10*light.w),0.);
  float e=light.y;
  vec3 c=vec3(.11,.164,.257)*shaft(ray,span,o,axis,.43*r,e)
    +vec3(.049,.095,.189)*shaft(ray,span,o+.57*a+.19*b,axis,.18*r,e)
    +vec3(.139,.031,.042)*shaft(ray,span,o-.47*a-.85*b,axis,.25*r,e)
    +vec3(.18,.128,.071)*shaft(ray,span,o-.42*a+.84*b,axis,.165*r,e)
    +vec3(.054,.091,.171)*shaft(ray,span,o+.39*a-1.6*b,axis,.39*r,e);
  return light.z*c;
}
void main(){
  float z=texture(depthTex,uv0).r;
  vec4 v=unproject*vec4(uv0*2.-1.,z*2.-1.,1.);
  vec3 ray=v.xyz/v.w-eye;
  float d=length(ray);
  ray/=d;
  vec3 a=(vec3(-12.97,0.,-24.98)-eye)/ray;
  vec3 b=(vec3(12.97,21.,24.98)-eye)/ray;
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
      float falloff=sat(.67+p.x*.051);
      float g=.91+.09*sin(1.88*p.z+time*.37+p.x*.47);
      mist+=(l*vec3(.54,.87,1.44)+vec3(.68,.89,1.)*length(l)*.13)*falloff*(1.+phase*2.)*g;
      t+=delta;
    }
    mist*=delta*.012;
  }
  for(int i=0;i<panes;i++)mist+=glassLight(ray,d,emitters[2*i],emitters[2*i+1]);
  gl_FragColor=vec4(mist,1.);
}
