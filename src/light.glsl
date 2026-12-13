uniform sampler2D saintTex,roseTex,moonTex;
uniform float time;
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 glass(vec3 c){return pow(max(c,vec3(.001)),vec3(2.15));}
// Projected panels and shafts share a common line of sight to the clerestory.
vec3 castSide(vec3 p,float lod){
  float d=13.-p.x;
  vec2 q=vec2(p.z-.285*d,p.y+.804*d);
  float bay=round(q.x*.1);
  q.x-=bay*10.;
  float y=abs(bay)==1.?1.:9.;
  float h=(y==1.?13.17:7.18);
  float dx=q.x-round(q.x/2.5)*2.5;
  float edge=min(3.62-abs(q.x),min(q.y-y,y+h+.6-q.y));
  float a=smoothstep(-.26,.28,edge)*smoothstep(0.,.24,1.165-abs(dx));
  vec2 pane=vec2(dx/2.34+.5,(q.y-y)/h);
  vec3 v=abs(q.x)>1.25?textureLod(moonTex,pane,lod).rgb:textureLod(saintTex,pane,lod).rgb;
  return a*(.083+glass(v)*vec3(.73,1.16,1.55));
}
vec3 castRose(vec3 p,float lod){
  float d=25.+p.z;
  vec2 q=vec2(p.x-.35*d,p.y+.69*d-14.47)/12.22;
  return (1.-smoothstep(.475,.515,length(q)))*glass(textureLod(roseTex,q+.5,lod).rgb);
}
