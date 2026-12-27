import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {transparentGround,makeBase} from './base.mjs';
// The frame may also be embedded as srcdoc in an offline review.
const origin = ['file:','about:'].includes(location.protocol)?'null':location.origin;
const notify = verb => parent.postMessage('orbit:'+verb, origin==='null'?'*':origin);
const canvas = document.querySelector('canvas');
const stage = new T.Scene();
const pi=Math.PI;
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
  makeBase(stage,id,radius);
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
