// One active WebGL canvas. Each renderer owns its camera and can be unloaded independently.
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
    arrow:'M5 12h14m-6-6 6 6-6 6'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  const control = (op,title) => '<button type="button" data-op="'+op+'" title="'+title+'" aria-label="'+title+'">'+icon(op)+'</button>';
  const local=location.protocol==='file:';

  window.sceneGallery=function(root,entries,options={}){
    const find=s=>root.querySelector(s);
    const media=options.media || (file=>file);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let current,frame,ready=false,spinning=false,inView=false,expiry,manualLoad=false,expanded=false;
    root.innerHTML=`
      <div class="sg-header">
        <h2 id="h-scenes">3D 场景</h2>
        <span>${icon('hand')}拖动旋转 · 点按缩放</span>
      </div>
      <div class="sg-grid">
        <div class="sg-display">
          <div class="sg-stage" tabindex="0" role="group" aria-label="三维场景预览，方向键旋转，加减键缩放，Home 键复位">
            <img class="sg-still" draggable="false" alt="">
            <div class="sg-viewport"></div>
            <div class="sg-loading" role="status"></div>
            <button type="button" class="sg-reload" hidden></button>
            <div class="sg-top">${control('expand','放大场景')}</div>
            <div class="sg-toolbar">
              <div>${control('left','向左转')}${control('spin','自动旋转')}${control('right','向右转')}</div>
              <div>${control('out','缩小')}${control('in','放大')}${control('reset','复位视角')}</div>
            </div>
          </div>
          <div class="sg-text" aria-live="polite">
            <div><h3></h3><p></p></div>
            <a hidden></a>
          </div>
        </div>
        <div class="sg-list" role="group" aria-label="选择 3D 场景"></div>
      </div>`;
    const stage=find('.sg-stage'), loading=find('.sg-loading'), rail=find('.sg-list'), viewport=find('.sg-viewport');
    const retry=find('.sg-reload'), rotate=find('[data-op=spin]'), expand=find('[data-op=expand]');
    const buttons=entries.map((x,i)=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.innerHTML='<img alt="" loading="lazy"><span><strong></strong><small></small></span>';
      btn.querySelector('img').src=media(x.sceneCover||x.cover);
      btn.querySelector('strong').textContent=x.title;
      btn.querySelector('small').textContent=x.label;
      btn.onclick=()=>select(x.id,true);
      rail.appendChild(btn);
      return btn;
    });
    function send(verb){
      frame?.contentWindow?.postMessage('orbit:'+verb,local?'*':location.origin);
    }
    function label(button,name,title){
      button.title=title;
      button.setAttribute('aria-label',title);
      button.innerHTML=icon(name);
    }
    function spin(enabled){
      spinning=enabled;
      if(ready)send(enabled?'spin':'stop');
      label(rotate,enabled?'stop':'spin',enabled?'暂停旋转':'自动旋转');
    }
    function clean(){
      clearTimeout(expiry);
      ready=false;
      frame?.remove();
      frame=null;
      stage.classList.remove('sg-ready');
      find('.sg-toolbar').hidden=true;
    }
    function fail(){
      clean();
      loading.hidden=true;
      retry.textContent='当前为静态预览 · 重试 3D';
      retry.hidden=false;
    }
    function load(){
      if(frame||!current)return;
      if(!manualLoad&&navigator.connection?.saveData){
        retry.textContent='加载 3D 场景';
        retry.hidden=false;
        return;
      }
      retry.hidden=true;
      loading.hidden=false;
      loading.textContent='正在打开 3D 场景';
      frame=document.createElement('iframe');
      frame.title=current.title+' · 三维预览';
      frame.tabIndex=-1;
      frame.onerror=fail;
      if(options.attach) options.attach(frame,current);
      else if(current.scene.endsWith('.glb')) {
        frame.src='./site/scenes/model.html?'+new URLSearchParams({id:current.id,src:current.scene});
      }else frame.src=current.scene;
      viewport.append(frame);
      expiry=setTimeout(fail,45000);
    }
    const focusDialog=()=>!!document.querySelector('dialog[open]');
    function visible(){return (inView||expanded)&&!document.hidden&&!focusDialog()}
    function sync(){
      if(visible()&&!frame&&retry.hidden)load();
      if(ready)send(visible()?'resume':'pause');
    }
    function select(id,interacted=false){
      const entry=entries.find(x=>x.id===id)||entries[0];
      if(!entry||entry===current)return;
      clean();
      current=entry;
      manualLoad=interacted;
      retry.hidden=loading.hidden=true;
      spin(!reduced.matches);
      find('.sg-still').src=media(entry.sceneCover||entry.cover);
      find('h3').textContent=entry.title;
      find('.sg-text p').textContent=entry.sceneNote||entry.summary;
      const link=find('.sg-text a');
      link.hidden=!entry.url;
      if(entry.url){
        link.href=options.link?options.link(entry.url):entry.url;
        if(options.link){link.target='_blank';link.rel='noopener noreferrer'}
        link.textContent=entry.action||'打开作品';
        link.insertAdjacentHTML('beforeend',icon('arrow'));
      }
      entries.forEach((x,i)=>buttons[i].setAttribute('aria-pressed',String(x===entry)));
      const b=buttons[entries.indexOf(entry)];
      if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=b.offsetLeft-(rail.clientWidth-b.offsetWidth)/2;
      if(interacted)options.onSelect?.(entry);
      sync();
    }
    function expandScene(active){
      expanded=active;
      stage.classList.toggle('sg-expanded',active);
      document.documentElement.classList.toggle('sg-open',active);
      label(expand,active?'shrink':'expand',active?'退出大图':'放大场景');
      sync();
    }
    function command(verb){
      if(verb==='expand'){expandScene(!expanded);return}
      if(!ready)return;
      if(verb==='spin'){spin(!spinning);return}
      spin(false);
      send(verb);
    }
    stage.onclick=e=>{
      const btn=e.target.closest('button[data-op]');
      if(btn)command(btn.dataset.op);
    };
    retry.onclick=()=>{manualLoad=true;load()};
    stage.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      const op=({ArrowLeft:'left',ArrowRight:'right',Home:'reset','+':'in','=':'in','-':'out'})[e.key];
      if(op){e.preventDefault();command(op)}
    });
    document.addEventListener('keydown',e=>{if(expanded&&e.key==='Escape')expandScene(false)});
    window.addEventListener('message',e=>{
      if(!frame||e.source!==frame.contentWindow||e.origin!==(local?'null':location.origin))return;
      if(e.data==='orbit:failed')fail();
      if(e.data==='orbit:manual')spin(false);
      if(e.data==='orbit:ready'&&!ready){
        clearTimeout(expiry);
        ready=true;
        loading.hidden=true;
        stage.classList.add('sg-ready');
        find('.sg-toolbar').hidden=false;
        spin(spinning);sync();
      }
    });
    reduced.addEventListener('change',()=>spin(!reduced.matches));
    const observer=new IntersectionObserver(changes=>{
      inView=changes.at(-1).isIntersecting;
      sync();
    });
    observer.observe(stage);
    const dialog=document.querySelector('#panel');
    if(dialog)new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pageshow',sync);
    window.addEventListener('pagehide',()=>send('pause'));
    select(options.start);
    return {select};
  };
})();
