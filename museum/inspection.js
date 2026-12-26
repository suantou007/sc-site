/* One camera, two distances. Keep each marker in the sculpture's local space. */
window.closeLook=function(T,hall,stage,works,projects,openLink,motion,render){
  const $=id=>document.getElementById(id);
  const wrap=stage.parentElement, pin=$('model-pin'), panel=$('inspection');
  const inspectLink=$('look-link'), art=$('look-title'), story=$('look-story');
  const {lens}=hall, point=new T.Vector3();
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const short=matchMedia('(max-height:500px) and (orientation:landscape)');
  const mobile=matchMedia('(max-width:700px)');
  const brief={
    room:{
      text:'我在房间里藏了八张糖纸。其中一张，只有等天黑了、灯也关了，才会落在窗沿上。',
      spot:['关灯','开灯'],anchor:m=>m.userData.lampPoint,action:'走进房间'
    },
    shanhai:{
      text:'如果可以走进《山海经》，迎面遇到异兽会怎样？我把图鉴里的山川做成五个可以探索、交手的世界。',
      spot:['换成月夜','看落日'],anchor:m=>m.userData.sun,action:'进入五境'
    },
    farm:{
      text:'十二块田，一把小麦种子。种菜、养羊，等一场雨。想看看过完一天，农场会写下怎样的日记。',
      spot:['吹一阵风','风正起'],anchor:m=>m.userData.hub,action:'去种田'
    },
    stringlight:{
      text:'一段节拍能长成什么样？我把节拍画成六层光线，试着改变它们的速度和角度，让一朵花在空间里展开。',
      spot:['展开花瓣','收拢花瓣'],anchor:()=>new T.Vector3(0,1.37,.15),action:'看可视化实录'
    },
    earth:{
      text:'借来的相机、拼豆做的花、雨后的一杯饮料。我想把日常攒成一件件能拿在手里、转着看的纪念物。',
      spot:['看这台相机'],anchor:()=>new T.Vector3(-.17,.95,1.32),action:'走进博物馆'
    }
  };
  let selected=-1,visible=false,mix=0,azimuth=0,pitch=0,impulse=0;
  let setting=0,level=0,wind=0,extra=0,drag,shapeTime=0;
  let targetAngle=0,targetPitch=0;
  const petals=new T.Group();
  const moonTint=new T.Color();
  const seed=new T.SphereGeometry(1,5,4);
  for(let i=0;i<25;i++){
    const m=new T.Mesh(seed,hall.emit([0xefda90,0xffc65d,0xbada72,0xffe9b4][i%4]));
    petals.add(m);
  }
  petals.visible=false;
  works.find(w=>w.id==='farm')?.model.add(petals);

  function setPin(){
    const meta=brief[projects[selected].id];
    pin.querySelector('span').textContent=meta.spot[setting];
    pin.setAttribute('aria-label',meta.spot[setting]);
  }
  function setOrientation(){
    impulse=0;targetAngle=0;targetPitch=0;render();
  }
  function show(index){
    const project=projects[index],meta=brief[project.id];
    if(!meta)return;
    visible=true;selected=index;
    azimuth=pitch=level=setting=wind=extra=shapeTime=0;setOrientation();drag=null;
    $('look-no').textContent=String(index+1).padStart(2,'0');
    $('look-kind').textContent=project.label;
    art.textContent=project.title;
    story.textContent=meta.text;
    inspectLink.querySelector('span').textContent=meta.action;
    inspectLink.setAttribute('href',openLink.getAttribute('href'));
    inspectLink.target=openLink.target;inspectLink.rel=openLink.rel;
    setPin();
    wrap.classList.add('looking');
    wrap.dataset.piece=project.id;
    panel.hidden=false;
    stage.setAttribute('aria-label',project.title+' 近景。拖动或按左右键旋转，按 Esc 返回转台。');
    $('leave-look').focus({preventScroll:true});
    if(wrap.getBoundingClientRect().top<$('mast').offsetHeight-4) {
      window.scrollBy({top:wrap.getBoundingClientRect().top-$('mast').offsetHeight,behavior:motion.matches?'instant':'smooth'});
    }
    render();
  }
  const originalLabel=stage.getAttribute('aria-label');
  function close(focus=true){
    if(!visible)return;
    if(new URLSearchParams(location.search).get('view')==='close'){
      const url=new URL(location.href);
      url.searchParams.delete('view');history.replaceState(history.state,'',url);
    }
    visible=false;setting=0;wind=0;drag=null;setOrientation();
    wrap.classList.remove('looking');delete wrap.dataset.piece;
    pin.hidden=panel.hidden=true;petals.visible=false;
    stage.setAttribute('aria-label',originalLabel);
    if(focus)stage.focus({preventScroll:true});
    render();
  }
  function trigger(){
    if(!visible)return;
    const id=projects[selected].id;
    if(id==='earth'){location.assign(inspectLink.href.split('#')[0]+'#camera');return}
    if(id==='farm'){
      wind=2.85;setting=1;
      if(motion.matches)extra+=1.56;
    }else setting=1-setting;
    setPin();render();
  }
  pin.onclick=trigger;
  $('leave-look').onclick=()=>close();
  $('reset-look').onclick=setOrientation;
  $('turn-back').onclick=()=>{impulse=0;targetAngle-=Math.PI/5;render()};
  $('turn-on').onclick=()=>{impulse=0;targetAngle+=Math.PI/5;render()};
  document.addEventListener('keydown',e=>{
    if(!visible||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){e.preventDefault();close();return}
    if(!wrap.contains(e.target))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();$(e.key==='ArrowLeft'?'turn-back':'turn-on').click();
    }
    if(e.target===stage&&e.key==='Enter'){e.preventDefault();inspectLink.click()}
  });
  stage.addEventListener('pointerdown',e=>{
    if(!visible||drag||!e.isPrimary||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};impulse=0;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    if(!visible||drag?.id!==e.pointerId)return;
    const dx=(e.clientX-drag.x)*Math.min(.01,6.2/stage.clientWidth);
    targetAngle+=dx;
    targetPitch=clamp(targetPitch+(e.clientY-drag.y)*.004,-.18,.44);
    impulse=clamp(dx*1e3/Math.max(e.timeStamp-drag.t,12),-2.65,2.65);
    Object.assign(drag,{x:e.clientX,y:e.clientY,t:e.timeStamp});render();
  });
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(ev,e=>{
    if(drag?.id!==e.pointerId)return;
    if(motion.matches||e.timeStamp-drag.t>90)impulse=0;
    drag=null;render();
  });
  function advance(dt){
    const rate=motion.matches?1:1-Math.exp(-dt*8.8);
    mix+=((visible?1:0)-mix)*rate;
    if(mix<.001)mix=0;
    if(mix>.999)mix=1;
    if(selected<0)return false;
    if(!drag){
      targetAngle+=impulse*dt;
      impulse*=Math.exp(-7.3*dt);
    }
    if(!motion.matches)shapeTime+=dt;
    azimuth+=(targetAngle-azimuth)*(drag?.id?1:rate);
    pitch+=(targetPitch-pitch)*rate;
    level+=(setting-level)*rate;
    const w=works[selected],id=w.id;
    if(id==='farm'){
      wind=Math.max(0,wind-dt);
      if(!wind&&setting){setting=0;setPin()}
      const power=Math.sin(Math.PI*wind/2.85);
      if(!motion.matches)extra+=dt*power*9;
      petals.visible=visible&&wind>0&&!motion.matches;
      if(petals.visible)petals.children.forEach((m,i)=>{
        const a=(1-wind/2.85)*4.4+i*2.42;
        m.position.set(Math.cos(a)*1.6,.32+(2.85-wind)*.75+Math.sin(a*2+i)*.32,Math.sin(a)*1.6);
        m.scale.set(.064*power,.009*power,.024*power);
        m.rotation.set(a*2,a,a*.73);
      });
    }
    if(!visible&&mix===0){
      w.model.userData.setLight?.(1);
      w.model.userData.setNight?.(0);
      selected=-1;return false;
    }
    return !!drag||mix!==(visible?1:0)||Math.abs(azimuth-targetAngle)+Math.abs(pitch-targetPitch)+Math.abs(level-setting)+Math.abs(impulse)>.001||wind>0||(!motion.matches&&['farm','stringlight'].includes(id));
  }
  function camera(width,height){
    if(!mix){
      if(lens.view?.enabled)lens.clearViewOffset();
      return {pitch:0,scale:1};
    }
    const portrait=mobile.matches&&!short.matches;
    const shape=width/height;
    const homeHeight=Math.max(5.82,(mobile.matches?6.88:9.92)/shape);
    const closeHeight=portrait?Math.max(4.45,4.74/shape):Math.max(4.55,7.36/shape);
    const size=closeHeight/homeHeight;
    const scale=1+mix*(size-1);
    lens.setViewOffset(width,height,portrait?0:width*.171*mix,portrait?-.037*height*mix:0,width,height);
    return {pitch:mix*(pitch+(works[selected]?.id==='room'?.07:.025)),scale};
  }
  function arrange(w,i,clock){
    if(i!==selected){
      w.pivot.visible=mix<.999;
      if(mix)w.pivot.scale.multiplyScalar(1-mix*mix);
      w.model.userData.tick?.(clock);
      return;
    }
    w.pivot.visible=true;
    w.body.rotation.y+=(azimuth-.15*Math.sin(clock*.8))*mix;
    const model=w.model;
    if(w.id==='room')model.userData.setLight(1-level);
    if(w.id==='shanhai'){
      model.userData.setNight(level);
      moonTint.setRGB(1-.83*level,1-.5*level,1+.25*level);
      if(level>0)for(const [material] of w.finishes){
        if(!material.isMeshBasicMaterial)material.color.multiply(moonTint);
      }
    }
    if(w.id==='farm')model.userData.tick(clock+(shapeTime+extra)*mix);
    if(w.id==='stringlight')model.userData.tick(clock+shapeTime*mix,level);
  }
  function project(width,height){
    if(!visible||selected<0)return;
    const w=works[selected],model=w.model;
    const anchor=brief[w.id].anchor(model);
    if(!anchor||mix<.76){pin.hidden=true;return}
    lens.updateMatrixWorld();
    model.localToWorld(point.copy(anchor));point.project(lens);
    const x=(point.x*.5+.5)*width,y=(.5-point.y*.5)*height;
    const turnedAway=w.id!=='stringlight'&&Math.cos(w.body.rotation.y)<-.15;
    pin.hidden=!!drag||turnedAway||x<16||x>width-16||y<15||y>height-14;
    pin.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
    pin.classList.toggle('west',x>width-112);
  }
  return {show,close,advance,camera,arrange,project,get visible(){return visible}};
};
