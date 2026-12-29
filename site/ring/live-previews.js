/* A live preview has no navigation or controls of its own. Its enclosing anchor
   always links to the complete work. A cover or film stays underneath. */
window.foyerScenes = function(films){
  const sources={
    earth:'./earth/index.html?preview=1',
    shanhai:'./museum/zhulong/index.html',
    wenxiang:'./wenxiang/index.html'
  };
  if(!/^https?:$/.test(location.protocol)||navigator.connection?.saveData)return;
  const entries=new Map(), failed=new Set();
  let selected=-1, pending=0;
  function tell(entry,message){
    if(entry.page)return;
    entry.view.contentWindow?.postMessage(message,location.origin);
  }
  function release(i){
    const item=entries.get(i);
    if(!item)return;
    clearTimeout(item.expire);
    item.sizer?.disconnect();
    films[i].classList.remove('live');
    item.view.remove();
    entries.delete(i);
  }
  function activate(i){
    const item=entries.get(i);
    if(!item||i!==selected)return;
    clearTimeout(item.expire);
    tell(item,'preview:play');
    if(!item.ready)return;
    films[i].classList.add('live');
    films[i].querySelector('video')?.pause();
  }
  // The unmodified subsite has no preview protocol. Fit its desktop layout to
  // the screen's content box, then unload it whenever the ring moves away.
  function previewPage(i,item){
    const {view}=item;
    view.inert=true;
    view.allow="autoplay 'none'";
    // Fading two different page layouts together makes their text overlap.
    view.style.transition='none';
    view.style.transformOrigin='top left';
    item.sizer=new ResizeObserver(([{contentRect:{width,height}}])=>{
      if(!width||!height)return;
      const scale=Math.min(1,width/880);
      view.style.width=width/scale+'px';
      view.style.height=height/scale+'px';
      view.style.transform='scale('+scale+')';
    });
    item.sizer.observe(films[i]);
    item.expire=setTimeout(()=>release(i),10000);
    view.onload=()=>{
      if(entries.get(i)!==item)return;
      const doc=view.contentDocument;
      const status=doc?.defaultView.performance.getEntriesByType('navigation')[0]?.responseStatus;
      if(!doc?.body?.childElementCount||doc.contentType!=='text/html'||status>=400||
         [...doc.images].some(img=>img.loading!=='lazy'&&img.complete&&!img.naturalWidth)){
        release(i);
        return;
      }
      item.ready=true;
      activate(i);
    };
  }
  function attach(i){
    if(i!==selected||failed.has(i))return;
    const screen=films[i], src=sources[screen.dataset.id];
    if(!src)return;
    const page=screen.dataset.id==='wenxiang';
    if(page&&/^(slow-)?2g$/.test(navigator.connection?.effectiveType))return;
    if(entries.has(i)){activate(i);return}
    const view=document.createElement('iframe');
    view.tabIndex=-1;
    view.setAttribute('aria-hidden','true');
    view.title=screen.dataset.caption;
    const item={view,page,ready:false};
    entries.set(i,item);
    if(page)previewPage(i,item);
    view.src=src;
    screen.appendChild(view);
  }
  function show(i){
    if(i===selected)return;
    clearTimeout(pending);
    const last=selected;
    selected=i;
    const prev=entries.get(last);
    if(prev?.page)release(last);
    else if(prev){
      tell(prev,'preview:pause');
      if(!films[last].classList.contains('front'))films[last].classList.remove('live');
      prev.expire=setTimeout(()=>release(last),i<0?18000:950);
    }
    if(i<0)return;
    for(const j of entries.keys()){
      if(j!==i)films[j].classList.remove('live');
    }
    if(entries.has(i))activate(i);
    else if(sources[films[i].dataset.id])pending=setTimeout(()=>attach(i),120);
  }
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin)return;
    for(const [i,item] of entries){
      if(event.source!==item.view.contentWindow)continue;
      const id=films[i].dataset.id;
      if(event.data===id+':ready'){
        item.ready=true;
        if(selected===i)activate(i);
        else tell(item,'preview:pause');
      }else if(event.data===id+':failed'){
        failed.add(i);
        release(i);
        if(selected===i)films[i].querySelector('video')?.play().catch(()=>{});
      }
      break;
    }
  });
  function point(e){
    const item=entries.get(selected);
    if(!item?.ready)return;
    const r=films[selected].getBoundingClientRect();
    tell(item,{x:2*(e.clientX-r.left)/r.width-1,y:2*(e.clientY-r.top)/r.height-1});
  }
  return {show,point};
};
