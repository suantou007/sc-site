import * as THREE from 'three';
import {seaBloom} from './jelly.js';
import {glyphs} from './glyphs.js';
const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
import {lakeLayer} from './lake.js';

// One world-space simulation for the courtyard and the sky deck. A star and
// its ribbon sample the same flight equation; younger embers detach from it.
const TAU = Math.PI * 2, PHI = 2.39996322973;
const GATLING_SHOTS=24, GATLING_STEP_MS=240, GATLING_STEP=GATLING_STEP_MS*.001;
export const GATLING_DURATION_MS=GATLING_SHOTS*GATLING_STEP_MS;
const rand = (a, b) => a + (b - a) * Math.random();
const pick = list => list[Math.floor(Math.random() * list.length)];
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ivory = [1,.93,.72], champagne = [1,.73,.32], gold = [1,.5,.115];
const copper = [1,.255,.045], rose = [1,.095,.32], pink = [1,.31,.65];
const lavender = [.68,.365,1], blue = [.2,.48,1], aqua = [.12,.91,1];
const mint = [.22,1,.63], silver = [.81,.93,1];
const saffron=[1,.625,.19], honey=[1,.485,.112], candle=[1,.815,.49];
const scarlet=[1,.055,.128], fuchsia=[1,.123,.567], jade=[.055,1,.554];
const iris=[.48,.265,1], azure=[.119,.581,1], platinum=[.865,.94,1];
// One continuous ribbon of colour crosses both edges of each hollow stroke.
const ruby=[1,.025,.11], amber=[1,.44,.024], peacock=[.02,.96,.76],
  sapphire=[.032,.31,1], violet=[.47,.052,1], azalea=[1,.035,.46];
const greetingRamps={
  '2027':[azalea,ruby,amber,[1,.78,.12],peacock,sapphire,violet,azalea],
  '跨年了':[violet,sapphire,peacock,[.98,.84,.19],amber,ruby,azalea],
  '新年快乐':[ruby,amber,[1,.79,.12],azalea,violet,sapphire,peacock,[1,.76,.14],ruby],
  '生日快乐':[azalea,amber,pink,violet,azure,peacock]
};
const jewelSets=[
  [scarlet,champagne,jade,ivory],[azure,pink,champagne,silver],
  [jade,fuchsia,aqua,candle],[iris,saffron,scarlet,silver]
];
const palettes={
  ocean:[[.055,.288,1],[.042,.84,1],platinum,[.17,.47,1]],
  lotus:[scarlet,pink,candle,platinum],
  lilac:[iris,lavender,aqua,platinum],
  mint:[jade,aqua,candle,platinum],
  orchid:[fuchsia,pink,aqua,lavender],
  sapphire:[azure,aqua,scarlet,champagne],
  emerald:[jade,platinum,iris,rose],
  amber:[saffron,scarlet,candle,[1,.28,.121]]
};
const spectrum = [rose, gold, mint, aqua, lavender, pink];
const peonies = [[rose,pink,champagne],[aqua,blue,pink],[lavender,pink,silver],[rose,copper,mint]];

// iPath = initial position and birth time, iFlight = velocity and lifetime,
// iForce = drag, gravity, drift, curl. iLight and iStyle are photometric.
const flightShader = `
uniform float uNow, uHeight;
attribute vec4 iPath, iFlight, iForce, iLight, iStyle;
varying vec3 vColor;
varying float vLight, vMode;
vec3 path(float t) {
  float d=iForce.x;
  float f=d<.001 ? t : (1.-exp(-d*t))/d;
  vec3 p=iPath.xyz+iFlight.xyz*f;
  if(iStyle.w==15. || iStyle.w==16.)return p+vec3(iForce.z,-iForce.y/d,iForce.w)*(t-f);
  p.y-=.5*iForce.y*t*t;
  p.x+=iForce.z*t*t/(1.+t);
  if (iForce.w>.001) {
    float phi=(iStyle.w==7. || iStyle.w==12.?2.75:7.)*t+iStyle.z;
    p.xz+=iForce.w*t/(1.+t)*vec2(sin(phi), cos(phi));
  }
  return p;
}
float blink(float age) {
  return .5+.5*sin(iStyle.z*3.1+age*(21.+mod(iStyle.z,30.)));
}
// Sample the star's colour at the time it left each part of its trail.
// 7 brocade, 8 colour-changing core, 9 small shells, 10 silver,
// 11 short ruby stars, 12 drooping willow.
vec3 fireColour(float mode,float q){
  vec3 c=iLight.rgb;
  if(mode==7. || mode==12.) {
    vec3 warm=mix(vec3(1.,.82,.41),c,smoothstep(.025,.26,q));
    return mix(warm,vec3(1.,.344,.048),smoothstep(.295,.83,q));
  }
  if(mode==8. || mode==9. || mode==11.) {
    float j=.034*sin(iStyle.z*1.17);
    bool ocean=iStyle.z>=100. && iStyle.z<200.;
    vec3 finalColour=ocean ? vec3(.8,.96,1.) : vec3(1.,.906,.726);
    vec3 base=mix(ocean?vec3(.448,.773,1.):vec3(1.,.69,.225),c,smoothstep(.058,.25,q+j));
    vec3 middle=mode==8.?c.gbr:c.brg;
    if(ocean)middle=c.g>.68 ? vec3(.068,.357,1.) : vec3(.072,.93,1.);
    if(iStyle.z>=200.)middle=c.g>.45 ? vec3(1.,.073,.125) : vec3(1.,.665,.193);
    if(mode==8.)base=mix(base,middle,smoothstep(.398,.544,q+j));
    if(mode==9.)base=mix(base,middle,smoothstep(.489,.72,q+j));
    return mix(base,finalColour,smoothstep(.62,.91,q+j));
  }
  if(mode==10.)return mix(c,vec3(.49,.715,1.),smoothstep(.47,1.,q));
  return c;
}
`;

const trailVS = flightShader + `
varying vec4 vBand;
void main(){
  float age=uNow-iPath.w;
  float life=iFlight.w;
  if(age<0. || age>life+iStyle.y) {gl_Position=vec4(2.,2.,2.,1.); return;}
  float oldest=max(0.,age-iStyle.y);
  float t=mix(min(age,life),oldest,position.x);
  float lag=(age-t)/iStyle.y;
  float q=t/life;
  vec3 world=path(t);
  vec4 p=projectionMatrix*modelViewMatrix*vec4(world,1.);
  vec4 p2=projectionMatrix*modelViewMatrix*vec4(path(t+.014),1.);
  if(p.w<.12 || p2.w<.12){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec2 aspect=vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);
  vec2 along=(p2.xy*p.w-p.xy*p2.w)*aspect;
  vec2 side=vec2(-along.y,along.x)*inversesqrt(dot(along,along)+.00000001);
  float width=.5*uHeight*projectionMatrix[1][1]*iStyle.x/p.w;
  float m=iStyle.w;
  float envelope=(1.-smoothstep(.36,1.,lag))*(1.-smoothstep(.67,1.,q));
  // Brocade breaks apart into suspended grains. The fading core no
  // longer paints an uninterrupted line all the way to the ground.
  if(m==7. || m==12.)envelope*=1.-.85*smoothstep(.21,.7,q);
  if(m==15.)envelope*=(1.-smoothstep(.62,1.,age/life))*(1.-.62*lag);
  if(m==11.)envelope*=1.-.78*smoothstep(.19,.57,q);
  // Bring up the colour once the pellet has cleared the barrel.
  if(m==18.)envelope*=.70+.62*smoothstep(.04,.28,q);
  float textureNoise=1.+.173*sin(iStyle.z+34.*t)+.076*sin(65.*t);
  p.xy+=position.y*side/aspect*clamp(width,4.1,22.)*(1.-lag*.26)*p.w/uHeight;
  gl_Position=p;
  vBand=vec4(lag,position.y,t*74.+iStyle.z,q);
  vMode=m;
  vColor=fireColour(m,q);
  if(m==15.)vColor*=mix(vec3(1.),vec3(1.,.57,.19),smoothstep(.22,.94,lag));
  if(m==0.)vColor=mix(vColor,vec3(.95,.43,.071),lag*.18);
  vLight=iLight.w*envelope*textureNoise*(1.-.64*lag);
}
`;
const trailFS = `
varying vec4 vBand;
varying vec3 vColor;
varying float vLight,vMode;
void main(){
  float u=abs(vBand.y);
  float filament=exp(-47.*u*u);
  float halo=exp(-4.25*u*u);
  float heat=1.;
  if(vMode==7.||vMode==12.||vMode==10.){
    float cells=sin(vBand.z*1.79)+sin(vBand.z*2.76+.31)+.69*cos(vBand.z*4.05);
    heat+=cells*.155;
    if(vMode!=10.)heat*=1.-smoothstep(.23,.80,vBand.w)*smoothstep(-.8,.75,cells);
  }
  if(vMode==15.)heat*=.93+.28*sin(vBand.z*.89)-.31*smoothstep(.10,.94,vBand.x);
  vec3 rgb=vColor*(.255*halo+.98*filament);
  vec3 hot=vMode==7.||vMode==12.?vec3(.34,.198,.11):vec3(.48,.45,.42);
  if(vMode==14.)hot=vec3(.32,.089,.004);
  if(vMode==18.)hot=vColor*.34;
  rgb+=hot*filament*filament*(1.-vBand.x);
  gl_FragColor=vec4(rgb*vLight*heat,1.);
}
`;
const sparkVS = flightShader + `
void main() {
  float t=uNow-iPath.w;
  float q=t/iFlight.w;
  gl_PointSize=1.;
  if (q<0. || q>1.) {gl_Position=vec4(2.,2.,2.,1.);return;}
  vMode=iStyle.w;
  float flash=blink(t);
  float fade=1.-smoothstep(.56,1.,q);
  float diameter=iStyle.x;
  vec3 p=path(t);
  vColor=iLight.rgb;
  if(vMode==18.) {
    // Gatling comet. Carry the bright bead all the way into its break.
    fade=.73+.10*flash+.52*smoothstep(.04,.24,q)+.45*smoothstep(.87,1.,q);
    diameter*=.53+.29*smoothstep(.04,.24,q)+.34*smoothstep(.90,1.,q);
  } else if(vMode==17.) {
    float shimmer=.5+.5*sin(iStyle.z+4.1*t);
    fade=(.63+.31*shimmer+.26*flash)*smoothstep(0.,.052,q)*(1.-smoothstep(.81,1.,q));
    p.y-=pow(smoothstep(.86,1.,q),2.)*.62;
    p.y+=sin(iStyle.z+t*3.65)*.024;
    diameter*=.81+.23*shimmer;
  } else if(vMode>=15.) {
    fade=(vMode==16.?.22+.92*flash:.92+.16*flash)*(1.-smoothstep(.67,1.,q));
    diameter*=1.-.79*smoothstep(.5,1.,q);
    vColor=mix(vColor,vec3(1.,.46,.11),smoothstep(.61,1.,q));
  } else if(vMode==14.) {
    fade*=.91+.18*flash;
    vColor=mix(vColor,vec3(1.,.284,.026),smoothstep(.28,.92,q));
    diameter*=1.-.34*q;
  } else if(vMode>=13.){
    // A succession of hot flashes with dark gaps makes the falling
    // residue read as grit, not evenly spaced bulbs.
    float pop=flash*flash*flash;
    float glint=.5+.5*sin(t*13.+iStyle.z);
    fade=(.14+1.40*pop+.31*glint)*(1.-smoothstep(.53,1.,q));
    diameter*=.77+.48*pop;
    vColor=mix(vColor,vec3(1.,.91,.69),pop*.52);
  } else if(vMode>=7.) {
    vColor=fireColour(vMode,q);
    fade=(.91+.13*flash)*(1.-smoothstep(.71,1.,q));
    if(vMode==7. || vMode==12.) {
      fade*=1.-.87*smoothstep(.24,.61,q);
      fade+=.48*flash*flash*flash*smoothstep(.36,.53,q)*(1.-smoothstep(.78,.98,q));
      diameter*=1.-.39*smoothstep(.4,.92,q);
    } else if(vMode==8. || vMode==9.){
      float gap=(vMode==8.?.448:.566)+.033*sin(iStyle.z);
      fade*=1.-.82*(1.-smoothstep(.006,.063,abs(q-gap)));
      diameter*=.94+.22*flash;
    }
  } else if (vMode==4.) {
    // Each glyph is a shower of persistent shell stars, not a billboard.
    float scatter=1.-smoothstep(.01,.13,q);
    float drift=smoothstep(.71,1.,q);
    float sheen=pow(max(0.,sin(3.25*t-.30*iPath.x+.18*iPath.y)),20.);
    p+=vec3(sin(iStyle.z),cos(1.7*iStyle.z),sin(2.*iStyle.z))*scatter*iStyle.y;
    p.y-=drift*(2.35+1.1*sin(iStyle.z));
    p.x+=drift*sin(iStyle.z)*1.4;
    diameter*=1.+.23*sheen;
    fade=(.72+.32*flash+.31*sheen)*(1.-smoothstep(.74,1.,q));
    if(iStyle.z>93. && sheen>.025) {
      vMode=19.;
      diameter*=1.+1.38*sheen;
    }
  } else if(vMode==6.) {
    fade=smoothstep(0.,.16,q)*pow(1.-q,1.3);
    diameter*=.72+.78*q;
  } else if(vMode==3.) {
    fade=pow(1.-q,1.4);
    diameter*=.47+.84*sqrt(q);
  } else if(vMode==2.) {
    fade=pow(1.-q,1.8);
    diameter*=.87+.5*q;
  } else if(vMode==1.) {
    fade*=.14+.99*flash*flash;
  } else if(vMode==5.) {
    fade*=.58+.42*flash;
    vColor=mix(vColor,vec3(1.,.22,.045),smoothstep(.14,.93,q));
    diameter*=1.-.43*q;
  } else {
    fade*=.87+.21*flash;
    vColor=mix(vColor,vec3(1.,.92,.8),.52*smoothstep(.43,.92,q));
  }
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
  if (clip.w<.16) {gl_Position=vec4(2.,2.,2.,1.);return;}
  gl_Position=clip;
  float size=.5*uHeight*projectionMatrix[1][1]*diameter/clip.w;
  float lower=vMode==4.?3.4:(vMode==0.?4.65:2.35);
  gl_PointSize=clamp(size,lower,vMode==3.||vMode==6.?172.:(vMode==2.?115.:46.));
  vLight=iLight.w*fade*clamp(size/lower,.4,1.);
}
`;
const sparkFS = `
varying float vMode,vLight;
varying vec3 vColor;
void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float r=dot(p,p);
  if (r>=1.) discard;
  vec3 outColor;
  if(vMode==4.||vMode==19.) {
    outColor=vColor*(1.23*exp(-26.*r)+.266*exp(-4.6*r))+.11*vec3(1.,.84,.65)*exp(-78.*r);
    if(vMode==19.) {
      float ray=exp(-14.*min(p.x,p.y))*(1.-r)*(1.-r);
      outColor+=ray*(.72*vColor+vec3(.51,.46,.36));
    }
  } else if(vMode==17.) {
    outColor=vColor*(1.58*exp(-26.*r)+.38*exp(-4.*r));
  } else if(vMode==6.) {
    float haze=.74-.21*sin(p.x*6.+p.y*4.)+.12*sin(p.y*13.-p.x*11.);
    outColor=vColor*haze*exp(-3.1*r)*(1.-r);
  } else if(vMode==3.) {
    outColor=vColor*exp(-4.5*r)*(1.-r);
  } else if(vMode==14.) {
    outColor=vColor*(exp(-28.*r)*1.17+.38*exp(-4.6*r));
  } else if(vMode>=7.){
    float core=exp(-52.*r);
    float bloom=exp(-12.*r);
    float glare=exp(-3.5*r);
    outColor=vColor*(1.17*core+.44*bloom+.12*glare);
    outColor+=vec3(1.,.964,.883)*.71*core*core;
  } else {
    float orb=exp(-32.*r);
    float haze=exp(-4.*r)*.226;
    outColor=vColor*(orb+haze)+vec3(.79,.76,.63)*orb*orb;
  }
  gl_FragColor=vec4(outColor*vLight,1.);
}
`;

// Bounded interleaved buffers. One triangle strip instance per trail and a
// single points batch per class. Nothing is allocated per star per frame.
function pool(scene, uniforms, capacity, segments, name) {
  const trail = segments > 0, stride = 20;
  const geom = trail ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry();
  const Buffer = trail ? THREE.InstancedInterleavedBuffer : THREE.InterleavedBuffer;
  const buf = new Buffer(new Float32Array(capacity * stride), stride);
  buf.setUsage(THREE.DynamicDrawUsage);
  const field = (name, offset, size=4) => geom.setAttribute(name, new THREE.InterleavedBufferAttribute(buf,size,offset));
  ['iPath','iFlight','iForce','iLight','iStyle'].forEach((n,i)=>field(n,i*4));
  if (trail) {
    const verts=[], idx=[];
    for (let i=0;i<=segments;i++) {
      const t = i/segments, j=i*2;
      verts.push(t,-1,0,t,1,0);
      if(i<segments) idx.push(j,j+1,j+2,j+2,j+1,j+3);
    }
    geom.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
    geom.setIndex(idx);
    geom.instanceCount=0;
  } else {
    field('position',0,3);
    geom.setDrawRange(0,0);
  }
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader:trail ? trailVS : sparkVS, fragmentShader:trail ? trailFS : sparkFS,
    blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, depthTest:true,
    toneMapped:false, side:THREE.DoubleSide
  });
  material.forceSinglePass=true;
  const obj = trail ? new THREE.Mesh(geom,material) : new THREE.Points(geom,material);
  obj.name=name; obj.frustumCulled=false; obj.visible=false; obj.renderOrder=trail?5:6;
  obj.layers.enable(lakeLayer);
  const size=new THREE.Vector2();
  obj.onBeforeRender=renderer=>{
    const rt=renderer.getRenderTarget();
    uniforms.uHeight.value=rt?rt.height:renderer.getDrawingBufferSize(size).y;
  };
  scene.add(obj);
  let cursor=0, span=0, first=capacity, last=0, until=0, trimmed=0;
  function write(p,t,dx,dy,dz,life,drag,grav,bend,curl,c,light,width,tail,seed,mode) {
    const k=cursor*stride, a=buf.array;
    a[k]=p.x; a[k+1]=p.y; a[k+2]=p.z; a[k+3]=t;
    a[k+4]=dx; a[k+5]=dy; a[k+6]=dz; a[k+7]=life;
    a[k+8]=drag; a[k+9]=grav; a[k+10]=bend; a[k+11]=curl;
    a[k+12]=c[0]; a[k+13]=c[1]; a[k+14]=c[2]; a[k+15]=light;
    a[k+16]=width; a[k+17]=tail; a[k+18]=seed; a[k+19]=mode;
    first=Math.min(first,cursor); last=Math.max(last,cursor+1);
    span=Math.max(span,++cursor);
    if(cursor===capacity)cursor=0;
    until=Math.max(until,t+life+(trail?tail:0));
  }
  function flush(t) {
    if (t>until) {clear();return;}
    // A large volley must not leave a full vertex buffer drawing during
    // the next quiet scene. Trim only aged batches, never every frame.
    if(span>capacity*.23 && t>trimmed+.62){
      const a=buf.array;
      trimmed=t;
      let live=0;
      for(let k=0;k<span*stride;k+=stride){
        if(a[k+3]+a[k+7]+(trail?a[k+17]:0)<t)continue;
        if(live*stride<k)a.copyWithin(live*stride,k,k+stride);
        live++;
      }
      if(live!==span){
        span=cursor=last=live;
        first=0;
        if(!live){clear();return;}
      }
    }
    if (last<=first) return;
    if (buf.addUpdateRange) buf.addUpdateRange(first*stride,(last-first)*stride);
    buf.needsUpdate=true;
    if (trail) geom.instanceCount=span; else geom.setDrawRange(0,span);
    first=capacity;last=0;obj.visible=true;
  }
  function clear() {
    cursor=span=last=until=trimmed=0;first=capacity;obj.visible=false;
    if (buf.clearUpdateRanges) buf.clearUpdateRanges();
  }
  return {write,flush,clear,dispose(){obj.removeFromParent();material.dispose();geom.dispose();}};
}

// Each glyph is baked as offsets around the inner and outer boundaries.
const glyphData=new Map();
function outline(message) {
  const word=typeof glyphs[message]==='string'?message:'2027';
  if(!glyphData.has(word)){
    const data=glyphs[word], points=[];
    const offset=i=>(alphabet.indexOf(data[i])*64+alphabet.indexOf(data[i+1])-2048)/4000;
    for(let i=0;i<data.length;i+=4)points.push([offset(i),offset(i+2)]);
    glyphData.set(word,points);
  }
  return glyphData.get(word);
}

export function createPyro(scene,onEvent,mobile=false) {
  const uniforms={uHeight:{value:720},uNow:{value:0}};
  const trails=pool(scene,uniforms,mobile?1560:2900,mobile?12:21,'烟花 · 弧光');
  const dots=pool(scene,uniforms,mobile?15900:35000,0,'烟花 · 星屑');
  const words=pool(scene,uniforms,mobile?7300:9800,0,'烟花 · 祝词');
  const batches=[trails,dots,words], hands=new Map();
  const pending=[], sources=[];
  let now=0, eye=null, view=null, aspect=16/9, order=0, pressure=0, detail=1, frameCost=1/60;
  const count=n=>Math.round(n*(mobile ? .69 : 1)*detail);
  function meter(weight){
    pressure+=weight;
    const room=Math.min(1,.032/frameCost);
    detail=Math.max(.4,Math.min(room,(mobile?6.3:7.85)/pressure));
  }
  const flashEvent=(name,pos,gain,hue)=>{if(onEvent)onEvent(name,pos.clone(),Math.min(1,gain),hue);};
  const later=(at,fn)=>{pending.push({at,fn});};
  const temp=v3();
  const point=(p,t,c,size,life,strength=1,mode=0)=>
    dots.write(p,t,0,0,0,life,0,0,0,0,c,strength,size,0,rand(0,90),mode);

  function flash(p,t,c,s,amp=1) {
    point(p,t,c,9.8*s,.59,.29*amp,3);
    point(p,t,ivory,3.8*s,.23,1.44*amp,2);
    point(p,t,c,2.1*s,.66,.85*amp,2);
  }
  function afterglow(p,t,c,s) {
    // Translucent smoke catches the colour of the receding shell. It shares
    // the star batch and writes no depth, so it cannot hide another burst.
    const n=count(14);
    for(let i=0;i<n;i++){
      const angle=i*PHI, r=rand(3.8,10.4)*s;
      dots.write(p,t+rand(.015,.16),Math.cos(angle)*r,Math.sin(angle)*r,rand(-7.5,7.5)*s,
        rand(1.83,2.58),1.13,1.27*s,.57*s,.21*s,c,rand(.087,.171),rand(6,12)*s,0,rand(0,90),6);
    }
  }

  // Detach incandescent grains at different points on the curve, giving
  // each a shorter secondary flight with much greater drag than its parent.
  function flight(p,t,dx,dy,dz,life,drag,g,bend,curl,c,s,tail,grains,lum=1,mode=0,palette=0) {
    const seed=rand(0,90)+palette*100;
    const fall=mode===7||mode===12, head=mode===11?1.8:mode?1.42:1.04;
    if(tail>0)trails.write(p,t,dx,dy,dz,life,drag,g,bend,curl,c,lum*(mode===11 ? .52 : .94),(mode ? .357 : .295)*s,tail,seed,mode);
    dots.write(p,t,dx,dy,dz,life,drag,g,bend,curl,c,lum,head*s,0,seed,mode);
    const n=count(grains);
    for(let j=0;j<n;j++) {
      const a=(j+Math.random())/n*.96*life, d=Math.exp(-drag*a), f=drag>.0001?(1-d)/drag:a;
      const u=a/(a+1), theta=a*(fall?2.75:7)+seed;
      temp.set(p.x+dx*f+bend*a*u+curl*u*Math.sin(theta),
        p.y+dy*f-.5*g*a*a,p.z+dz*f+curl*u*Math.cos(theta));
      const e=rand(.04,.17);
      if(fall || mode===10) {
        const delay=rand(0,.083), late=a/life>.33;
        const particle=mode===10?(j%3?silver:ivory):j%5?(late?gold:saffron):ivory;
        const scatter=fall?1.31:.66;
        const inertia=fall&&late?rand(.19,.44):e;
        const grainLife=mode===10?rand(.21,.62):rand(.57,1.1);
        dots.write(temp,t+a+delay,dx*d*inertia+rand(-.67,.84)*s*scatter,(dy*d-g*a)*inertia+rand(-.46,.46)*s,
          dz*d*inertia+rand(-.59,.59)*s,grainLife,1.77,rand(1.82,3.86)*Math.min(1,s),.17,.09,
          particle,lum*rand(.73,1.59),s*rand(.32,.77),0,rand(0,90),13);
      } else dots.write(temp,t+a,dx*d*e+rand(-.45,.6)*s,(dy*d-g*a)*e+rand(-.35,.36)*s,
        dz*d*e+rand(-.4,.4)*s,rand(.29,.9)*Math.min(1.3,life),2.25,rand(1.3,3.6)*Math.min(1,s),.11,0,
        j%4?c:ivory,lum*rand(.55,1.36),s*rand(.27,.57),0,rand(0,90),j%3?1:5);
    }
  }
  function dust(p,t,s,c,n,speed,life) {
    n=count(n);
    for(let i=0;i<n;i++){
      const u=rand(-1,1), r=Math.sqrt(1-u*u), a=i*PHI, v=s*speed*rand(.44,1.3);
      dots.write(p,t+rand(0,.058),Math.sin(a)*r*v,u*v,Math.cos(a)*r*v,life*rand(.56,1.3),
        1.8,2.7*s,.15*s,0,i%4?c:ivory,rand(.86,1.55),s*rand(.43,.92),0,rand(0,96),i%2?1:5);
    }
  }
  function peony(p,t,s,colors) {
    const n=count(144);
    for(let i=0;i<n;i++) {
      const u=1-2*(i+.5)/n, r=Math.sqrt(1-u*u), a=i*PHI+rand(-.05,.05);
      const v=rand(12.9,14.6)*s, c=i%6?colors[0]:colors[1];
      flight(p,t+rand(0,.053),Math.cos(a)*r*v,(u+.085)*v,Math.sin(a)*r*v,
        rand(1.69,2.3),1.12,rand(2.2,2.87)*s,rand(-.42,.55)*s,.07*s,c,s*rand(.88,1.22),rand(.28,.51),7,1.21,11);
      if(i%3)continue;
      const v2=v*.55;
      flight(p,t+.27,Math.sin(a)*r*v2,u*v2,Math.cos(a)*r*v2,rand(1.3,1.96),
        1.06,2*s,.14*s,0,i%2?colors[2]:ivory,.91*s,.54,6,.98,11);
    }
    point(p,t+.33,colors[2],5*s,.75,.36,3);
    dust(p,t+.4,s,colors[2],148,6.5,1.45);
  }
  function willow(p,t,s,isPalm) {
    const n=count(isPalm?14:91);
    for(let i=0;i<n;i++) {
      const a=i*PHI+rand(-.093,.093);
      const h=isPalm?rand(.33,.95):Math.pow((i+.3)/n,.73)*1.29-.24;
      const v=s*rand(10.5,14.4)*Math.sqrt(1-h*h*.85);
      const dx=Math.cos(a)*v, dy=(4.25+h*12.8)*s, dz=Math.sin(a)*v;
      const life=rand(3.24,4.54)+(isPalm?-.65:0), drift=rand(-.55,.89)*s, g=rand(3.28,3.92)*s;
      const c=i%6===0?ivory:i%4===0?gold:champagne;
      flight(p,t,dx,dy,dz,life,1.16,g,drift,.21*s,c,(isPalm?1.94:1.14)*s,rand(1.43,2.14),isPalm?39:32,1.07,12);
      if (isPalm) {
        for(let j=-1;j<=1;j+=2)
          flight(p,t+.06,dx+j*.48*s,dy+rand(-.7,.7)*s,dz+j*.51*s,life*.8,1.16,g,drift,.32*s,
            gold,s*.71,1.22,14,.71);
        const age=rand(1.05,1.43), f=(1-Math.exp(-1.16*age))/1.16;
        const q=v3(p.x+f*dx+drift*age*age/(1+age),p.y+dy*f-.5*g*age*age,p.z+dz*f);
        dust(q,t+age,s*.72,i%3?champagne:rose,39,5.2,1.07);
        point(q,t+age,ivory,1.5*s,.37,1.3,2);
      }
    }
    dust(p,t+.08,s,gold,isPalm?85:145,7,1.63);
  }
  function kamuro(p,t,s){
    // Three curtains. The first spreads almost horizontally; slower
    // ascending stars overtake it and break into a shower of gold dust.
    const phase=rand(0,TAU), wind=rand(-.41,.68)*s;
    const layers=[
      [79,15.2,.09,4.14,saffron,36],
      [59,14.2,.62,4.53,champagne,34],
      [39,12.7,1.02,4.69,candle,28]
    ];
    for(let layer=0;layer<layers.length;layer++) {
      const [total,speed,angle,length,colour,grains]=layers[layer];
      const n=count(total);
      for(let i=0;i<n;i++){
        const a=phase+TAU*i/n+layer*.17+rand(-.038,.038);
        const h=angle+rand(-.29,.27), v=s*speed*rand(.91,1.08);
        const vx=Math.cos(a)*Math.cos(h)*v, vz=Math.sin(a)*Math.cos(h)*v;
        const vy=(1.86+Math.sin(h)*speed)*s, drift=wind+rand(-.54,.57)*s;
        const g=rand(2.56,3.17)*s, drag=rand(1.03,1.19);
        const life=length*rand(.8,1.05), hue=i%7?colour:ivory;
        const size=rand(.72,1.23)*s;
        flight(p,t+rand(0,.072),vx,vy,vz,life,drag,g,drift,rand(.078,.355)*s,
          hue,size,rand(1.43,2.11),grains,rand(.82,1.28),7);
      }
    }
    const n=count(110);
    for(let i=0;i<n;i++){
      const a=i*PHI, v=rand(3.7,10.8)*s;
      dots.write(p,t+rand(.17,.36),Math.sin(a)*v,rand(-8,10)*s,Math.cos(a)*v,
        rand(2.45,3.95),1.13,3.5*s,wind,.21*s,i%5?honey:ivory,1.25,rand(.41,.88)*s,0,rand(0,87),13);
    }
    point(p,t+.15,candle,11*s,.89,.26,3);
    later(t+.86,()=>flashEvent('pearl',p,.49));
    later(t+2.46,()=>flashEvent('pearl',p,.28));
  }
  function dahlia(p,t,s,colours,palette){
    // Distinct spherical layers rather than flat rings. The outer stars
    // change colour before the succeeding pistils reach their full size.
    const bands=[[153,15.45,2.34,.91,6],[81,10.75,2.24,.72,4],[47,6.28,1.95,.61,3]];
    for(let k=0;k<bands.length;k++){
      const [total,speed,duration,tail,grit]=bands[k], n=count(total);
      const phase=rand(0,TAU), delay=k*.145;
      for(let i=0;i<n;i++){
        const a=i*PHI+phase+rand(-.022,.022);
        const z=(1-2*(i+.5)/n), r=Math.sqrt(1-z*z);
        const v=s*speed*rand(.977,1.025);
        const hue=i%9===1?colours[3]:colours[k];
        flight(p,t+delay+rand(0,.032),Math.cos(a)*r*v,Math.sin(a)*r*v+1.67*s,z*v,
          duration*rand(.9,1.045),1.168,2.32*s,rand(-.15,.31)*s,rand(.027,.185)*s,
          hue,s*rand(.73,1.13),tail*rand(.71,1.28),grit,1.04,8,palette);
      }
    }
    dust(p,t+.49,s,colours[2],112,5.08,1.3);
    later(t+.49,()=>flashEvent('pearl',p,.36));
  }
  // Three staggered shells: hot gold guards around ruby or jade petals with
  // a cool contrasting heart. The guards split and fall past the inner crown.
  function brooch(p,t,s,colours) {
    const phase=rand(0,TAU);
    const radii=[15.3,10.3,5.8], number=[41,105,52];
    for(let shell=0;shell<3;shell++){
      const n=count(number[shell]), guard=shell===0;
      for(let i=0;i<n;i++){
        const z=1-2*(i+.5)/n, radius=Math.sqrt(1-z*z);
        const a=i*PHI+phase+shell*.3;
        const speed=radii[shell]*s*rand(.935,1.09);
        const dx=Math.cos(a)*radius*speed,dy=Math.sin(a)*radius*speed+(guard?4.15:1.36)*s,dz=z*speed;
        const start=t+shell*.221+rand(0,.04);
        const c=guard?champagne:(i%9===0?colours[1]:colours[shell===1?0:2]);
        flight(p,start,dx,dy,dz,guard?rand(2.54,3.27):rand(1.47,2.27),1.14,(guard?3.61:2.09)*s,
          rand(-.34,.52)*s,guard?.22:.08,c,s*(guard?.97:1.04),
          guard?1.52:.57,guard?19:4,guard?1.01:1.21,guard?7:11);
        if(guard && i%2===0) {
          const age=rand(.77,1.03),f=(1-Math.exp(-age*1.14))/1.14;
          const tip=v3(p.x+dx*f,p.y+dy*f-1.805*s*age*age,p.z+dz*f);
          point(tip,start+age,ivory,1.67*s,.32,.93,2);
          for(const side of [-1,1])flight(tip,start+age,.251*dx+side*1.33*s,.187*dy-.47*s,.26*dz,
            1.35,.85,3.49*s,.14,.11,side>0?colours[3]:saffron,s*.67,.56,5,.97,10);
        }
      }
    }
    dust(p,t+.58,s,colours[1],90,5.19,1.18);
    later(t+.83,()=>flashEvent('pearl',p,.34));
  }
  // Low comets peel out towards the wings, with flecks detaching along
  // the full arc. The final falling edge stays below the central lettering.
  function cascade(p,t,s,side,tall){
    meter(.41);
    const n=mobile?7:10;
    const width=tall?.54:1;
    flashEvent('lift',p,.39);
    for(let i=0;i<n;i++){
      const u=i/(n-1), q=p.clone();
      q.x+=width*side*6.4*u;
      const at=t+i*.074, vy=s*(23.5+6.3*u);
      const vx=side*width*(5.5+11.4*u);
      const vz=-3.5-1.89*Math.sin(u*2.9);
      for(let j=0;j<3;j++){
        flight(q,at+j*.021,vx+rand(-.26,.26),vy-.74*j,vz+rand(-.62,.62),
          2.23,.327,17.86*s,side*.083,.09,j===0?candle:j===1?gold:champagne,
          j===0?1.13:.74,1.41,j===0?24:11,j===0?1.04:.74,7);
      }
      if(i%2===0){
        const age=1.21,f=(1-Math.exp(-age*.327))/.327;
        const apex=v3(q.x+vx*f,q.y+vy*f-8.93*s*age*age,q.z+vz*f);
        point(apex,at+age,ivory,1.46,.27,.86,2);
        dust(apex,at+age,.52,i%4?rose:mint,27,5.42,.72);
      }
    }
  }
  function senrin(p,t,s,colours,palette){
    // A subtle carrier opens into a constellation of delayed miniature
    // chrysanthemums. Florets are born at the actual tips of their fuses.
    const phase=rand(0,TAU);
    const clusters=Math.max(10,count(21));
    for(let i=0;i<clusters;i++) {
      const z=1-2*(i+.5)/clusters,r=Math.sqrt(1-z*z),a=phase+i*PHI;
      const speed=rand(12.4,14.2)*s, dx=Math.cos(a)*r*speed;
      const dy=Math.sin(a)*r*speed+1.6*s,dz=z*speed,g=2.55*s;
      const age=rand(.64,1.11),drag=1.065, f=(1-Math.exp(-age*drag))/drag;
      const q=v3(p.x+dx*f,p.y+dy*f-.5*g*age*age,p.z+dz*f);
      const hue=colours[i%4], carrier=palette===1?silver:candle;
      flight(p,t,dx,dy,dz,age,drag,g,0,0,carrier,.58*s,.44,6,.64);
      later(t+age,()=>{
        const scale=s*rand(.85,1.21),n=count(19), open=t+age;
        point(q,open,hue,4.7*scale,.75,.42,3);
        point(q,open,ivory,1.4*scale,.17,1.29,2);
        const speed=rand(4.18,5.21)*scale;
        for(let j=0;j<n;j++) {
          const b=phase+j*PHI+a, u=1-2*(j+.5)/n, v=Math.sqrt(1-u*u);
          const step=speed*rand(.96,1.05);
          flight(q,open+rand(0,.041),Math.cos(b)*v*step,(Math.sin(b)*v+.155)*step,u*step,
            rand(1.05,1.64),1.32,2.59*s,rand(-.18,.25),.07*s,hue,
            scale*rand(.52,.79),rand(.32,.51),3,1.17,9,palette);
        }
        dust(q,open+.19,scale*.66,hue,28,3.23,.91);
        if(i%6===0)flashEvent('pearl',q,.26);
      });
    }
  }
    // Low, staggered silver sheaves opening in depth over the water.
  function silverSheaf(p,t,s,palette){
    meter(.46);
    const stems=mobile?6:9,spin=rand(0,TAU);
    flashEvent('lift',p,.4);
    point(p,t,platinum,2.9*s,.31,1,2);
    for(let i=0;i<stems;i++){
      const u=(i+.5)/stems, angle=i*PHI+spin;
      const start=t+u*.22, reach=rand(3.7,11.87)*s;
      const q=v3(p.x+.38*Math.cos(angle),p.y,p.z+.38*Math.sin(angle))
      const rise=rand(15.3,19.52)*s-reach*.31
      for(let j=0;j<(mobile?3:4);j++){
        const a=angle+rand(-.117,.117),v=reach*(j===0?1:rand(.74,1.09));
        const c=j===0?ivory:palette==='amber'?candle:palette==='ocean'?aqua:platinum;
        flight(q,start+j*.016,Math.sin(a)*v,rise-j*.85,Math.cos(a)*v,
          rand(1.17,1.69),.62,6.68*s,rand(-.16,.31),.16*s,c,
          s*(j===0?1.12:.7),rand(.55,1.08),j?12:23,j?.76:1.15,10);
      }
    }
    later(t+.49,()=>flashEvent('pearl',p,.29));
  }
  function fan(p,t,s,crackle) {
    const n=count(crackle?21:12);
    for(let i=0;i<n;i++) {
      const a=TAU*(i+Math.random()*.4)/n, c=crackle?champagne:spectrum[i%6];
      const v=rand(9.2,14.2)*s, dx=Math.sin(a)*v,dy=(Math.cos(a)+.23)*v,dz=rand(-7.6,7.6)*s;
      const age=rand(.61,1.21), f=(1-Math.exp(-age)) , g=3.2*s,b=rand(-.7,.7)*s;
      flight(p,t,dx,dy,dz,age,1,g,b,.08*s,c,s*(crackle ? .86 : 1.63),age*.95,14);
      const q=v3(p.x+dx*f+b*age*age/(1+age),p.y+dy*f-.5*g*age*age,p.z+dz*f);
      point(q,t+age,c,2.6*s,.43,1.25,2);
      dust(q,t+age,s*.83,crackle?(i%3?ivory:gold):c,crackle?53:34,crackle?7.55:5.4,1.12);
      if(i%7===0)later(t+age,()=>flashEvent('pearl',q,.27));
    }
  }
  let greeting=null;
  function lettering(p,t,s,message,duration,fitGreeting) {
    const numerals=/^[0-9]+$/.test(message);
    // The old Chinese emitters crop the foot of 年. Use both edges of the
    // complete outlines and match their unit width to the original numbers.
    const hanzi=message==='跨年了'||message==='新年快乐';
    const points=outline(message);
    if(fitGreeting&&view?.isPerspectiveCamera) {
      const offset=Math.abs(temp.copy(p).project(view).x);
      const fill=Math.min(1.02/aspect,Math.max(.61,.835-offset));
      const span=2*fill/view.projectionMatrix.elements[0];
      // The curved shell spans 26 * .73 world units per scale step, with
      // the outer strokes about one step farther away than the centre.
      s=Math.min(5.2,eye.distanceTo(p)*span/(26*.73-span));
    } else if(eye&&aspect<1&&message!=='生日快乐') {
      s=Math.min(s,eye.distanceTo(p)*aspect*.066);
    }
    const scale=message==='2027' ? .70 : message==='跨年了' ? .72 : message==='生日快乐' ? .92 : .86;
    s*=scale;
    const width=26*s,grain=Math.pow(s,.73);
    if (fitGreeting) {
      greeting={center:p.clone(),halfWidth:width*.37,halfHeight:width*(message==='新年快乐' ? .091 : .123),
        start:t,end:t+duration};
    }
    const ramp=greetingRamps[message]||greetingRamps['2027'], hue=[0,0,0];
    const ang=eye?Math.atan2(eye.x-p.x,eye.z-p.z):0, xDir=Math.cos(ang),zDir=-Math.sin(ang);
    // Keep the letters upright in world space, leaning towards the plaza.
    // From another viewing angle individual sparks remain visible in depth.
    const tilt=eye?Math.atan2(p.y-eye.y,Math.hypot(p.x-eye.x,p.z-eye.z)):0;
    const ct=Math.cos(tilt), st=Math.sin(tilt);
    let n=0;
    const unit=hanzi||numerals?.73:1, thickness=hanzi?.17:.37;
    for(const [ox,oy] of points) {
      const u=ox*unit,v=oy*unit;
      const x=u*width, y=v*width;
      // Keep a deep concave shell of lettering with thickness around each
      // stroke, so it breaks up into individual stars from the wings.
      const depth=s*(rand(-thickness,thickness)-7.6*u*u)
      temp.set(p.x+x*xDir-y*st*zDir-depth*ct*zDir,p.y+y*ct-depth*st,
        p.z+x*zDir+y*st*xDir+depth*ct*xDir);
      const start=t+rand(.01,.18)+.35*Math.abs(u);
      const band=Math.min(.9999,Math.max(0,.5+u/(numerals||hanzi ? .73 : 1)+v*.68))*(ramp.length-1);
      const k=Math.floor(band),mix=band-k;
      for(let i=0;i<3;i++) hue[i]=ramp[k][i]*(1-mix)+ramp[k+1][i]*mix;
      const c=++n%17?hue:ivory;
      words.write(temp,start,0,0,0,duration*rand(.88,1),0,0,0,0,c,numerals?.84:1.02,
        rand(.35,.59)*grain*(numerals?1.03:hanzi?1.12:1),rand(1.55,4.6)*grain,rand(0,98),4);
      if(n%3===0) {
        words.write(temp,start+.18,rand(-.18,.18),rand(-.13,.13),0,duration*.72,1,.11,0,0,hue,.21,1.87*grain,0,rand(0,95),1);
        words.write(temp,start+duration*rand(.15,.71),rand(-1.45,1.45),rand(-.95,1.6),rand(-.4,.4),
          rand(.46,1.18),1.45,2.4,.2,0,c,1.18,.54*s,0,rand(0,99),13);
      }
      if(numerals && n%2===0) {
        const mist=.26*s;
        temp.x+=rand(-mist,mist);temp.y+=rand(-mist,mist);
        words.write(temp,start+.39,rand(-.094,.094),rand(.016,.058),0,duration*.81,1,.022,0,0,
          n%14?hue:champagne,.64,.41*s,0,rand(0,90),13);
      }
    }
  }

  function corolla(p,t,s,colors){
    const spin=rand(0,TAU),petals=mobile?10:12
    const spokes=Math.max(3,count(8))
    for(let i=0;i<petals;i++){
      const a=spin+TAU*i/petals
      const start=t+rand(0,.062),phase=rand(0,TAU)
      const reach=rand(17.2,19.8)*s
      const drag=.97,gravity=3.35*s
      for(let j=0;j<spokes;j++){
        const v=phase+j*TAU/spokes
        const theta=a+.147*Math.cos(v)
        const speed=reach*(.91+.093*Math.sin(v))
        const dx=Math.cos(theta)*speed,dy=(.16+Math.sin(theta))*speed
        const dz=reach*(.34*Math.sin(v)+(i%2?.39:-.39))
        const life=rand(1.7,2.39),guard=j===0
        flight(p,start,dx,dy,dz,life,drag,gravity,0,0,guard?champagne:colors[i%2],
          s*(guard?1.29:.88),guard?1.36:.78,guard?19:9,1.11,guard?7:10)
        if(!guard)continue
        const age=rand(.76,1.09),f=(1-Math.exp(-drag*age))/drag
        const tip=v3(p.x+dx*f,p.y+dy*f-.5*gravity*age*age,p.z+dz*f)
        const kick=start+age,fall=rand(.31,.46)
        point(tip,kick,ivory,1.92*s,.21,1.15,2)
        const forks=Math.max(5,count(16))
        for(let k=0;k<forks;k++){
          const y=2*(k+.5)/forks-1,radial=Math.sqrt(1-y*y),a2=k*PHI+phase
          const speed=rand(3.1,5.6)*s
          flight(tip,kick+rand(0,.095),radial*Math.cos(a2)*speed+dx*.12,y*speed+dy*.091,
            radial*Math.sin(a2)*speed+dz*.09,rand(1.22,2.08),1.47,gravity,.23*s,.08,
            k%3?champagne:colors[2],s*rand(.56,.89),fall,6,.98,12)
        }
      }
    }
    point(p,t+.31,colors[1],6.9*s,.77,.47,3)
    dust(p,t+.27,s,colors[2],174,10.6,1.69)
    dust(p,t+.48,s,ivory,79,6.3,1.34)
  }
  function bloom(kind,p,t,s,opt,colors) {
    const palette=opt.palette==='ocean'?1:opt.palette==='amber'?2:0;
    const layered=kind==='dahlia'||kind==='senrin'||kind==='brooch'||kind==='corolla';
    const colours=palettes[opt.palette]||(layered?pick(jewelSets):colors);
    const hue=(kind==='peony'||layered)?colours[0]:kind==='jelly'?aqua:champagne;
    meter(kind==='kamuro'||kind==='corolla'?2.75:layered?1.6:kind==='pellet' ? .07 : kind==='text' ? .21 : 1);
    flash(p,t,kind==='pellet'?colors[0]:hue,s,kind==='pellet' ? .49 : kind==='jelly' ? .38 : 1);
    if(kind!=='pellet' && kind!=='text' && kind!=='jelly')afterglow(p,t,hue,s);
    const big=kind==='corolla'||kind==='kamuro'||(s>=1.15&&kind!=='text')
    flashEvent(kind==='pellet'?'pearl':big?'thunder':'burst',p,kind==='pellet' ? .72 : Math.min(1,.76*s+.16),hue);
    if(kind==='crackle'||kind==='corolla'||kind==='willow'||kind==='kamuro'||kind==='senrin'){
      const delay=kind==='corolla'?.67:kind==='crackle'?.19:kind==='senrin'?.46:1.03
      later(t+delay,()=>flashEvent('sizzle',p,kind==='senrin'?.55:kind==='willow'?.74:1))
    }

    switch(kind) {
      case 'corolla':corolla(p,t,s,colours);break;
      case 'kamuro':kamuro(p,t,s);break;
      case 'dahlia':dahlia(p,t,s,colours,palette);break;
      case 'brooch':brooch(p,t,s,colours);break;
      case 'senrin':senrin(p,t,s,colours,palette);break;
      case 'willow': case 'palm':willow(p,t,s,kind==='palm');break;
      case 'jelly':seaBloom(p,t,s,count,trails,dots,dust);break;
      case 'comet':case 'crackle':fan(p,t,s,kind==='crackle');break;
      case 'text':lettering(p,t,s,String(opt.text||'2027'),opt.duration||4.2,opt.fitGreeting);break;
      case 'pellet': {
        // Short, full 3D chrysanthemum. The inner silver sparks fade first,
        // leaving a clean band of coloured stars around the darkening core.
        const n=Math.max(12,count(34)),spin=rand(0,TAU);
        point(p,t,ivory,2.38*s,.149,1.82,2);
        for(let j=0;j<n;j++){
          const y=1-2*(j+.5)/n,r=Math.sqrt(1-y*y),a=spin+PHI*j+rand(-.06,.06);
          const x=Math.cos(a)*r,z=Math.sin(a)*r,v=rand(9.9,11.5)*s;
          flight(p,t+rand(0,.018),x*v,(y+.056)*v,z*v,rand(.48,.67),2.85,4.35*s,
            rand(-.18,.18)*s,.075*s,j%7?colors[0]:platinum,rand(.41,.55)*s,
            rand(.235,.315),mobile?1:2,1.74);
          if(j%4===0){
            const inner=.49*v;
            flight(p,t+.047,z*inner,y*inner,-x*inner,rand(.24,.38),3.1,3.25*s,
              0,0,j%8?champagne:silver,.29*s,.152,1,1.45,10);
          }
        }
        dust(p,t+.09,s,colors[0],12,5.7,.45);
        break;
      }
      default:peony(p,t,s,colours);
    }
    if(kind==='willow'||kind==='palm')later(t+.67,()=>flashEvent('pearl',p,.49));
  }
  function rocket(kind,origin,target,t,s,opt) {
    const pellet=kind==='pellet', dest=target.clone();
    const colors=pellet?[opt.color]:peonies[(kind==='peony'?order++:order)%peonies.length];
    const duration=opt.travel??(pellet?rand(.57,.82):Math.min(1.56,Math.max(.7,.58+origin.distanceTo(dest)*.021)));
    if(duration>.01) {
      const drag=pellet ? .43 : .94, g=pellet?3:7.1, bend=rand(-.95,.95);
      const v=drag/(1-Math.exp(-drag*duration)), dy=.5*g*duration*duration;
      const c=pellet?colors[0]:kind==='comet'?aqua:champagne;
      const sx=pellet ? .88 : Math.sqrt(s);
      flight(origin,t,(dest.x-origin.x-bend*duration*duration/(1+duration))*v,(dest.y-origin.y+dy)*v,
        (dest.z-origin.z)*v,duration,drag,g,bend,0,c,sx,pellet ? .35 : .61,pellet?16:43,1.21,pellet?18:0);
      if(!pellet)point(origin,t,c,2.4*sx,.21,.7,2);
      const dart=!pellet&&(kind==='corolla'||kind==='brooch'||kind==='senrin'||kind==='crackle'||kind==='comet')
      flashEvent(dart?'dart':'lift',origin,pellet ? .21 : dart?.59:.47);
    }
    if(!opt.noBloom)later(t+Math.max(0,duration),()=>bloom(kind,dest,t+Math.max(0,duration),s,opt,colors));
  }
  function emit(src) {
    const {kind,from,to,s,next:t}=src;
    if (kind==='gatling') {
      // Spread successive breaks around the barrel axis. The golden-angle
      // sequence keeps neighbouring shots apart even when firing in place.
      const serial=src.serial++,a=serial*PHI+.19,color=spectrum[serial%spectrum.length];
      const q=to.clone(),dx=q.x-from.x,dy=q.y-from.y,dz=q.z-from.z;
      const flat=Math.hypot(dx,dz),dist=Math.hypot(flat,dy)||1;
      const ux=flat?dx/flat:0,uz=flat?dz/flat:-1;
      const side=Math.cos(a)*rand(5.2,5.9)*s,rise=(3.62*Math.sin(a)-4.2)*s;
      q.x+=-uz*side-ux*dy/dist*rise;
      q.y+=flat/dist*rise;
      q.z+=ux*side-uz*dy/dist*rise;
      point(from,t,ivory,.41*s,.132,1.27,2);
      dust(from,t,.085*s,color,10,13,.31);
      rocket('pellet',from,q,t,rand(.91,1.03)*1.35*s,{color,travel:rand(.58,.62)});
      src.next+=GATLING_STEP;
      return;
    }
    const hand=kind==='sparkler', k=hand ? .151*s : s;
    const isCandle=kind==='candle';
    const crackle=hand&&src.serial%5===0;
    const n=hand?(mobile?4:6)+(crackle?6:0):isCandle?2:(mobile?5:8);
    point(from,t,hand?gold:champagne,k*(hand?3.7:2.1),.131,hand?.52:.73,2);
    if(crackle){
      point(from,t,gold,k*10,.26,.36,3);
      point(from,t,candle,k*4.9,.096,.94,2);
    }
    if(src.serial++%2===0)point(from,t,gold,k*5,.18,.15,3);
    for(let i=0;i<n;i++) {
      const a=rand(0,TAU), tilt=hand?rand(-1,1):rand(.09,.65);
      const v=hand?Math.sqrt(1-tilt*tilt):tilt;
      const speed=(hand?(crackle?rand(22,39):rand(12,29)):isCandle?rand(4.5,9.8):rand(6.5,15.6))*k;
      const dx=(Math.cos(a)*v+(src.lean||0))*speed, dy=hand?tilt*speed:speed, dz=Math.sin(a)*v*speed;
      const life=hand?rand(.107,.34):rand(.58,1.8), grav=hand?4.1*s:8.4*s,drag=hand?3.24:.64;
      const c=hand?(i%3?saffron:champagne):isCandle?(i%2?pink:ivory):i===1?rose:i===2?gold:champagne;
      flight(from,t,dx,dy,dz,life,drag,grav,.04,0,c,k*(hand?.98:.62),hand ? .102 : .3,hand?0:3,.9,hand?14:0);
      if(hand&&(i===0||crackle&&i%4===2)) {
        const f=(1-Math.exp(-life*drag))/drag;
        const q=v3(from.x+dx*f,from.y+dy*f-.5*grav*life*life,from.z+dz*f);
        const dir=Math.atan2(dy,dx);
        for(let j=-1;j<=1;j++){
          const branch=dir+j*rand(.41,.91), v=rand(1.41,2.76)*s;
          flight(q,t+life,Math.cos(branch)*v,Math.sin(branch)*v,rand(-.94,.94)*s,
            rand(.089,.164),2,grav,0,0,j?saffron:champagne,k*.67,.061,0,.89,14);
        }
      }
    }
    src.next+=hand ? .028 : .043;
  }
  // Use the ignition clock to avoid accumulating a frame's delay per shot.
  // A hitch can recover one missed pellet, never a full burst after a pause.
  function volley(src,phase){
    const due=Math.min(GATLING_SHOTS-1,Math.floor(phase+1e-8));
    if(due<src.serial)return;
    if(due>src.serial+1)src.serial=due;
    src.next=now-Math.max(0,phase-src.serial)*GATLING_STEP;
    while(src.serial<=due)emit(src);
  }
  function launch(kind,from,to,scale=1,options={}) {
    const s=Math.max(.04,scale), t=now+Math.max(0,options.delay||0);
    const hand=kind==='gatling'||kind==='sparkler';
    const origin=hand?from:from.clone(), target=hand?to:(to||from).clone();
    if(kind==='cascade'){
      later(t,()=>cascade(origin,t,s,options.side,options.tall));
      return;
    }
    if(kind==='silverSheaf'){
      later(t,()=>silverSheaf(origin,t,s,options.palette));
      return;
    }
    if(hand || kind==='fountain') {
      const end=t+(options.duration??(kind==='gatling'?GATLING_DURATION_MS*.001:hand?7:5));
      const src={kind,from:origin,to:target,s,next:t,start:t,end,serial:0};
      sources.push(src);
      if(kind!=='gatling')later(t,()=>{if(src.end>now)flashEvent('spark',origin,hand ? .37 : .55);});
      return ()=>{src.end=now;};
    }
    later(t,()=>rocket(kind,origin,target,t,s,options));
  }
  // Sampling at the live tip emits in world space. Released particles
  // continue on their own path when the avatar turns or lowers the stick.
  function hand(kind,tip,direction,progress,dt,id='local'){
    let src=hands.get(id);
    if(!tip || progress>=1 || (kind!=='sparkler' && kind!=='gatling')){
      hands.delete(id);
      return;
    }
    if(!src || src.kind!==kind || (kind!=='gatling'&&now-src.last>.26) || progress+.07<src.progress) {
      src={kind,from:v3(),to:v3(),next:now,serial:0,s:1,progress:0,last:now};
      hands.set(id,src);
      if(kind==='sparkler')flashEvent('spark',tip,.72);
    }
    if(kind==='sparkler' && src.progress<.5 && progress>=.5)flashEvent('spark',tip,.64);
    src.from.copy(tip);
    src.to.copy(tip).addScaledVector(direction,24);
    src.progress=progress;
    src.s=kind==='sparkler'?Math.min(1.05,.54+4.7*(1-progress)):1;
    src.last=now;
    if(kind==='gatling')return volley(src,progress*GATLING_SHOTS);
    if(src.next<now-.085)src.next=now;
    while(src.next<=now)emit(src);
  }

  function update(dt,camera) {
    if(dt>0 && dt<.16)frameCost+=(dt-frameCost)*Math.min(1,dt*1.6);
    for(const [id,src] of hands)if(now-src.last>.4)hands.delete(id);
    now+=Math.max(0,dt);
    if(greeting && now>=greeting.end)greeting=null;
    pressure*=Math.exp(-Math.max(0,dt)/2.65);
    meter(0);
    eye=camera?.position;
    view=camera;
    if(camera?.aspect>0)aspect=camera.aspect;
    uniforms.uNow.value=now;
    for(let i=sources.length-1;i>=0;i--) {
      const src=sources[i];
      if(src.kind==='gatling'){
        if(now>=src.end)sources.splice(i,1);
        else if(now>=src.start)volley(src,(now-src.start)/GATLING_STEP);
        continue;
      }
      // Short catch-up window keeps a resumed mobile page from firing a
      // minute's worth of shots at the current hand location.
      if(src.next<now-.115)src.next=now;
      while(src.next<=now && src.next<src.end)emit(src);
      if(now>=src.end)sources.splice(i,1);
    }
    let write=0;
    for(let i=0;i<pending.length;i++){
      const event=pending[i];
      if(event.at<=now) {
        if(now-event.at<1.9)event.fn();
      } else pending[write++]=event;
    }
    pending.length=write;
    for(const batch of batches)batch.flush(now);
  }
  function clear() {
    now=pressure=0;detail=1;pending.length=sources.length=0;hands.clear();
    greeting=null;
    for(const batch of batches)batch.clear();
  }
  return {launch,hand,update,clear,get greeting(){return greeting},get clock(){return now},
    dispose(){clear();for(const batch of batches)batch.dispose();}};
}
