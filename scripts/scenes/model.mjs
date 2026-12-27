import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// The frame may also be embedded as srcdoc in an offline review.
const origin = ['file:','about:'].includes(location.protocol)?'null':location.origin;
const notify = verb => parent.postMessage('orbit:'+verb, origin==='null'?'*':origin);
const canvas = document.querySelector('canvas');
const stage = new T.Scene();
const transparentGround = (size,alpha) => {
  const mat = new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{opacity:{value:alpha}},
    vertexShader:'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:'uniform float opacity; varying vec2 v; void main(){gl_FragColor=vec4(.028,.051,.078,opacity*(1.-smoothstep(.08,.5,length(v-.5))));}'
  });
  const m=new T.Mesh(new T.PlaneGeometry(size,size),mat);
  m.rotation.x=-Math.PI/2;
  return m;
};
let seed=184;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const pi=Math.PI;
// Keep the original mesh untouched. The small base and shadows belong to the viewer.
function makeBase(kind,r){
  const aircraft=kind==='hawk', grove=kind==='tree';
  function layer(top,bottom,y,depth,color){
    const mesh=new T.Mesh(new T.CylinderGeometry(top,bottom,depth,aircraft?96:48),
      new T.MeshStandardMaterial({color,roughness:.92,flatShading:true}));
    mesh.position.y=y;mesh.receiveShadow=true;stage.add(mesh);
  }
  const shadow=transparentGround(4.0*r,.56);
  shadow.position.set(.12*r,-.145*r,.05*r);
  stage.add(shadow);
  layer(r*.965,r*.92,-.102*r,.063*r,aircraft?0x1f2b38:grove?0x634837:0x594d41);
  layer(r*.974,r*.965,-.065*r,.028*r,aircraft?0xdda455:grove?0x985e3e:0x837565);
  layer(r,r*.975,-.028*r,.056*r,aircraft?0x445568:grove?0x769852:0x928a78);
  if(aircraft){
    for(const [inner,outer,color] of [[.95,.965,0xd8d19d],[.83,.838,0xaab6bd],[.5,.507,0xaab6bd]]){
      const ring=new T.Mesh(new T.RingGeometry(inner*r,outer*r,96), new T.MeshBasicMaterial({color}));
      ring.rotation.x=-pi/2;ring.position.y=.002;stage.add(ring);
    }
    return;
  }
  const parts=[];
  const piece=(geo,hex,x,y,z,sx,sy,sz,angle=0,lean=0)=>{
    const g=geo.index?geo.toNonIndexed():geo;
    const color=new T.Color(hex).multiplyScalar(.8+.35*rand());
    const values=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<values.length;i+=3)color.toArray(values,i);
    g.setAttribute('color',new T.BufferAttribute(values,3));
    g.deleteAttribute('uv');
    g.scale(sx,sy,sz).rotateZ(lean).rotateY(angle).translate(x,y,z);
    parts.push(g);
  };
  if(!grove){
    for(let i=0;i<31;i++){
      const a=i*2*pi/31;
      piece(new T.BoxGeometry(),0xb3a990,.878*r*Math.cos(a),0,.878*r*Math.sin(a),.2*r,.035*r,.16*r,-a);
    }
  }
  for(let i=0;i<(grove?50:18);i++){
    const a=rand()*pi*2, d=(grove?.19+.72*rand():.70+.20*rand())*r;
    const x=Math.cos(a)*d,z=Math.sin(a)*d;
    const h=(.04+rand()*.09)*r;
    if(i%4===0)piece(new T.DodecahedronGeometry(1),grove?0x889188:0x93877c,x,0,z,h*1.2,h*.69,h,a);
    else{
      for(let j=-2;j<=2;j++){
        const c=j%2===0?0x899f42:0x5c8338;
        piece(new T.ConeGeometry(1,1,4),c,x-j*h*.17,h*.3,z,h*.13,h*(.7+rand()*.6),h*.14,a,j*.34);
      }
      if(i%3===1)piece(new T.IcosahedronGeometry(1),i%2?0xffdb6f:0xfff8d8,x,h*.9,z,h*.18,h*.15,h*.18);
    }
  }
  const vegetation=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}));
  vegetation.castShadow=vegetation.receiveShadow=true;
  stage.add(vegetation);
}
async function main(){
  const {id,src}=window.localModel || Object.fromEntries(new URLSearchParams(location.search));
  if(!window.localModel && !/^\.\/(?:[\w-]+\/)*[\w.-]+\.glb$/.test(src))throw Error('Unknown model');
  document.body.dataset.set=id;
  const glb=await new GLTFLoader().loadAsync(window.localModel?src:'../../'+src);
  const model=glb.scene;
  const bounds=new T.Box3().setFromObject(model,true),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
  const scale=2/Math.max(size.x,size.y,size.z);
  const height=size.y*scale;
  const isHawk=id==='hawk';
  const radius=isHawk?1.12:id==='tree'?.78:1.16;
  const group=new T.Group();
  group.add(model);group.scale.setScalar(scale);
  group.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
  group.traverse(o=>{
    if(!o.isMesh)return;
    o.receiveShadow=o.castShadow=true;
    for(const m of [].concat(o.material)){
      if(m.map)m.map.anisotropy=4;
      if(isHawk&&m.metalness>.3)m.metalness=Math.min(.45,m.metalness);
    }
  });
  stage.add(group);
  makeBase(id,radius);
  const baseShade=transparentGround(radius*1.7,.52);
  baseShade.position.y=.004;
  stage.add(baseShade);
  const sun=new T.DirectionalLight(0xffefd8,2.5);
  sun.position.set(3.5,6,4);
  sun.castShadow=true;
  sun.shadow.mapSize.setScalar(1536);
  Object.assign(sun.shadow.camera,{left:-2.5,right:2.5,bottom:-2.5,top:2.5,near:.5,far:20});
  sun.shadow.normalBias=.007;sun.shadow.bias=-.00015;sun.shadow.radius=3;
  const rim=new T.DirectionalLight(isHawk?0xc9e4ff:0xffe5ae,2.6);
  rim.position.set(-3,3,-4);
  stage.add(sun,rim,new T.HemisphereLight(0xf5ffff,0xd6c8bc,1.65));
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  renderer.toneMapping=T.AgXToneMapping;
  renderer.toneMappingExposure=1.05;
  const camera=new T.PerspectiveCamera(30,1,.035,45);
  const target=new T.Vector3(0,height*(isHawk?.25:.41),0);
  let yaw,pitch,zoom,auto=false,paused=false,draw=0,last=0;
  const clamp=T.MathUtils.clamp;
  function reset(){yaw=isHawk?.91:.64;pitch=isHawk?.36:.27;zoom=1}
  reset();
  function paint(now){
    draw=0;
    if(paused)return;
    if(auto)yaw+=Math.min((now-last)/1000,.06)*.19;
    last=now;
    const d=Math.max(isHawk?4.08:id==='tree'?5.05:5.95,(isHawk?5.5:5.7)/camera.aspect)/zoom;
    camera.position.setFromSphericalCoords(d,pi/2-pitch,yaw).add(target);
    camera.lookAt(target);
    renderer.render(stage,camera);
    if(auto)request();
  }
  function request(){if(!draw&&!paused)draw=requestAnimationFrame(paint)}
  function resize(){
    camera.aspect=innerWidth/Math.max(1,innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight,false);
    request();
  }
  function zoomBy(f){zoom=clamp(zoom*f,.65,2.3)}
  const held=new Map();
  function distance(){const [a,b]=[...held.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    held.set(e.pointerId,e);auto=false;notify('manual');
  };
  canvas.onpointermove=e=>{
    const old=held.get(e.pointerId);
    if(!old)return;
    const before=held.size===2?distance():0;
    held.set(e.pointerId,e);
    if(before>0)zoomBy(distance()/before);
    if(held.size===1){
      yaw-=(e.x-old.x)*5/Math.max(310,innerWidth);
      pitch=clamp(pitch+(e.y-old.y)*2.1/innerHeight,.04,1.44);
    }
    request();
  };
  canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>held.delete(e.pointerId);
  canvas.addEventListener('wheel',e=>{
    if(!e.shiftKey&&!e.ctrlKey)return;
    e.preventDefault();
    zoomBy(Math.exp(-.002*(e.deltaY||e.deltaX)));
    request();
  },{passive:false});
  addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==origin||typeof e.data!=='string')return;
    switch(e.data){
      case 'orbit:pause': paused=true;break;
      case 'orbit:resume': paused=false;break;
      case 'orbit:spin': auto=true;break;
      case 'orbit:stop': auto=false;break;
      case 'orbit:left': yaw-=pi/7;break;
      case 'orbit:right': yaw+=pi/7;break;
      case 'orbit:reset': reset();break;
      case 'orbit:in': zoomBy(1.18);break;
      case 'orbit:out': zoomBy(1/1.18);break;
      default:return;
    }
    request();
  });
  canvas.addEventListener('webglcontextlost',()=>notify('failed'));
  addEventListener('resize',resize);
  resize();
  requestAnimationFrame(()=>notify('ready'));
}
main().catch(error=>{console.error(error);notify('failed')});
