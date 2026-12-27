(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    body = document.body,
    main = $('#content'),

    dlg = $('#panel'),
    inside = $('#inside');
  const e = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const I = (name, size = 19) =>
    `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" fill="none">${icons[name] || icons.FileText}</svg>`;
  const list = window.entries,
    user = window.profile,
    byId = (id) => list.find((x) => x.id === id);
  const groups = {
    games: ['游戏探索', 'Gamepad2', '把想象里的世界做成可以玩的游戏，也记录做游戏时用到的工具。'],
    fun: ['趣味实验', 'Sparkles', '偶尔写首歌，做个房间，给脑子里突然冒出来的念头找个去处。'],
    self: ['自我探索', 'Fingerprint', '从个人博物馆到自我研究，试着把那些值得回看的瞬间留下来。'],
  };
  const types = {
    game: ['游戏', 'Gamepad2'],
    project: ['项目', 'Box'],
    video: ['视频', 'Film'],
    music: ['音乐', 'Music2'],
    doc: ['文章', 'BookOpen'],
    repo: ['开源工具', 'Github'],
  };
  const type = (x) => types[x.type] || types.project,
    group = (x) => groups[x.group] || groups.fun;
  const pages = {
    home: '个人主页',
    story: '那些舍不得扔的念头',
    window: '窗台上的花',
    docs: '文档与随笔',
    tools: '工具与开源项目',
    about: '关于我',
    resume: '个人简历',
    all: '全部作品',
    ...Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v[0]])),
  };
  const linkOK = (u) =>
    typeof u === 'string' &&
    !!u.trim() &&
    !/[\x00-\x1f\\]/.test(u) &&
    (/^(?:https?:\/\/)/i.test(u) || (!/^[^/?#]*:/.test(u) && !/^\s*\/\//.test(u)));
  const external = (u) => /^https?:/i.test(u),
    safe = (u) => (linkOK(u) ? e(u) : '#home'),
    out = 'target="_blank" rel="noopener noreferrer"';
  const tag = (x) => x.label || type(x)[0];

  let base = 'home',
    modal = '',

    sourceFocus,
    toastTimer;
  function store(k, val) {
    try {
      localStorage.setItem('sc.' + k, val);
    } catch {}
  }
  function get(k) {
    try {
      return localStorage.getItem('sc.' + k);
    } catch {
      return null;
    }
  }
  if (get('theme') === 'light') body.classList.add('light');

  const brand = '<a href="#home" class="brand"><img width="42" height="42" alt="" src="./logo.svg">蒜头的小站</a>';
  function contacts() {
    const phone=e(user.phone),email=e(user.email);
    const handset='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"><path d="M5 3h3l2 5-2.1 2.2a14 14 0 0 0 5.9 5.9L16 14l5 2v3c0 1.2-1 2.1-2.2 2A18 18 0 0 1 3 5.2C2.9 4 3.8 3 5 3Z"/></svg>';
    const part=(href,icon,text,kind,value)=>
      `<span><a href="${href}" title="${kind}">${icon}${text}</a><button data-copy="${value}" title="复制${kind}" aria-label="复制${kind}">${I('Copy',14)}</button></span>`;
    return `<div class="contact" role="group" aria-label="联系方式">
      ${part('mailto:'+email,I('Mail',16),email,'邮箱',email)}
      ${part('tel:+86'+phone,handset,phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'),'电话',phone)}
    </div>`;
  }
  async function copyContact(button){
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.innerHTML=I('Check',15);
      notice(button.title.slice(2)+'已复制');
      setTimeout(()=>button.innerHTML=I('Copy',14),1800);
    } catch {
      const range=document.createRange();
      range.selectNodeContents(button.previousElementSibling);
      const selection=getSelection();
      selection.removeAllRanges();selection.addRange(range);
      notice('已选中联系方式，可按复制快捷键或长按复制');
    }
  }
  function masthead() {
    $('#mast').innerHTML = `<div class="wrap">${brand}${contacts()}<div class="head-links">
      <button class="search" data-search aria-label="站内搜索">${I('Search',17)}<span>搜索作品和文档</span><kbd>⌘ K</kbd></button>
      <a class="square" aria-label="苏畅的 GitHub" title="GitHub" href="${safe(user.github)}" ${out}>${I('Github',21)}</a>
      <button class="square" data-audio aria-label="开启海浪声" aria-pressed="false" title="开启海浪声">${I('VolumeX', 17)}</button>
      <button class="theme" data-theme></button></div></div>`;
    theme();
  }

  function theme() {
    const b = $('[data-theme]'),
      light = body.classList.contains('light');
    b.innerHTML = I(light ? 'Moon' : 'Sun', 18);
    b.title = light ? '切换至夜间模式' : '切换至浅色模式';
    b.setAttribute('aria-label', b.title);
  }

  function notice(s) {
    $('#notice').textContent = s;
    $('#notice').classList.add('shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#notice').classList.remove('shown'), 2200);
  }
  function btn(u, text, icon = 'ArrowUpRight', style = 'primary', start = '') {
    return `<a class="btn ${style}" href="${safe(u)}" ${external(u) ? out : ''}>${start ? I(start, 17) : ''}${e(text)}${icon ? I(icon, 17) : ''}</a>`;
  }
  function hero() {
    const items = list.filter(x => x.ring && linkOK(x.url || x.source || videoFile(x)))
      .sort((a,b) => a.ring - b.ring);
    const screen = x=>{
      const original=x.url || x.source || videoFile(x);
      const u=/^\.\/(?:room|my-favorite-room|farm|earth|letter|stringlight|game-show|cloudtest)\/index\.html$/.test(original) ? original+'?from=foyer' : original;
      const file=videoFile(x), image=x.poster || x.cover;
      const frame = /^data:image\/(png|webp|jpeg);base64,/.test(image) ? e(image) : safe(image);
      const still = image ? `<img src="${frame}" alt="" draggable="false">` :
        `<div class="frame-strip">${(x.frames || []).map(f=>`<img src="${safe(f.src)}" alt="" draggable="false">`).join('')}</div>`;
      return link(u, file ?
        `<video muted playsinline preload="none" loop ${image ? 'poster="'+frame+'"' : ''} data-src="${safe(file)}" aria-hidden="true" draggable="false"></video>` :
        still, 'screen',
        `data-id="${e(x.id)}" data-caption="${e(x.title)}" data-action="${e(x.action || '打开作品')}" aria-label="${e(x.title)}" tabindex="-1" draggable="false"`);
    };
    return `<section class="rotunda" aria-label="苏畅">
      <div class="room-mount" id="foyer" tabindex="0" role="group" aria-label="环形展厅。左右滑动或按方向键切换，点正面屏幕或按回车直接打开作品。">
        <div class="orbit" aria-hidden="true"></div>
        ${items.map(screen).join('')}
      </div>
      <div class="signature wrap"><h1>苏畅</h1>
        <div class="actions">${btn('#about', '关于我', 'ArrowUpRight','ivory')}${btn('./resume.html', '详细简历', 'ArrowUpRight', 'resume-link')}</div>
      </div>
      <div class="deck wrap">
        <div class="folio"><span id="show-index">01</span><i></i><span id="show-total">${String(items.length).padStart(2,'0')}</span></div>
        <div class="rotor" role="group" aria-label="切换作品">
          <button id="show-prev" aria-label="上一件作品">${I('ChevronLeft',21)}</button>
          <div class="caption"><a id="show-name" aria-live="polite" aria-atomic="true"><span></span>${I('ArrowUpRight',18)}</a>
          <div id="show-dots" role="group" aria-label="选择作品"></div></div>
          <button id="show-next" aria-label="下一件作品">${I('ChevronRight',21)}</button>
        </div>
        <div class="how"><span>悬停暂停 · 点击进入</span><button id="show-spin" aria-label="暂停播放" aria-pressed="true" title="暂停播放">${I('Play',15)}</button></div>
      </div>
      <a class="explore" href="#story">往下读我的故事${I('ChevronDown',17)}</a>
      <span id="object-tag" aria-hidden="true" hidden></span>
    </section>`;
  }
  function art(x) {
    if(x.frames?.length && !x.cover) return `<div class="pic frame-wall">${x.frames.map(f=>
      `<img src="${safe(f.src)}" alt="" loading="lazy">`).join('')}<span class="badge">${I('Film',14)}图文样例</span></div>`;
    const img = linkOK(x.cover) || /^data:image\/(png|webp|jpeg|avif|gif);base64,/.test(x.cover || '');
    return `<div class="pic ${img ? '' : 'fallback'}" data-art="${e(x.id)}">${img ? `<img alt="" loading="${x.featured ? 'eager' : 'lazy'}" src="${e(x.cover)}">` : ''}
<div class="deco">${x.id === 'manual' ? '<img src="./logo.svg" alt="">' : I(type(x)[1], 56)}</div>
<span class="badge">${I(type(x)[1], 14)}${e(tag(x))}</span>${x.duration && !videoFile(x) ? `<time>${e(x.duration)}</time>` : ''}
${x.type === 'video' && !videoFile(x) ? '<span class="play">' + I('Play', 19) + '</span>' : ''}</div>`;
  }
  const videoFile = x => {
    const u = x.video || (x.type === 'video' ? x.url : '');
    return linkOK(u) && /\.(?:mp4|webm)(?:[?#].*)?$/i.test(u) ? u : '';
  };
  function target(x) {
    if (x.ring && linkOK(x.url || x.source)) return x.url || x.source;
    if (!x.body && !x.source && !videoFile(x) && x.url) return x.url;
    return '#' + x.id;
  }
  function link(u, html, cls='', more='') {
    return `<a href="${safe(u)}" class="${cls}" ${external(u) ? out : ''} ${more}>${html}</a>`;
  }
  function row(x) {
    const u = target(x);
    return link(u,`<span class="row-i ${e(x.group)}">${I(type(x)[1],20)}</span><div><strong>${e(x.title)}</strong><p>${e(x.summary)}</p></div><span class="cat">${e(external(u)? '打开原文' : group(x)[0])}</span>${I(external(u)?'ArrowUpRight':'ChevronRight',17)}`,'row');
  }
  function card(x) {
    const file = videoFile(x);
    const u = linkOK(x.url) && x.url !== file ? x.url : linkOK(x.source) ? x.source : '#'+x.id;
    const actionable = !u.startsWith('#');
    const label = x.url && x.url !== file ? x.action || '打开作品' : actionable ? 'GitHub' : x.action || '查看详情';
    const head = file
      ? `<button class="sleeve" data-watch="${e(x.id)}" aria-label="播放${e(x.title)}预览">
      <video muted playsinline loop preload="none" aria-hidden="true" data-src="${safe(file)}"></video>
      ${art(x)}
      <span class="clip-tag">${I('Play',14)}<i aria-hidden="true"></i>${e(x.duration || '预览')}</span></button>
      <a class="expand-clip" href="#${e(x.id)}" aria-label="打开${e(x.title)}播放器" title="放大观看">${I('ScanLine',17)}</a>`
      : link(x.frames?'#'+x.id:u,art(x),'sleeve',`aria-label="${e(x.frames?'打开样例':label)} · ${e(x.title)}"`);
    const notes = x.frames ? link('#'+x.id, I('Image',15)+'看样例','note-link') :
      x.body && actionable ? link('#'+x.id, I('NotebookText',15)+'手记','note-link',`aria-label="阅读${e(x.title)}手记"`) : '';
    return `<div class="card" data-card="${e(x.id)}">
      <div class="stage">${head}</div>
      <div class="copy"><h3>${link(u,e(x.title))}</h3><p>${e(x.summary)}</p>
      <div class="jump">${link(u,e(label)+I(external(u)?'ArrowUpRight':'ArrowRight',15),'go')}${notes}</div></div>
    </div>`;
  }
  function rail(id, title, items, paint=card) {
    if(!items.length) return '';
    return `<section class="strip" id="s-${id}" aria-labelledby="h-${id}">
      <div class="heading"><h2 id="h-${id}">${title}</h2>
        <div class="turn" hidden>
          <span class="position"></span>
          <button data-step="-1" aria-label="${title}，上一项">${I('ChevronLeft',18)}</button>
          <button data-step="1" aria-label="${title}，下一项">${I('ChevronRight',18)}</button>
        </div>
      </div>
      <div class="shelf${items.length===2?' pair':''}" tabindex="0" aria-label="${title}，左右滑动浏览">${items.map(paint).join('')}</div>
    </section>`;
  }
  function personal(x) {
    const letter = x.id === 'letter';
    return link(x.url,`<div><small>${letter ? '年度信　/　2026' : 'ENTP　/　自我探索'}</small>
      <h3>${e(x.title)}</h3><p>${e(x.summary)}</p>
      <span>${letter?'拆开这封信':'去 ENTP 小站'}${I(letter?'ArrowRight':'ArrowUpRight',16)}</span></div>
      <img src="${safe(x.cover)}" alt="" loading="lazy">`, 'personal '+(letter?'mail':'entp'),`data-card="${e(x.id)}"`);
  }
  function home() {
    const pick = id => byId(id);
    const shelves = {games:[],fun:[],self:[],tools:[],docs:[]};
    for(const x of list) {
      let section = x.id==='manual' || x.id==='letter' ? 'self' :
        x.type==='doc' ? 'docs' :
        x.type==='video' || x.type==='music' || x.id==='stringlight' ? 'fun' :
        x.type==='repo' || x.id==='pocket' ? 'tools' :
        x.type==='game' || x.group==='games' || x.id==='room' || x.id==='earth' ? 'games' : 'fun';
      shelves[section].push(x);
    }
    for (const items of Object.values(shelves)) items.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
    const about = pick('aboutme');
    const cards = shelves.self;
    return hero()+`<div class="wrap home-wrap">
      ${rail('games','游戏与互动',shelves.games)}
      ${rail('fun','视频与趣味实验',shelves.fun)}
      ${rail('tools','工具与开源项目',shelves.tools)}
      ${shelves.docs.length?`<section id="s-docs"><div class="heading"><h2>文档与随笔</h2>${about?.url?link(about.url,'飞书文档站'+I('ArrowUpRight',16),'more'):''}</div><div class="rows">${shelves.docs.map(row).join('')}</div></section>`:''}
      ${cards.length ? `<section id="s-self" class="portraits" aria-label="年度信和 ENTP">${cards.map(personal).join('')}</section>` : ''}
    </div>
    <div class="wrap"><footer><span>© 苏畅 · 蒜头的小站</span><button data-top>回到顶部 ${I('ArrowUp',15)}</button></footer></div>`;
  }
  function initShelves() {
    for (const rail of document.querySelectorAll('.shelf')) {
      const controls = rail.previousElementSibling.querySelector('.turn');
      const prev = controls.querySelector('[data-step="-1"]'), next = controls.querySelector('[data-step="1"]');
      const stride = () => rail.children.length>1 ? rail.children[1].offsetLeft-rail.children[0].offsetLeft : rail.clientWidth;
      function sync() {
        const overflow = rail.scrollWidth-rail.clientWidth;
        controls.hidden = overflow < 3;
        rail.tabIndex = controls.hidden ? -1:0;
        prev.disabled = rail.scrollLeft<2;
        next.disabled = rail.scrollLeft>overflow-2;
        const i = Math.min(rail.children.length-1,Math.max(0,Math.round(rail.scrollLeft/stride())));
        const end = Math.min(rail.children.length,i+Math.max(1,Math.round(rail.clientWidth/stride())));
        controls.querySelector('.position').textContent = (end>i+1 ? `${i+1}–${end}` : `${i+1}`)+' / '+rail.children.length;
      }
      function step(delta) {
        rail.scrollBy({left:delta*stride(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant':'smooth'});
      }
      controls.onclick = ev => {
        const btn=ev.target.closest('[data-step]');
        if(btn)step(Number(btn.dataset.step));
      };
      rail.onkeydown=ev=>{
        if(ev.target.closest('video')||!['ArrowLeft','ArrowRight'].includes(ev.key))return;
        ev.preventDefault();step(ev.key==='ArrowLeft'?-1:1);
      };
      let drag;
      rail.addEventListener('pointerdown', ev=>{
        if(ev.pointerType!=='mouse'||ev.button!==0||ev.target.closest('video'))return;
        drag={x:ev.clientX,left:rail.scrollLeft,id:ev.pointerId};
      });
      rail.addEventListener('dragstart',ev=>ev.preventDefault());
      rail.addEventListener('pointermove',ev=>{
        if(!drag||drag.id!==ev.pointerId||!(ev.buttons&1)||rail.scrollWidth<=rail.clientWidth)return;
        const dx=ev.clientX-drag.x;
        if(!drag.moved && Math.abs(dx)>6){
          drag.moved=true;rail.setPointerCapture(ev.pointerId);rail.classList.add('dragging');
        }
        if(drag.moved)rail.scrollLeft=drag.left-dx;
      });
      const drop=ev=>{
        if(!drag||drag.id!==ev.pointerId)return;
        if(drag.moved) {
          const dx=ev.clientX-drag.x;
          const shift=Math.abs(dx)>32?Math.sign(dx):0;
          rail.classList.remove('dragging');
          rail.scrollTo({left:drag.left-shift*stride(),behavior:'instant'});
        }
        drag=null;
      };
      rail.addEventListener('pointerup',drop);
      rail.addEventListener('pointercancel',drop);
      rail.addEventListener('scroll',sync,{passive:true});
      new ResizeObserver(sync).observe(rail);
      sync();
    }
  }
  // IntersectionObserver includes clipping by both the horizontal shelf and the viewport.
  const previews = new Map();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let suspended = false;
  function watchClip(video) {
    const button = video.closest('[data-watch]');
    const title = button && byId(button.dataset.watch).title;
    const area = button || video;
    const inDialog = !button;
    let inView = false;
    let manual = null;
    const visible = () => inView && !suspended && !document.hidden && dlg.open === inDialog;
    function play() {
      video.muted = true;
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      if (video.error) video.load();
      // Low power mode may reject autoplay. Keep the cover and tap target available.
      video.play().catch(() => {});
    }
    function sync() {
      if (!visible() || !(manual ?? !reducedMotion.matches)) video.pause();
      else if (video.paused && !video.error) play();
    }
    function updateButton() {
      if (!button) return;
      button.classList.toggle('playing', !video.paused);
      button.setAttribute('aria-label', (video.paused ? '播放' : '暂停') + title + '预览');
    }
    video.onplaying = () => {
      if (!visible()) { video.pause(); return; }
      button?.classList.add('has-frame');
      updateButton();
    };
    video.onpause = () => {
      if (!button && visible() && video.paused && !reducedMotion.matches) manual = false;
      updateButton();
    };
    video.onerror = () => {
      button?.classList.remove('has-frame','playing');
      if (button) button.setAttribute('aria-label', '重试播放' + title + '预览');
      if (manual && visible()) notice('视频暂未加载，请稍后重试或打开作品。');
    };
    if (button) {
      button.onclick = () => {
        manual = video.paused || !button.classList.contains('has-frame') || !!video.error;
        if (manual) play();
        else video.pause();
      };
    } else {
      video.onplay = () => { if (manual === false || reducedMotion.matches) manual = true; };
    }
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      sync();
    }, {threshold: 0.5, rootMargin: button ? `-${$('#mast').offsetHeight}px 0px 0px` : '0px'});
    observer.observe(area);
    previews.set(video, {sync, observer});
  }
  function refreshClips() {
    for (const {sync} of previews.values()) sync();
  }
  function clearDialogClip() {
    const video = inside.querySelector('video');
    if (!video) return;
    previews.get(video)?.observer.disconnect();
    previews.delete(video);
    video.pause();
  }

  function section(text) {
    return String(text || '')
      .split(/\n+/)
      .filter(Boolean)
      .map((line) =>
        line.startsWith('## ') ? '<h3>' + e(line.slice(3)) + '</h3>' : '<p>' + e(line) + '</p>',
      )
      .join('');
  }
  const topbar = () =>
    `<div class="tools"><button class="square" data-close aria-label="关闭">${I('X', 20)}</button></div>`;
  function article(x) {
    const related = byId(x.related),
      src = linkOK(x.source),
      url = linkOK(x.url);
    return (
      topbar() +
      (videoFile(x)
        ? `<video controls playsinline muted preload="metadata" poster="${safe(x.poster || x.cover || x.screenshot)}" src="${safe(videoFile(x))}" aria-label="${e(x.title)}演示"></video>`
        : x.cover && x.type === 'video' && url
          ? `<a class="film-link" href="${safe(x.url)}" ${external(x.url) ? out : ''} aria-label="${e(x.action || '播放影片')}">${art(x)}</a>`
          : x.cover ? art(x) : '') +
      `<article>
<div class="sub">${e(group(x)[0])}　/　${e(tag(x))}</div><h2>${e(x.title)}</h2>
${url || src ? `<div class="actions">${url ? btn(x.url, x.action || '查看作品', external(x.url) ? 'ArrowUpRight' : 'ArrowRight') : ''}${src ? btn(x.source, 'GitHub', 'ArrowUpRight', url ? 'outline' : 'primary', 'Github') : ''}</div>` : ''}
<div class="prose">${section(x.body || x.summary)}</div>
${x.frames ? `<h3>从一段房间录屏到四张关键帧</h3>
<div class="prose"><p>点桌上的书，翻到一段故事，还能捡到一张糖纸。房间里的物件各自藏着什么？收集栏给了访客继续找下去的理由。</p></div>
${x.frames.map((f,i)=>`<figure class="evidence"><img width="960" height="540" src="${safe(f.src)}" loading="lazy" alt="${e(f.title)}"><figcaption><strong>0${i+1}　${e(f.title)}</strong>${e(f.caption)}</figcaption></figure>`).join('')}` : ''}
${linkOK(x.screenshot) ? `<img class="detail-shot" src="${safe(x.screenshot)}" alt="${e(x.title)}应用界面" loading="lazy">` : ''}
${related ? '<div class="related">延伸阅读与体验</div>' + row(related) : ''}</article>`
    );
  }
  function biography() {
    const a = byId('aboutme');
    return (
      topbar() +
      `<article class="bio"><img class="big-logo" src="logo.svg" alt=""><div class="sub">ABOUT ME</div><h2>你好，我是苏畅。</h2>${contacts()}<div class="prose">
<p>${e(user.intro)}</p><p>我在网上也叫蒜头。架子鼓、钢琴、手鼓、吉他、口琴，都学了大约 0.1 级。小时候想当设计师，后来把喜欢的东西一件件摆进了自己的网页房间。</p>
<p>还有一个写了很久的飞书文档，名字叫「sc 叨叨叨」。从读书笔记到试用 AI 的感受，想起来就往里添一笔。</p></div>
<div class="actions">${a ? btn(a.url, 'About Me · 飞书原文') : ''}${btn('./resume.html', '个人简历', 'ArrowRight', 'outline')}</div>
<div class="related">从这里继续</div>
${['manual', 'room'].map(byId).filter(Boolean).map(row).join('')}</article>`
    );
  }
  function hide() {
    clearDialogClip();
    if (dlg.open) dlg.close();
    body.classList.remove('show-panel');
    modal = '';
    if (sourceFocus?.isConnected) sourceFocus.focus({ preventScroll: true });
    sourceFocus = null;
    refreshClips();
  }
  function show(id, html) {
    clearDialogClip();
    if (!dlg.open) sourceFocus = document.activeElement;
    modal = id;
    inside.innerHTML = html;
    body.classList.add('show-panel');
    dlg.className = id === 'search' ? 'search-panel' : '';
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    const video = inside.querySelector('video');
    if (video) watchClip(video);
    refreshClips();
    inside.querySelector('input,button')?.focus({ preventScroll: true });
  }
  function dismiss() {
    const id = modal;
    hide();
    if (id !== 'search' && id) {
      history.replaceState(null, '', '#' + base);

      document.title = pages[base] + ' · 蒜头的小站';
    }
  }
  function search() {

    if (modal) dismiss();
    show(
      'search',
      `<div class="query">${I('Search', 22)}<input autocomplete="off" type="search" aria-label="搜索" placeholder="搜索项目、文章或关键词…"><button data-close aria-label="关闭搜索">ESC</button></div><div id="matches"></div>`,
    );
    const input = $('.query input'),
      matches = $('#matches');
    let cursor = 0;
    function change() {
      const q = input.value.trim().toLowerCase().split(/\s+/);
      const items = [
        ...list,
        { title: '关于我', summary: '苏畅 / 蒜头 · About Me', type: 'doc', id: 'about', group: 'self' },
        { title: '个人简历', summary: '工作与实习经历 · 下载 PDF', type: 'doc', id: 'resume', group: 'self', url: './resume.html' },
      ];
      const found = items.filter((x) =>
        q.every((bit) =>
          [x.title, x.body, x.summary, x.keywords, x.label, x.id, type(x)[0], group(x)[0]]
            .join(' ')
            .toLowerCase()
            .includes(bit),
        ),
      );
      matches.innerHTML = found.length
        ? found.map(row).join('')
        : '<p class="empty">没有匹配的内容，试试「游戏」或「房间」。</p>';
      cursor = 0;
      select(0);
    }
    function select(i) {
      const rows = [...matches.children];
      if (!rows.length) return;
      cursor = (i + rows.length) % rows.length;
      rows.forEach((el, j) => el.classList.toggle('chosen', j === cursor));
      rows[cursor].scrollIntoView({ block: 'nearest' });
    }
    input.oninput = change;
    input.onkeydown = (ev) => {
      if (ev.isComposing) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        dismiss();
        return;
      }
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        select(cursor + (ev.key === 'ArrowDown' ? 1 : -1));
      } else if (ev.key === 'Enter') {
        matches.querySelector('a.chosen')?.click();
      }
    };
    input.focus();
    change();
  }
  let sound;
  async function toggleAudio() {
    const b = $('[data-audio]');
    if (!b) return;
    if (sound) {
      stopSound();
      return;
    }
    try {
      const ctx = new AudioContext();
      sound = ctx;
      await ctx.resume();
      if (sound !== ctx) return;
      const noise = ctx.createBuffer(1, ctx.sampleRate * 9, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const s = ctx.createBufferSource();
      s.buffer = noise;
      s.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 730;
      f.Q.value = 0.35;
      const gain = ctx.createGain();
      gain.gain.value = 0.14;
      const wave = ctx.createOscillator(),
        swell = ctx.createGain();
      wave.frequency.value = 0.105;
      swell.gain.value = 0.092;
      wave.connect(swell).connect(gain.gain);
      const master = ctx.createGain();
      master.gain.value = 0;
      master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1);
      s.connect(f).connect(gain).connect(master).connect(ctx.destination);
      s.start();
      wave.start();
      b.setAttribute('aria-pressed', 'true');
      b.title = '关闭海浪声';
      b.setAttribute('aria-label', b.title);
      b.innerHTML = I('Volume2', 17);
    } catch {
      stopSound();
      notice('当前浏览器无法播放海浪声');
    }
  }
  function stopSound() {
    if (sound) sound.close().catch(() => {});
    sound = null;
    const b = $('[data-audio]');
    if (b) {
      b.title = '开启海浪声';
      b.setAttribute('aria-label', b.title);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = I('VolumeX', 17);
    }
  }
  function route() {
    const hash=location.hash.slice(1)||'home';
    const item=byId(hash);
    const id=item||Object.hasOwn(pages,hash)?hash:'home';
    document.title=id==='home'?'蒜头的小站 · 苏畅':(item?.title||pages[id])+' · 蒜头的小站';
    if (id==='resume') {location.replace('./resume.html');return;}
    if(item || id==='about'){
      show(id,item?article(item):biography());
      return;
    }
    if(modal) hide();
    base=id;
    const dest=$('#s-'+(id==='all'?'games':id));
    if(dest)dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else window.scrollTo(0,0);
  }

  function action(ev) {
    const hit = ev.target.closest('button,a');
    if (!hit || ev.defaultPrevented) return;
    const d = hit.dataset;
    if (hit.tagName === 'A') {
      const h = hit.getAttribute('href') || '';
      if (h.startsWith('#') && h !== '#content' && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
        ev.preventDefault();
        if (modal === 'search') hide();
        if (location.hash !== h) {
          history.pushState({ from: base }, '', h);
        }
        route();
      } else if (modal === 'search') hide();
    } else if ('copy' in d) copyContact(hit);
    else if ('close' in d) dismiss();
    else if ('search' in d) search();
    else if ('audio' in d) toggleAudio();
    else if ('theme' in d) {
      body.classList.toggle('light');
      store('theme', body.classList.contains('light') ? 'light' : 'dark');
      theme();
    } else if ('top' in d) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.addEventListener('click', action);
  document.addEventListener(
    'error',
    (ev) => {
      if (ev.target.matches?.('.pic > img')) {
        ev.target.closest('.pic').classList.add('fallback');
        ev.target.remove();
      }
    },
    true,
  );
  dlg.addEventListener('click', (ev) => {
    if (ev.target === dlg) dismiss();
  });
  dlg.addEventListener('cancel', (ev) => {
    ev.preventDefault();
    dismiss();
  });

  document.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      search();
    }
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', () => { suspended = true; refreshClips(); stopSound(); });
  window.addEventListener('pageshow', () => { suspended = false; refreshClips(); });
  document.addEventListener('visibilitychange', refreshClips);
  reducedMotion.addEventListener('change', refreshClips);
  masthead();
  main.innerHTML=home();
  // A shared link can scroll before the gallery initializes. Size both from the same header.
  const mast = $('#mast');
  const fitHeader = () => main.style.setProperty('--mast-height', mast.offsetHeight + 'px');
  fitHeader();
  new ResizeObserver(fitHeader).observe(mast);
  window.mountStory?.(main);
  initShelves();
  main.querySelectorAll('[data-watch] video').forEach(watchClip);
  route();
})();
