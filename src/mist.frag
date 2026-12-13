uniform sampler2D depthTex;
uniform mat4 unproject;
uniform vec3 eye;
varying vec2 uv0;
// Integrate a bundle of light along the camera ray, clipped to the first opaque surface.
float shaft(vec3 ray,float depth,vec3 source,vec3 axis,float radius,float extent){
  axis=normalize(axis);
  vec3 o=eye-source;
  vec3 side=o-axis*dot(o,axis),slope=ray-axis*dot(ray,axis);
  float aa=max(.0004,dot(slope,slope));
  float t=-dot(side,slope)/aa;
  float l=dot(o+ray*t,axis);
  if(l< -radius||l>extent+radius)return 0.;
  float r=radius*(1.+max(l,0.)*.017);
  vec3 q=side+slope*t;
  float d2=dot(q,q)/(r*r);
  float width=r*inversesqrt(aa);
  float through=smoothstep(-width,width,t)-smoothstep(depth-width,depth+width,t);
  float fade=smoothstep(-r,r,l)*(1.-smoothstep(extent*.32,extent,l));
  float speck=.91+.09*sin(l*1.6+time*.41+source.z*1.6);
  return through*fade*speck*(exp(-d2*1.53)+.17*exp(-d2*.28))*min(2.,inversesqrt(aa));
}
vec3 fan(vec3 ray,float d,vec3 o,vec3 axis,float extent,float size){
  vec3 a=vec3(axis.z,0.,-axis.x)*size;
  vec3 b=vec3(0.,size,0.);
  return vec3(.111,.162,.254)*shaft(ray,d,o,axis,.56*size,extent)+
    vec3(.062,.101,.224)*shaft(ray,d,o+a*.8+b*.33,axis,.18*size,extent)+
    vec3(.161,.052,.045)*shaft(ray,d,o-a*1.63-b*.14,axis,.34*size,extent)+
    vec3(.211,.145,.074)*shaft(ray,d,o-a*2.35+b*1.84,axis,.183*size,extent)+
    vec3(.061,.093,.173)*shaft(ray,d,o+a*1.92+b*.71,axis,.84*size,extent);
}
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
    mist*=delta*.011;
    vec3 side=vec3(-1.,-.804,.285);
    mist+=fan(ray,d,vec3(12.88,12.36,-10.),side,24.,1.11)*.72;
    mist+=fan(ray,d,vec3(12.88,13.13,10.),side,24.,1.12)*.77;
    mist+=fan(ray,d,vec3(12.88,14.18,0.),side,26.,.83)*.47;
    mist+=fan(ray,d,vec3(-2.41,15.1,-24.86),vec3(.35,-.69,1.),30.,1.28)*.36;
    mist+=fan(ray,d,vec3(2.46,12.82,-24.86),vec3(.35,-.69,1.),25.,1.1)*.26;
  }
  if(d>29.&&eye.z< -24.){
    vec3 axis=vec3(-1.,-.92,.19);
    mist+=fan(ray,d,vec3(87.,96.,-167.),axis,166.,7.53)*.17;
    mist+=fan(ray,d,vec3(87.,108.,-191.),axis,174.,6.14)*.105;
  }
  if(abs(eye.x)>26.&&eye.z< -40.){
    float s=sign(eye.x);
    vec3 axis=vec3(-s,-.816,.315);
    for(int i=-1;i<2;i++){
      mist+=fan(ray,d,vec3(47.51*s,19.84,-66.+12.*float(i)),axis,17.1,.89)*.81;
    }
  }
  if(abs(eye.x)>24.&&abs(abs(eye.z)-20.)<10.){
    float s=sign(eye.x);
    mist+=fan(ray,d,vec3(s*45.78,4.76,sign(eye.z)*20.+s*2.67),vec3(-s,-.54,-.22),10.75,.48)*.55;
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
