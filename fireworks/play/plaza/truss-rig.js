import * as T from 'three'
import {createMist} from './stage-mist.js'

// Measured centres of StageTrussSpotlightsR25's eight luminous front lenses.
const lenses=[
  [-22.639,6.957,-5.424],[-19.349,7.939,-5.404],[-16.286,8.495,-5.427],[-13.431,8.782,-5.407],
  [-10.571,8.761,-5.429],[-7.708,8.516,-5.405],[-4.660,7.919,-5.425],[-1.347,6.975,-5.402]
]
const tau=Math.PI*2
// Colours are additive display values. Keep a saturated rim around a paler core.
const gold=[1,.615,.185],pink=[1,.125,.42],lilac=[.56,.21,1],ice=[.095,.72,1]
const looks=[
  [pink,lilac,ice,gold],[ice,gold,pink,lilac],[lilac,pink,gold,ice],[gold,ice,lilac,pink]
]

// Closed shafts and lens flares share the same instance and draw. The
// geometry bounds the cone, while its soft core is evaluated in world space.
function shaftGeometry(){
  const sides=14,pos=[-1,-1,2,1,-1,2,1,1,2,-1,1,2],ix=[0,1,2,0,2,3]
  for(let i=0;i<sides;i++){
    const a=i*tau/sides,c=Math.cos(a),s=Math.sin(a)
    pos.push(c,s,0,c,s,1)
    const k=4+2*i,n=4+2*((i+1)%sides)
    ix.push(k,n,k+1,n,n+1,k+1)
    if(i>0&&i<sides-1)ix.push(4,n,k,5,k+1,n+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setIndex(ix)
  return geo
}
const vertexShader=`
varying vec3 coords;
varying vec3 lightRGB;
varying vec3 world;
varying vec4 source;
varying vec4 forward;
void main(){
  vec3 a=instanceMatrix[0].xyz,b=instanceMatrix[1].xyz;
  vec3 axis=b-a;
  a+=modelMatrix[3].xyz;
  source=vec4(a,instanceMatrix[0].w);
  forward=vec4(normalize(axis),length(axis));
  coords=position;
  lightRGB=instanceMatrix[2].xyz;
  vec4 v;
  if(position.z<1.5){
    vec3 ortho=normalize(cross(forward.xyz,vec3(0.,0.,1.)));
    vec3 normal=cross(forward.xyz,ortho);
    world=a+axis*position.z+(ortho*position.x+normal*position.y)*mix(.16,source.w,position.z);
    v=viewMatrix*vec4(world,1.);
  }else{
    world=a;
    v=viewMatrix*vec4(a,1.);
    v.xy+=position.xy*instanceMatrix[1].w;
    v.z+=.20;
  }
  // Suppress flares at the near plane if a player walks behind the set.
  lightRGB*=smoothstep(.6,3.0,-v.z);
  gl_Position=projectionMatrix*v;
}`
const fragmentShader=`
varying vec3 coords;
varying vec3 lightRGB;
varying vec3 world;
varying vec4 source;
varying vec4 forward;
uniform float clock;
void main(){
  vec3 c=lightRGB;
  if(coords.z<1.5){
    vec3 sight=normalize(world-cameraPosition);
    vec3 eye=cameraPosition-source.xyz;
    float axial=dot(sight,forward.xyz);
    // Distance to the point of closest approach along the shaft.
    float t=clamp((dot(eye,forward.xyz)-axial*dot(eye,sight))/max(.0001,1.-axial*axial),0.,forward.w);
    float u=t/forward.w;
    vec3 delta=eye-t*forward.xyz;
    delta-=sight*dot(delta,sight);
    float radius=mix(.16,source.w,u);
    float r2=dot(delta,delta)/(radius*radius);
    float core=exp2(-21.*r2);
    float body=.26*core+.51*exp2(-6.1*r2)+.23*(1.-smoothstep(.025,.92,r2));
    float fade=(1.-smoothstep(.46,1.,u))/(1.+1.4*u);
    float cloud=.91+.07*sin(2.8*t+clock)+.04*sin(7.6*t-.78*clock+delta.x*4.);
    c=mix(c,vec3(dot(c,vec3(.34))),.37*core);
    // Project the sight line to the physical display. Reduce haze over its
    // artwork even from the two outer pads and from low-angle viewpoints.
    vec3 ray=world-cameraPosition;
    vec2 at=cameraPosition.xy+ray.xy*((cameraPosition.z+7.84)/max(.01,-ray.z));
    vec2 edge=abs(at-vec2(0.,4.5));
    float panel=(1.-smoothstep(6.6,8.65,edge.x))*(1.-smoothstep(1.25,2.9,edge.y));
    c*=body*fade*cloud*(1.-.74*panel);
  }else{
    vec2 p=coords.xy;
    float r=dot(p,p);
    float aura=exp2(-7.*r)*.54+exp2(-37.*r)*.65;
    float glint=exp2(-580.*r);
    float flare=exp2(-560.*p.y*p.y-6.*p.x*p.x)*.47;
    c=c*(aura+flare)+vec3(1.,.95,.87)*glint;
  }
  gl_FragColor=vec4(c,1.);
}`

export function createRig(parent){
  const geo=shaftGeometry()
  const mist=createMist(parent)
  const material=new T.ShaderMaterial({
    uniforms:{clock:{value:0}},
    vertexShader,fragmentShader,transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,toneMapped:false
  })
  const cones=new T.InstancedMesh(geo,material,18)
  cones.name='StageLighting/MovingHeads'
  cones.renderOrder=2
  cones.frustumCulled=false
  cones.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const barrels=new T.InstancedMesh(
    new T.CylinderGeometry(.2,.155,.4,12).rotateX(Math.PI/2).translate(0,0,-.215),
    new T.MeshStandardMaterial({color:0x26314a,metalness:.6,roughness:.38}),10)
  barrels.name='StageLighting/WingUplights'
  barrels.instanceMatrix.setUsage(T.DynamicDrawUsage)
  barrels.frustumCulled=false
  parent.add(cones,barrels)
  const aim=new T.Object3D(),data=cones.instanceMatrix.array
  let look,next,blend
  function beam(i,x,y,z,dx,dy,dz,width,halo,index,energy){
    const a=look[index],b=next[index],o=16*i
    data[o]=x;data[o+1]=y;data[o+2]=z;data[o+3]=width
    data[o+4]=dx;data[o+5]=dy;data[o+6]=dz;data[o+7]=halo
    for(let j=0;j<3;j++)data[o+8+j]=energy*(a[j]+(b[j]-a[j])*blend)
    if(i>=8){
      aim.position.set(x,y,z)
      aim.lookAt(dx,dy,dz)
      aim.updateMatrix()
      barrels.setMatrixAt(i-8,aim.matrix)
    }
  }
  let last=0,live=0
  return (beat,pulse,busy,t=beat*.55)=>{
    live+=((busy?1:0)-live)*(1.-Math.exp(-Math.max(0,t-last)*(busy?2.6:1.3)))
    last=t
    mist(t,live)
    material.uniforms.clock.value=t
    const step=Math.floor(beat/8)%4
    look=looks[step];next=looks[(step+1)%4]
    blend=T.MathUtils.smoothstep(beat%8,6.5,8)
    // Pan and tilt continue smoothly across changes of the light pattern.
    const wave=t*.91,sway=t*.59
    const energy=(.46+.19*live)*(1+.16*pulse)
    for(let i=0;i<8;i++){
      const side=i<4?-1:1,j=i<4?i:7-i
      const [x,y,z]=lenses[i]
      const pan=Math.sin(sway-.44*j),roll=Math.cos(wave-.64*j)
      // All truss shafts finish upstage of the avatar row (z=+1).
      const endX=-12+side*(7.7-j*4.4+pan*(3.1+j*.55))+.92*Math.sin(wave)
      const endY=2.46+.61*roll+.64*(j%2)
      beam(i,x,y,z,endX,endY,-.93+.48*pan,1.13+.21*(j%2),1.2,
        (j+(side>0?1:0))%4,energy*(.87+.13*roll))
    }
    for(let i=0;i<6;i++){
      const side=i<3?-1:1,j=i%3,fan=Math.sin(sway+.72*j)
      const x=-12+side*(9.52+.61*j)
      const endX=-12+side*(-1.45+8.2*j+(3.3-j*.57)*fan)
      beam(i+8,x,1.56,-6.31,endX,11.4+1.4*Math.cos(wave+j),-3.8,
        1.12+.28*j,1.05,(j+(side<0?1:0))%4,energy*(1.06+.13*fan))
    }
    // Two smaller pairs behind the dancers cut through the low mist. The
    // first pair crosses at centre and the second sweeps out to the wings.
    for(let i=0;i<4;i++){
      const side=i<2?-1:1,j=i%2
      const x=-12+side*(2.34+4.24*j)
      const pan=Math.sin(sway+1.8*j)
      const endX=-12+side*((j?6.9:-3.72)+(j?7.3:4.54)*pan)
      beam(14+i,x,1.49,-6.48,endX,7.65+.67*Math.sin(wave+j),-1.13,
        .82+.27*j,.68,(j+(side>0?2:0))%4,(.23+.43*live)*(1+.13*pulse))
    }
    cones.instanceMatrix.needsUpdate=barrels.instanceMatrix.needsUpdate=true
  }
}
