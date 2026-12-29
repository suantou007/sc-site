// Reuse the original glass rotunda, plinths and artwork lighting (44de4a7).
import '../../museum/hall.js';
import '../../museum/objects.js';
import {buildGallery} from './earth-hall.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeBase,transparentGround} from './base.mjs';
import {createExhibit} from './exhibits.mjs';

const {ACESFilmicToneMapping,AdditiveBlending,BoxGeometry,BufferGeometry,CanvasTexture,
  CircleGeometry,Color,CylinderGeometry,DirectionalLight,DoubleSide,Float32BufferAttribute,
  FogExp2,Group,HemisphereLight,Mesh,MeshBasicMaterial,MeshStandardMaterial,NormalBlending,
  PCFShadowMap,PerspectiveCamera,PlaneGeometry,PMREMGenerator,Points,PointsMaterial,RingGeometry,
  Scene,ShaderMaterial,Shape,ShapeGeometry,SphereGeometry,SRGBColorSpace,TorusGeometry,WebGLRenderer}=T;
const kit={ACESFilmicToneMapping,AdditiveBlending,BoxGeometry,BufferGeometry,CanvasTexture,
  CircleGeometry,Color,CylinderGeometry,DirectionalLight,DoubleSide,Float32BufferAttribute,
  FogExp2,Group,HemisphereLight,Mesh,MeshBasicMaterial,MeshStandardMaterial,NormalBlending,
  PCFShadowMap,PerspectiveCamera,PlaneGeometry,PMREMGenerator,Points,PointsMaterial,RingGeometry,
  Scene,ShaderMaterial,Shape,ShapeGeometry,SphereGeometry,SRGBColorSpace,TorusGeometry,WebGLRenderer,
  Reflector,RoomEnvironment,RoundedBoxGeometry,mergeGeometries};
const tau=Math.PI*2, zCenter=-.6;
const loader=new GLTFLoader();

function rail(hall,radius){
  const track=hall.group(hall.scene,0,0,zCenter);
  const gold=new MeshStandardMaterial({color:0xbd9761,metalness:.8,roughness:.33});
  const line=hall.emit(0xae874e);
  for(const [r,w,y,mat] of [[radius,.018,.019,gold],[radius+2.25,.018,.019,line],
    [radius+2.29,.011,.02,gold],[radius+2.5,.036,.021,gold]]){
    hall.mesh(track,new RingGeometry(r-w,r,192),mat,0,y,0).rotation.x=-Math.PI/2;
  }
  const ticks=[];
  for(let i=0;i<180;i++){
    const a=i*tau/180,d=radius+2.37;
    ticks.push(new BoxGeometry(i%9 ? .012 : .022,.01,i%9 ? .052 : .143)
      .rotateY(a).translate(Math.sin(a)*d,.024,Math.cos(a)*d));
  }
  hall.mesh(track,mergeGeometries(ticks),line);
  for(const g of ticks)g.dispose();
  return track;
}

// A lightweight model on the turntable. The close-up still opens the complete work.
async function miniature(entry,hall,media){
  const builtIn=createExhibit(entry.scene.split('#')[1]);
  if(builtIn)return builtIn;
  if(entry.id==='earth')return buildGallery();
  const id=entry.id;
  const source=['well','tree','hawk','mazu','linmo','blender'].includes(id)
    ? './assets/scenes/mini/'+id+'.glb' : entry.scene;
  if(!source.endsWith('.glb'))throw Error('No miniature');
  const {scene:model}=await loader.loadAsync(media(source));
  const bounds=new T.Box3().setFromObject(model,true);
  const size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  const diameter=({blender:3.65,well:3.22,hawk:4.02,tree:3.4,mazu:3.85,linmo:3.92})[id]||3.28;
  const scale=Math.min(diameter/Math.max(size.x,size.z),2.94/size.y);
  const root=new Group();
  root.add(model);
  root.scale.setScalar(scale);
  model.position.sub(new T.Vector3(mid.x,bounds.min.y,mid.z));
  root.rotation.y=({blender:1.04,well:-.58,tree:-.46,hawk:-.94,mazu:0,linmo:.41})[id]||0;
  const holder=new Group();
  holder.add(root);
  if(id==='blender')root.position.y=.22;
  if(['tree','well','hawk'].includes(id)){
    const r=id==='tree'?1.26:1.63;
    makeBase(holder,id,r);
    const shade=transparentGround(r*1.75,.54);
    shade.position.y=.006;
    holder.add(shade);
    holder.position.y=r*.135;
    if(id==='hawk')root.position.y=.08;
  }
  root.traverse(o=>{
    if(!o.isMesh)return;
    for(const m of [].concat(o.material)){
      if(m.map)m.map.anisotropy=4;
      if(id==='blender')m.color.setScalar(1.78);
      if(id==='hawk')m.metalness=Math.min(m.metalness,.43);
    }
  });
  return holder;
}

async function display(entry,hall,media){
  try{return await miniature(entry,hall,media)}
  catch(err){
    console.warn('Using exhibit photo for '+entry.id,err);
    const texture=await new T.TextureLoader().loadAsync(media(entry.sceneCover||entry.cover));
    texture.colorSpace=SRGBColorSpace;
    const model=new Group(), height=3.25*texture.image.height/texture.image.width;
    hall.mesh(model,new BoxGeometry(3.36,height+.11,.085),hall.emit(0xc7a56a),0,.38+height/2,0);
    hall.mesh(model,new PlaneGeometry(3.25,height),hall.emit(0xffffff,{map:texture}),0,.38+height/2,.044);
    hall.mesh(model,new CylinderGeometry(.1,.1,.5,24),hall.emit(0xc7a56a),0,.25,0);
    return model;
  }
}

window.sceneTurntable=async function(mount,entries,media){
  const hall=window.createRotunda(kit,mount,true);
  const {lens,scene,group,mesh,canvas}=hall;
  const count=entries.length;
  // Keep the original foreground spacing. Shorten the arc behind the lit plinths.
  const bend=T.MathUtils.clamp((count-5)*.04,0,.16);
  const radius=Math.max(3.62,2.04/Math.sin((1+bend)*Math.PI/Math.max(count,2)));
  const track=rail(hall,radius);
  const block=hall.plinth(0,0,1.98,.63,'SC').baseGroup;
  hall.bake(block);
  block.removeFromParent();
  const hitMaterial=new MeshBasicMaterial({visible:false});
  const hitShape=new CylinderGeometry(1.55,1.94,3.1,20);
  const bandShape=new RingGeometry(2.007,2.033,96), glint=hall.emit(0xeac483);
  const models=await Promise.all(entries.map(entry=>display(entry,hall,media)));
  const works=models.map((model,i)=>{
    const pivot=group(scene),body=group(pivot,0,.64,0);
    pivot.add(block.clone());
    window.litObject(model);
    body.add(model);
    const hit=mesh(pivot,hitShape,hitMaterial,0,1.55,0);
    hit.userData.work=i;
    const band=mesh(pivot,bandShape,glint,0,.027,0);
    band.rotation.x=-Math.PI/2;
    const finishes=new Map();
    model.traverse(child=>{
      if(!child.isMesh)return;
      for(const mat of [].concat(child.material))if(mat.color)finishes.set(mat,mat.color.clone());
    });
    return {pivot,body,band,hit,finishes,model};
  });
  const ray=new T.Raycaster(),pointer=new T.Vector2(),hits=works.map(w=>w.hit);
  function pick(e){
    const r=canvas.getBoundingClientRect();
    pointer.set((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height);
    ray.setFromCamera(pointer,lens);
    return ray.intersectObjects(hits,false)[0]?.object.userData.work??-1;
  }
  scene.fog.density=.039;
  // The floor is a second camera pass over the entire rotunda. Its texture
  // stays valid between draws because the lens is fixed until resize().
  const floor=scene.children.find(object=>object.isReflector);
  const reflect=floor?.onBeforeRender, keepReflection=()=>{};
  let lastPosition=null, movingFrame=0;
  function resize(){
    lastPosition=null;
    hall.resize();
    const {clientWidth:w,clientHeight:h}=mount;
    if(!w||!h)return;
    const phone=w<=640;
    const span=Math.max(5.42,(phone?6.64:9.64)*h/w);
    const distance=9.25, pitch=.30, y=phone?1.51:1.56;
    lens.fov=2*Math.atan(span/(2*distance))*180/Math.PI;
    lens.position.set(0,y+distance*Math.sin(pitch),zCenter+radius+distance*Math.cos(pitch));
    lens.lookAt(0,y,zCenter+radius);
    lens.updateProjectionMatrix();
  }
  function draw(pos,t,hover,moving=false){
    track.rotation.y=-pos*tau/count;
    for(const [i,w] of works.entries()){
      const phase=(i-pos)*tau/count;
      const theta=phase+bend*Math.sin(phase);
      const x=Math.sin(theta),z=Math.cos(theta),near=(1+z)*.5;
      const focus=Math.pow(near,Math.max(1,count/5));
      w.pivot.position.set(radius*x,0,zCenter+radius*z);
      w.pivot.scale.setScalar(.49+.51*Math.pow(focus,1.06));
      const light=.23+.84*Math.pow(focus,2.14)+(i===hover ? .18 : 0);
      for (const [mat,base] of w.finishes)mat.color.copy(base).multiplyScalar(light);
      w.band.visible=focus>.948||i===hover;
      w.body.rotation.y=-x*.42+.15*Math.sin(t*.8)*near;
      w.model.userData.tick?.(t);
    }
    // Stagger the floor and shadow passes during a gesture. Large steps need
    // fresh shadows. Always render both passes on first draw, resize and rest.
    const reuse=moving&&floor&&lastPosition!==null;
    const refreshFloor=!reuse||movingFrame===1;
    if(floor)floor.onBeforeRender=refreshFloor?reflect:keepReflection;
    hall.renderer.shadowMap.autoUpdate=!reuse||!refreshFloor||Math.abs(pos-lastPosition)>.05;
    movingFrame=reuse?(movingFrame+1)%3:0;
    lastPosition=pos;
    hall.draw(t*1000);
  }
  return {canvas,resize,draw,pick};
};
