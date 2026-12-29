import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {transparentGround,makeBase} from './base.mjs';
import {createExhibit} from './exhibits.mjs';
// The frame may also be embedded as srcdoc in an offline review.
const origin = ['file:','about:'].includes(location.protocol)?'null':location.origin;
const notify = verb => parent.postMessage('orbit:'+verb, origin==='null'?'*':origin);
const canvas = document.querySelector('canvas');
const stage = new T.Scene();
const pi=Math.PI;
async function main(){
  const options=window.localModel || Object.fromEntries(new URLSearchParams(location.search));
  const name=window.localModel?.exhibit || location.hash.slice(1);
  const original=createExhibit(name);
  const id=original?name:options.id,src=options.src;
  if(!original&&!window.localModel&&!/^\.\/(?:[\w-]+\/)*[\w.-]+\.glb$/.test(src))throw Error('Unknown model');
  document.body.dataset.set=id;
  const gltf=original?null:await new GLTFLoader().loadAsync(window.localModel?src:'../../'+src);
  const model=original||gltf.scene;
  const insect=id==='blender'&&gltf?.animations.length===2;
  model.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(model,true),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
  // Frame the path of both clips in world space, not just the resting rig.
  if(insect){
    center.set(0,1,.80);
    size.set(2.16,2.02,2.96);
    bounds.min.y=0;
    bounds.max.y=2.02;
  }
  const floor=model.userData.baseY??bounds.min.y;
  const scale=2/Math.max(size.x,size.y,size.z),height=(bounds.max.y-floor)*scale;
  const isHawk=id==='hawk';
  const house=id==='linmo';
  const roofs=house ? ['RoofFront','RoofBack'].map(name=>{
    const part=model.getObjectByName(name);
    return {part,base:part.position.y};
  }) : [];
  const solids=[];
  let triangles=0,finish='color';
  const radius=isHawk?1.12:id==='tree'?.78:1.16;
  const group=new T.Group();
  group.add(model);group.scale.setScalar(scale);
  group.position.set(-center.x*scale,-floor*scale,-center.z*scale);
  group.traverse(o=>{
    if(!o.isMesh)return;
    if(o.isSkinnedMesh)o.frustumCulled=false;
    const g=o.geometry;
    if(!o.isInstancedMesh && !o.material?.isShaderMaterial){
      solids.push({mesh:o,original:o.material});
      triangles+=(g.index?.count??g.attributes.position.count)/3;
    }
    o.receiveShadow=o.castShadow=!o.material.transparent;
    for(const m of [].concat(o.material)){
      if(m.map)m.map.anisotropy=4;
      if(isHawk&&m.metalness>.3)m.metalness=Math.min(.45,m.metalness);
    }
  });
  // Reuse the same geometry. A solid depth pass hides the far side of each wire mesh.
  const clay=new T.MeshStandardMaterial({color:0xd6d2c9,roughness:.84,side:T.DoubleSide});
  const depth=new T.MeshBasicMaterial({color:0x0a2438,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,side:T.DoubleSide});
  const wire=new T.MeshBasicMaterial({color:0x74dded,wireframe:true,transparent:true,opacity:.62,depthWrite:false});
  function setFinish(value){
    finish=value;
    for(const item of solids){
      if(finish==='wire'&&!item.lines){
        if(item.mesh.isSkinnedMesh){
          item.lines=item.mesh.clone(false);
          item.lines.material=wire;
          item.lines.castShadow=item.lines.receiveShadow=false;
          item.mesh.parent.add(item.lines);
        }else{
          item.lines=new T.Mesh(item.mesh.geometry,wire);
          item.mesh.add(item.lines);
        }
      }
      if(item.lines)item.lines.visible=finish==='wire';
    }
  }
  stage.add(group);
  if(!original&&!house&&!insect)makeBase(stage,id,radius);
  else{
    const plinth=new T.Mesh(new T.CylinderGeometry(1.08,1.05,.075,96),
      new T.MeshStandardMaterial({color:house||id==='fireworks'?0x0a1c2e:0x314658,roughness:.66}));
    const trim=new T.Mesh(new T.CylinderGeometry(1.065,1.065,.018,96),
      new T.MeshStandardMaterial({color:0xe5b769,metalness:.32,roughness:.46}));
    plinth.receiveShadow=true;
    plinth.position.y=-.04;
    trim.position.y=-.08;
    stage.add(plinth,trim);
  }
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
  if(insect){
    const key=new T.DirectionalLight(0xfff9ee,2.6);
    key.position.set(-4,3,4);
    stage.add(key);
  }
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  renderer.toneMapping=T.AgXToneMapping;
  renderer.toneMappingExposure=1.05;
  const camera=new T.PerspectiveCamera(30,1,.035,45);
  const target=new T.Vector3(0,height*(id==='fireworks' ? .20 : original ? .38 : isHawk ? .25 : .41),0);
  const homeTarget=target.clone();
  const homeYaw=insect?-1.05:house?-.34:id==='stringlight'?-.29:original?0:isHawk?.91:.64;
  let yaw,goalYaw,pitch,zoom,auto=false,paused=false,draw=0,last=0;
  let sliderDegrees=null,reported;
  let time=0,angle=0,windUntil=0,level=0,setting=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let running=false,animateClip;
  if(insect){
    const mixer=new T.AnimationMixer(model);
    const controls=document.querySelector('#motion');
    const play=controls.querySelector('#motion-play');
    const choices=[...controls.querySelectorAll('[data-clip]')];
    let action,seconds=105/60;
    controls.hidden=false;
    function playback(value){
      running=value;
      play.textContent=value?'暂停':'播放';
      request();
    }
    const select=btn=>{
      const clip=T.AnimationClip.findByName(gltf.animations,btn.dataset.clip);
      action?.stop();
      action=mixer.clipAction(clip).reset().setLoop(T.LoopOnce,1);
      action.clampWhenFinished=true;
      action.play();
      for(const option of choices)option.setAttribute('aria-pressed',String(option===btn));
      request();
    };
    animateClip=dt=>{
      if(running)seconds=(seconds+dt*.72)%3.5;
      action.time=Math.min(seconds,action.getClip().duration);
      action.paused=true;
      mixer.update(0);
      renderer.shadowMap.needsUpdate=true;
    };
    choices.forEach(btn=>btn.onclick=()=>select(btn));
    play.onclick=()=>{
      playback(!running);
      if(!running){auto=false;notify('manual')}
    };
    select(choices[0]);
    playback(!reduced.matches);
  }
  const labels={
    room:['关灯','开灯'], shanhai:['换成月夜','看落日'],
    farm:['吹一阵风','再吹一阵风'],stringlight:['点亮伞街','恢复原色'],
    fireworks:['点亮夜空','恢复夜空'],linmo:['掀开屋顶','合上屋顶']
  };
  const button=document.querySelector('#effect');
  if(original||house){
    button.hidden=false;
    button.textContent=labels[id][0];
    button.onclick=()=>{
      if(house){
        auto=false;notify('manual');
        setting=1-setting;
        reset();
      }else if(id==='farm'){
        model.userData.blowWind(time);
        windUntil=time+2.9;
      }else setting=1-setting;
      button.textContent=labels[id][setting];
      request();
    };
  }
  const moon=new T.Color();
  const clamp=T.MathUtils.clamp;
  function setBearing(degrees){
    auto=false;
    sliderDegrees=clamp(degrees,-180,180);
    // Choose the nearest copy of this heading even after several full turns.
    const delta=(homeYaw+sliderDegrees*pi/180-goalYaw)%(2*pi);
    goalYaw+=Math.abs(delta)>pi ? delta-Math.sign(delta)*2*pi : delta;
  }
  function reportBearing(){
    if(reported===undefined)return;
    // The slider owns its thumb while the camera catches up. Keep the two
    // endpoints distinct, even though they describe the same physical pose.
    if(sliderDegrees!==null && yaw!==goalYaw)return;
    let degrees=Math.round(sliderDegrees??((yaw-homeYaw)*180/pi))%360;
    if(Math.abs(degrees)>180)degrees-=Math.sign(degrees)*360;
    if(sliderDegrees===null&&Math.abs(degrees)===180&&Math.abs(reported)===180)degrees=reported;
    if(degrees===reported)return;
    reported=degrees;
    notify('bearing:'+degrees);
  }
  function reset(){
    target.copy(homeTarget);
    auto=false;sliderDegrees=null;
    // Reset can interrupt a slider move before its final value was reported.
    if(reported!==undefined)reported=null;
    yaw=goalYaw=homeYaw;
    pitch=id==='fireworks' ? .45 : house ? .30 : original ? .32 : isHawk ? .36 : .27;
    zoom=1;angle=0;
  }
  reset();
  function paint(now){
    draw=0;
    if(paused)return;
    const dt=last?Math.min((now-last)/1000,.1):1/60;
    last=now;
    if(auto){
      // The room is open at the front. Sweep across the furnishings, not the back walls.
      if(id==='room'||id==='shanhai'||house||insect){
        const prev=angle;
        angle+=dt*.4;
        yaw+=(Math.sin(angle)-Math.sin(prev))*.58;
      }else yaw+=dt*.19;
      goalYaw=yaw;
    }else if(yaw!==goalYaw){
      const rate=sliderDegrees===null?20:44;
      yaw+=(goalYaw-yaw)*(1-Math.exp(-dt*rate));
      if(reduced.matches||Math.abs(goalYaw-yaw)<.00075)yaw=goalYaw;
    }
    reportBearing();
    if(house&&level!==setting){
      level+=(setting-level)*(reduced.matches?1:1-Math.exp(-dt*5));
      if(Math.abs(setting-level)<.001)level=setting;
      for(const {part,base} of roofs){
        part.position.y=base+level*8;
        part.visible=level<.65;
      }
      renderer.shadowMap.needsUpdate=true;
    }
    if(original){
      time+=dt;
      level+=(setting-level)*(reduced.matches?1:1-Math.exp(-dt*8.8));
      if(Math.abs(level-setting)<.001)level=setting;
      model.userData.setLight?.(1-level);
      model.userData.setNight?.(level);
      if(id==='shanhai'){
        moon.setRGB(1-.83*level,1-.5*level,1+.25*level);
        for(const child of model.children)if(child.material?.isMeshStandardMaterial)child.material.color.copy(moon);
      }
      model.userData.tick?.(time,level);
      if(model.userData.tick && id!=='fireworks')renderer.shadowMap.needsUpdate=true;
    }
    if(insect)animateClip(dt);
    const distance=insect?3.86:original?({room:4.22,shanhai:4.9,farm:4.63,stringlight:4.25,fireworks:3.81})[id]
      :house?2.88+level*.18:isHawk?4.08:id==='tree'?5.05:5.95;
    const d=Math.max(distance,(insect?4.53:house?4.85:original?4.68:isHawk?5.5:5.7)/camera.aspect)/zoom;
    camera.position.setFromSphericalCoords(d,pi/2-pitch-(house?level*.77:0),yaw+(house?level*.31:0)).add(target);
    camera.lookAt(target);
    if(finish!=='color')for(const {mesh} of solids)mesh.material=finish==='clay'?clay:depth;
    renderer.render(stage,camera);
    if(finish!=='color')for(const item of solids)item.mesh.material=item.original;
    if(auto||yaw!==goalYaw||running||level!==setting||time<windUntil||(!reduced.matches&&model.userData.tick))request();
    else last=0;
  }
  function request(){if(!draw&&!paused)draw=requestAnimationFrame(paint)}
  function resize(){
    camera.aspect=innerWidth/Math.max(1,innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight,false);
    request();
  }
  function zoomBy(f){zoom=clamp(zoom*f,.65,house?2.5:3)}
  // Recenter the orbit on real surface geometry to examine small details.
  const ray=new T.Raycaster();
  canvas.ondblclick=e=>{
    const ndc=new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight);
    ray.setFromCamera(ndc,camera);
    const hit=ray.intersectObjects(solids.map(o=>o.mesh),false).find(({object})=>{
      for(let node=object;node;node=node.parent)if(!node.visible)return false;
      return true;
    });
    if(!hit)return;
    target.copy(hit.point);zoom=house?1.9:2.25;auto=false;notify('manual');request();
  };
  const held=new Map();
  function distance(){const [a,b]=[...held.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    goalYaw=yaw;sliderDegrees=null;
    held.set(e.pointerId,e);auto=false;notify('manual');request();
  };
  canvas.onpointermove=e=>{
    const old=held.get(e.pointerId);
    if(!old)return;
    const before=held.size===2?distance():0;
    held.set(e.pointerId,e);
    if(before>0)zoomBy(distance()/before);
    if(held.size===1){
      yaw-=(e.x-old.x)*5/Math.max(310,innerWidth);
      goalYaw=yaw;
      const lift=house?.77*level:0;
      pitch=clamp(pitch+(e.y-old.y)*2.1/innerHeight,.04-lift,1.44-lift);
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
    const bearing=/^orbit:bearing:([+-]?\d+(?:\.\d+)?)$/.exec(e.data);
    if(bearing){
      setBearing(Number(bearing[1]));
      request();return;
    }
    switch(e.data){
      case 'orbit:pause': paused=true;break;
      case 'orbit:resume': paused=false;last=0;break;
      case 'orbit:spin':
        if(!auto)angle=0;
        auto=true;sliderDegrees=null;goalYaw=yaw;break;
      case 'orbit:stop': auto=false;break;
      case 'orbit:left':case 'orbit:right':
        auto=false;sliderDegrees=null;
        goalYaw+=e.data==='orbit:left'?-pi/7:pi/7;
        break;
      case 'orbit:reset': reset();break;
      case 'orbit:in': zoomBy(1.18);break;
      case 'orbit:out': zoomBy(1/1.18);break;
      case 'orbit:color':case 'orbit:clay':case 'orbit:wire':
        setFinish(e.data.slice(6));break;
      default:return;
    }
    request();
  });
  canvas.addEventListener('webglcontextlost',()=>notify('failed'));
  addEventListener('resize',resize);
  resize();
  requestAnimationFrame(()=>{
    notify('ready');
    reported=0;notify('bearing:0');
    if(triangles && id!=='stringlight')notify('mesh:'+Math.round(triangles));
  });
}
main().catch(error=>{console.error(error);notify('failed')});
