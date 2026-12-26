(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const stage=$('foyer'),link=$('show-name'),play=$('show-spin');
  if(!stage)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const phone=matchMedia('(max-width:700px)');
  const projects=['room','shanhai','farm','stringlight','earth']
    .map(id=>window.entries.find(item=>item.id===id)).filter(Boolean);
  const n=projects.length, wrap=i=>((i%n)+n)%n;
  const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  const two=i=>String(i).padStart(2,'0');
  const tau=2*Math.PI;
  if(!n){stage.closest('section').hidden=true;return}
  let focus=-1,pos=0,goal=0,velocity=0,gesture=null,auto=!motion.matches;
  const query=new URLSearchParams(location.search);
  const requested=projects.findIndex(x=>x.id===query.get('work'));
  if(requested>=0){pos=goal=requested;auto=false}
  let time=0,idle=0,wake=()=>{},view,hover=-1,timer=0,detail;
  const tag=$('object-tag');
  function near(){
    if(!view||view.canvas.hidden)return link.click();
    if(gesture)return;
    jump(Math.round(pos));
    aim(0,0,-1);
    detail.show(focus);
  }
  const dots=projects.map((entry,i)=>{
    const el=document.createElement('button');
    el.setAttribute('aria-label',entry.title);
    el.title=entry.title;
    el.addEventListener('click',()=>select(i));
    $('show-dots').appendChild(el);
    return el;
  });
  $('show-total').textContent=two(n);
  function caption(index){
    const i=wrap(index);
    if(i===focus)return;
    focus=i;
    const entry=projects[i];
    link.querySelector('span').textContent=entry.title;
    const url=/^(?:https?:\/\/|\.\.?\/|#)/i.test(entry.url||'')?entry.url:'#'+entry.id;
    const local=['room','farm','earth'].includes(entry.id)&&/^\.\/(?:room|farm|museum)\/index\.html$/.test(url);
    link.setAttribute('href',local?url+'?from=foyer':url);
    link.target=/^https?:\/\//i.test(url)?'_blank':'_self';
    link.rel='noopener noreferrer';
    $('show-index').textContent=two(i+1);
    dots.forEach((el,j)=>el.setAttribute('aria-current',String(i===j)));
    stage.dataset.work=entry.id;
    if(view)view.canvas.dataset.exhibit=entry.id;
    if(!view||view.canvas.hidden)poster();
  }
  function poster(){
    const id=projects[focus]?.id;
    if(!id)return;
    const name='foyer'+(id==='room'?'':'-'+id)+(phone.matches?'-phone':'')+'.webp';
    stage.style.backgroundImage=`url("./museum/${name}")`;
  }
  function spin(enable){
    auto=enable;idle=0;
    play.title=auto?'暂停轮播':'自动轮播';
    play.setAttribute('aria-label',play.title);
    play.setAttribute('aria-pressed',String(auto));
    clearInterval(timer);
    if(!view&&auto)timer=setInterval(()=>{
      const r=stage.getBoundingClientRect();
      if(!document.hidden&&!document.querySelector('dialog[open]')&&r.bottom>r.height/2&&r.top<innerHeight-r.height/2)jump(goal+1,true);
    },7200);
    wake();
  }
  function jump(to,automatic=false){
    if(!automatic)spin(false);
    goal=to;idle=0;tag.hidden=true;
    hover=-1;
    if(motion.matches||!view){pos=goal;velocity=0}
    caption(Math.round(pos));wake();
  }
  function select(i){
    const base=Math.round(pos);
    const d=wrap(i-base);
    jump(base+(d>n/2?d-n:d));
  }
  function setup(){
    const T=window.MuseumKit;
    const hall=createRotunda(T,stage,true);
    const {scene,lens,group,mesh}=hall;
    const models=foyerWorks(T,hall);
    const R=3.62,Z=-1.28;
    const track=group(scene,0,0,Z);
    const gold=new T.MeshStandardMaterial({color:0xbd9761,metalness:.8,roughness:.33});
    const line=hall.emit(0xae874e),glint=hall.emit(0xeac483);
    const plate=(r,w,y,mat)=>{
      mesh(track,new T.RingGeometry(r-w,r,192),mat,0,y,0).rotation.x=-Math.PI/2;
    };
    plate(R,.018,.019,gold);plate(R+2.25,.018,.019,line);
    plate(R+2.29,.011,.02,gold);plate(R+2.5,.036,.021,gold);
    const ticks=[];
    for(let k=0;k<180;k++){
      const a=k*tau/180,d=R+2.37;
      ticks.push(new T.BoxGeometry(k%9?.012:.022,.01,k%9?.052:.143).rotateY(a).translate(Math.sin(a)*d,.024,Math.cos(a)*d));
    }
    mesh(track,T.mergeGeometries(ticks),line);
    ticks.forEach(g=>g.dispose());
    const block=hall.plinth(0,0,1.98,.63,'SC').baseGroup;
    hall.bake(block);
    block.removeFromParent();
    const hitMaterial=new T.MeshBasicMaterial({visible:false});
    const hitShape=new T.CylinderGeometry(1.57,1.94,2.95,20);
    const works=projects.map(({id},i)=>{
      const pivot=group(scene),model=models[id]();
      const base=block.clone();
      pivot.add(base);
      const body=group(pivot,0,.637,0);
      litObject(model);body.add(model);
      const hit=mesh(pivot,hitShape,hitMaterial,0,1.5,0);
      hit.userData.work=i;
      const band=mesh(pivot,new T.RingGeometry(2.007,2.033,96),glint,0,.027,0);
      band.rotation.x=-Math.PI/2;
      const finishes=new Map();
      model.traverse(child=>{
        if(child.material?.color)finishes.set(child.material,child.material.color.clone());
      });
      return {pivot,body,model,hit,band,id,finishes,highlight:0};
    });
    detail=closeLook(T,hall,stage,works,projects,link,motion,()=>wake());
    const ray=new T.Raycaster(),pointer=new T.Vector2();
    const hits=works.map(w=>w.hit);
    function pick(e){
      const r=stage.getBoundingClientRect();
      pointer.set((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height);
      ray.setFromCamera(pointer,lens);
      return ray.intersectObjects(hits,false)[0]?.object.userData.work??-1;
    }
    let width=0,height=0,radius=9.25,yaw=0,tilt=0;
    let dx=0,dy=0;
    function resize(){
      width=stage.clientWidth;height=stage.clientHeight;
      const h=Math.max(5.82, (phone.matches?6.88:9.92)*height/width);
      lens.fov=2*Math.atan(h/(2*radius))*180/Math.PI;
      lens.updateProjectionMatrix();
      scene.fog.density=.039;
    }
    function frame(dt){
      const active=!!gesture;
      if(!active){
        if(motion.matches){pos=goal;velocity=0}
        else {
          // Exact integration of a critically damped spring, in units of one exhibit.
          const w=9.25,offset=pos-goal,v=velocity+w*offset,k=Math.exp(-w*dt);
          pos=goal+(offset+v*dt)*k;
          velocity=(velocity-w*v*dt)*k;
          if(Math.abs(pos-goal)<.0004&&Math.abs(velocity)<.003){pos=goal;velocity=0}
        }
        if(auto&&hover<0&&!stage.matches(':focus-visible')&&!link.matches(':hover,:focus-visible')){
          idle+=dt;
          if(idle>7.2)jump(goal+1,true);
        }
      }
      const living=!detail.visible&&!motion.matches && ['farm','stringlight'].includes(projects[focus].id) && !auto;
      if(!motion.matches&&(auto||active||velocity||living))time+=dt;
      caption(Math.round(pos));
      const moving=!!velocity||pos!==goal||active;
      const animated=detail.advance(dt);
      hall.fast=moving||animated;
      const easing=motion.matches?1:1-Math.exp(-8*dt);
      yaw+=(dx-yaw)*easing;tilt+=(dy-tilt)*easing;
      const camera=detail.camera(width,height);
      const a=.307+tilt*.042+camera.pitch;
      const d=radius*Math.min(1,camera.scale);
      lens.zoom=Math.min(1,1/camera.scale);
      lens.updateProjectionMatrix();
      const y=phone.matches?1.39:1.44;
      lens.position.set(yaw*.58,y+d*Math.sin(a),Z+R+d*Math.cos(a));
      lens.lookAt(0,y,Z+R);
      track.rotation.y=-pos*tau/n;
      let animating=moving||Math.abs(yaw-dx)+Math.abs(tilt-dy)>.002;
      for(const [i,w] of works.entries()){
        const theta=(i-pos)*tau/n;
        const x=Math.sin(theta),z=Math.cos(theta),near=(1+z)*.5;
        const amount=hover===i&&!motion.matches&&!moving?1:0;
        w.highlight+=(amount-w.highlight)*easing;
        if(Math.abs(w.highlight-amount)>.005)animating=true;
        w.pivot.position.set(R*x,0,Z+R*z);
        w.pivot.scale.setScalar(.61+.39*Math.pow(near,1.12));
        // The sculptures pass through the same pool of warm key light at the front.
        const illumination=.052+.95*Math.pow(near,2.18)+.21*w.highlight;
        for (const [mat,base] of w.finishes) mat.color.copy(base).multiplyScalar(illumination);
        w.band.visible=near>.948||amount>0;
        w.body.rotation.y=(w.id==='shanhai'?.21:0)-x*.42+.15*Math.sin(time*.8)*near;
        w.body.position.y=.637+w.highlight*.085;
        w.body.scale.setScalar(1+w.highlight*.035);
        detail.arrange(w,i,time);
      }
      detail.project(width,height);
      return auto||animating||living||animated;
    }
    const render=runGallery(hall,stage,frame,resize);
    return {canvas:hall.canvas,pick,render,pointer(x,y){dx=x;dy=y}};
  }
  try{
    view=setup();wake=view.render;
    $('look').hidden=false;$('look').onclick=near;
    view.canvas.addEventListener('webglcontextlost',()=>{detail.close(false);$('look').hidden=true;});
    view.canvas.addEventListener('webglcontextrestored',()=>{$('look').hidden=false});
    view.canvas.addEventListener('webglcontextlost',poster);
    view.canvas.addEventListener('webglcontextrestored',()=>stage.style.removeProperty('background-image'));
  }catch(error){
    console.warn('Using stills of the gallery',error);
    stage.querySelector('canvas')?.remove();
    stage.classList.add('stills');
    phone.addEventListener('change',poster);
  }
  caption(pos);spin(auto);
  if(view&&requested>=0&&query.get('view')==='close'&&!location.hash)near();
  const step=d=>jump(goal+d);
  $('show-prev').onclick=()=>step(-1);
  $('show-next').onclick=()=>step(1);
  play.onclick=()=>spin(!auto);
  motion.addEventListener('change',()=>spin(!detail?.visible&&!motion.matches));
  function aim(x,y,work){
    hover=work;stage.classList.toggle('pick',work>=0);
    tag.hidden=work<0||!!gesture||detail?.visible||Math.abs(pos-goal)>.06;
    if(!tag.hidden){
      tag.textContent=work===focus?'近看作品':projects[work].title;
      tag.style.left=clamp((x+1)*stage.clientWidth/2,92,stage.clientWidth-92)+'px';
      tag.style.top=Math.max(48,(y+1)*stage.clientHeight/2-14)+'px';
    }
    view?.pointer(motion.matches?0:x,motion.matches?0:y);
    wake();
  }
  stage.addEventListener('pointerdown',e=>{
    if(detail?.visible||e.button!==0||gesture||!e.isPrimary)return;
    gesture={x:e.clientX,y:e.clientY,start:pos,id:e.pointerId,last:e.clientX,at:e.timeStamp,drag:false};
    stage.setPointerCapture(e.pointerId);
    aim(0,0,-1);velocity=0;
  });
  stage.addEventListener('pointermove',e=>{
    if(detail?.visible)return;
    if(!gesture){
      if(e.pointerType!=='mouse'||!view)return;
      const r=stage.getBoundingClientRect();
      aim((e.clientX-r.left)*2/r.width-1,(e.clientY-r.top)*2/r.height-1,view.pick(e));
      return;
    }
    const g=gesture;
    if(e.pointerId!==g.id)return;
    const d=e.clientX-g.x;
    if(!g.drag){
      if(Math.abs(d)<6||Math.abs(d)<Math.abs(e.clientY-g.y))return;
      g.drag=true;spin(false);
    }
    const length=clamp(stage.clientWidth*.31,174,455);
    pos=g.start-d/length;
    const v=(g.last-e.clientX)*1000/length/Math.max(10,e.timeStamp-g.at);
    velocity=.42*velocity+.58*clamp(v,-6,6);
    g.at=e.timeStamp;g.last=e.clientX;
    wake();
  });
  stage.addEventListener('pointerleave',()=>{if(!gesture)aim(0,0,-1)});
  function end(e){
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    gesture=null;
    if(g.drag){
      if(e.timeStamp-g.at>95||e.type!=='pointerup')velocity=0;
      const momentum=e.pointerType==='touch' ? .055 : .085;
      let at=Math.round(pos+momentum*velocity);
      if(Math.abs(pos-g.start)>.17&&at===Math.round(g.start))
        at+=Math.sign(pos-g.start);
      jump(at);
    } else if(e.type==='pointerup'&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<9){
      let i=view?.pick(e);
      if(!view||view.canvas.hidden){
        const x=(e.clientX-stage.getBoundingClientRect().left)/stage.clientWidth;
        i=wrap(focus+(x<.29?-1:x>.71?1:0));
      }
      if(i===focus&&Math.abs(pos-goal)<.08){near()}
      else if(i>=0)select(i);
    }
    wake();
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,end);
  stage.onkeydown=e=>{
    if(detail?.visible)return;
    if(e.key==='Enter'){e.preventDefault();near();return}
    if(e.key===' '){e.preventDefault();spin(!auto);return}
    if(e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:n-1);return}
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();step(e.key==='ArrowRight'?1:-1);
  };
  let wheelAt=-1000,distance=0;
  stage.addEventListener('wheel',e=>{
    if(detail?.visible||e.ctrlKey||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.25||!e.deltaX)return;
    e.preventDefault();
    if(e.timeStamp-wheelAt<420)return;
    distance+=e.deltaX;
    if(Math.abs(distance)>32){step(Math.sign(distance));distance=0;wheelAt=e.timeStamp}
  },{passive:false});
})();
