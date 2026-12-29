// 单人版。把原舞台、群山和水面放进一个静态场景，舞点坐标沿用广场原点。
import * as T from 'three'
import {createLake} from './lake.js'
import {dressMountains} from './mountain-landscape.js'
import {createStageFloor} from './stage-floor.js'
import {createRig} from './truss-rig.js'
import {Parts, gold, honey, red, ruby, ink, mint, TAU} from './parts.js'

const pads=[[-4.8,1],[-9.6,1],[-14.4,1],[-7.2,-3],[-16.8,-3],[-19.2,1]]
export function onStage(x,z){
  return pads.findIndex(([u,v])=>Math.hypot(x-u-12,z-v)<1.22)
}
export function ground(x,z) {
  if(Math.abs(x)>12.6||z>6.65||z< -10.77)return 0
  return z<4.64 ? 1.15 : (1+Math.floor((6.65-z)*2.49))*.19
}
let seed=2027
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function texture(w,h,render){
  const c=document.createElement('canvas');c.width=w;c.height=h
  render(c.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  return tex
}
function sky(scene) {
  const shell=new T.Mesh(new T.SphereGeometry(241,48,32),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
      float dust(vec2 p){
        vec2 s=floor(p),t=fract(p);t=t*t*(3.-2.*t);
        return mix(mix(hash(s),hash(s+vec2(1.,0.)),t.x),mix(hash(s+vec2(0.,1.)),hash(s+1.),t.x),t.y);
      }
      void main(){
        vec3 d=normalize(dir);
        float horizon=exp(-max(d.y,.0)*7.);
        vec2 p=vec2(d.x+.62*d.z,d.y+.17*d.x)*4.3;
        float a=.61*dust(p)+.29*dust(p*3.43)+.12*dust(p*10.);
        vec3 c=mix(vec3(.008,.023,.092),vec3(.069,.198,.306),horizon)
          +pow(a,2.9)*vec3(.09,.18,.27);
        gl_FragColor=vec4(c,1.);
      }`
  }))
  shell.layers.enable(1);shell.renderOrder=-10;scene.add(shell)
  const p=[],c=[]
  for(let i=0;i<4000;i++){
    const a=rnd()*TAU,h=rnd(),r=Math.sqrt(1-h*h)
    p.push(r*190*Math.sin(a),h*190,190*r*Math.cos(a))
    const k=.03+.88*rnd()**3
    c.push(.71*k,.92*k,k)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(c,3))
  const stars=new T.Points(geometry,new T.PointsMaterial({vertexColors:true,size:1.45,sizeAttenuation:false}))
  stars.layers.enable(1);scene.add(stars)
}
function sign(parent,txt,w,h,x,y,z){
  const tex=texture(1024,248,(c,width,height)=>{
    const bg=c.createRadialGradient(512,100,20,512,100,520)
    bg.addColorStop(0,'#c02c27');bg.addColorStop(1,'#690e34');c.fillStyle=bg;c.fillRect(0,0,width,height)
    for(let i=0;i<340;i++){
      c.fillStyle=i%6?'#f8aa613e':'#ffdd85a0'
      c.beginPath();c.arc(rnd()*width,rnd()*height,rnd()*3,0,TAU);c.fill()
    }
    c.lineWidth=6;c.strokeStyle='#fcd789';c.strokeRect(6,6,width-12,height-12)
    c.lineWidth=2;c.strokeRect(17,17,width-34,height-34)
    for(const xx of [103,921]){
      c.save();c.translate(xx,124)
      for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.strokeRect(-43,-43,86,86)}
      c.restore()
    }
    c.font='bold 136px KaiTi, "STKaiti", "Noto Serif SC", serif'
    c.shadowColor='#ffc14c';c.shadowBlur=8;c.fillStyle='#fff1a7';c.textAlign='center';c.textBaseline='middle'
    c.fillText(txt,512,134,662)
  })
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
  panel.position.set(x,y,z);parent.add(panel)
}
function lantern(p,x,y,z,k=1) {
  p.tube(gold,x,y+.47*k,z,.04*k,.62*k)
    .orb(0xff5826,x,y,z,.49*k,.42*k,.49*k)
    .band(honey,x,y+.326*k,z,.302*k,.05*k)
    .band(honey,x,y-.326*k,z,.302*k,.05*k)
    .tube(gold,x,y-.595*k,z,.065*k,.35*k,.035*k)
}
// A single mesh per planter, with staggered flowers and lanterns on its branches.
function blossom(parent,x,z){
  const p=new Parts()
  p.tube(ink,0,.27,0,1.13,.56,1.27,8).band(gold,0,.49,0,1.21,.048,false,8)
    .tube(0x43233a,0,1.35,0,.31,1.87,.21)
  for(let i=0;i<9;i++){
    const a=2.399*i,dx=Math.sin(a),dz=Math.cos(a),r=1.25+rnd()*.46,y=2.8+rnd()*1.48
    p.box(0x623144,dx*r*.5,(2.18+y)/2,dz*r*.5,.17,Math.hypot(y-2.18,r),.17,
       0,a,Math.atan2(r,y-2.18))
    for(let j=0;j<9;j++){
      const sz=.22+rnd()*.53,dy=rnd()
      p.add(new T.IcosahedronGeometry(1,0),dy<.26?0x94315d:dy>.75?0xff9aad:0xf0628d,
        dx*r+rnd()*1.35-.68,y+dy-.65,dz*r+rnd()*1.35-.68,sz,sz*.86,sz)
    }
    if(i%3===0)lantern(p,dx*r,y-.95,dz*r,.58)
  }
  p.bake(parent,'花树').position.set(x,0,z)
}
export function createPlaza(scene,camera,renderer,mobile) {
  sky(scene)
  const dusk=new T.HemisphereLight(0xd0e6ff,0xbb91ae,1.72)
  const key=new T.DirectionalLight(0xffe3c6,2.09);key.position.set(4,6,3)
  const rim=new T.DirectionalLight(0x8ddaff,1.17);rim.position.set(-3,5,-8)
  const flare=new T.PointLight(0xf8cbbc,0,65,1)
  scene.add(dusk,key,rim,flare)

  const shore=new T.Mesh(new T.PlaneGeometry(204,204,mobile?112:155,mobile?112:155)
    .rotateX(-Math.PI/2).translate(0,-1.3,5))
  shore.name='PCGShoreTerrain'
  const island=new T.Group()
  scene.add(island);island.add(shore)
  const mountains=dressMountains(island,scene,mobile)
  const lake=createLake(scene,scene,camera,renderer,mobile)
  lake.attach(mountains.landscape,mountains.shore,[])
  const water=new T.Mesh(new T.PlaneGeometry(206,206).rotateX(-Math.PI/2),lake.material)
  water.position.y=-.3
  scene.add(water)

  const tiles=texture(1024,1024,(c,w,h)=>{
    c.fillStyle='#1a243c';c.fillRect(0,0,w,h)
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const x=i*128,y=j*128
      c.fillStyle='hsl(221 23% '+(26+rnd()*6)+'%)';c.fillRect(x+1,y+1,126,126)
      c.fillStyle='#a8c9e633';c.fillRect(x+1,y+1,125,2)
      if((i+j)%2===0){
        c.save();c.translate(x+64,y+64);c.rotate(Math.PI/4);c.strokeStyle='#b698842e';c.lineWidth=2
        c.strokeRect(-32,-32,64,64);c.restore()
      }
    }
  })
  tiles.wrapT=tiles.wrapS=T.RepeatWrapping;tiles.repeat.set(4,4);tiles.anisotropy=4
  const groundMesh=new T.Mesh(new T.PlaneGeometry(55,53).rotateX(-Math.PI/2),new T.MeshLambertMaterial({map:tiles}))
  groundMesh.position.z=9.5;scene.add(groundMesh)
  const p=new Parts()
  p.box(0x23314c,0,-.5,9.5,55, .98,53)
    .box(0x8f1d39,0,.018,20,5.34,.035,29)
  for(const side of [-1,1])for(const u of [2.4,2.62]){
    p.box(gold,u*side,.041,20,.04,.028,29)
  }
  for(let i=0;i<9;i++){
    p.box(0xb13443,0,.04,8+i*3,1.8,.01,1.8,0,Math.PI/4)
    p.band(0xd7834a,0,.046,8+i*3,.85,.027,false,8)
  }
  const barriers=[]
  const arch=new Parts(),gate=new T.Group()
  scene.add(gate)
  for(const side of [-1,1]){
    for(const z of [2,11,20,30]){
      const x=(z===30?9:16.2)*side
      blossom(scene,x,z);barriers.push([x,z,1.38])
    }
    for(let i=0;i<7;i++){
      const z=4.75+i*4.65,x=side*(i<2?13.4:6.4)
      barriers.push([x,z,.58])
      p.tube(ink,x,1.64,z,.083,3.28,.066).tube(ink,x,.29,z,.3,.58,.22,8)
        .band(gold,x,.63,z,.16,.044).orb(gold,x,3.47,z,.126)
        .box(gold,x,3.34,z,1.75,.085,.081)
      for(const d of [-.69,.69])lantern(p,x+d,2.77,z,.73)
    }
    for(let z=-15;z<36;z+=3){
      p.tube(ink,side*26.9,.6,z,.13,1.24).orb(honey,side*26.9,1.25,z,.14)
    }
    p.box(0xa96644,side*26.9,1,10,.09,.09,52)
    if(side>0)for(const z of [-16,35]){
      p.box(0xa96644,0,1,z,53,.09,.09)
      for(let x=-26;x<27;x+=3){
        p.tube(ink,x,.6,z,.13,1.24).orb(honey,x,1.25,z,.14)
      }
    }
    // Stage arch and lantern gate
    const x=side*11.78
    p.tube(ruby,x,3.65,-5.44,.23,5.43)
    arch.tube(red,side*4.85,2.88,15,.24,5.76).tube(ink,side*4.85,.51,15,.45,1,.36,8)
      .tube(gold,side*4.85,1.1,15,.25,.16)
    barriers.push([side*4.85,15,.62])
    for(const t of [3.9,5.86])lantern(arch,side*t,4.43,15,1.18)
    for(let j=0;j<9;j++)p.orb(honey,x,1.36+j*.54,-5.18,.105)
    p.box(ink,side*10.83,3.21,-6.12,1.25,4,1.36)
    for(let j=0;j<4;j++)p.band(gold,side*10.83,1.86+j*.92,-5.399,.39,.037,true,24)
  }
  arch.box(ruby,0,5.62,15,13.2,.56,.65).box(gold,0,5.33,15,13.26,.086,.68)
   .box(ink,0,6.03,15,13.42,.34,.94).box(gold,0,6.24,15,13.6,.093,1)
  arch.bake(gate,'广场灯门')
  sign(gate,'跨年灯舞广场',6.85,1.46,0,5.77,15.53)
  gate.children.forEach(m=>{m.material.transparent=true})
  for(let i=0;i<5;i++){
    p.box(0x394766,0,.1+i*.19,6.45-i*.403,25.15,.2+i*.38,.424)
    p.box(gold,0,.174+i*.19,6.67-i*.403,25.19,.028,.02)
  }
  p.box(0x25365e,0,.53,-3.055,25.4,1.06,15.44)
  p.box(ink,0,4.08,-6.6,21,6.02,.51)
  sign(scene,'新春大吉',20.21,5.26,0,4.25,-6.32)
  for(let i=0;i<=48;i++){
    const x=i*.5-12,h=9.3-.0168*x*x
    p.box(ink,x,h,-5.5,.65,.41,.42,-.0336*x)
      .orb(i%6?honey:mint,x,h,-5.23,i%6?.064:.135)
  }
  p.bake(scene,'灯舞广场')
  const stage=new T.Group();stage.position.x=12;scene.add(stage)
  createStageFloor(stage,Object.fromEntries(pads.map(([x,z],i)=>['Pad'+(i+1),{x,z}])))
  const lighting=createRig(stage)
  function flash(kind,pos,gain,hue){
    if(kind!=='burst'&&kind!=='thunder')return
    lake.flash(pos,gain,hue)
    flare.position.copy(pos);flare.color.fromArray(hue||[1,.6,.3]);flare.intensity=67*gain
  }
  function update(time,dt,dancing,watching){
    const clearance=Math.abs(camera.position.z-15)
    const weight=T.MathUtils.smoothstep(clearance,6.5,watching?17:10)
    gate.visible=weight>0
    for(const m of gate.children){
      m.material.opacity=weight
      m.material.depthWrite=weight===1
    }
    lighting(time*1.875,Math.cos(time*1.875*TAU)*.5+.5,dancing,time)
    flare.intensity*=Math.exp(-4*dt)
    mountains.update(time)
    lake.update(time)
  }
  return {flash,update,barriers}
}
