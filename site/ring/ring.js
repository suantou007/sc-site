/* Native links stay usable while the ring moves and when WebGL is unavailable. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const stage=$('foyer'), title=$('show-name'), toggle=$('show-spin'), tag=$('object-tag');
  if (!stage) return;
  const foyer=stage.closest('section');
  const films=Array.from(stage.querySelectorAll('.screen')), count=films.length;
  if (!count) { foyer.hidden=true; return; }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const wrap=n=>(n%count+count)%count, clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
  const requested=new URLSearchParams(location.search).get('work');
  const work=['answer-book','bagua'].includes(requested)?'wenxiang':requested;
  const start=films.findIndex(el=>el.dataset.id===work);
  const secondsPerWork=11;
  let position=Math.max(0,start), destination=null, front=-1, velocity=0;
  let gesture=null, frame=0, lastTime=0, swallow=false;
  let resumeAt=start>=0 ? performance.now()+secondsPerWork*1000 : 0;
  let inView=false, asleep=false, playing=!motion.matches, hovered=false, keyed=false;
  let width=0, height=0, distance=0, film=0, portrait=0, backY=0, frontY=0;
  const visible=()=>inView&&!document.hidden&&!asleep&&!$('panel').open&&!document.documentElement.hasAttribute('data-flying');
  const drifting=()=>playing&&!motion.matches&&!hovered&&!keyed&&count>1;
  const videos=films.map(el=>el.querySelector('video'));
  const scenes=window.foyerScenes?.(films);
  const strip=$('project-tabs');
  const tabs=Array.from(strip.querySelectorAll('[role=tab]'));
  const panels=tabs.map(tab=>$(tab.getAttribute('aria-controls')));
  const back=$('tabs-back'),more=$('tabs-more');
  function edges(){
    back.hidden=strip.scrollLeft<2;
    more.hidden=strip.scrollWidth-strip.clientWidth-strip.scrollLeft<2;
  }
  for(const [button,dir] of [[back,-1],[more,1]]){
    button.onclick=()=>strip.scrollBy({left:dir*strip.clientWidth*.72,behavior:motion.matches?'instant':'smooth'});
  }
  strip.addEventListener('scroll',edges,{passive:true});
  new ResizeObserver(edges).observe(strip);
  function revealTab(i,instant=false){
    const tab=tabs[i];
    if(!tab||strip.scrollWidth<=strip.clientWidth)return;
    const center=tab.offsetLeft+(tab.offsetWidth-strip.clientWidth)/2;
    strip.scrollTo({left:center,behavior:instant||motion.matches?'instant':'smooth'});
  }
  strip.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const at=tabs.indexOf(e.target);
    const target=({ArrowLeft:wrap(at-1),ArrowRight:wrap(at+1),Home:0,End:count-1})[e.key];
    if(at<0||!Number.isInteger(target))return;
    e.preventDefault();
    tabs[target].focus({preventScroll:true});
    select(target);
  };
  films.forEach((screen,i)=>{
    tabs[i].onclick=()=>select(i);
    screen.addEventListener('dragstart',e=>e.preventDefault());
    screen.addEventListener('click',e=>{
      if(i!==front||destination!==null&&Math.abs(position-destination)>.14){
        e.preventDefault();select(i);
      }
    });
    videos[i]?.addEventListener('playing',()=>{
      if(i!==front||!playing||!visible()||screen.classList.contains('live'))videos[i].pause();
    });
  });

  function syncMedia(){
    const show=visible()&&playing&&(destination===null||Math.abs(position-destination)<.55);
    scenes?.show(show&&!gesture&&destination===null ? front : -1);
    videos.forEach((video,i)=>{
      if(!video)return;
      if(!show||i!==front||films[i].classList.contains('live')){
        video.pause();return;
      }
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      if(video.paused)video.play().catch(()=>{});
    });
    toggle.title=playing?'暂停预览与旋转':'播放预览与旋转';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.setAttribute('aria-pressed',String(playing));
  }
  const compact=matchMedia('(max-width:700px)');
  function setName(){
    const screen=films[front];
    if(!screen)return;
    const short={earth:'人生博物馆',room:'我的小屋',linmo:'林默故居',yuexinmao:'月薪猫 · AI 口播'};
    title.querySelector('span').textContent=(compact.matches && short[screen.dataset.id])||screen.dataset.caption;
  }
  compact.addEventListener('change',setName);
  function caption(i){
    if(i===front)return;
    const first=front<0;
    front=i;
    const screen=films[i];
    stage.dataset.work=screen.dataset.id;
    setName();
    title.title=screen.dataset.caption;
    title.setAttribute('href',screen.getAttribute('href'));
    title.target=screen.target||'_self';
    title.rel='noopener noreferrer';
    $('show-index').textContent=String(i+1).padStart(2,'0');
    tabs.forEach((el,j)=>{
      el.setAttribute('aria-selected',String(j===i));
      el.tabIndex=j===i?0:-1;
      panels[j].hidden=j!==i;
      films[j].classList.toggle('front',j===i);
      films[j].setAttribute('aria-label',(j===i?'打开':'转到')+films[j].dataset.caption);
    });
    if(destination===null||wrap(destination)===i)revealTab(i,first);
    syncMedia();
  }

  function size(){
    width=stage.clientWidth;height=stage.clientHeight;
    if(!width||!height)return;
    portrait=clamp((height/width-.6)/.8,0,1);
    film=Math.min(width*(.54+.335*portrait),height*.96);
    distance=Math.max(width*1.05,film*1.7);
    frontY=.556+.075*portrait;
    backY=.206-.008*portrait;
    stage.style.setProperty('--film-width',film+'px');
    stage.style.setProperty('--distance',distance+'px');
    stage.style.setProperty('--back',backY*100+'%');
    stage.style.setProperty('--height',(frontY-backY)*100+'%');
    draw();
    revealTab(front,true);
  }
  function draw(){
    if(!film)return;
    caption(wrap(Math.round(position)));
    const farWidth=Math.min(width*(.143+.03*portrait),film*.369);
    for(let i=0;i<count;i++){
      const screen=films[i],phase=(i-position)*2*Math.PI/count;
      const angle=phase+.32*Math.sin(phase);
      const s=Math.sin(angle),z=Math.cos(angle),near=(z+1)*.5;
      const lens=1+.65*(1-near);
      // Keep two passing screens edge to edge instead of flipping their stacking order mid-frame.
      const wideRadius=.446+.36*near**19;
      const tallRadius=.39+.16*(1-near)**5+.555*near**12;
      const mid=4*portrait*(1-portrait);
      const radius=wideRadius+(tallRadius-wideRadius)*portrait+(.122+.084*Math.exp(-((near-.88)**2)/.0036))*mid*near**5;
      const x=width*radius*s*lens, depth=distance*(1-lens);
      // Let the side screens clear the taller central image on narrow displays.
      const tallRise=.475*near+.16*Math.sqrt(near)+.365*near**14;
      const rise=near+(tallRise-near)*portrait-.57*mid*Math.sin(near*Math.PI)*near**3;
      const y=height*(backY+(frontY-backY)*rise-.5)*lens;
      const wideScale=Math.exp((z-1)*4.8);
      const tallScale=.32*Math.exp((z-1)*1.64)+.68*Math.exp((z-1)*17.9);
      const size=farWidth+(film-farWidth)*(wideScale+(tallScale-wideScale)*portrait);
      const turn=s*(38+4*portrait)*(.74+.26*z);
      screen.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${depth}px) rotateY(${turn}deg) scale(${size/film*lens})`;
      const order=String(1+Math.round(100*near));
      if(screen.style.zIndex!==order)screen.style.zIndex=order;
      const shade=(.10*(1-near**3)).toFixed(2);
      if(screen.dataset.shade!==shade){
        screen.dataset.shade=shade;
        screen.style.setProperty('--shade',shade);
      }
    }
    stage.classList.add('drawn');
  }
  function request(){
    if(!frame&&visible()&&!gesture&&(destination!==null||drifting()))frame=requestAnimationFrame(animate);
  }
  function animate(t){
    frame=0;
    if(!visible()||gesture){lastTime=0;return}
    const dt=lastTime?clamp((t-lastTime)*.001,0,.065):1/60;
    lastTime=t;
    if(destination!==null){
      const damping=11,offset=position-destination,v=velocity+damping*offset,decay=Math.exp(-damping*dt);
      position=destination+(offset+v*dt)*decay;
      velocity=(velocity-damping*v*dt)*decay;
      const done=motion.matches||Math.abs(position-destination)<.0005&&Math.abs(velocity)<.006;
      if(done){
        position=destination;destination=null;velocity=0;
        resumeAt=t+secondsPerWork*1000;
      }
      draw();
      if(done)syncMedia();
    }else if(drifting()&&t>resumeAt){
      position+=dt/secondsPerWork;
      draw();
    }
    request();
    if(!frame)lastTime=0;
  }
  function go(n){
    tag.hidden=true;velocity=0;
    destination=n;
    if(motion.matches||!inView){
      position=n;destination=null;
      draw();syncMedia();return;
    }
    request();
  }
  function select(i){
    revealTab(i);
    const base=Math.round(position),delta=wrap(i-base);
    go(base+(delta>count/2?delta-count:delta));
  }
  function step(dir){go((destination??Math.round(position))+dir)}
  function refresh(){
    lastTime=0;
    syncMedia();request();
  }
  function play(){playing=!playing;refresh()}
  $('show-prev').onclick=()=>step(-1);
  $('show-next').onclick=()=>step(1);
  toggle.onclick=play;
  stage.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();title.click();return}
    if(e.key===' '){e.preventDefault();play();return}
    if(e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:count-1);return}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  };
  // Capture actual mouse movement. A card passing under an idle cursor must not lock the carousel.
  function hover(value){
    if(hovered===value)return;
    hovered=value;
    if(!value){tag.hidden=true;lastTime=0;request()}
  }
  foyer.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||gesture)return;
    const screen=e.target.closest('.screen');
    hover(!!screen||!!e.target.closest('.rotor, .how, .project-tray'));
    if(!screen||destination!==null){tag.hidden=true;return}
    const rect=stage.getBoundingClientRect();
    tag.textContent=screen===films[front]?screen.dataset.action+' ↗':screen.dataset.caption;
    tag.style.left=clamp(e.clientX-rect.left,98,width-98)+'px';
    tag.style.top=Math.max(48,e.clientY-rect.top-14)+'px';
    tag.hidden=false;
    if(screen===films[front])scenes?.point(e);
  });
  // Touch readers can explore the label strip without moving the video ring.
  strip.parentElement.addEventListener('pointerdown',()=>{resumeAt=performance.now()+secondsPerWork*1000});
  foyer.addEventListener('pointerleave',()=>hover(false));
  foyer.addEventListener('focusin',e=>{keyed=e.target.matches(':focus-visible')&&e.target!==toggle});
  foyer.addEventListener('focusout',()=>{keyed=false;request()});

  stage.addEventListener('click',e=>{
    if(swallow){e.preventDefault();e.stopPropagation();swallow=false}
  },true);
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||gesture||!e.isPrimary)return;
    swallow=false;keyed=false;
    if(e.pointerType!=='mouse')hover(false);
    gesture={x:e.clientX,y:e.clientY,from:position,base:Math.round(position),id:e.pointerId,drag:false,dx:0};
    tag.hidden=true;velocity=0;lastTime=0;
  });
  stage.addEventListener('pointermove',e=>{
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    const dx=g.x-e.clientX;
    if(!g.drag){
      if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-g.y))return;
      g.drag=true;swallow=true;destination=null;
      stage.classList.add('dragging');stage.setPointerCapture(e.pointerId);
    }
    // One drag is one selection. A long swipe stops at the adjacent work even before lift-off.
    g.dx=dx;
    const travel=clamp(Math.abs(dx)/clamp(width*.32,132,420),0,1);
    position=g.from+(g.base+Math.sign(dx)-g.from)*travel;
    draw();
  });
  function end(e){
    if(e.type==='lostpointercapture'&&e.target!==stage)return;
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    gesture=null;stage.classList.remove('dragging');
    if(g.drag){
      const change=e.type==='pointerup'&&Math.abs(g.dx)>clamp(width*.055,22,44);
      go(g.base+(change?Math.sign(g.dx):0));
    }else {syncMedia();request()}
    if(e.pointerType==='mouse')hover(!!document.elementFromPoint(e.clientX,e.clientY)?.closest('.screen'));
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,end);
  let lastWheel=-Infinity, wheel=0, previousDelta=0, committed=false;
  stage.addEventListener('wheel',e=>{
    if(e.ctrlKey||!e.deltaX||Math.abs(e.deltaX)<1.25*Math.abs(e.deltaY))return;
    e.preventDefault();
    if(gesture)return;
    // A busy renderer can delay individual inertia events by hundreds of ms.
    // A decaying tail stays attached to the swipe until input builds up again.
    const delta=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?width:1);
    const gap=e.timeStamp-lastWheel, amplitude=Math.abs(delta), prior=Math.abs(previousDelta);
    const reversed=delta*previousDelta<0&&amplitude>6;
    const renewed=amplitude>Math.max(9,prior*1.65);
    if(gap>1800 || (gap>215&&(!committed||amplitude>=prior||reversed)) ||
       (gap>65&&renewed) || (reversed&&gap>100)){
      wheel=0;committed=false;
    }
    lastWheel=e.timeStamp;previousDelta=delta;
    if(committed)return;
    wheel+=delta;
    if(Math.abs(wheel)>=32){committed=true;step(Math.sign(wheel))}
  },{passive:false});
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(([e])=>{
    inView=e.isIntersecting&&e.intersectionRatio>=.46;
    if(!inView)hover(false);
    refresh();
  },{threshold:[0,.46]}).observe(stage);
  new MutationObserver(refresh).observe($('panel'),{attributes:true,attributeFilter:['open']});
  document.addEventListener('flightchange',refresh);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pagehide',()=>{asleep=true;refresh()});
  window.addEventListener('pageshow',()=>{asleep=false;refresh()});
  motion.addEventListener('change',()=>{playing=!motion.matches;refresh()});
  size();
})();
