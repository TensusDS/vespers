uniform sampler2D colorTex,depthTex,shafts,halo;
uniform vec2 pixel;
uniform float time;
varying vec2 uv0;
float zAt(vec2 uv){return .095/(1.-texture(depthTex,uv).r*(1.-.095/2250.));}
void main(){
  vec2 p=uv0-.5;
  float depth=zAt(uv0);
  float ao=0.;
  float rad=min(44.,.24/pixel.y/max(depth,.66));
  for(int i=0;i<6;i++){
    float a=float(i)*2.39996;
    vec2 k=vec2(cos(a),sin(a))*pixel*(rad*(.24+.15*float(i))+1.);
    vec2 dz=depth-vec2(zAt(uv0+k),zAt(uv0-k));
    vec2 occ=smoothstep(.008,.22,dz)*(1.-smoothstep(.26,1.35,dz));
    ao+=max(.0,occ.x+occ.y-.8*smoothstep(.01,.12,-min(dz.x,dz.y)));
  }
  vec3 col=texture(colorTex,uv0).rgb*(1.-.65*clamp(ao/6.,0.,1.)*(1.-smoothstep(13.,31.,depth)));
  vec3 fog=vec3(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)fog+=texture(shafts,uv0+vec2(float(i),float(j))*pixel*2.).rgb;
  col+=fog/9.+texture(halo,uv0).rgb*.31;
  col*=max(.41,1.088-dot(p,p)*1.23);
  col=max(vec3(.0),col-.005);
  // A soft shoulder preserves the lead lines in bright windows.
  col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  col=pow(clamp(col,0.,1.),vec3(.481));
  col+=vec3(.007,.009,.016);
  col+=.016*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
  gl_FragColor=vec4(col,1.);
}
