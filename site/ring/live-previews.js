/* A live preview has no navigation or controls of its own. Its enclosing anchor
   always links to the complete work. The underlying film is the fallback. */
window.foyerScenes = function(films){
  const sources={
    earth:'./earth/index.html?preview=1',
    stringlight:'./stringlight/index.html?preview=1',
    shanhai:'./museum/zhulong/index.html'
  };
  if(!/^https?:$/.test(location.protocol)||navigator.connection?.saveData)return;
  const entries=new Map(), failed=new Set();
  let selected=-1, pending=0;
  function tell(entry,message){
    entry.view.contentWindow?.postMessage(message,location.origin);
  }
  function release(i){
    const item=entries.get(i);
    if(!item)return;
    clearTimeout(item.expire);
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
  function attach(i){
    if(i!==selected||failed.has(i))return;
    const screen=films[i], src=sources[screen.dataset.id];
    if(!src)return;
    if(entries.has(i)){activate(i);return}
    const view=document.createElement('iframe');
    view.tabIndex=-1;
    view.setAttribute('aria-hidden','true');
    view.title=screen.dataset.caption;
    view.src=src;
    entries.set(i,{view,ready:false});
    screen.appendChild(view);
  }
  function show(i){
    if(i===selected)return;
    clearTimeout(pending);
    const last=selected;
    selected=i;
    const prev=entries.get(last);
    if(prev){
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
