// Tiny, silent chapter illustrations. Each one renders once on entry.
(() => {
  const bars = [4,8,16,10,5,13,22,27,17,6,10,18,8,5,12,18,9,4];
  const art = {
    self: `<svg viewBox="0 0 55 36">
      <g class="sh-sprout">
        <path d="M19 13C9 13 6 8 6 3c8 0 13 2 15 8C24 4 28 2 36 2c-1 7-6 11-13 11v5h-4z"/>
        <path fill="#ffebc6" d="M16 13c-1 5-10 7-10 14 0 6 5 8 14 7 12 1 17-2 16-8-1-7-9-8-10-13z"/>
        <path class="sh-blink" fill="#102230" d="M16 24h2v4h-2zm9 0h2v4h-2z"/>
        <path fill="#f48a74" d="M11 28h4v2h-4zm17 0h4v2h-4z"/>
      </g>
      <path class="sh-wink sh-gold" d="M44 6C39 0 34 8 44 15c11-7 5-15 0-9Z"/>
    </svg>`,
    scenes: `<svg viewBox="0 0 64 38" fill="none">
      <g stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
        <path fill="#183848" d="m26 4 14 8v16l-14 8-14-8V12z"/>
        <path fill="none" d="m12 12 14 8 14-8m-14 8v16"/>
        <path fill="#80f1cc" opacity=".43" d="m26 4 14 8-14 8-14-8z"/>
      </g>
      <path fill="none" d="M11 17C-8 30 10 34 31 25S63 5 40 10" stroke="#f7cc87" stroke-width="1.6" stroke-linecap="round" class="sh-orbit" pathLength="1"/>
      <path class="sh-starlet sh-gold" d="M48 2q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6"/>
    </svg>`,
    games: `<svg viewBox="0 0 116 36" shape-rendering="crispEdges">
      <path opacity=".55" d="M2 31h28v2H2zm35-5h22v2H37zm29 5h15v2H66zm24 0h25v2H90z"/>
      <path opacity=".22" d="M8 34h14v1H8zm33-5h14v1H41zm55 5h14v1H96z"/>
      <g class="sh-token sh-gold"><path d="M74 5h2v4h3v3h4v2h-4v3h-3v4h-2v-4h-3v-3h-4v-2h4V9h3z"/></g>
      <g class="sh-puff sh-gold"><path d="M74 0h2v5h-2zm10 10h6v2h-6zm-24 0h6v2h-6zm14 8h2v5h-2z"/></g>
      <g class="sh-run">
        <g class="sh-garlic">
          <path d="M10 0h3v6h3V3h4v3h-3v3h3v3h2v7h-3v2H5v-2H2v-7h2V9h4V6h2z"/>
          <path fill="var(--bg)" d="M11 12h2v4h-2zm6 0h2v4h-2z"/>
          <path class="sh-gold" d="M5 15h4v2H5z"/>
          <path class="sh-feet" d="M6 21h5v3H6zm9 0h5v3h-5z"/>
        </g>
      </g>
    </svg>`,
    fun: `<svg viewBox="0 0 106 36" preserveAspectRatio="none">
      <path class="sh-gold sh-note" d="M3 13q0-2 2-1l9 5q2 1 0 2l-9 5q-2 1-2-1z"/>
      ${bars.map((h,i)=>`<rect class="sh-bar${[6,7,8].includes(i)?' sh-gold':''}" x="${21+i*4.8}" y="${18-h/2}" width="2.8" height="${h}" rx="1.4" style="--sh-delay:${40*i}ms"/>`).join('')}
    </svg>`,
    tools: `<svg viewBox="0 0 94 36" preserveAspectRatio="none">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.3" stroke-linejoin="round">
        <path d="m4 11 7 7-7 7"/>
        <path class="sh-build" pathLength="1" d="M18 13h14m6 0h9M18 22h6m6 0h22"/>
        <path class="sh-bracket" d="m66 10-7 8 7 8m16-16 7 8-7 8"/>
      </g>
      <path class="sh-slash sh-gold" d="m76 8 2.7 0-7 20H69z"/>
    </svg>`,
    docs: `<svg viewBox="0 0 50 36">
      <g fill="var(--bg)" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">
        <path d="M4 12q9-2 18 2 8-4 18-2v18q-10-2-18 2-10-4-18-2z"/>
        <path d="M7 9q8-2 15 3 7-5 15-3v18q-9-1-15 3-8-4-15-3zM22 12v18"/>
        <path opacity=".46" d="m11 14 7 1m-7 3 6 1m10-4 6-1m-6 5 6-1"/>
        <path class="sh-page" d="M22 12q5-6 11-7v19q-6 1-11 6z"/>
      </g>
      <path class="sh-gold sh-star" d="M44 1q0 6 5 6-5 0-5 6 0-6-5-6 5 0 5-6"/>
    </svg>`
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for(const entry of entries)entry.target.classList.toggle('sh-active',entry.isIntersecting);
  },{rootMargin:'-60px 0px -40px 0px'}) : null;
  for(const [key,graphic] of Object.entries(art)){
    const heading=document.querySelector('#s-'+key+' > :is(.heading,.sg-header)');
    if(!heading||heading.querySelector('.sh-art'))continue;
    const title=heading.querySelector('h2');
    title.insertAdjacentHTML('afterend','<span class="sh-art" aria-hidden="true">'+graphic+'</span>');
    if(key==='docs')title.insertAdjacentHTML('beforeend',`<svg class="sh-line" aria-hidden="true" viewBox="0 0 100 8" preserveAspectRatio="none"><path d="M1 6Q41 0 98 3Q66 4 55 7" pathLength="1"/></svg>`);
    observer?.observe(heading);
    // Replay without restarting a running illustration or touching the carousel.
    heading.addEventListener('pointerenter',()=>{
      if(reduce.matches||!heading.getAnimations)return;
      const animations=[...heading.querySelectorAll('.sh-art,.sh-line')].flatMap(el=>el.getAnimations({subtree:true}));
      if(animations.every(a=>a.playState==='finished'))animations.forEach(a=>a.play());
    });
  }
})();
