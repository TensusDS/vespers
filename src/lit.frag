uniform sampler2D wallTex,floorTex,bookTex,bannerTex,lampMap,musicTex;
varying vec3 wp,N,base;
varying vec2 st;
flat varying int kind;
vec3 window(vec2 uv,int k) {
  if(k==15)return glass(texture(moonTex,uv).rgb)*base;
  if(k==5)return glass(texture(saintTex,uv).rgb)*base;
  if(k==6)return glass(texture(roseTex,uv).rgb);
  return glass(texture(roseTex,uv*vec2(.5,.4)+.25).rgb)*base;
}
vec3 airlight(vec3 v){
  return mix(vec3(.018,.031,.053),vec3(.135,.225,.338),smoothstep(-.36,.71,v.y));
}
vec3 surface(vec3 v,vec3 n,float dist){
  vec3 p=wp;
  vec3 albedo=base;
  vec3 f=abs(n);
  bool nave=abs(p.x)<13.7 && abs(p.z)<26.;
  bool room=abs(abs(p.x)-40.)<6.28&&abs(abs(p.z)-20.)<6.28;
  bool bell=abs(p.x)<18.45&&abs(p.z-57.)<18.45;
  bool ground=kind==1;
  bool metal=kind==2||kind==16;
  bool flatFloor=ground&&n.y>.8;
  if(kind==8)return vec3(9.,3.45,.54);
  if(kind==9)return base*(1.5+sin(wp.x+time)*.21);
  if(kind==5||kind==6||kind==13||kind==15){
    vec3 pane=window(st,kind);
    if(wp.y<.1)return pane*.39+vec3(.013,.012,.01);
    return pane*(kind==6?2.45:1.72)+vec3(.003,.011,.029);
  }
  vec2 uv=f.y>max(f.x,f.z)?p.xz:f.x>f.z?p.zy:p.xy;
  vec3 ash=texture(wallTex,uv*.218).rgb;
  vec3 paving=texture(floorTex,uv*.226).rgb;
  float bump=.17;
  if(ground){
    albedo*=pow(paving*1.72,vec3(2.2));
    bump=.17;
  }else if(kind==3){
    float grain=sin((uv.y+.013*ash.r)*210.+4.*sin(uv.x*3.1)+ash.b*23.);
    albedo*=.93+grain*.19+(ash.r-.5);
  }else if(kind==17){
    albedo=glass(texture(musicTex,st).rgb)*1.31;
  }else if(kind==7){
    albedo=glass(texture(bookTex,st).rgb)*1.44;
  }else if(kind==10){
    vec2 uvb=st;
    uvb.x+=sin(uvb.x*31.)*.005;
    albedo=glass(texture(bannerTex,uvb).rgb)*(.88+.21*sin(uvb.x*31.))*1.65;
  }else if(kind==14){
    vec2 uvb=vec2(p.x*.34+.5,p.z*.28);
    if(room)uvb=vec2(p.z*.31+.5,p.x*.34);
    albedo=glass(texture(bannerTex,uvb).rgb)*.92;
  }else if(kind==12)albedo*=1.24;
  else if(metal)albedo*=.84+.51*ash.r;
  else {
    float soot=texture(wallTex,p.xy*.058+p.zy*.103).r;
    albedo*=pow(ash*1.38,vec3(2.04))*(.47+.37*paving.r+.48*soot);
    albedo*=1.-.52*exp(-abs(p.y)*.88);
  }
  // Height variation in the slabs breaks up the reflected glass and gilding.
  vec2 db=vec2(dFdx(ground?paving.g:ash.g),dFdy(ground?paving.g:ash.g));
  n=normalize(n-(vec3(db,0.)*mat3(viewMatrix))*bump);
  float up=max(0.,n.y);
  vec3 l=normalize(vec3(1.,.804,-.285));
  vec3 ref=reflect(v,n);
  float facing=max(0.,dot(n,l));
  vec3 key=vec3(.47,.68,1.);
  vec3 illum=key*(.062+.041*n.y+.025*n.x+.015*abs(n.z));
  vec3 glare=vec3(0.);
  if(nave){
    vec3 beam=castSide(p,3.54);
    vec3 ro=castRose(p,3.95);
    illum+=beam*(.075+4.46*facing)+ro*(.07+4.11*max(dot(n,normalize(vec3(-.35,.69,-1.))),0.));
    illum+=key*(.24*facing*sat((p.y+2.)*.068)+.022*up);
    if(flatFloor){
      vec3 r=ref+vec3(db.x,.02,db.y)*.65;
      float t=(sign(r.z)*25.-p.z)/r.z;
      vec2 uvw=p.xy+r.xy*t-vec2(0.,14.47);
      if(length(uvw)<6.13 && t>0.)glare+=glass(textureLod(roseTex,uvw/12.26+.5,4.1).rgb)*.32;
      t=(sign(r.x)*13.-p.x)/r.x;
      vec2 side=p.zy+r.zy*t;
      float u=round(side.x/10.);
      side.x-=u*10.;
      if(abs(u)<=2. && abs(side.x)<3.6 && side.y>=(abs(u)==1.?1.:9.)&&side.y<17.)
        glare+=glass(textureLod(saintTex,vec2(fract(side.x/2.5+.5),fract(side.y*.081)),4.36).rgb)*.29;
    }
  }else if(bell){
    float rad=length(p.xz-vec2(0.,57.));
    illum+=vec3(.85,.38,.16)*(.043+.41*sat(dot(n,normalize(vec3(.64,.22,.52)))));
    illum+=vec3(.32,.68,.94)*.54*sat(dot(n,normalize(vec3(-.72,.24,-.58))));
    illum+=vec3(.26,.083,.051)*(1.-smoothstep(10.,14.,rad));
    if(p.y<5.)illum*=.1;
    if(flatFloor)glare+=vec3(.18,.065,.016)*pow(.5+.5*sin(p.z*2.235+db.x*2.),6.);
  }else if(room){
    vec3 ld=normalize(vec3(sign(p.x),.54,.22));
    float a=1.-smoothstep(1.45,3.8,abs(abs(p.z)-20.+.2*(46.-abs(p.x))));
    illum+=vec3(.49,.68,1.)*(.18+.8*a)*sat(dot(n,ld));
  }else{
    illum+=key*(.068+.35*facing+.14*up)*(.3+.7*smoothstep(-30.,7.,p.y));
    illum*=.49+.51*smoothstep(-60.,12.,p.y);
  }
  float lit=0.;
  float spec=0.;
  if(dist<83.&&p.y>-3.&&p.y<18.&&abs(p.x)<49.&&abs(p.z)<63.){
    vec2 at=(p.xz+64.)/128.;
    vec4 lamp=texture(lampMap,at);
    vec3 delta=lamp.xyz-p;
    float power=lamp.w;
    float sq=dot(delta,delta);
    vec3 dir=normalize(delta);
    float flicker=.95+.05*sin(time*4.6+lamp.z*13.)+.035*cos(time*8.15+lamp.x*7.);
    lit=power*flicker*(.18+max(0.,dot(n,dir)))*2.1/(.69+sq);
    spec=power*pow(sat(dot(normalize(dir-v),n)),metal?33.:58.)*2.7/(1.+sq);
    if(flatFloor)spec+=power*.64*pow(sat(dot(normalize(dir.xz),normalize(ref.xz))),95.)/(1.+sq*.32);
  }
  vec3 amber=vec3(1.,.37,.091);
  illum+=amber*lit;
  illum+=vec3(.37,.33,.31)/(1.46+.76*dist*dist);
  if(metal){
    glare+=albedo*(.012+pow(sat(dot(ref,l)),24.)*1.14+.15*pow(sat(1.-abs(dot(v,n))),4.)+sat(ref.y)*.123);
    albedo*=.29+.12*ash.g;
    if(bell){
      glare+=albedo*pow(sat(dot(ref,normalize(vec3(-.41,.2,-.54)))),22.)*2.;
      albedo*=.38+.96*ash.r;
    }
    glare+=spec*albedo*1.82;
  }
  if(kind==12){glare+=base*.066;albedo*=.71;}
  if(kind==10)glare+=albedo*.18;
  if(kind==7||kind==17)glare+=albedo*.19;
  if(flatFloor)glare*=.41+paving.g;
  return max(vec3(0.),albedo*illum+glare+amber*spec*(ground?.61:.147));
}
void main(){
  if(kind==6&&length(st-.5)>.5)discard;
  if(kind==1 && length(wp.xz-vec2(0.,57.))<9.96)discard;
  vec3 ray=wp-cameraPosition;
  float d=length(ray);
  vec3 v=ray/d;
  vec3 n=normalize(N);
  if(dot(n,v)>0.)n=-n;
  vec3 c=surface(v,n,d);
  float k=1.-exp(-d*(.005+.012*smoothstep(32.,145.,d))*(1.-.6*smoothstep(36.,96.,wp.y)));
  if(kind==5||kind==6||kind==13||kind==9||kind==15)k*=.74;
  vec3 fog=airlight(v);
  fog*=1.-.82*smoothstep(46.,108.,wp.y);
  if(wp.y<-3.)fog*=.26+.74*exp(.058*(wp.y+3.));
  gl_FragColor=vec4(mix(c,fog,k),1.);
}
