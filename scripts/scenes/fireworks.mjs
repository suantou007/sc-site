// 跨年灯舞广场 · 蓝鲸。沿用广场的鲸身曲面、鳍与尾部关节和喷泉弹道。
import * as T from 'three';
import {whale} from './whale-data.mjs';

const vertexShader=`
attribute vec3 ice;
attribute vec2 joint;
attribute vec3 seed;
uniform float time, level, pixels;
varying vec3 glow;
varying float flash;
const float tau=6.2831853;

vec2 spin(vec2 v,float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c)*v;
}
float caudal(float t){return .36*sin(t*2.19-2.2)-.095;}
float finAngle(float t,float g){return .29*cos(1.67*t+(g==2.?0.:.82))*(g==2.?1.:-1.);}
vec3 swim(vec3 p, float g, float f, float t) {
  float u=2.19*t;
  if(g==2. || g==3.) {
    float s=g==2.?1.:-1.;
    vec2 root=vec2(.02,s*.233);
    p.yz=root+spin(p.yz-root,finAngle(t,g));
    p.x+=f*.042*sin(u-1.07*s);
  }
  float x=g==1.?.916:min(.916,p.x);
  float flex=smoothstep(.18,.916,x);
  p.xy=vec2(.67,-.013)+spin(p.xy-vec2(.67,-.013),caudal(t)*flex);
  p.y+=.036*sin(u-x*1.88)+.097*flex*sin(u-1.71);
  p.z+=.057*cos(u*.53-x*2.1)+.087*flex*cos(u-2.09);
  p.yz=spin(p.yz,.102*cos(1.16*t-.88*x));
  return p;
}

void main(){
  float q=seed.x, a=seed.y, b=seed.z;
  float g=joint.x, t=time+5.35;
  float sway=.36+.195*sin(.656*t-.34);
  vec3 p=position, tint;
  float size=1.;
  if(g>=0.){
    p=swim(p,g,joint.y,t);
    vec3 N=normal;
    float x=g==1.?.916:min(.916,position.x);
    if(g==2.||g==3.)N.yz=spin(N.yz,finAngle(t,g));
    N.xy=spin(N.xy,caudal(t)*smoothstep(.18,.916,x));
    N.yz=spin(N.yz,.102*cos(1.16*t-.88*x));
    N.xz=spin(N.xz,-sway);
    p.xz=spin(p.xz,-sway);
    vec3 eye=normalize(-(modelViewMatrix*vec4(p,1.)).xyz);
    float d=dot(normalize(normalMatrix*N),eye);
    float rim=exp(-22.*d*d);
    float lit=.11+.84*smoothstep(-.24,.09,d)+.47*rim;
    tint=(ice+vec3(.094,.117,.11)*rim)*lit;
    if(g==2.||g==3.)tint+=.17*ice;
    size*=1.-.17*smoothstep(.0,.4,-d);
  }else if(g==-1.){
    // Pressure is sampled at emission to keep every droplet on its arc.
    float speed=.712+.083*b;
    float u=fract(q+t*speed);
    float born=t-u/speed;
    float pulse=.5+.5*cos(2.3*(born-4.84));
    float pressure=mix(.35+.63*pulse*pulse,1.27+.09*pulse,level);
    p=swim(vec3(-.622,.267,0.),0.,0.,t);
    float jet=.021*u+(.119+.253*b)*pressure*u*u;
    p+=vec3(cos(tau*a)*jet+.13*u*u,
      (1.51*u-1.54*u*u)*pressure*(.75+.38*b),sin(tau*a)*jet);
    p.xz=spin(p.xz,-sway);
    float drop=smoothstep(.002,.082,u)*(1.-smoothstep(.58,.987,u));
    tint=vec3(.42+.4*b,.85,1.)*drop*min(1.,pressure*1.17);
    size=.84;
  }else if(g==-2.){
    // Three ripples of lights stay close to the circular display base.
    float ring=floor(3.*b), angle=tau*q;
    float wave=sin(8.*angle-2.*t+ring)+.45*sin(17.*angle+t);
    float r=.53+.225*ring+.024*wave+.053*a;
    p=vec3(r*cos(angle),-.876+.026*wave+.044*a,r*sin(angle));
    tint=mix(vec3(.05,.21,.9),vec3(.28,.94,1.),.5+.33*wave)*(.34+.46*a);
    size=.84;
  }else{
    // Two small golden shells behind the whale. Each ray leaves a short trail.
    float u=fract(.245*time+(g==-3.?.31:.82));
    float age=max(0.,u-.115*joint.y);
    p+=ice*(1.-exp(-5.*age))-.21*vec3(0.,age*age,0.);
    tint=vec3(1.,.55+.32*a,.25+.31*a)*(1.-.79*joint.y);
    tint*=smoothstep(.0,.04,age)*(1.-smoothstep(.29,.74+.19*b,u));
    size=1.34-.56*joint.y;
  }
  if(g>=-1.)p+=vec3(.048*cos((t-.7)*.31),.035*sin(t*1.42),.063*sin(t*.85));
  float twinkle=.91+.067*sin(2.7*t+q*tau)+.055*sin(4.4*t+a*tau);
  flash=step(.956,b)*pow(max(0.,cos(tau*a+t*2.35)),12.);
  glow=pow(max(tint,vec3(0.)),vec3(1.28))*twinkle;
  vec4 view=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*view;
  float width=pixels*length(modelViewMatrix[0].xyz)/max(.1,-view.z);
  gl_PointSize=clamp(.057*width*size*(1.+flash*.67),1.8,42.);
}
`;

const fragmentShader=`
varying vec3 glow;
varying float flash;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float r=dot(uv,uv);
  if(r>1.)discard;
  vec3 light=glow*(1.35*exp(-41.*r)+.204*exp(-7.4*r)+.083*exp(-2.96*r));
  light+=flash*glow*pow(max(0.,1.-min(abs(uv.x),abs(uv.y))),26.)*(1.-r);
  gl_FragColor=vec4(min(light,vec3(.988)),min(1.,max(light.r,max(light.g,light.b))));
}
`;

export function buildFireworks(){
  const body=whale(7168), spray=352, sea=840, rays=32, trail=9;
  const count=body.length+spray+sea+2*rays*trail;
  const geometry=new T.BufferGeometry();
  const make=(name,n=3)=>{
    const attr=new T.BufferAttribute(new Float32Array(count*n),n);
    geometry.setAttribute(name,attr);
    return attr;
  };
  const pos=make('position'),norm=make('normal'),ice=make('ice'),joint=make('joint',2),seed=make('seed');
  for(let i=0;i<count;i++){
    seed.setXYZ(i,(i*.61803398875+.37)%1,(i*.754877666+.77)%1,(i*.329317+.14)%1);
    if(i<body.length){
      const {p,n,c,g,f}=body[i];
      pos.setXYZ(i,...p);
      norm.setXYZ(i,...n);
      ice.setXYZ(i,...c);
      joint.setXY(i,g,f);
    }else if(i<body.length+spray+sea){
      // The viewer uses the resting positions to compute the orbit framing.
      const jet=i<body.length+spray;
      pos.setXYZ(i,jet?-.622:0,jet?.87:-.94,0);
      joint.setXY(i,jet?-1:-2,0);
    }else{
      const j=i-body.length-spray-sea, ray=Math.floor(j/trail);
      const left=ray<rays, y=2*((ray%rays)+.5)/rays-1;
      const radius=left?.18:.255, a=ray*2.399963, r=radius*Math.sqrt(1-y*y);
      pos.setXYZ(i,left?-.93:.46,left?.47:.56,-.53);
      ice.setXYZ(i,r*Math.cos(a),radius*y,r*Math.sin(a));
      joint.setXY(i,left?-3:-4,(j%trail)/(trail-1));
    }
  }
  const uniforms={time:{value:0},level:{value:0},pixels:{value:1}};
  const material=new T.ShaderMaterial({
    uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false,toneMapped:false,
    blending:T.CustomBlending,blendSrc:T.OneMinusDstColorFactor,blendDst:T.OneFactor,
    blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor
  });
  const lights=new T.Points(geometry,material), size=new T.Vector2();
  lights.position.y=1.5;
  lights.scale.setScalar(1.59);
  lights.onBeforeRender=(renderer,scene,camera)=>{
    uniforms.pixels.value=renderer.getDrawingBufferSize(size).y*.5*camera.projectionMatrix.elements[5];
  };
  const root=new T.Group();
  root.add(lights);
  root.userData.baseY=0;
  root.userData.tick=(t,level=0)=>{
    uniforms.time.value=t;
    uniforms.level.value=level;
  };
  return root;
}
