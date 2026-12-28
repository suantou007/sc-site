/* Small animated details for the three personal cards. */
(() => {
  const shelf = document.getElementById('s-self');
  if (!shelf || shelf.dataset.paperMounted) return;
  shelf.dataset.paperMounted = 'true';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const note = `<svg viewBox="0 0 256 200" fill="none">
    <defs><clipPath id="sc-pocket"><path d="M20 -87H240V68L159 116 141 106Q130 100 119 106L101 116 20 68Z"/></clipPath></defs>
    <g transform="rotate(-9 134 110)" clip-path="url(#sc-pocket)">
      <g class="sc-page" stroke-linejoin="round" stroke-linecap="round">
        <rect x="46" y="0" width="168" height="160" rx="4" fill="#fffaf0" stroke="#78432d" stroke-width="2.6"/>
        <path d="M58 60H202M58 83H202M58 106H202" stroke="#e6d4b9" stroke-width="1.2"/>
        <path d="M59 17H109M59 25H91" stroke="#d2b693" stroke-width="3"/>
        <path d="M177 8H201V33H177Z" fill="#b9dace" stroke="#916740" stroke-dasharray="3 2" stroke-width="1.6"/>
        <path d="M189 26C178 18 186 14 189 18C193 14 201 18 189 26" fill="#b54233"/>
        <text x="59" y="55" font-size="21" fill="#693727" font-family="STKaiti,KaiTi,Kaiti SC,FangSong,serif" font-weight="600">蒜头，见字好。</text>
        <path class="sc-ink" d="M61 78Q83 73 107 76T183 76M61 99H128" stroke="#c39b72" stroke-width="2.8" pathLength="1"/>
      </g>
    </g>
    <path class="sc-vow" d="M132 131C122 120 111 117 116 108Q122 100 131 110Q139 99 146 106C154 115 143 122 132 131Z" fill="#cd4931"/>
  </svg>`;
  const research = `<svg viewBox="0 0 540 405" fill="none">
    <path class="sc-route" d="M24 72C-19 44 3 -18 61 0C103 13 72 54 48 33C20 7 80 -26 121 -14" stroke="#4258a7" stroke-width="4" stroke-dasharray="6 11" stroke-linecap="round" pathLength="208"/>
    <circle class="sc-reflection" cx="230" cy="162" r="42" stroke="#fff6c3" stroke-width="4"/>
    <path class="sc-flash" d="M195 156Q200 135 222 130M201 185Q210 196 222 196" stroke="#fff" stroke-linecap="round" stroke-width="7"/>
    ${[[72,198,1],[152,47,.82],[430,88,1.13]].map(([x,y,s],i)=>`
      <g transform="translate(${x} ${y}) scale(${s})"><path class="sc-star" style="--spark:${i * 150}ms" d="M0 -36Q3 -4 29 0Q4 4 0 36Q-4 5 -27 0Q-3 -4 0 -36Z" fill="#fff9d9" stroke="#f7ba18" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}
  </svg>`;

  const journal = `<img class="sc-coffee" src="./my-favorite-room/assets/stickers/day-cutouts/coffee-day.png" loading="lazy" alt="">
    <svg viewBox="0 0 160 140" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path class="sc-steam" d="M107 19C99 12 115 10 108 3M116 16C107 8 126 5 116 -6M124 18C118 12 133 9 126 3" stroke="#658f81" stroke-width="2"/>
      <path class="sc-star" style="--spark:0ms" d="M59 28Q60 39 68 39Q60 40 59 50Q58 40 50 39Q58 38 59 28Z" stroke="#d59726" stroke-width="1.5" fill="#fff8bf"/>
      <path class="sc-star" style="--spark:170ms" d="M42 46V55M38 50.5H46" stroke="#408875" stroke-width="2"/>
    </svg>`;
  const decorations = {aboutme:journal, manual:research, letter:note};

  function reveal(card) {
    card.classList.add('sc-shown');
  }
  const watcher = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for(const e of entries) {
      if (e.isIntersecting) reveal(e.target);
      else if (!reduced.matches) e.target.classList.remove('sc-shown');
    }
  }, { threshold: 0.22, rootMargin: '0px 0px -6% 0px' }) : null;
  for (const card of shelf.querySelectorAll('.personal[data-card]')) {
    const img = card.querySelector('img');
    if (!img) continue;
    const art = document.createElement('i');
    art.className = 'sc-illustration';
    art.setAttribute('aria-hidden','true');
    art.innerHTML = decorations[card.dataset.card] || '';
    img.replaceWith(art);
    art.prepend(img);
    if (!watcher || reduced.matches) reveal(card);
    watcher?.observe(card);
    const replay = () => {
      if (reduced.matches) return;
      if (!card.classList.contains('sc-shown')) return reveal(card);
      for (const anim of art.getAnimations({subtree:true})) {
        if (anim.playState === 'finished' && anim.animationName?.startsWith('sc-paper-')) anim.currentTime = 0;
      }
    };
    card.addEventListener('pointerenter', e=>{if(e.pointerType==='mouse') replay()});
    card.addEventListener('focus',replay);
  }
})();
