uniform sampler2D vaultTex,gaiaTex,slateTex,thornsTex,litanyTex;
uniform sampler2D wallTex,floorTex,folioTex,bannerTex,lampMap;
varying vec3 wp,N,base;
varying vec2 st;
flat varying int kind;
uniform sampler2D artwork,shadeTex;
uniform mat4 lightMatrix;
varying vec3 building;
varying float viewZ;
flat varying float occupied;
vec3 jewel(vec2 uv,int index){
  return glass(texture(artwork,vec2(.125*(mod(float(index),4.)+.016+.968*uv.x),.505+.49*uv.y)).rgb);
}
float visibility(vec3 p,vec3 n,float d){
  if(d>31.)return 1.;
  vec3 q=(lightMatrix*vec4(p+n*.042,1.)).xyz*.5+.5;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>=.5)return 1.;
  float lit=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    float s=texture(shadeTex,q.xy+vec2(float(x),float(y))*.00067).r;
    lit+=smoothstep(-.00031,.00016,s-q.z+.00024);
  }
  return mix(.29+.71*lit/9.,1.,max(smoothstep(.39,.5,edge),smoothstep(20.,31.,d)));
}
// Stone mullions, slate, recessed lancets, scattered lit rooms and clerestories.
// The small lights blend into thin bands when they become smaller than a pixel.
vec3 facade(vec3 n,vec3 ray,float d){
  bool tower=kind==39;
  vec2 uv=abs(n.x)>abs(n.z)?wp.zy:wp.xy;
  vec3 brick=texture(wallTex,uv/57.).rgb;
  vec3 roof=texture(slateTex,uv*.017).rgb;
  float light=dot(n,normalize(vec3(.71,.64,-.42)))*.5+.5;
  float rim=pow(1.-abs(dot(n,ray)),4.);
  vec3 moon=vec3(.118,.163,.31)*(.19+.76*light+.39*rim);
  if(tower && st.y>.8){
    float edge=smoothstep(.35,.5,abs(st.x-.5));
    float seam=1.-smoothstep(.012,.036,abs(fract(st.x*4.)-.5));
    float ring=smoothstep(.77,1.,cos(st.y*194.));
    float knurl=(.42*ring+.32*seam+edge)*(.4+brick.r);
    return moon*(.035+glass(roof)*1.63+.23*knurl)+vec3(.029,.021,.013)*edge*ring;
  }
  float bay=tower?st.x*8.:uv.x/9.;
  vec2 tiled=vec2(bay,uv.y/14.);
  vec2 id=floor(tiled), cell=fract(tiled);
  float f=hash(id*.021+floor(wp.xz*.0005));
  float rib=abs(fract(bay)-.5);
  float alias=smoothstep(.12,1.4,length(fwidth(tiled)));
  float band=smoothstep(.82,.93,cell.y);
  float sill=1.-smoothstep(.007,.045,abs(cell.y-.17));
  float glassMask=(1.-smoothstep(.15,.21,rib))*smoothstep(.18,.25,cell.y)
       *(1.-smoothstep(.04,.13,cell.y-.73+rib*.94));
  float cut=1.-.53*glassMask+.42*band+.57*sill+.61*smoothstep(.38,.48,rib);
  if(tower)cut+=1.36*smoothstep(.43,.5,abs(st.x-.5));
  vec3 stoneColor=base*moon*(.28+1.84*brick.r*brick.g)*mix(cut,1.19,alias);
  float occ=step(.84,f)*(.19+.81*hash(id*.067));
  float windows=glassMask*occ*(.59+.4*step(.028,rib));
  float cornice=pow(.5+.5*cos(wp.y*.049),26.);
  float pilaster=.74+.3*cos(bay*6.283185);
  stoneColor*=pilaster+.6*cornice;
  float gallery=pow(.5+.5*cos(wp.y*.088+.83*sin(id.x*.049)),14.);
  float amber=gallery*step(.4,f)*smoothstep(.18,.28,cell.x)*(1.-smoothstep(.71,.81,cell.x));
  float distant=1.-smoothstep(.35,2.1,fwidth(bay));
  windows+=.79*amber*distant;
  float tier=sin(wp.y*.032+floor(wp.x*.006)*.021)*.5+.5;
  windows=mix(windows,.026*tier+.072*gallery,alias);
  if(wp.y>950.)windows*=1.33;
  if(!tower && abs(n.y)>.62)windows=0.;
  vec3 flame=mix(vec3(.81,.248,.055),vec3(.18,.37,.79),step(.954,f));
  return stoneColor+windows*flame*(.19+.56*tier)*(1.+smoothstep(1100.,12000.,d));
}
vec3 window(vec2 uv,int k) {
  if(k==23)return glass(texture(thornsTex,uv).rgb)*base;
  if(k==15)return glass(texture(moonTex,uv).rgb)*base;
  if(k==5)return glass(texture(saintTex,uv).rgb)*base;
  if(k==6)return glass(texture(roseTex,uv).rgb);
  return glass(texture(roseTex,uv*vec2(.5,.4)+.25).rgb)*base;
}
vec3 airlight(vec3 v){
  return mix(vec3(.008,.010,.023),vec3(.025,.037,.089),smoothstep(-.39,.57,v.y));
}
vec3 folio(vec2 tile){
  return glass(texture(folioTex,(tile+.006+.988*st)*.5).rgb);
}
vec3 surface(vec3 v,vec3 n,float dist){
  vec3 p=wp;
  vec3 albedo=base;
  vec3 f=abs(n);
  bool nave=abs(p.x)<13.7 && abs(p.z)<26.;
  bool room=abs(abs(p.x)-40.)<6.28&&abs(abs(p.z)-20.)<6.28;
  bool north=abs(p.x)>15.8&&abs(p.x)<48.4&&p.z< -47.7&&p.z> -84.4&&p.y>9.9;
  bool bell=abs(p.x)<18.45&&abs(p.z-57.)<18.45;
  bool ground=kind==1||kind==42;
  bool metal=kind==2||kind==16;
  bool flatFloor=ground&&n.y>.8;
  if(kind==39||kind==41)return facade(n,v,dist);
  if(kind==45)return base*(.81+.41*texture(wallTex,st*3.).r);
  if(kind==43)return base*1.6;
  if(kind==40)return mix(vec3(5.1,1.3,.09),vec3(.87,.037,.006),smoothstep(.19,.89,st.y));
  if(kind>=33&&kind<=36)return jewel(st,kind-33)*1.52;
  if(kind==37||kind==44){
    vec3 wheel=glass(texture(artwork,.503+st*.494).rgb);
    return wheel*mix(vec3(.86,.64,.59),vec3(.31,.28,.36),step(150.,dist));
  }
  if(kind==38){
    float facing=.5+.5*dot(n,normalize(vec3(.31,.9,.42)));
    float rim=pow(1.-abs(dot(n,v)),2.);
    float streak=texture(slateTex,st*vec2(1.2,.31)).r;
    float tip=smoothstep(.62,1.,st.y);
    return base*(.085+.54*pow(facing,3.)+1.65*pow(rim,2.)+streak*.32)*(.88+.21*sin(time*1.2+wp.y*2.7))+
      vec3(.45,.81,1.)*(pow(facing,11.)+.25*tip);
  }
  if(kind==31){
    vec3 tiles=texture(gaiaTex,st,.22).rgb;
    float r=length(st-.5);
    vec3 patina=texture(wallTex,st*4.).rgb;
    float halo=.75+.31*smoothstep(.04,.3,tiles.r-tiles.b);
    return glass(tiles)*mix(vec3(.97,.91,1.52),vec3(.48,.43,.69),smoothstep(.26,.51,r))*
      (.79+patina.r*.34)*halo;
  }
  if(kind==32){
    vec3 tiles=texture(vaultTex,st,.65).rgb;
    return glass(tiles)*vec3(.53,.44,.61);
  }
  if(kind==18||kind==24){
    bool outer=kind==24;
    // Prefilter subpixel gold tesserae before applying the metal response.
    vec3 fresco=textureGrad(vaultTex,st,1.82*dFdx(st),1.82*dFdy(st)).rgb;
    float gold=smoothstep(.04,.31,fresco.r-fresco.b);
    vec3 midnight=vec3(.008,.01,.024)+glass(fresco)*vec3(.38,.47,.77);
    vec3 ochre=glass(fresco)*vec3(.56,.51,.53);
    vec3 paint=mix(midnight,ochre,gold);
    float relief=.61+.37*abs(n.y)+.21*n.x-.17*n.z;
    return paint*relief*(outer?.23:.53);
  }
  if(kind==8)return mix(vec3(11.,5.6,1.67),vec3(3.54,.78,.054),smoothstep(.31,.91,st.y));
  if(kind==9){
    float grille=1.-.7*smoothstep(.78,.97,cos(st.y*31.416));
    return base*(.86+sin(wp.x+time)*.077)*(.58+.65*texture(wallTex,st).r)*grille;
  }
  if(kind==11){
    vec3 slate=texture(slateTex,st,.16).rgb;
    vec3 silver=normalize(vec3(.72,.79,-.48));
    float rim=pow(1.-abs(dot(n,v)),3.);
    float sheen=pow(max(0.,dot(reflect(v,n),silver)),12.);
    vec3 moonlight=vec3(.089,.146,.299)*(.32+.72*max(0.,dot(n,silver))+.42*rim+sheen);
    return (glass(slate)*1.48+base*.16)*moonlight;
  }
  if(kind==5||kind==6||kind==13||kind==15||kind==23){
    vec3 pane=window(st,kind);
    if(wp.y<.1)return pane*.39+vec3(.013,.012,.01);
    return pane*(kind==6?1.95:kind==15?1.03:1.42)+vec3(.003,.007,.018);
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
  }else if(kind>=25&&kind<=30){
    float index=float(kind-25);
    vec2 grid=vec2(mod(index,3.),1.-floor(index/3.));
    vec3 sheet=texture(litanyTex,(grid+st)/vec2(3.,2.)).rgb;
    albedo=glass(sheet)*(.64+.27*ash.r+.24*paving.g);
    bump=.03;
  }else if(kind==19){
    albedo=folio(vec2(0,1))*1.13;
  }else if(kind==20){
    albedo=glass(texture(artwork,.003+st*.494).rgb)*2.56;
  }else if(kind==21){
    albedo=glass(texture(artwork,vec2(.503,.003)+st*.494).rgb)*2.26;
  }else if(kind==22){
    albedo=folio(vec2(1,1))*1.55;
  }else if(kind==17){
    albedo=folio(vec2(1,0))*1.31;
  }else if(kind==7){
    albedo=folio(vec2(0,0))*1.44;
  }else if(kind==10){
    vec2 uvb=st;
    uvb.x+=sin(uvb.x*31.)*.005;
    albedo=glass(texture(bannerTex,uvb).rgb)*(.88+.21*sin(uvb.x*31.))*1.65;
  }else if(kind==14){
    vec2 uvb=vec2(p.x*.34+.5,p.z*.28);
    if(room)uvb=vec2(p.z*.31+.5,p.x*.34);
    albedo=glass(texture(bannerTex,uvb).rgb)*.92;
  }else if(kind==12)albedo*=.89+.83*ash.g;
  else if(metal)albedo*=.51+1.09*ash.r;
  else {
    if(p.y>28.)ash=mix(ash,texture(wallTex,uv*.044).rgb,smoothstep(28.,45.,p.y));
    float soot=texture(wallTex,p.xy*.058+p.zy*.103).r;
    albedo*=pow(ash*1.38,vec3(2.04))*(.47+.37*paving.r+.48*soot);
    albedo*=1.-.52*exp(-abs(p.y)*.88);
  }
  // Height variation in the slabs breaks up the reflected glass and gilding.
  vec2 db=vec2(dFdx(ground?paving.g:ash.g),dFdy(ground?paving.g:ash.g));
  n=normalize(n-(vec3(db,0.)*mat3(viewMatrix))*bump*(1.-smoothstep(8.,23.,dist)));
  float up=max(0.,n.y);
  vec3 l=normalize(vec3(1.,.804,-.285));
  vec3 ref=reflect(v,n);
  float facing=max(0.,dot(n,l));
  vec3 key=vec3(.38,.49,.93);
  vec3 illum=key*(.047+.032*n.y+.022*n.x+.015*abs(n.z));
  vec3 glare=vec3(0.);
  if(nave){
    vec3 beam=castSide(p,3.54);
    illum+=beam*(.051+3.73*facing);
    illum+=key*(.152*facing*sat((p.y+2.)*.068)+.022*up);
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
  }else if(north){
    float x=abs(p.x),d=47.57-x;
    vec2 win=vec2(p.z+66.-.315*d,p.y-12.+d*.816);
    win.x-=12.*round(win.x/12.);
    float j=round(win.x/3.21);
    win.x-=3.21*j;
    float h=j==0.?11.2054:8.1054;
    vec2 uv=vec2(.5+win.x/(3.02*sign(p.x)),win.y/h);
    float a=smoothstep(0.,.06,min(min(uv.y,uv.x),min(1.-uv.y,1.-uv.x)));
    vec3 pane=j==0.?textureLod(thornsTex,uv,3.83).rgb:p.x>0.?textureLod(moonTex,uv,3.84).rgb:textureLod(saintTex,uv,3.84).rgb;
    vec3 incident=normalize(vec3(sign(p.x),.816,-.315));
    if(x>33.97){
      illum+=key*(.066+.21*sat(dot(n,incident)));
      illum+=(glass(pane)+vec3(.024,.022,.037))*a*(.07+3.51*sat(dot(n,incident)));
      if(flatFloor)glare+=glass(pane)*a*.18;
    }else{
      float w=abs(x-25.-.19*(p.z+84.));
      illum+=key*(.064+.53*sat(dot(n,normalize(vec3(.19,.62,-1.))))*(1.-smoothstep(3.,5.,w))*(1.-smoothstep(-83.,-70.,p.z)));
      illum+=vec3(.67,.26,.12)*.063;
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
    illum+=vec3(.49,.68,1.)*(.128+.59*a)*sat(dot(n,ld));
  }else{
    illum+=key*(.031+.171*facing+.066*up)*(.3+.7*smoothstep(-30.,7.,p.y));
    illum*=.49+.51*smoothstep(-60.,12.,p.y);
  }
  float lit=0.;
  float spec=0.;
  if(dist<83.&&p.y>-3.&&p.y<28.&&abs(p.x)<49.&&abs(p.z)<84.){
    vec2 at=(p.xz*vec2(4.,3.)+256.)/512.;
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
  illum+=amber*lit*.87;
  illum+=vec3(.34,.31,.29)/(1.46+.76*dist*dist);
  if(metal){
    if(kind==2&&p.y>82.)glare+=albedo*(.054+.11*ash.g);
    glare+=albedo*(.012+pow(sat(dot(ref,l)),24.)*1.14+.15*pow(sat(1.-abs(dot(v,n))),4.)+sat(ref.y)*.123);
    albedo*=.29+.12*ash.g;
    if(bell){
      glare+=albedo*pow(sat(dot(ref,normalize(vec3(-.41,.2,-.54)))),22.)*2.;
      albedo*=.38+.96*ash.r;
    }
    glare+=spec*albedo*1.82;
  }
  if(occupied>.5){
    vec3 q=building;
    float side=sign(q.z);
    q.x*=-side;
    q.z=abs(q.z);
    vec3 nn=normalize(cross(dFdx(q),dFdy(q)));
    float roomId=max(0.,side>0.?roomKinds.y:roomKinds.x);
    if(q.z>3.32 && abs(q.x)<6.13 && q.z<11.68){
      vec3 dir=normalize(vec3(.285,.804,1.));
      vec2 projected=q.xy+(11.48-q.z)*vec2(.285,.804);
      float i=round(projected.x/1.52);
      float a=1.-smoothstep(1.48,1.52,abs(i));
      vec2 uv2=vec2(.5+projected.x/1.52-i,(projected.y-.76)/((roomId>=4.?4.60:2.64)-abs(i)*.45));
      a*=smoothstep(0.,.11,uv2.y)*(1.-smoothstep(.86,1.,uv2.y));
      vec3 through=jewel(clamp(uv2,0.,1.),int(roomId+i+5.));
      illum+=vec3(.134,.164,.297)*(.48+sat(dot(nn,dir)));
      illum+=through*(.29+1.41*sat(dot(nn,dir)))*a;
      vec3 warmth=vec3(1.,.352,.112);
      float mystic=1.-smoothstep(.0,4.2,length(q-vec3(0.,2.34,7.44)));
      if(roomId>=4.){
        vec3 crystal=roomId==4.?vec3(.04,.69,1.):roomId==5.?vec3(.44,.07,.29):
          roomId==6.?vec3(1.,.51,.1):vec3(.11,.84,.49);
        illum+=crystal*mystic*mystic*1.14;
      }
      for(int j=0;j<3;j++){
        vec3 delta=(j==0?vec3(0.,.76,4.24):j==1?vec3(-4.83,1.69,7.23):vec3(0.,3.84,7.24))-q;
        if((roomId>=3.&&j==0)||(roomId>=4.&&j==1))continue;
        float flicker=.97+.056*sin(time*7.31+float(j))+.046*cos(time*11.44);
        illum+=warmth*flicker*(j==2?6.1:3.72)*(.19+sat(dot(nn,normalize(delta))))/(.57+dot(delta,delta));
      }
      if(flatFloor)glare+=through*a*.11;
    }else{
      float pool=pow(.5+.5*cos(q.x*.45),4.);
      illum+=vec3(.18,.068,.018)*pool*smoothstep(0.,3.,q.z);
    }
  }
  illum*=mix(visibility(p,n,dist),1.,occupied*.43);
  if(abs(p.x)>52.||abs(p.z)>88.){
    float torchFall=.89+.11*cos((p.x+p.z)*.056);
    if(ground)illum+=vec3(.082,.082,.14)*torchFall;
  }
  if(kind==12){glare+=base*.045;albedo*=.54;}
  if(kind==10)glare+=albedo*.18;
  if(kind>=25&&kind<=30){illum=min(illum,vec3(.69));glare+=albedo*.23;}
  if(kind==7||kind==17||kind==19||kind==20)glare+=albedo*.22;
  if(kind==21||kind==22)glare+=albedo*.34;
  if(flatFloor)glare*=.41+paving.g;
  return max(vec3(0.),albedo*illum+glare+amber*spec*(ground?.61:.147));
}
void main(){
  gl_FragDepth=log2(max(.001,viewZ))/log2(50001.);
  if((kind==37||kind==6||kind==31||kind==32)&&length(st-.5)>.5)discard;
  if(kind==20&&length(st-.5)>.489)discard;
  if(kind==1 && length(wp.xz-vec2(0.,57.))<9.96)discard;
  vec3 ray=wp-cameraPosition;
  float d=length(ray);
  if(d>50000.)discard;
  vec3 v=ray/d;
  vec3 n=normalize(N);
  if(dot(n,v)>0.)n=-n;
  vec3 c=surface(v,n,d);
  // Three spatial scales of atmosphere, from local dust to the distant wall.
  float high=smoothstep(350.,3100.,wp.y);
  float lower=1.-smoothstep(-1280.,-23.,wp.y);
  float attenuation=exp(-d*.000105-.64*(1.-exp(-d*.0026))-.54*lower);
  float veil=exp(-abs(wp.y-76.)*.00181);
  float nearFog=1.-exp(-d*.0012);
  vec3 fog=airlight(v)*(.62+.43*veil);
  float swathe=.84+.16*sin(.006*wp.y+3.1*sin(v.x*8.+v.z*6.));
  fog+=vec3(.046,.068,.134)*veil*nearFog*swathe;
  float stripe=sin(wp.x*.0012+wp.y*.00062+wp.z*.00093);
  float night=.5+.5*stripe;
  vec3 smoke=mix(vec3(.107,.053,.064),vec3(.04,.087,.148),night);
  fog+=smoke*exp(-abs(wp.y-195.)*.0038)*nearFog*(.38+.45*swathe);
  fog+=vec3(.046,.068,.141)*exp(-abs(wp.y+353.)*.003)*nearFog;
  fog+=vec3(.018,.021,.047)*exp(-abs(wp.y-1520.)*.0018)*nearFog;
  fog*=1.-.73*lower;
  fog*=1.-.39*high;
  if(kind==9||kind==45||kind==39||kind==41||kind==6||kind==11||kind==5||kind==15||kind==23)
    attenuation=pow(attenuation,.67);
  if(kind==31||kind==32||kind==37||kind==24||kind==2)attenuation=pow(attenuation,.43);
  vec3 result=mix(fog,c,attenuation);
  if(d>3800.){
    float horizon=1.-smoothstep(.02,.13,abs(v.y));
    float fade=smoothstep(3800.,50000.,d);
    result=mix(result,infinity(v),fade+(1.-fade)*.47*horizon*smoothstep(4400.,19400.,d));
  }
  gl_FragColor=vec4(result,1.);
}
