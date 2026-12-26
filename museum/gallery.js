(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const exhibits = [
    {id:'beads',title:'像素花',en:'Pixel flower',text:'把一粒粒拼豆排成一朵花。转到侧面，平面的色块有了厚度，像一块块小方糖。',r:.95,h:1.07,scale:1.09,focus:1.98},
    {id:'camera',title:'借来的相机',en:'A borrowed camera',text:'镜头里那一点高光，是一颗小小的球。转到侧面，就能看清它的位置。',r:1.16,h:1.32,scale:1.22,focus:2.03},
    {id:'cocktail',title:'阵雨过后',en:'After the shower',text:'从杯口俯看，柠檬片、吸管和冰块叠在一起，像一幅薄荷色的静物画。',r:.98,h:1.07,scale:1.12,focus:1.97}
  ];
  const stage=$('stage'), detail=$('detail');
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  let selected=-1, spin=!media.matches, app, unavailable=false;
  const buttons=exhibits.map((item,i)=>{
    const button=document.createElement('button');
    button.innerHTML=`<img src="./${item.id}.webp" alt=""><span>${item.title}</span>`;
    button.onclick=()=>select(i);
    $('shelf').appendChild(button);
    return button;
  });
  function spinning(value){
    spin=value;
    $('spin').title=value?'暂停转动':'自动转动';
    $('spin').setAttribute('aria-pressed',String(value));
    $('spin').setAttribute('aria-label',$('spin').title);
    app?.wake();
  }
  function select(i,write=true) {
    selected=i;
    const item=exhibits[i];
    document.body.classList.toggle('focused',!!item);
    detail.hidden=$('controls').hidden=!item;
    if(item) {
      $('edition').textContent=`0${i+1}　 /　 ${item.en}`;
      $('title').textContent=item.title;
      $('story').textContent=item.text;
      $('still').src=item.id+'.webp';
      $('still').alt=item.title;
    }
    $('hint').textContent=unavailable?'静态预览 · 点选展品':item?'拖动旋转 · 双指或滚轮缩放':'拖动环顾 · 点选展品';
    stage.setAttribute('aria-label',item?item.title+'，拖动旋转，按 Esc 回到展厅。':'展厅全景，拖动环顾，点选展品。方向键切换展品。');
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    if(write)history.replaceState(null,'',item?'#'+item.id:location.pathname+location.search);
    app?.reset();
  }
  const navigate=delta=>select(selected===-1 ? delta>0?0:2 : (selected+delta+3)%3);
  $('prev').onclick=()=>navigate(-1);
  $('next').onclick=()=>navigate(1);
  $('hall').onclick=()=>select(-1);
  $('spin').onclick=()=>spinning(!spin);
  media.addEventListener('change',()=>spinning(!media.matches));
  function setRoute(){
    select(exhibits.findIndex(x=>x.id===location.hash.slice(1)),false);
  }
  window.addEventListener('hashchange',setRoute);
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape')select(-1);
    else if(e.key==='ArrowRight'||e.key==='ArrowLeft')navigate(e.key==='ArrowRight'?1:-1);
    else if(e.key==='+'||e.key==='=')app?.zoom(1.15);
    else if(e.key==='-')app?.zoom(1/1.15);
    else if(e.key==='0')app?.reset();
    else return;
    e.preventDefault();
  });
  function makeApp(){
    const T=window.MuseumKit;
    const hall=createRotunda(T,stage,false);
    const {lens,group,scene,canvas}=hall;
    const make=makeObjects(T);
    const works=exhibits.map((x,i)=>{
      const base=group(scene);
      const stand=hall.plinth(0,0,x.r,x.h,'0'+(i+1));
      hall.bake(stand.baseGroup);base.add(stand.baseGroup);
      const obj=make[x.id]();
      const pivot=group(base,0,x.h+.012,0);
      obj.scale.setScalar(x.scale);litObject(obj);pivot.add(obj);
      const hit=new T.Mesh(new T.CylinderGeometry(x.r,x.r,2.85,20),new T.MeshBasicMaterial({visible:false}));
      hit.position.y=1.425;
      hit.userData.idx=i;
      base.add(hit);
      return {base,pivot,hit};
    });
    const ray=new T.Raycaster();
    const look=new T.Vector3(0,1.8,0);
    const end=new T.Vector3(), target=new T.Vector3();
    const points=new Map();
    let angle=0, velocity=0, pitch=.26, scale=1, easeScale=1, seconds=0, pinch=0, lean=0, lift=0, first=true;
    let narrow=false, portrait=false, focusRadius=4.9, focusOffset=0, wake=()=>{};
    function frameExhibit(){
      focusRadius=Math.max(4.9,(narrow?3.65:6.12)/lens.aspect);
      focusOffset=0;
      if(!narrow||selected<0)return;
      // Reserve the actual space occupied by the caption and zoom controls.
      const top=detail.getBoundingClientRect().bottom+10;
      const space=Math.max(120,$('controls').getBoundingClientRect().top-top);
      focusRadius=Math.max(focusRadius,3.32*innerHeight/space);
      focusOffset=Math.min(.025,.5-top/innerHeight-1.5/focusRadius);
    }
    function resize(){
      narrow=innerWidth<=730 && (innerHeight>540 || lens.aspect<1.2);
      portrait=lens.aspect<.93;
      const spacing=portrait?2.22:3.14;
      works.forEach(({base},i)=>base.position.set((i-1)*spacing,0,portrait?(i===1?1.25:-1.98):(i===1?.39:-.63)));
      lens.clearViewOffset();lens.fov=35;
      frameExhibit();
      lens.updateProjectionMatrix();
    }
    function frame(dt,now){
      const focused=selected>=0;
      const animate=spin&&!points.size;
      if(!points.size) {
        angle+=velocity*dt;
        velocity*=Math.exp(-dt*5.4);
      }
      if(animate)seconds+=dt;
      if(!focused)angle=clamp(angle,-.63,.63);
      const smoothing=media.matches||first?1:1-Math.exp(-dt*6.4);
      easeScale+=(scale-easeScale)*smoothing;
      const ratio=lens.aspect;
      if(!focused){
        const radius=Math.max(8.85,(portrait?10.53:15.45)/ratio);
        const yaw=angle+Math.sin(seconds*.28)*.108;
        const tilt=portrait?.26:.11;
        target.set(0,portrait?1.45:1.7,0);
        end.set(Math.sin(yaw)*radius*Math.cos(tilt),target.y+radius*Math.sin(tilt),Math.cos(yaw)*radius*Math.cos(tilt));
      }else{
        const active=works[selected],item=exhibits[selected];
        target.copy(active.base.position);target.y=item.focus;
        const radius=focusRadius/easeScale;
        end.copy(target).add(new T.Vector3(0,radius*Math.sin(pitch),radius*Math.cos(pitch)));
      }
      const dx=focused&&!narrow?-.17:0;
      const dy=focused?focusOffset:0;
      lean+=(dx-lean)*smoothing; lift+=(dy-lift)*smoothing;
      lens.position.lerp(end,smoothing);look.lerp(target,smoothing);
      // Portrait framing pulls the camera back. Preserve exhibit contrast at that distance.
      scene.fog.density=Math.min(.034,.305/lens.position.distanceTo(look));
      lens.setViewOffset(innerWidth,innerHeight,lean*innerWidth,lift*innerHeight,innerWidth,innerHeight);
      lens.lookAt(look);
      let turning=false;
      for(const [i,work] of works.entries()){
        const desired=focused&&i===selected ? angle+Math.sin(seconds*.8)*.66 :
          (1-i)*.19+Math.sin(seconds*.6+i*1.2)*.17;
        const difference=desired-work.pivot.rotation.y;
        const delta=Math.atan2(Math.sin(difference),Math.cos(difference));
        work.pivot.rotation.y+=delta*(points.size?1:smoothing);
        if(Math.abs(delta)>.001)turning=true;
      }
      first=false;
      canvas.dataset.active=exhibits[selected]?.id||'hall';
      return animate||turning||Math.abs(velocity)>.002||points.size>0||lens.position.distanceTo(end)>.001||Math.abs(dx-lean)>.001||Math.abs(dy-lift)>.001||Math.abs(scale-easeScale)>.001;
    }
    function reset(){
      seconds=0;scale=1;pitch=.26;angle=velocity=0;
      frameExhibit();
      wake();
    }
    function zoom(by){if(selected<0)return;scale=clamp(scale*by,.78,1.62);wake()}
    wake=runGallery(hall,stage,frame,resize);
    $('more').onclick=()=>zoom(1.15);
    $('less').onclick=()=>zoom(1/1.15);
    $('reset').onclick=reset;
    stage.addEventListener('wheel',e=>{
      if(e.ctrlKey||selected<0)return;
      e.preventDefault();zoom(Math.exp(-.0013*e.deltaY));
    },{passive:false});
    const distance=()=>{
      const [a,b]=[...points.values()];
      return Math.hypot(a.x-b.x,a.y-b.y);
    };
    let moved=false;
    stage.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      points.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});
      stage.setPointerCapture(e.pointerId);
      velocity=0;moved=points.size>1;
      if(points.size===2)pinch=distance();
    });
    stage.addEventListener('pointermove',e=>{
      const p=points.get(e.pointerId);if(!p)return;
      const dx=e.clientX-p.x,dy=e.clientY-p.y;
      if(!moved&&Math.hypot(dx,dy)<4)return;
      if(!moved)spinning(false);
      moved=true;
      const dt=Math.max(12,e.timeStamp-p.t);
      Object.assign(p,{x:e.clientX,y:e.clientY,t:e.timeStamp});
      if(points.size>=2) {
        const d=distance();
        if(pinch>5)zoom(d/pinch);
        pinch=d;
      }else{
        const change=dx*(selected<0?-.0035:.011);
        angle+=change;velocity=clamp(change*1000/dt,-3,3);
        if(selected>=0)pitch=clamp(pitch+dy*.004,.035,1.18);
      }
      wake();
    });
    function up(e){
      const p=points.get(e.pointerId);
      if(!p)return;
      points.delete(e.pointerId);
      if(media.matches||e.timeStamp-p.t>100)velocity=0;
      if(!moved&&!points.size&&e.type==='pointerup'){
        const rect=stage.getBoundingClientRect();
        ray.setFromCamera(new T.Vector2((e.clientX-rect.x)*2/rect.width-1,1-(e.clientY-rect.y)*2/rect.height),lens);
        const hit=ray.intersectObjects(works.map(w=>w.hit),false)[0];
        if(hit) select(hit.object.userData.idx);
        else if(selected>=0)select(-1);
      }
      wake();
    }
    for(const event of ['pointerup','lostpointercapture','pointercancel'])stage.addEventListener(event,up);
    return {reset,zoom,wake};
  }
  try{app=makeApp()}catch(error){
    unavailable=true;console.warn('Gallery preview only',error);stage.querySelector('canvas')?.remove();document.body.classList.add('unavailable');
  }
  spinning(!media.matches);
  setRoute();
})();
