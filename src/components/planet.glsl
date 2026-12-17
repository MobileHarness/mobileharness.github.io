#version 300 es
precision highp float;

// Coordinates are screen pixels, with Y down. view.z is the projected Earth radius.
uniform sampler2D atlas;
uniform vec2 size;
uniform vec4 view;
uniform vec4 orbit; // cos and sin of tilt, minor axis ratio, perspective
uniform vec4 moons[3]; // center, radius and signed depth, in Earth radii
uniform float time;
uniform float night;
out vec4 pixel;

const vec3 sun = vec3(-.792,-.474,.384);
const vec3 hues[3] = vec3[3](vec3(.57,.79,1.),vec3(.34,.95,.83),vec3(1.,.59,.30));
const float pi = 3.14159265;

vec2 globeUV(vec3 n, float meridian) {
  return vec2(fract(meridian+atan(n.x,n.z)/(2.*pi)),
              .5+asin(clamp(n.y,-.988,.988))/pi);
}
// Choose the mip level from projected size. A longitude wrap would otherwise
// read across unrelated regions of the texture atlas at the seam.
float level(float radius){
  return max(0.,log2(float(textureSize(atlas,0).x)/(2.*pi*radius)));
}
vec3 earth(vec3 n) {
  vec3 axis=vec3(.96*n.x+.28*n.y,-.28*n.x+.96*n.y,n.z);
  vec2 uv=globeUV(axis,.646-time/74.);
  float lod=level(view.z);
  vec3 ground=textureLod(atlas,uv*vec2(1.,.4),lod).rgb;
  float lights=textureLod(atlas,uv*vec2(.5,.2)+vec2(0.,.8),max(0.,lod-1.)).r;
  float clouds=textureLod(atlas,uv*vec2(1.,.4)+vec2(-time/460.,.4),lod).r;
  float shade=textureLod(atlas,uv*vec2(1.,.4)+vec2(-time/460.-.003,.398),lod).r;
  float ocean=smoothstep(.02,.17,ground.b-ground.r);
  vec3 water=vec3(.012,.135,.36)+ground*vec3(.18,.55,.7);
  vec3 surface=mix(ground*vec3(1.08,1.06,1.),water,ocean);
  float light=dot(sun,n);
  float dusk=smoothstep(-.14,.19,light);
  float reflection=pow(max(dot(normalize(sun+vec3(0.,0.,1.)),n),0.),36.);
  surface+=vec3(.94,.88,.74)*reflection*ocean*.74;
  surface=mix(surface*(1.-.44*shade),vec3(1.,.996,.97),min(1.,clouds*1.2));
  vec3 day=surface*(.25+.77*sqrt(max(light,0.)))+vec3(.014,.056,.12);
  vec3 dark=vec3(.007,.022,.065)+surface*vec3(.038,.061,.105);
  dark+=vec3(1.,.64,.23)*smoothstep(.11,.44,lights)*(1.-.57*clouds);
  vec3 color=mix(dark,day,dusk);
  float rim=1.-n.z;
  color+=vec3(.05,.29,.65)*rim*rim*(.36+dusk);
  color+=vec3(.46,.91,1.)*pow(rim,5.)*(.39+.87*dusk);
  return color;
}

vec3 rock(vec3 n, int i) {
  vec2 uv=globeUV(n,.23+.31*float(i)-time/21.);
  float albedo=textureLod(atlas,vec2(.502,.8)+uv*vec2(.496,.2),level(view.z*moons[i].z*2.)).r;
  float light=dot(sun,n);
  float terrain=clamp((albedo-.54)*2.25+.47,.15,1.32);
  vec3 tint=hues[i];
  vec3 color=mix(vec3(.035,.045,.096)+tint*.09,
    tint*(.32+.74*sqrt(max(light,0.)))+vec3(.075),smoothstep(-.22,.21,light));
  return color*terrain + tint*(.08+.34*pow(1.-n.z,2.))+.065*max(light,0.);
}

// Composite the orbit over the original homepage sky in both themes.
void over(vec3 rgb, float opacity) {
  float a=clamp(opacity,0.,1.);
  pixel=mix(pixel,vec4(clamp(rgb,0.,1.),1.),a);
}
void moon(vec2 p, int i, float px) {
  vec4 m=moons[i];
  vec2 q=(p-m.xy)/m.z;
  float d=length(q);
  if(d>2.3)return;
  float focus=smoothstep(.48,.76,m.w);
  float aa=px/m.z;
  over(hues[i],focus*.46*exp(-3.*abs(d-1.)));
  over(mix(vec3(.08,.37,.75),hues[i],night),
    focus*.7*(1.-smoothstep(.0,aa*1.4,abs(d-1.34))));
  if(d<1.+aa){
    vec3 n=normalize(vec3(q,sqrt(max(.00001,1.-d*d))));
    over(rock(n,i),1.-smoothstep(1.-aa*.6,1.+aa*.6,d));
  }
}

void main(){
  vec2 screen=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  vec2 p=(screen-view.xy)/view.z;
  float px=1./view.z;
  float r=length(p);
  pixel=vec4(0.);

  // Invert the camera projection to recover a point on the orbit plane.
  vec2 q=vec2(dot(p,orbit.xy),dot(p,vec2(-orbit.y,orbit.x))/orbit.z)/view.w;
  float path=length(q)-1.-orbit.w*q.y;
  float edge=max(fwidth(path),.00001);
  if(r>5.2)return;

  float facing=dot(sun.xy,p/max(.001,r));
  float daylight=smoothstep(-.7,.92,facing);
  float height=max(0.,r-1.);
  over(vec3(.085,.38,.92),(.09+.26*daylight)*exp(-2.3*height)*(1.-smoothstep(1.,2.1,r)));
  over(vec3(.26,.72,1.),(.24+.72*daylight)*exp(-24.*height));
  over(vec3(.84,.97,1.),daylight*exp(-67.*height));

  bool nearSide=q.y>0.;
  float stroke=1.-smoothstep(.0,1.37,abs(path)/edge);
  vec3 orbitColor=mix(vec3(.16,.34,.62),vec3(.63,.88,1.),night);
  over(orbitColor,stroke*(nearSide?.72:.46));
  for(int i=0;i<3;i++)if(moons[i].w<0.)moon(p,i,px);
  if(r<1.+px){
    vec3 n=normalize(vec3(p,sqrt(max(.00001,1.-r*r))));
    over(earth(n),1.-smoothstep(1.-.6*px,1.+.6*px,r));
    if(nearSide)over(vec3(.61,.88,1.),stroke*.38);
  }
  for(int i=0;i<3;i++)if(moons[i].w>=0.)moon(p,i,px);
}
