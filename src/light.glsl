uniform vec4 houseSite;
uniform vec2 roomKinds;
uniform sampler2D skyline;
vec3 infinity(vec3 ray){
  float u=atan(ray.x,-ray.z)/6.2831853;
  float v=.5+ray.y*4.2;
  vec3 matte=texture(skyline,vec2(.012+fract(u)*.988,clamp(v,.01,.99))).rgb;
  vec3 horizon=vec3(.044,.062,.133)+pow(matte,vec3(2.2))*vec3(.385,.333,.295);
  return mix(horizon,vec3(.003,.005,.014),smoothstep(.028,.202,abs(ray.y)));
}
uniform sampler2D saintTex,roseTex,moonTex;
uniform float time;
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 glass(vec3 c){return pow(max(c,vec3(.001)),vec3(2.15));}
// Projected panels and shafts share a common line of sight to the clerestory.
vec3 castSide(vec3 p,float lod){
  float d=12.97-p.x;
  if(d<0.)return vec3(0.);
  vec2 q=vec2(p.z-.285*d,p.y+.804*d);
  float bay=round(q.x*.1);
  q.x-=bay*10.;
  if(abs(bay)>2.)return vec3(0.);
  float y=abs(bay)==1.?1.04:9.;
  float h=(y<2.?13.1982:7.1982);
  float dx=q.x-round(q.x/2.5)*2.5;
  float edge=min(3.62-abs(q.x),min(q.y-y,y+h-q.y));
  float a=smoothstep(0.,.26,edge)*smoothstep(0.,.24,1.165-abs(dx));
  vec2 pane=vec2(dx/2.34+.5,(q.y-y)/h);
  vec3 v=abs(q.x)>1.25?textureLod(moonTex,pane,lod).rgb:textureLod(saintTex,pane,lod).rgb;
  return a*(.083+glass(v)*vec3(.73,1.16,1.55));
}
