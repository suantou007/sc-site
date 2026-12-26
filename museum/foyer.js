/* Each screen is a real link and a native video, including in browsers without WebGL. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const stage=$('foyer'),title=$('show-name'),toggle=$('show-spin'),tag=$('object-tag');
  if(!stage)return;
  const films=Array.from(stage.querySelectorAll('.screen'));
  const count=films.length;
  if(!count){stage.closest('section').hidden=true;return}
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const wrap=n=>(n%count+count)%count, clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const requested=new URLSearchParams(location.search).get('work');
  const start=films.findIndex(node=>node.dataset.id===requested);
  let position=Math.max(0,start),target=position,speed=0,front=-1;
  let gesture=null,frame=0,previous=0,swallowed=false,lastWheel=0,wheel=0;
  let width=0,height=0,distance=0,span=0,film=0,narrow=false,format=0;
  let auto=!motion.matches&&start<0,playing=!motion.matches;
  let inView=false,asleep=false,timer=0,hovered=false;
  const blocked=()=>document.hidden||asleep||!!document.querySelector('dialog[open]');
  const videoAt=i=>films[i]?.querySelector('video');
  const dots=films.map((screen,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label',screen.dataset.caption);
    b.title=screen.dataset.caption;
    b.onclick=()=>select(i);
    $('show-dots').appendChild(b);
    screen.addEventListener('dragstart',e=>e.preventDefault());
    screen.addEventListener('click',e=>{
      if(swallowed){e.preventDefault();swallowed=false;return}
      if(i!==front||Math.abs(position-target)>.14){
        e.preventDefault();select(i);
      }
    });
    screen.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse'){hovered=true;schedule()}
    });
    screen.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||gesture||Math.abs(position-target)>.02)return;
      const rect=stage.getBoundingClientRect();
      tag.textContent=i===front?screen.dataset.action+' ↗':screen.dataset.caption;
      tag.style.left=clamp(e.clientX-rect.left,98,width-98)+'px';
      tag.style.top=Math.max(48,e.clientY-rect.top-14)+'px';
      tag.hidden=false;
    });
    screen.addEventListener('pointerleave',()=>{
      hovered=false;tag.hidden=true;schedule();
    });
    const video=videoAt(i);
    if(video){
      video.addEventListener('playing',()=>{
        if(i!==front||!playing||!inView||blocked())video.pause();
      });
      video.addEventListener('error',()=>{
        if(i===front)schedule();
      });
    }
    return b;
  });
  function schedule(){
    clearTimeout(timer);
    if(!auto||!inView||blocked()||hovered||gesture||!playing||count<2||Math.abs(position-target)>.01)return;
    const duration=videoAt(front)?.duration;
    const seconds=Number.isFinite(duration)?clamp(duration,7,14):10.5;
    timer=setTimeout(()=>go(target+1,true),seconds*1000);
  }
  function sync(){
    const visible=inView&&!blocked()&&Math.abs(position-target)<.55;
    films.forEach((_,i)=>{
      const video=videoAt(i);
      if(!video)return;
      if(i!==front||!playing||!visible){
        video.pause();return;
      }
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      if(video.paused)video.play().catch(()=>{});
    });
    toggle.title=playing?'暂停预览与轮播':'播放预览与轮播';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.setAttribute('aria-pressed',String(playing));
    schedule();
  }
  function caption(i){
    if(i===front)return;
    front=i;
    const current=films[i];
    stage.dataset.work=current.dataset.id;
    title.querySelector('span').textContent=current.dataset.caption;
    title.title=current.dataset.caption;
    title.setAttribute('href',current.getAttribute('href'));
    title.target=current.target||'_self';
    title.rel='noopener noreferrer';
    $('show-index').textContent=String(i+1).padStart(2,'0');
    dots.forEach((el,j)=>{
      el.setAttribute('aria-current',String(j===i));
      films[j].classList.toggle('front',j===i);
      films[j].setAttribute('aria-label',(j===i?'打开':'转到')+films[j].dataset.caption);
    });
    sync();
  }
  function size(){
    width=stage.clientWidth;height=stage.clientHeight;
    if(!width||!height)return;
    narrow=width<=700 && height>width*.64;
    format=narrow ? clamp((width-425)/225,0,1) : 1;
    film=Math.min(width*(.648-.193*format),height*(narrow?.79:.835));
    distance=Math.max(width,film*1.7);
    span=width*(narrow?.44:.435);
    stage.style.setProperty('--film-width',film+'px');
    stage.style.setProperty('--distance',distance+'px');
    draw();
  }
  function draw(){
    if (!film)return;
    caption(wrap(Math.round(position)));
    // Space the screens out near the viewer while keeping a closed orbit at the back.
    const frontY=narrow?.601:.579,backY=narrow?.24:.172;
    const farWidth=Math.min(width*(narrow?.137:.132),film*.36);
    for(let i=0;i<count;i++){
      const screen=films[i],phase=(i-position)*2*Math.PI/count;
      const angle=phase+(narrow?.315:.335)*Math.sin(phase);
      const s=Math.sin(angle),z=Math.cos(angle),near=(z+1)*.5;
      const lens=1+.65*(1-near);
      const x=span*s*lens*(1+(.58-.516*format)*near**5), depth=distance*(1-lens);
      const y=height*(backY+(frontY-backY)*near-.5)*lens;
      const size=farWidth+(film-farWidth)*Math.exp((z-1)*(narrow?4.1:3.35));
      const turn=s*(narrow?50:42)*(.74+.26*z);
      screen.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${depth}px) rotateY(${turn}deg) scale(${size/film*lens})`;
      screen.style.zIndex=String(1+Math.round(100*near));
      screen.style.setProperty('--shade',String(.48*(1-near**3)));
    }
    stage.classList.add('drawn');
  }
  function animate(t){
    frame=0;
    const dt=previous?Math.min(.09,(t-previous)*.001):1/60;
    previous=t;
    if(!gesture){
      const damping=9.7,offset=position-target,v=speed+damping*offset,decay=Math.exp(-damping*dt);
      position=target+(offset+v*dt)*decay;
      speed=(speed-damping*v*dt)*decay;
      if(motion.matches||Math.abs(position-target)<.0002&&Math.abs(speed)<.004){position=target;speed=0}
    }
    draw();
    if(!gesture&&position!==target)request();
    else{previous=0;if(!gesture)sync()}
  }
  function request(){if(!frame)frame=requestAnimationFrame(animate)}
  function go(n,automatic=false){
    auto=automatic;clearTimeout(timer);tag.hidden=true;
    target=n;
    if(motion.matches){position=target;speed=0;draw()}
    request();
  }
  function select(i){
    const nearest=Math.round(position),delta=wrap(i-nearest);
    go(nearest+(delta>count/2?delta-count:delta));
  }
  function step(dir){go(target+dir)}
  function play(){
    playing=!playing;auto=playing;
    sync();
  }
  $('show-prev').onclick=()=>step(-1);
  $('show-next').onclick=()=>step(1);
  toggle.onclick=play;
  stage.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();title.click();return}
    if(e.key===' '){e.preventDefault();play();return}
    if(e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:count-1);return}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  };
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||gesture||!e.isPrimary)return;
    swallowed=false;
    gesture={x:e.clientX,y:e.clientY,from:position,id:e.pointerId,last:e.clientX,at:e.timeStamp,drag:false};
    tag.hidden=true;speed=0;clearTimeout(timer);
  });
  stage.addEventListener('pointermove',e=>{
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x;
    if(!g.drag){
      if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-g.y))return;
      g.drag=true;auto=false;swallowed=true;
      stage.classList.add('dragging');stage.setPointerCapture(e.pointerId);
    }
    const stride=clamp(width*.233,132,352);
    position=g.from-dx/stride;
    const v=(g.last-e.clientX)*1000/stride/Math.max(10,e.timeStamp-g.at);
    speed=.4*speed+.6*clamp(v,-5.4,5.4);
    g.at=e.timeStamp;g.last=e.clientX;
    request();
  });
  function end(e){
    // The anchor loses implicit touch capture when a drag moves to the ring.
    if (e.type==='lostpointercapture' && e.target!==stage) return;
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    gesture=null;stage.classList.remove('dragging');
    if(g.drag){
      if(e.timeStamp-g.at>92||e.type!=='pointerup')speed=0;
      let n=Math.round(position+speed*(e.pointerType==='touch'?.055:.086));
      if(Math.abs(position-g.from)>.17&&n===Math.round(g.from))n+=Math.sign(position-g.from);
      go(n);
    }else if(position!==target)request();
    else schedule();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,end);
  stage.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)<1.25*Math.abs(e.deltaY)||!e.deltaX)return;
    e.preventDefault();
    if(e.timeStamp-lastWheel<410)return;
    wheel+=e.deltaX;
    if(Math.abs(wheel)>32){step(Math.sign(wheel));lastWheel=e.timeStamp;wheel=0}
  },{passive:false});
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(([e])=>{
    inView=e.isIntersecting&&e.intersectionRatio>=.46;
    sync();
  },{threshold:[0,.46]}).observe(stage);
  new MutationObserver(sync).observe($('panel'),{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{asleep=true;sync()});
  window.addEventListener('pageshow',()=>{asleep=false;sync()});
  motion.addEventListener('change',()=>{auto=playing=!motion.matches;sync()});
  size();
})();
