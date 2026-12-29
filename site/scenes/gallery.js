(() => {
  'use strict';
  const paths = {
    spin:'M8 5v14l11-7Z',
    stop:'M9 5v14M15 5v14',
    left:'m15 6-6 6 6 6',
    right:'m9 6 6 6-6 6',
    in:'M5 12h14M12 5v14',
    out:'M5 12h14',
    reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
    expand:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
    shrink:'M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5',
    hand:'M7 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7c-3 0-4.5-1-6-3l-4-6q-1-3 2-2l3 3Z',
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  const control = (op,title) => {
    const name=({prev:'left',next:'right',auto:'spin'})[op]||op;
    return '<button type="button" data-op="'+op+'" title="'+title+'" aria-label="'+title+'">'+icon(name)+'</button>';
  };
  const local=location.protocol==='file:';
  const bundle=new URL('carousel.js?v=steady1',document.currentScript.src||location.href).href;
  async function engine(){
    if(!window.sceneTurntable)await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=bundle;script.onload=resolve;script.onerror=reject;
      document.head.append(script);
    });
    return window.sceneTurntable;
  }

  window.sceneGallery=function(root,entries,options={}){
    const find=s=>root.querySelector(s);
    const media=options.media || (file=>file);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const n=entries.length, wrap=i=>(i%n+n)%n;
    const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
    const serial=i=>String(i).padStart(2,'0');
    const exhibit=x=>x.sceneTitle||x.title;
    const start=entries.findIndex(x=>x.id===options.start);
    let selected=Math.max(0,start),pos=selected,goal=selected,velocity=0;
    let view,initializing=false,inView=false,expanded=false,near=false,interacting=false;
    let playing=options.autoplay===true&&!reduced.matches&&start<0&&n>1;
    let gesture,hover=-1,timer=0,request=0,last=0,dirty=true;
    let frame,expiry,ready=false,spinning=false;
    const ticks=count=>'<span aria-hidden="true">'+'<i></i>'.repeat(count)+'</span>';
    root.innerHTML=`
      <div class="sg-header">
        <h2 id="h-scenes">3D 建模与游戏</h2>
        <div class="sg-switch" role="group" aria-label="展示方式">
          <button type="button" aria-pressed="true">旋转展台</button>
          <button type="button" aria-pressed="false">模型细节</button>
        </div>
      </div>
      <div class="sg-stage">
        <div class="sg-window">
          <div class="sg-turn" tabindex="0" role="group" aria-label="立体展台，方向键切换作品，空格开关轮播，回车近看"></div>
          <div class="sg-tag" hidden></div>
          <div class="sg-detail" hidden>
            <img class="sg-still" alt="" draggable="false">
            <div class="sg-viewport"></div>
            <div class="sg-toolbar" hidden>
              <div class="sg-pan">
                ${control('left','向左转')}
                <label class="turn-scale sg-angle" hidden>${ticks(13)}<input type="range" min="-180" max="180" step="1" value="0" aria-label="转动模型"></label>
                ${control('right','向右转')}
                ${control('spin','自动旋转')}
              </div>
              <div>${control('out','缩小')}${control('in','放大')}${control('reset','复位视角')}</div>
            </div>
            <button type="button" data-op="back">${icon('left')}返回展台</button>
          </div>
          <div class="sg-loading" role="status">正在打开 3D 展台</div>
          <button type="button" class="sg-reload" hidden></button>
          <div class="sg-top">${control('expand','放大展台')}</div>
        </div>
        <div class="sg-materials" hidden>
          <div role="group" aria-label="模型着色">
            <button type="button" data-view="color">成品</button>
            <button type="button" data-view="clay">白模</button>
            <button type="button" data-view="wire">线框</button>
          </div>
          <span class="sg-zoom-hint">双击模型放大局部</span>
          <span class="sg-count"></span>
        </div>
        <div class="sg-dock">
          <div class="sg-index"><b></b><i></i>${serial(n)}</div>
          <div class="sg-choose">
            ${control('prev','上一件')}
            <div class="sg-caption">
              <div class="sg-dots" role="group" aria-label="选择作品"></div>
            </div>
            ${control('next','下一件')}
          </div>
          <div class="sg-tools">
            <label class="turn-scale sg-scan">${ticks(n)}<input type="range" min="1" max="${n}" step="1" aria-label="选择展台作品"></label>
            <button type="button" data-op="detail">近看作品</button>
            ${control('auto','自动轮播')}
          </div>
        </div>
      </div>
      <div class="sg-feature featured-work" aria-label="当前展品的项目" role="region"></div>`;
    const stage=find('.sg-stage'),turn=find('.sg-turn'),tag=find('.sg-tag');
    const feature=find('.sg-feature');
    const loading=find('.sg-loading'),retry=find('.sg-reload'),viewport=find('.sg-viewport');
    const op=name=>find('[data-op='+name+']');
    const scan=find('.sg-scan input'),angle=find('.sg-angle input');
    // Preview the turn while scrubbing. Only the committed choice needs a new card and video.
    scan.oninput=()=>{
      const i=Number(scan.value)-1;
      scan.setAttribute('aria-valuetext',exhibit(entries[i]));
      scan.title=exhibit(entries[i]);
      move(nearest(i));
    };
    scan.onchange=()=>choose(Number(scan.value)-1,true);
    scan.onpointercancel=()=>{
      move(nearest(selected));
      caption();
    };
    function bearing(value){
      angle.value=value;
      angle.setAttribute('aria-valuetext',value+'°');
      angle.title=value+'°';
    }
    angle.oninput=()=>{
      if(spinning)spin(false);
      bearing(angle.value);send('bearing:'+angle.value);
    };
    const modes=[...root.querySelectorAll('.sg-switch button')];
    modes.forEach((btn,i)=>btn.onclick=()=>inspect(i===1));
    const finishes=[...root.querySelectorAll('[data-view]')];
    const materialBar=find('.sg-materials');
    function material(value){
      finishes.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.view===value)));
      send(value);
    }
    finishes.forEach(btn=>btn.onclick=()=>material(btn.dataset.view));
    const rail=find('.sg-dots');
    const dots=entries.map((entry,i)=>{
      const button=document.createElement('button');
      button.type='button';button.setAttribute('aria-label',exhibit(entry));button.title=exhibit(entry);
      button.onclick=()=>choose(i,true);
      button.textContent=exhibit(entry);
      rail.append(button);
      return button;
    });
    const visible=()=>inView&&!document.hidden&&!document.querySelector('dialog[open]');
    function label(button,name,title){
      button.title=title;button.setAttribute('aria-label',title);
      button.innerHTML=icon(name);
    }
    function caption(){
      const x=entries[selected];
      find('.sg-index b').textContent=serial(selected+1);
      scan.value=selected+1;scan.title=exhibit(x);
      scan.setAttribute('aria-valuetext',exhibit(x));
      dots.forEach((b,i)=>b.setAttribute('aria-current',String(i===selected)));
      const active=dots[selected];
      if(active&&rail.scrollWidth>rail.clientWidth){
        rail.scrollTo({left:active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2,
          behavior:reduced.matches||!inView?'instant':'smooth'});
      }
      if(turn.dataset.work!==x.id){
        turn.dataset.work=x.id;
        options.showCard(feature,x);
      }
      const photo=media(x.sceneCover||x.cover);
      find('.sg-still').src=photo;
      if(!view)turn.style.backgroundImage='url("'+photo+'")';
    }
    function schedule(){
      clearTimeout(timer);
      if(playing&&visible()&&!near&&!gesture&&!interacting&&!initializing){
        timer=setTimeout(()=>go(goal+1,false),11000);
      }
    }
    function play(value){
      playing=value&&n>1;interacting=false;
      label(op('auto'),playing?'stop':'spin',playing?'停止自动轮播':'开启自动轮播');
      op('auto').insertAdjacentHTML('beforeend',playing?'停止':'轮播');
      op('auto').setAttribute('aria-pressed',String(playing));
      feature.setAttribute('aria-live',playing?'off':'polite');
      schedule();
    }
    function move(to){
      goal=to;hover=-1;tag.hidden=true;
      velocity=0;
      if(near||reduced.matches||!view||!visible()){pos=goal;velocity=0}
      wake();
    }
    function go(to,manual){
      const i=wrap(to);
      if(manual&&playing)play(false);
      move(to);
      const changed=selected!==i;
      selected=i;
      if(changed){
        caption();
        if(near)loadDetail();
      }
      if(changed||manual)options.onSelect?.(entries[i],manual);
      schedule();
    }
    function nearest(i){
      const base=Math.round(pos),diff=wrap(i-base);
      return base+(diff>n/2?diff-n:diff);
    }
    function choose(i,manual){
      if(i>=0)go(nearest(i),manual);
    }
    function wake(){
      if(!request&&visible()&&!near)request=requestAnimationFrame(tick);
    }
    function tick(now){
      request=0;
      if(!visible()||near){last=0;return}
      const dt=last?clamp((now-last)/1000,0,.15):1/60;
      last=now;
      if(!gesture&&pos!==goal){
        // Critical damping and travel distances from the five-plinth rotunda.
        const w=20,offset=pos-goal,v=velocity+w*offset,decay=Math.exp(-w*dt);
        pos=goal+(offset+v*dt)*decay;
        velocity=(velocity-w*v*dt)*decay;
        if(Math.abs(pos-goal)<.002&&Math.abs(velocity)<.035){pos=goal;velocity=0}
      }
      if(view){
        if(dirty){view.resize();dirty=false}
        view.draw(pos,0,hover,!!gesture?.drag||pos!==goal);
        turn.classList.add('drawn');
      }
      if(!gesture&&pos!==goal)wake();
      if(!request)last=0;
    }
    function fallback(){
      view=null;initializing=false;schedule();
      turn.replaceChildren();turn.classList.remove('drawn');
      caption();
      if(!near){
        loading.hidden=true;
        retry.textContent='当前为静态图 · 重试 3D 展台';retry.hidden=false;
      }
    }
    async function init(){
      if(view||initializing)return;
      initializing=true;retry.hidden=true;loading.hidden=false;
      loading.textContent='正在打开 3D 展台';
      try{
        const create=await engine();
        view=await create(turn,entries,media);
        view.canvas.addEventListener('webglcontextlost',fallback,{once:true});
        dirty=true;initializing=false;schedule();
        if(!near)loading.hidden=true;
        wake();
      }catch(err){console.warn('3D turntable unavailable',err);fallback()}
    }
    function sync(){
      last=0;schedule();
      if(near){if(ready)send(visible()?'resume':'pause');return}
      if(!visible())return;
      if(!view&&!initializing&&retry.hidden){
        if(navigator.connection?.saveData&&!options.attach){
          loading.hidden=true;retry.hidden=false;retry.textContent='加载 3D 展台';
        }else init();
      }
      wake();
    }

    function send(verb){
      frame?.contentWindow?.postMessage('orbit:'+verb,local?'*':location.origin);
    }
    function spin(value){
      spinning=value;
      if(ready)send(value?'spin':'stop');
      label(op('spin'),value?'stop':'spin',value?'暂停模型旋转':'自动旋转模型');
      op('spin').setAttribute('aria-pressed',String(value));
    }
    function clean(){
      clearTimeout(expiry);ready=false;
      frame?.remove();frame=null;
      stage.classList.remove('sg-ready');
      find('.sg-toolbar').hidden=true;
      materialBar.hidden=true;
    }
    function failDetail(){
      clean();loading.hidden=true;
      retry.textContent='当前为静态预览 · 重试 3D';retry.hidden=false;
    }
    function loadDetail(){
      clean();retry.hidden=true;loading.hidden=false;
      loading.textContent='正在打开 3D 场景';
      const x=entries[selected];
      spin(false);
      find('.sg-angle').hidden=true;
      bearing(0);
      frame=document.createElement('iframe');
      frame.title=x.title+' · 三维预览';frame.tabIndex=-1;
      frame.onerror=failDetail;
      if(options.attach)options.attach(frame,x);
      else if(x.scene.endsWith('.glb')){
        frame.src='./site/scenes/model.html?'+new URLSearchParams({id:x.id,src:x.scene,v:'steady1'});
      }else frame.src=x.scene.replace('model.html?orbit=1#','model.html?orbit=1&v=steady1#');
      viewport.append(frame);
      expiry=setTimeout(failDetail,45000);
    }
    function inspect(value){
      if(value===near)return;
      near=value;tag.hidden=true;hover=-1;gesture=null;
      modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(value===(i===1))));
      stage.classList.toggle('sg-inspect',value);
      turn.inert=value;
      find('.sg-detail').hidden=!value;
      op('auto').hidden=value;
      op('detail').textContent=value?'返回展台':'近看作品';
      caption();
      if(value){
        play(false);pos=goal;velocity=0;
        options.onSelect?.(entries[selected],true);
        loadDetail();op('back').focus({preventScroll:true});
      }else{
        clean();retry.hidden=loading.hidden=true;
        turn.focus({preventScroll:true});
        sync();
      }
    }
    function expand(value){
      expanded=value;
      stage.classList.toggle('sg-expanded',value);
      document.documentElement.classList.toggle('sg-open',value);
      label(op('expand'),value?'shrink':'expand',value?'退出大图':'放大展台');
      dirty=true;wake();
    }
    function command(verb){
      switch(verb){
        case 'expand': return expand(!expanded);
        case 'prev': return go(goal-1,true);
        case 'next': return go(goal+1,true);
        case 'auto': return play(!playing);
        case 'detail': case 'back': return inspect(!near);
      }
      if(!ready)return;
      if(verb==='spin')return spin(!spinning);
      spin(false);send(verb);
    }
    stage.onclick=e=>{
      const btn=e.target.closest('button[data-op]');
      if(btn)command(btn.dataset.op);
    };
    retry.onclick=()=>near?loadDetail():init();
    stage.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input[type=range]'))return;
      if(rail.contains(e.target)&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
        e.preventDefault();
        const next=({Home:0,End:n-1,ArrowLeft:wrap(selected-1),ArrowRight:wrap(selected+1)})[e.key];
        choose(next,true);dots[next].focus({preventScroll:true});return;
      }
      const action=near
        ? {ArrowLeft:'left',ArrowRight:'right',Home:'reset','+':'in','=':'in','-':'out'}
        : {ArrowLeft:'prev',ArrowRight:'next'};
      if(action[e.key]){e.preventDefault();command(action[e.key]);return}
      if(e.target!==turn)return;
      if(e.key==='Home'||e.key==='End'){e.preventDefault();choose(e.key==='Home'?0:n-1,true)}
      if(e.key==='Enter'){e.preventDefault();inspect(true)}
      if(e.key===' '){e.preventDefault();play(!playing)}
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;
      if(expanded)expand(false);else if(near&&inView)inspect(false);
    });
    function pick(e){
      if(view)return view.pick(e);
      const x=(e.clientX-turn.getBoundingClientRect().left)/turn.clientWidth;
      return wrap(selected+(x<.26?-1:x>.74?1:0));
    }
    function aim(i,e){
      if(hover!==i){hover=i;wake()}
      turn.classList.toggle('pick',i>=0);
      tag.hidden=i<0||Math.abs(pos-goal)>.06;
      if(!tag.hidden){
        const r=turn.getBoundingClientRect();
        tag.textContent=i===selected?'近看作品':exhibit(entries[i]);
        tag.style.left=clamp(e.clientX-r.left,78,r.width-78)+'px';
        tag.style.top=Math.max(43,e.clientY-r.top-12)+'px';
      }
    }
    turn.addEventListener('pointerdown',e=>{
      if(e.button!==0||gesture||!e.isPrimary)return;
      if(playing)play(false);
      gesture={x:e.clientX,y:e.clientY,start:pos,id:e.pointerId,hit:pick(e),
        threshold:e.pointerType==='mouse'?5:9,moving:pos!==goal};
      turn.setPointerCapture(e.pointerId);aim(-1);velocity=0;
    });
    function track(e){
      const g=gesture;
      if(!g){
        if(e.pointerType==='mouse'&&view)aim(pick(e),e);
        return;
      }
      if(e.pointerId!==g.id||g.vertical)return;
      const d=e.clientX-g.x;
      if(!g.drag){
        if(Math.hypot(d,e.clientY-g.y)<g.threshold)return;
        if(Math.abs(d)<=Math.abs(e.clientY-g.y)){g.vertical=true;return}
        g.drag=true;turn.classList.add('dragging');
      }
      const length=clamp(turn.clientWidth*.28,132,345);
      pos=g.start-d/length;
      // Commit the card and start its video only once, on release.
      scan.value=wrap(Math.round(pos))+1;
      wake();
    }
    turn.addEventListener('pointermove',track);
    turn.addEventListener('pointerleave',()=>{if(!gesture)aim(-1)});
    function end(e){
      const g=gesture;
      if(!g||g.id!==e.pointerId)return;
      if(e.type==='pointerup')track(e);
      gesture=null;turn.classList.remove('dragging');
      if(g.drag){
        let at=goal;
        if(e.type==='pointerup'){
          at=Math.round(pos);
          const dx=g.x-e.clientX;
          if(at===Math.round(g.start)&&Math.abs(dx)>=(e.pointerType==='mouse'?14:20))at+=Math.sign(dx);
        }
        go(at,true);
        scan.value=selected+1;
      }else if(e.type==='pointerup'&&!g.vertical&&g.hit>=0&&pick(e)===g.hit){
        if(!g.moving&&g.hit===selected)inspect(true);
        else choose(g.hit,true);
      }
      wake();
    }
    for(const event of ['pointerup','pointercancel','lostpointercapture'])turn.addEventListener(event,end);
    let wheelAt=-1000,distance=0;
    turn.addEventListener('wheel',e=>{
      if(e.ctrlKey)return;
      const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.25;
      if(!horizontal&&!e.shiftKey&&!expanded)return;
      const delta=horizontal?e.deltaX:e.deltaY;
      if(!delta)return;
      e.preventDefault();
      const gap=e.timeStamp-wheelAt;
      wheelAt=e.timeStamp;
      if(gap>210)distance=0;
      if(Math.abs(distance)>32)return;
      distance+=delta*(e.deltaMode===1?16:1);
      if(Math.abs(distance)>32)go(goal+Math.sign(distance),true);
    },{passive:false});
    root.addEventListener('pointermove',e=>{
      if(!playing||e.pointerType!=='mouse')return;
      const over=!op('auto').contains(e.target);
      if(over!==interacting){interacting=over;schedule()}
    });
    root.addEventListener('pointerleave',()=>{interacting=false;schedule()});
    function manual(e){
      if(playing&&!op('auto').contains(e.target))play(false);
    }
    root.addEventListener('focusin',manual);
    root.addEventListener('pointerdown',manual);
    window.addEventListener('message',e=>{
      if(!frame||e.source!==frame.contentWindow||e.origin!==(local?'null':location.origin))return;
      if(e.data==='orbit:failed')failDetail();
      if(e.data==='orbit:manual'&&spinning)spin(false);
      if(ready&&typeof e.data==='string'&&/^orbit:bearing:-?\d+$/.test(e.data)){
        find('.sg-angle').hidden=false;
        if(!angle.matches(':active'))bearing(Number(e.data.split(':')[2]));
      }
      if(ready&&typeof e.data==='string'&&/^orbit:mesh:\d+$/.test(e.data)){
        const triangles=Number(e.data.split(':')[2]);
        find('.sg-count').textContent=triangles.toLocaleString('en-US')+' 三角面';
        material('color');
        materialBar.hidden=false;
      }
      if(e.data==='orbit:ready'&&!ready){
        clearTimeout(expiry);ready=true;loading.hidden=true;
        stage.classList.add('sg-ready');find('.sg-toolbar').hidden=false;
        spin(spinning);sync();
      }
    });
    reduced.addEventListener('change',()=>{play(false);spin(false);pos=goal;velocity=0;wake()});
    new IntersectionObserver(changes=>{
      inView=changes.at(-1).isIntersecting;
      if(!inView){hover=-1;interacting=false;tag.hidden=true}
      sync();
    }).observe(stage);
    new ResizeObserver(()=>{dirty=true;wake()}).observe(turn);
    const dialog=document.querySelector('#panel');
    if(dialog)new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pageshow',sync);
    window.addEventListener('pagehide',()=>{clearTimeout(timer);send('pause')});
    caption();play(playing);
    if(start>=0 && new URLSearchParams(location.search).get('view')==='model')inspect(true);
    return {select(id){
      const i=entries.findIndex(x=>x.id===id);
      if(i<0)return;
      if(near&&i!==selected)inspect(false);
      choose(i,true);
    }};
  };
})();
