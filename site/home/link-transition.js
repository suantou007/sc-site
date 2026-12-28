/* A short flight originating at the pointer, with a real link as its destination. */
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.id='starlight';
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const colors={
    room:['#ffe0a0','#e3ae76','#fff5d9'],
    earth:['#7ff3de','#8dbef5','#f5dfb4'],
    stringlight:['#a8f5fb','#c6aff5','#fff1aa'],
    farm:['#9deab5','#c0f9e8','#fff09b'],
    shanhai:['#e67541','#f2c46e','#fff3ce'],
    letter:['#f6c38d','#e9a887','#ffedbd']
  };
  const clamp=n=>Math.max(0,Math.min(1,n));
  let frame=0, timeout=0, next='', leaving=false;
  function clear(){
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    next='';leaving=false;
    canvas.remove();
    if(document.documentElement.hasAttribute('data-flying')){
      delete document.documentElement.dataset.flying;
      document.dispatchEvent(new Event('flightchange'));
    }
  }
  function travel(){
    if(!next||leaving)return;
    leaving=true;
    location.assign(next);
    timeout=setTimeout(clear,3500);
  }
  function paint(x,y,palette,href){
    clear();
    const w=innerWidth,h=innerHeight,far=Math.hypot(w,h);
    const scale=Math.min(devicePixelRatio,1.55,1800/Math.max(w,h));
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    document.body.append(canvas);
    const duration=href?680:405;
    const start=performance.now();
    if(href){
      next=href;
      document.documentElement.dataset.flying='true';
      document.dispatchEvent(new Event('flightchange'));
      timeout=setTimeout(travel,duration+140);
    }
    // Layers at different depths are projected forward. Near stars leave longer trails.
    const count=href?Math.round(Math.min(1060,410+w*.39)):34;
    const stars=Array.from({length:count},(_,i)=>{
      const a=2.399963*i+Math.random()*.05;
      return {
        angle:a,z:Math.random(),size:Math.random()**2,
        orbit:.06+.88*Math.random()**1.5,ink:palette[i%palette.length],
      };
    });
    function glow(radius,alpha,hue){
      const halo=ctx.createRadialGradient(0,0,0,0,0,radius);
      halo.addColorStop(0,hue);halo.addColorStop(1,hue+'00');
      ctx.globalAlpha=alpha;ctx.fillStyle=halo;
      ctx.fillRect(-radius,-radius,radius*2,radius*2);
    }
    function tick(now){
      const t=clamp((now-start)/duration);
      const eased=t*t*(3-2*t),power=href?Math.sin(t*Math.PI*.87):Math.sin(t*Math.PI);
      const cx=x+(w*.5-x)*eased,cy=y+(h*.5-y)*eased;
      ctx.clearRect(0,0,w,h);
      ctx.save();
      if(href){
        ctx.globalAlpha=clamp(t*2.4);ctx.fillStyle='#061121';ctx.fillRect(0,0,w,h);
      }
      ctx.translate(href?cx:x,href?cy:y);
      ctx.globalCompositeOperation='lighter';
      if(href){
        glow(far*.38,power*.33,'#266ca2');
        glow(far*(.03+.12*t),power*.5,palette[1]);
        glow(Math.max(8,far*.035*power),power*.8,palette[0]);
      }else glow(62,power*.28,palette[0]);
      ctx.lineCap='round';
      for(const p of stars){
        const speed=1.35*t*t+.42*t;
        const depth=1-((p.z+speed)%1);
        const r=href?far*p.orbit*.095/(depth+.026):7+(20+66*p.orbit)*(1-(1-t)**2);
        const angle=p.angle+(href?.20:.07)*eased;
        const dx=Math.cos(angle),dy=Math.sin(angle);
        const length=href?Math.max(.45,Math.min(r*.66,r*(.01+.05*eased)/(depth+.04))):5*power;
        ctx.globalAlpha=power*(.22+.76*p.size)*(href?clamp(2.4*(1-depth)):1);
        ctx.strokeStyle=p.ink;
        ctx.lineWidth=.55+p.size*(href?Math.min(2.5,r/far*6):1.5);
        ctx.beginPath();ctx.moveTo((r-length)*dx,(r-length)*dy);ctx.lineTo(r*dx,r*dy);ctx.stroke();
      }
      for(let i=0;i<(href?3:1);i++){
        const wave=clamp((t-i*.095)*1.29);
        const r=(href?far*.9:48)*wave**2+1;
        ctx.strokeStyle=palette[i];ctx.lineWidth=1.25;
        ctx.globalAlpha=.36*Math.sin(wave*Math.PI);
        ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.stroke();
      }
      ctx.restore();
      if(t<1)frame=requestAnimationFrame(tick);
      else if(href)travel();
      else clear();
    }
    frame=requestAnimationFrame(tick);
  }
  document.addEventListener('click',e=>{
    if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||reduced.matches)return;
    const link=e.target.closest('a');
    const side=link?.classList.contains('screen')&&e.defaultPrevented;
    const empty=e.target.closest('#foyer')&&!link;
    if((!link&&!empty)||(e.defaultPrevented&&!side))return;
    if(!empty&&!link.matches('.screen, #show-name, .personal, .card .go, .card h3 a, .card a.sleeve'))return;
    const rect=(link||e.target).getBoundingClientRect();
    const x=e.detail?e.clientX:rect.x+rect.width/2, y=e.detail?e.clientY:rect.y+rect.height/2;
    const id=link?.dataset.id||link?.closest('[data-card]')?.dataset.card||document.querySelector('#foyer').dataset.work;
    const palette=colors[id]||['#a8d4ff','#f5c68a','#e2fbef'];
    if(next){e.preventDefault();return}
    if(empty||side){
      if(!document.querySelector('#foyer').classList.contains('dragging'))paint(x,y,palette,'');
      return;
    }
    if(link.hasAttribute('download')||link.getAttribute('href').startsWith('#')||link.origin!==location.origin||location.protocol==='file:')return;
    if(link.target==='_blank'&&!link.matches('.screen, #show-name'))return;
    e.preventDefault();
    const dest=new URL(link.href);
    if(!link.matches('.personal')&&!dest.search&&dest.pathname.endsWith('/index.html'))dest.searchParams.set('from','foyer');
    try{paint(x,y,palette,dest.href)}catch{clear();location.assign(link.href)}
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'&&next&&!leaving)clear()});
  addEventListener('pagehide',clear);
  addEventListener('pageshow',e=>{if(e.persisted)clear()});
  reduced.addEventListener('change',()=>{if(reduced.matches){if(next)travel();else clear()}});
})();
