varying vec3 wp,N,base,building;
varying float viewZ;
flat varying float occupied;
varying vec2 st;
flat varying int kind;
uniform float time,swing;
void main(){
  mat3 t=mat3(modelMatrix*instanceMatrix);
  occupied=step(.01,length(modelMatrix[3].xz));
  base=instanceColor;
  kind=int(floor(base.r*.5));
  base.r-=float(kind)*2.;
  N=normalize(t*(normal/vec3(dot(t[0],t[0]),dot(t[1],t[1]),dot(t[2],t[2]))));
  st=uv;
  if(kind==11){
    // Preserve the angle around each cone, including the inverted pinnacles.
    st*=vec2(max(1.,round(length(t[0])*1.15)),max(1.,length(t[1])*.26));
  }
  vec3 p=position;
  if(kind==40){
    float t=time*5.2+instanceMatrix[3].x*66.;
    float wave=.7*sin(t)+.3*sin(1.47*t+3.1*position.y);
    float h=.5+.5*position.y;
    p.xz*=1.1-.73*h;
    p.x+=.43*h*sin(7.*h+time*6.2+t);
    p.y+=h*(.41*wave+.2);
  }
  if(kind==8){
    float f=sin(time*7.+instanceMatrix[3].x*31.)+sin(time*11.+instanceMatrix[3].z*31.);
    p.xz*=.77-.54*p.y;
    p.x+=.10*f*(p.y+1.);
    p.y+=.083*f*(p.y+1.);
  }
  if(kind==10)p.z+=.031*cos(uv.x*31.);
  building=(instanceMatrix*vec4(p,1.)).xyz;
  wp=(modelMatrix*vec4(building,1.)).xyz;
  if(abs(wp.z-57.)<5.4&&abs(wp.x)<5.4&&wp.y>8.5&&wp.y<22.02){
    bool clapper=instanceMatrix[3].y<12.072;
    float angle=swing*(clapper?-1.35:1.);
    mat2 turn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    vec2 pivot=vec2(57.,clapper?12.07:22.32);
    wp.zy=turn*(wp.zy-pivot)+pivot;
    if(clapper)wp.z+=10.25*sin(swing);
    N.zy=turn*N.zy;
  }
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(wp-cameraPosition),1.);
  viewZ=1.+gl_Position.w;
  // Keep the projection linear through clipping. Write precise log depth per fragment.
}
