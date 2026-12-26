(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    body = document.body,
    main = $('#content'),
    side = $('#sidebar'),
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
    docs: '文档站',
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
  const tag = (x) => x.label || type(x)[0],
    count = (n) => String(n).padStart(2, '0');
  let base = 'home',
    modal = '',
    layout = 'grid',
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
  if (get('layout') === 'list') layout = 'list';
  const spark =
    '<svg aria-hidden="true" class="spark" viewBox="0 0 30 30" fill="currentColor" shape-rendering="crispEdges"><path d="M13 1h4v7h4v4h7v5h-7v4h-4v7h-4v-7H9v-4H2v-5h7V8h4z"/></svg>';
  const brand =
    '<a href="#home" class="brand"><img width="42" height="42" alt="" src="./logo.svg">蒜头的小站</a>';
  const nav = (href, icon, title, tail = '') =>
    `<a class="nav" data-nav="${href}" href="#${href}">${I(icon, 20)}${title}${tail}</a>`;
  function sidebar() {
    side.innerHTML = `<div class="side-brand">${brand}<button data-menu aria-label="关闭导航" class="compact">${I('X')}</button></div>
<button class="search" data-search>${I('Search', 17)}搜索站内<kbd>⌘ K</kbd></button>
<nav aria-label="主导航">${nav('home', 'House', '个人主页')}${nav('about', 'UserRound', '关于我')}${nav('docs', 'BookOpen', '文档站')}${nav('resume', 'FileText', '个人简历')}
<h3>探索</h3>${Object.entries(groups)
      .map(([id, [title, i]]) =>
        nav(id, i, title, `<span class="num">${count(list.filter((x) => x.group === id).length)}</span>`),
      )
      .join('')}
<h3>更多</h3><a class="nav" href="./room/index.html">${I('DoorOpen', 20)}我的房间${I('ArrowUpRight', 15)}</a>
<a class="nav" href="${user.github}" ${out}>${I('Github', 20)}GitHub${I('ArrowUpRight', 15)}</a>
</nav>
<div class="side-foot"><span class="status"><i></i><span>持续探索中</span></span><button class="theme" data-theme></button></div>`;
    $('#mobile').innerHTML =
      `<button data-menu class="square" aria-label="打开导航">${I('Menu', 22)}</button>${brand}<button data-search class="square" aria-label="搜索站内">${I('Search', 21)}</button>`;
    theme();
  }
  function theme() {
    const b = $('[data-theme]'),
      light = body.classList.contains('light');
    b.innerHTML = I(light ? 'Moon' : 'Sun', 18);
    b.title = light ? '切换至夜间模式' : '切换至浅色模式';
    b.setAttribute('aria-label', b.title);
  }
  function navState(id) {
    document
      .querySelectorAll('[data-nav]')
      .forEach((a) =>
        a.dataset.nav === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
      );
  }
  function menu(on) {
    body.classList.toggle('show-nav', on);
    $('#veil').hidden = !on;
    side.inert = matchMedia('(max-width: 820px)').matches && !on;
    main.inert = on;
    $('#mobile').inert = on;
    if (on) side.querySelector('[data-menu]').focus();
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
    const dots = Array.from(
      { length: 24 },
      (_, i) => `<i style="--x:${((i * 47) % 96) + 3}%;--y:${((i * 13) % 32) + 5}%;--d:-${i * 0.73}s"></i>`,
    ).join('');
    return `<section class="hero"><div class="sky" aria-hidden="true">${dots}<b></b></div>
<div class="intro"><div class="eyebrow"><span></span> SU CHANG <i>/</i> SUANTOU007</div>
<h1>你好，我是<span>苏畅</span><em>${spark}${spark}</em></h1>
<p>AI 产品经理，断断续续的游戏开发者。<br>朋友们叫我蒜头，我喜欢把好奇心做成作品。</p>
<div class="actions">${btn('#about', '关于我', 'ArrowRight')}${btn('#resume', '个人简历', '', 'ghost', 'FileText')}</div></div>
<button class="ocean" data-audio aria-label="开启海浪声" aria-pressed="false" title="开启海浪声">${I('VolumeX', 17)}</button></section>`;
  }
  function art(x) {
    const img = linkOK(x.cover) || /^data:image\/(png|webp|jpeg|avif|gif);base64,/.test(x.cover || '');
    return `<div class="pic ${img ? '' : 'fallback'}" data-art="${e(x.id)}">${img ? `<img alt="" loading="${x.featured ? 'eager' : 'lazy'}" src="${e(x.cover)}">` : ''}
<div class="deco">${x.id === 'manual' ? '<img src="./logo.svg" alt="">' : I(type(x)[1], 56)}</div>
<span class="badge">${I(type(x)[1], 14)}${e(tag(x))}</span>${x.duration ? `<time>${e(x.duration)}</time>` : ''}
${x.type === 'video' ? '<span class="play">' + I('Play', 19) + '</span>' : ''}</div>`;
  }
  function target(x) {
    if ((x.id === 'room' && x.url) || (!x.body && !x.source && x.url)) return x.url;
    return '#' + x.id;
  }
  function card(x) {
    const u = target(x);
    return `<a href="${safe(u)}" ${external(u) ? out : ''} class="card" data-card="${e(x.id)}">${art(x)}
<div class="copy"><div class="cardtop"><h3>${e(x.title)}</h3>${I('ArrowUpRight', 19)}</div><p>${e(x.summary)}</p></div></a>`;
  }
  function row(x) {
    const u = target(x);
    return `<a class="row" href="${safe(u)}" ${external(u) ? out : ''}><span class="row-i ${e(x.group)}">${I(type(x)[1], 20)}</span><div><strong>${e(x.title)}</strong><p>${e(x.summary)}</p></div><span class="cat">${e(group(x)[0])}</span>${I(external(u) ? 'ArrowUpRight' : 'ChevronRight', 17)}</a>`;
  }
  const feed = (xs, mode = 'grid') =>
    `<div class="${mode === 'grid' ? 'cards' : 'rows'}">${xs.map(mode === 'grid' ? card : row).join('')}</div>`;
  const title = (s, t = '', to = '') =>
    `<div class="heading"><h2>${s}</h2>${t ? `<a class="more" href="#${to}">${t}${I('ArrowRight', 16)}</a>` : ''}</div>`;
  const footer = () =>
    `<footer><span>© 苏畅 · 蒜头的小站</span><button data-top>回到顶部 ${I('ArrowUp', 15)}</button></footer>`;
  function home() {
    const f = list.filter((x) => x.featured),
      docs = list.filter((x) => x.type === 'doc').slice(0, 4);
    return (
      hero() +
      `<div class="wrap home-wrap"><section>${title(f.length ? '精选作品' : '作品与探索', '查看全部', 'all')}${feed(f.length ? f : list.slice(0, 3))}</section>
<section class="writing">${title('文档与随笔', '进入文档站', 'docs')}${feed(docs, 'rows')}</section>${footer()}</div>`
    );
  }
  function archive(id) {
    const xs =
      id === 'all'
        ? list.filter((x) => x.type !== 'doc')
        : id === 'docs'
          ? list.filter((x) => x.type === 'doc' && x.id !== 'aboutme')
          : list.filter((x) => x.group === id);
    const about = byId('aboutme'),
      docs = id === 'docs';
    const desc =
      groups[id]?.[2] ||
      (docs
        ? '我的阅记、产品体验和创作手记，原文也在飞书里持续更新。'
        : '可以玩的、可以看的，还有我平时给自己做的小工具。');
    return `<div class="wrap archive">
<a class="back" href="#home">${I('ArrowLeft', 16)} 返回主页</a>
<div class="page-title"><h1>${pages[id]}<sup>${count(xs.length)}</sup></h1><p>${desc}</p></div>
${docs && about ? `<a class="feishu" href="${safe(about.url)}" ${out}><img src="./logo.svg" alt=""><div><strong>${e(about.title)}</strong><span>在飞书查看完整文档 ${I('ArrowUpRight', 16)}</span></div></a>` : ''}
<div class="bar"><div class="tabs">${(id === 'all' || docs ? ['all', 'games', 'fun', 'self'] : ['all', 'works', 'docs']).map((s, i) => `<button data-filter="${s}" aria-pressed="${i === 0}">${groups[s]?.[0] || { all: '全部', works: '作品', docs: '文档' }[s]}</button>`).join('')}</div>
<div class="views">${['grid', 'list'].map((s, i) => `<button aria-label="${i ? '列表' : '网格'}视图" data-view="${s}" aria-pressed="${(docs ? 'list' : layout) === s}">${I(i ? 'List' : 'LayoutGrid', 18)}</button>`).join('')}</div></div>
<section id="results">${feed(xs, docs ? 'list' : layout)}</section>${id === 'self' ? '<div class="actions">' + btn('#resume', '个人简历', 'ArrowRight') + '</div>' : ''}${footer()}</div>`;
  }
  function filter() {
    const f = $('[data-filter][aria-pressed=true]').dataset.filter;
    const mode = $('[data-view][aria-pressed=true]').dataset.view;
    const xs = list.filter(
      (x) =>
        (base === 'docs'
          ? x.type === 'doc' && x.id !== 'aboutme'
          : base === 'all'
            ? x.type !== 'doc'
            : x.group === base) &&
        (f === 'all' ||
          f === x.group ||
          (f === 'works' && x.type !== 'doc') ||
          (f === 'docs' && x.type === 'doc')),
    );
    $('#results').innerHTML = xs.length ? feed(xs, mode) : '<p class="empty">这里暂时没有内容。</p>';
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
      (x.video && /^\.\/assets\/[a-zA-Z0-9_-]+\.mp4$/.test(x.video)
        ? `<video controls playsinline muted preload="metadata" poster="${safe(x.cover)}" src="${safe(x.video)}" aria-label="${e(x.title)}演示"></video>`
        : x.cover && x.type === 'video' && url
          ? `<a class="film-link" href="${safe(x.url)}" ${external(x.url) ? out : ''} aria-label="${e(x.action || '播放影片')}">${art(x)}</a>`
          : x.cover ? art(x) : '') +
      `<article>
<div class="sub">${e(group(x)[0])}　/　${e(tag(x))}</div><h2>${e(x.title)}</h2>
${url || src ? `<div class="actions">${url ? btn(x.url, x.action || '查看作品', external(x.url) ? 'ArrowUpRight' : 'ArrowRight') : ''}${src ? btn(x.source, 'GitHub', 'ArrowUpRight', url ? 'outline' : 'primary', 'Github') : ''}</div>` : ''}
<div class="prose">${section(x.body || x.summary)}</div>
${linkOK(x.screenshot) ? `<img class="detail-shot" src="${safe(x.screenshot)}" alt="${e(x.title)}应用界面" loading="lazy">` : ''}
${related ? '<div class="related">延伸阅读与体验</div>' + row(related) : ''}</article>`
    );
  }
  function biography() {
    const a = byId('aboutme');
    return (
      topbar() +
      `<article class="bio"><img class="big-logo" src="logo.svg" alt=""><div class="sub">ABOUT ME</div><h2>你好，我是苏畅。</h2><div class="prose">
<p>${e(user.intro)}</p><p>我在网上也叫蒜头。架子鼓、钢琴、手鼓、吉他、口琴，都学了大约 0.1 级。小时候想当设计师，后来把喜欢的东西一件件摆进了自己的网页房间。</p>
<p>还有一个写了很久的飞书文档，名字叫「sc 叨叨叨」。从读书笔记到试用 AI 的感受，想起来就往里添一笔。</p></div>
<div class="actions">${a ? btn(a.url, 'About Me · 飞书原文') : ''}${btn('#resume', '个人简历', 'ArrowRight', 'outline')}</div>
<div class="related">从这里继续</div>
${['manual', 'room'].map(byId).filter(Boolean).map(row).join('')}</article>`
    );
  }
  function resume() {
    return (
      topbar() +
      `<article><div class="sub">简历　/　RESUME</div><h2>${e(user.name)} <small>${e(user.role)}</small></h2>
<div class="prose"><p>${e(user.school)}　${e(user.education)}</p></div>
<div class="actions"><a class="btn primary" href="./assets/su-chang.pdf" download="苏畅-个人简历.pdf">${I('Download', 18)}下载 PDF</a>${btn('./resume.html', '单独查看', 'ArrowRight', 'outline')}</div>
<h3>工作与实习经历</h3><div class="timeline">${user.jobs.map(([co, role, topic, d]) => `<div><strong>${e(co)}</strong> <span>${e(role)}</span><div>${e(topic)}</div><p>${e(d)}</p></div>`).join('')}</div>
<h3>个人项目</h3>${['room', 'earth', 'mazu'].map(byId).filter(Boolean).map(row).join('')}
<h3>更多关于我</h3><div class="prose"><p>${e(user.extra)}</p></div></article>`
    );
  }
  function hide() {
    inside.querySelector('video')?.pause();
    if (dlg.open) dlg.close();
    body.classList.remove('show-panel');
    modal = '';
    if (sourceFocus?.isConnected) sourceFocus.focus({ preventScroll: true });
    sourceFocus = null;
  }
  function show(id, html) {
    if (!dlg.open) sourceFocus = document.activeElement;
    modal = id;
    inside.innerHTML = html;
    body.classList.add('show-panel');
    dlg.className = id === 'search' ? 'search-panel' : '';
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    inside.querySelector('input,button')?.focus({ preventScroll: true });
  }
  function dismiss() {
    const id = modal;
    hide();
    if (id !== 'search' && id) {
      history.replaceState(null, '', '#' + base);
      navState(base);
      document.title = pages[base] + ' · 蒜头的小站';
    }
  }
  function search() {
    menu(false);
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
        { title: '个人简历', summary: '工作与实习经历 · 下载 PDF', type: 'doc', id: 'resume', group: 'self' },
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
    menu(false);
    const hash = location.hash.slice(1) || 'home';
    const item = byId(hash);
    const id = item || Object.hasOwn(pages, hash) ? hash : 'home';
    const overlay = item || ['resume', 'about'].includes(id);
    document.title = id === 'home' ? '蒜头的小站 · 苏畅' : (item?.title || pages[id]) + ' · 蒜头的小站';
    if (overlay) {
      if (!main.children.length) main.innerHTML = home();
      navState(item ? base : id);
      show(id, item ? article(item) : id === 'resume' ? resume() : biography());
      return;
    }
    if (modal) hide();
    if (base !== id || !main.children.length) {
      stopSound();
      base = id;
      main.innerHTML = id === 'home' ? home() : archive(id);
    }
    navState(base);
    window.scrollTo(0, 0);
  }
  function action(ev) {
    const hit = ev.target.closest('button,a');
    if (!hit) return;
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
    } else if ('menu' in d) menu(!body.classList.contains('show-nav'));
    else if ('close' in d) dismiss();
    else if ('search' in d) search();
    else if ('audio' in d) toggleAudio();
    else if ('theme' in d) {
      body.classList.toggle('light');
      store('theme', body.classList.contains('light') ? 'light' : 'dark');
      theme();
    } else if ('top' in d) window.scrollTo({ top: 0, behavior: 'smooth' });
    else if ('filter' in d || 'view' in d) {
      const v = 'view' in d;
      document
        .querySelectorAll(v ? '[data-view]' : '[data-filter]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === hit)));
      if (v && base !== 'docs') {
        layout = d.view;
        store('layout', layout);
      }
      filter();
    }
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
  $('#veil').onclick = () => menu(false);
  document.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      search();
    }
    if (ev.key === 'Escape' && body.classList.contains('show-nav')) menu(false);
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', stopSound);
  matchMedia('(max-width:820px)').addEventListener('change', () => menu(false));
  sidebar();
  route();
})();
