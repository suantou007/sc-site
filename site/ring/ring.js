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
  const preview=$('show-preview'), dial=$('show-dial');
  let position=Math.max(0,start), destination=null, front=-1;
  let gesture=null, frame=0, swallow=false, timer=0, transition=null;
  let inView=false, asleep=false, playing=!motion.matches, automatic=false, hovered=false;
  let width=0, height=0, distance=0, film=0, portrait=0, backY=0, frontY=0;
  const visible=()=>inView&&!document.hidden&&!asleep&&!$('panel').open&&!document.documentElement.hasAttribute('data-flying');
  // Only an explicit request can start a tour. No frame loop is needed during a hold.
  function schedule(){
    clearTimeout(timer);
    if(automatic&&!hovered&&!gesture&&destination===null&&visible()&&count>1){
      timer=setTimeout(()=>go(Math.round(position)+1),11000);
    }
  }
  function tour(value){
    automatic=value;
    toggle.title=value?'停止自动轮播':'开启自动轮播';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.setAttribute('aria-pressed',String(value));
    toggle.querySelector('span').textContent=value?'停止':'轮播';
    title.setAttribute('aria-live',value?'off':'polite');
    schedule();
  }
  function manual(){
    if(automatic)tour(false);
  }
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
    button.onclick=()=>{manual();strip.scrollBy({left:dir*strip.clientWidth*.72,behavior:motion.matches?'instant':'smooth'})};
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
      if(i!==front||destination!==null){
        e.preventDefault();select(i);
      }
    });
    videos[i]?.addEventListener('playing',()=>{
      if(i!==front||!playing||!visible()||destination!==null||gesture?.drag||screen.classList.contains('live'))videos[i].pause();
    });
  });

  function syncMedia(){
    const show=visible()&&playing&&destination===null&&!gesture?.drag;
    scenes?.show(show ? front : -1);
    videos.forEach((video,i)=>{
      if(!video)return;
      if(!show||i!==front||films[i].classList.contains('live')){
        video.pause();return;
      }
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=video.dataset.src;
      if(video.paused)video.play().catch(()=>{});
    });
    preview.hidden=!videos[front]&&films[front]?.dataset.id!=='wenxiang';
    preview.title=playing?'暂停预览':'播放预览';
    preview.setAttribute('aria-label',preview.title);
    preview.dataset.playing=String(playing);
    preview.querySelector('span').textContent=preview.title;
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
    dial.value=i+1;
    dial.setAttribute('aria-valuetext',(i+1)+' / '+count+' · '+screen.dataset.caption);
    dial.title=screen.dataset.caption;
    tabs.forEach((el,j)=>{
      el.setAttribute('aria-selected',String(j===i));
      el.tabIndex=j===i?0:-1;
      panels[j].hidden=j!==i;
      films[j].classList.toggle('front',j===i);
      films[j].setAttribute('aria-label',(j===i?'打开':'转到')+films[j].dataset.caption);
    });
    revealTab(i,first);
  }

  function size(){
    width=stage.clientWidth;height=stage.clientHeight;
    if(!width||!height)return;
    portrait=clamp((height/width-.6)/.8,0,1);
    film=Math.min(width*(.54+.335*portrait),height*.96);
    distance=Math.max(width*1.05,film*1.7);
    const footer=width>700?64:matchMedia('(max-height:490px)').matches?74:94;
    frontY=Math.min(.556+.075*portrait,1-(film*.28125+footer)/height);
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
    if(!frame&&visible())frame=requestAnimationFrame(animate);
  }
  function settle(){
    if(destination!==null)position=destination;
    transition=null;destination=null;
    draw();syncMedia();schedule();
  }
  function animate(t){
    frame=0;
    if(gesture?.drag){draw();return}
    if(!transition)return;
    const {from,at,ms}=transition;
    const progress=clamp((t-at)/ms,0,1);
    if(progress===1||!visible()){settle();return}
    position=from+(destination-from)*(1-(1-progress)**3);
    draw();request();
  }
  function go(n){
    clearTimeout(timer);
    tag.hidden=true;
    destination=n;
    caption(wrap(n));
    const delta=Math.abs(n-position);
    if(motion.matches||!visible()||delta<.002){settle();return}
    // One easing curve per selection. Skip media and tab updates for all passing cards.
    transition={from:position,at:performance.now(),ms:clamp(245+delta*58,250,480)};
    syncMedia();request();
  }
  function select(i){
    manual();
    const base=Math.round(position),delta=wrap(i-base);
    go(base+(delta>count/2?delta-count:delta));
  }
  function step(dir){
    manual();
    go((destination??Math.round(position))+dir);
  }
  function refresh(){
    if(!visible()&&transition)settle();
    else{syncMedia();schedule()}
  }
  function play(){
    manual();playing=!playing;syncMedia();
  }
  $('show-prev').onclick=()=>step(-1);
  $('show-next').onclick=()=>step(1);
  preview.onclick=play;
  toggle.onclick=()=>{hovered=false;tour(!automatic)};
  dial.oninput=()=>select(Number(dial.value)-1);
  dial.onpointerdown=manual;
  stage.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();if(destination===null)title.click();return}
    if(e.key===' '){e.preventDefault();if(!preview.hidden)play();return}
    if(e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:count-1);return}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  };
  function hover(value){
    if(hovered===value)return;
    hovered=value;
    if(!value)tag.hidden=true;
    schedule();
  }
  foyer.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||gesture)return;
    const screen=e.target.closest('.screen');
    hover(!toggle.contains(e.target));
    if(!screen||destination!==null){tag.hidden=true;return}
    const rect=stage.getBoundingClientRect();
    tag.textContent=screen===films[front]?screen.dataset.action+' ↗':screen.dataset.caption;
    tag.style.left=clamp(e.clientX-rect.left,98,width-98)+'px';
    tag.style.top=Math.max(48,e.clientY-rect.top-14)+'px';
    tag.hidden=false;
    if(screen===films[front])scenes?.point(e);
  });
  foyer.addEventListener('pointerleave',()=>hover(false));
  foyer.addEventListener('focusin',e=>{if(e.target!==toggle)manual()});
  foyer.addEventListener('pointerdown',e=>{if(!toggle.contains(e.target))manual()});
  stage.addEventListener('click',e=>{
    if(swallow&&e.detail){e.preventDefault();e.stopPropagation();swallow=false}
  },true);
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||gesture||!e.isPrimary)return;
    manual();swallow=false;
    const hit=e.target.closest('.screen');
    // A moving panel may change under the pointer. It cannot become a link mid-press.
    gesture={x:e.clientX,y:e.clientY,from:position,base:Math.round(position),id:e.pointerId,
      hit,moving:destination!==null,threshold:e.pointerType==='mouse'?5:9,dx:0};
    tag.hidden=true;
  });
  function track(e){
    const g=gesture;
    if(!g||g.id!==e.pointerId||g.vertical)return;
    const dx=g.x-e.clientX,dy=g.y-e.clientY;
    if(!g.drag){
      if(Math.hypot(dx,dy)<g.threshold)return;
      swallow=true;
      if(Math.abs(dx)<=Math.abs(dy)){g.vertical=true;return}
      g.drag=true;g.from=position;g.base=Math.round(position);
      destination=transition=null;stage.classList.add('dragging');
      if(e.type==='pointermove')stage.setPointerCapture(e.pointerId);
      syncMedia();
    }
    g.dx=dx;
    const travel=clamp(Math.abs(dx)/clamp(width*.27,120,360),0,1);
    position=g.from+(g.base+Math.sign(dx)-g.from)*travel;
    request();
  }
  window.addEventListener('pointermove',track);
  function end(e){
    if(e.type==='lostpointercapture'&&e.target!==stage)return;
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    if(e.type==='pointerup')track(e);
    gesture=null;stage.classList.remove('dragging');
    if(g.drag){
      const change=e.type==='pointerup'&&Math.abs(g.dx)>=(e.pointerType==='mouse'?14:20);
      go(g.base+(change?Math.sign(g.dx):0));
    }else if(g.moving||g.vertical||e.type!=='pointerup'||g.hit!==e.target.closest?.('.screen')){
      swallow=true;
      if(g.moving&&g.hit&&!g.vertical&&e.type==='pointerup'&&g.hit===e.target.closest?.('.screen')){
        select(films.indexOf(g.hit));
      }
    }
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
  motion.addEventListener('change',()=>{playing=!motion.matches;tour(false);settle()});
  caption(Math.round(position));
  tour(false);
  syncMedia();
  size();
})();
