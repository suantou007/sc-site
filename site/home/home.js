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
  const { groups, types, pages, cardSections, sectionFor, personalOrder } = window.siteCatalog;
  const type = (x) => types[x.type] || types.project,
    group = (x) => groups[x.group] || groups.fun;
  const linkOK = (u) =>
    typeof u === 'string' &&
    !!u.trim() &&
    !/[\x00-\x1f\\]/.test(u) &&
    (/^(?:https?:\/\/)/i.test(u) || (!/^[^/?#]*:/.test(u) && !/^\s*\/\//.test(u)));
  const external = (u) => /^https?:/i.test(u),
    safe = (u) => (linkOK(u) ? e(u) : '#home'),
    out = 'target="_blank" rel="noopener noreferrer"';
  const tag = (x) => x.label || type(x)[0];
  const scenes = list.filter(x => window.siteCatalog.sceneSource(x.scene));
  let gallery;

  let base = 'home',
    modal = '',

    sourceFocus,
    toastTimer;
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
      </div></div>`;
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
    const items = list.filter(x => x.ring && (linkOK(x.url || x.source || videoFile(x)) || x.scene || x.body))
      .sort((a,b) => a.ring - b.ring)
      .map(x=>x.id==='mazu' && x.sceneTitle ? {...x,title:x.sceneTitle} : x);
    const projectURL = x=>{
      const original=x.url || x.source || videoFile(x) || (x.scene ? '#scenes/'+x.id : '#'+x.id);
      const local = /^\.\/(?:room|my-favorite-room|farm|earth|letter|stringlight|game-show|cloudtest|wenxiang|mazu|yuexinmao|fireworks\/play|assets\/tool)\/index\.html(?:\?[^#]*)?$/.test(original);
      return local ? original + (original.includes('?') ? '&' : '?') + 'from=foyer' : original;
    };
    const screen = x=>{
      const u=projectURL(x);
      const file=videoFile(x), image=x.poster || x.cover;
      const frame = /^data:image\/(png|webp|jpeg);base64,/.test(image) ? e(image) : safe(image);
      const still = image ? `<img src="${frame}" alt="" draggable="false">` :
        `<div class="frame-strip">${(x.frames || []).map(f=>`<img src="${safe(f.src)}" alt="" draggable="false">`).join('')}</div>`;
      const flight=x.id==='stringlight' ? `<span class="flight-copy" aria-hidden="true">
        <b>弦光工作室 <small>飞越长卷 3D</small></b>
        <span>识别重拍 <i>→</i> 手动卡点 <i>→</i> 冲刺爆彩</span>
      </span>` : '';
      return link(u, file ?
        `<video muted playsinline preload="none" loop ${image ? 'poster="'+frame+'"' : ''} data-src="${safe(file)}" aria-hidden="true" draggable="false"></video>${flight}` :
        still, 'screen',
        `data-id="${e(x.id)}" data-caption="${e(x.title)}" data-action="${e(x.action || '打开作品')}" aria-label="${e(x.title)}" tabindex="-1" draggable="false"`);
    };
    const projectTab = x=>`<button id="project-tab-${e(x.id)}" type="button" role="tab" aria-controls="project-info-${e(x.id)}" aria-selected="false" tabindex="-1">${e(x.title)}</button>`;
    const projectInfo = x=>`<div id="project-info-${e(x.id)}" class="project-info featured-work" role="tabpanel" aria-labelledby="project-tab-${e(x.id)}" hidden>
      ${card({...x,url:projectURL(x)},'project')}
    </div>`;
    return `<section class="project-showcase" aria-labelledby="h-projects">
      <div class="rotunda">
        <div class="room-mount" id="foyer" tabindex="0" role="group" aria-label="项目展环，左右拖动切换，轻点正面打开。方向键切换，回车进入，空格播放或暂停预览。">
          <div class="orbit" aria-hidden="true"></div>
          ${items.map(screen).join('')}
        </div>
        <div class="signature wrap"><h1>苏畅</h1><h2 id="h-projects">项目经历</h2>
          <div class="actions">${btn('#about', '关于我', 'ArrowUpRight','ivory')}${btn('./resume.html', '详细简历', 'ArrowUpRight', 'resume-link')}</div>
        </div>
        <div class="deck wrap">
          <div class="folio"><span id="show-index">01</span><i></i><span id="show-total">${String(items.length).padStart(2,'0')}</span>
            <button id="show-preview" type="button" title="暂停预览" aria-label="暂停预览">${I('Play',14)}<span>暂停预览</span></button>
          </div>
          <div class="caption"><a id="show-name" aria-live="polite" aria-atomic="true"><span></span>${I('ArrowUpRight',18)}</a></div>
          <div class="how">
            <div class="rotor" role="group" aria-label="切换作品">
              <button id="show-prev" aria-label="上一件作品">${I('ChevronLeft',20)}</button>
              <label class="turn-scale">
                <span aria-hidden="true">${items.map(()=>'<i></i>').join('')}</span>
                <input id="show-dial" type="range" min="1" max="${items.length}" value="1" step="1" aria-label="选择项目">
              </label>
              <button id="show-next" aria-label="下一件作品">${I('ChevronRight',20)}</button>
            </div>
            <button id="show-spin" type="button" aria-label="开启自动轮播" title="开启自动轮播" aria-pressed="false">${I('Play',13)}<span>轮播</span></button>
          </div>
        </div>
        <span id="object-tag" aria-hidden="true" hidden></span>
      </div>
      <div class="project-tray wrap">
        <div class="project-rail">
          <button type="button" id="tabs-back" aria-label="向左浏览项目标签" hidden>${I('ChevronLeft',17)}</button>
          <div id="project-tabs" role="tablist" aria-label="选择项目">${items.map(projectTab).join('')}</div>
          <button type="button" id="tabs-more" aria-label="向右浏览项目标签" hidden>${I('ChevronRight',17)}</button>
        </div>
        <div class="project-notes">
          ${items.map(projectInfo).join('')}
          <a class="explore" href="#all">浏览全部作品${I('ChevronDown',16)}</a>
        </div>
      </div>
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
    if(x.previewScene || sectionFor(x)==='scenes')return '#scenes/'+x.id;
    if (x.ring && linkOK(x.url || x.source)) return x.url || x.source;
    if (!x.body && !x.source && !videoFile(x) && x.url) return x.url;
    return '#' + x.id;
  }
  function link(u, html, cls='', more='') {
    return `<a href="${safe(u)}" class="${cls}" ${external(u) ? out : ''} ${more}>${html}</a>`;
  }
  function row(x) {
    const u = target(x);
    return link(u,`<span class="row-i ${e(x.group)}">${I(type(x)[1],20)}</span><div><strong>${e(x.title)}</strong><p>${e(x.summary)}</p></div><span class="cat">${e(external(u)? '打开原文' : group(x))}</span>${I(external(u)?'ArrowUpRight':'ChevronRight',17)}`,'row');
  }
  function card(x,layout='full') {
    // Live exhibits show the interactive preview above and a separate film in the card.
    const project = layout==='project';
    const liveWithFilm = x.id==='shanhai' || x.id==='wenxiang';
    const file = project && !liveWithFilm ? '' : videoFile(x);
    const study = layout==='scene' && x.body && !x.url;
    const u = study ? '#'+x.id : linkOK(x.url) && x.url !== file ? x.url : linkOK(x.source) ? x.source : '#'+x.id;
    const actionable = !u.startsWith('#');
    const label = x.url && x.url !== file ? x.action || '打开作品' : actionable ? 'GitHub' : x.action || '查看详情';
    const cover = project ? {...x,cover:x.sceneCover||x.cover,featured:false} : x;
    const recording='./fireworks/index.html'+(project?'?from=foyer':'');
    const sample = x.frames && !project && !study;
    const head = file
      ? `<button class="sleeve" data-watch="${e(x.id)}" aria-label="播放${e(x.title)}预览">
      <video muted playsinline loop preload="none" aria-hidden="true" data-src="${safe(file)}"></video>
      ${art(layout==='compact' && x.poster ? {...x,cover:x.poster} : x)}
      <span class="clip-tag">${I('Play',14)}<i aria-hidden="true"></i>${e(x.duration || '预览')}</span></button>
      <a class="expand-clip" href="${x.id==='fireworks' ? recording : layout==='scene' && x.id==='stringlight' ? safe(u) : '#'+e(x.id)}" aria-label="打开${e(x.title)}播放器" title="放大观看">${I('ScanLine',17)}</a>`
      : link(sample?'#'+x.id:u,art(cover),'sleeve',`aria-label="${e(sample?'打开样例':label)} · ${e(x.title)}"`);
    const notes = x.id==='tool' ? link('./assets/tool/report.html',I('NotebookText',16)+'报告样例','note-link') :
      x.frames && !file && !study ? link('#'+x.id, I('Image',16)+'看图文样例','note-link') :
      x.body && actionable ? link('#'+x.id, I('NotebookText',16)+(x.type==='repo' ? '项目说明' : '创作手记'),'note-link',`aria-label="阅读${e(x.title)}详情"`) : '';
    const source = linkOK(x.source) && x.source!==u ? link(x.source,I('Github',16)+'源码','note-link') : '';
    const primary = link(u,e(label)+I(external(u)?'ArrowUpRight':'ArrowRight',16),project?'go project-open':'go');
    let actions = primary+notes+source;
    if(x.id==='stringlight'){
      const live=project?'./stringlight/live.html?from=foyer':'./stringlight/live.html';
      actions = primary + link(live,I('Music2',16)+'实时光效','note-link','aria-label="导入音乐体验实时光效"') + (project ? notes : '');
    }
    if(x.id==='fireworks'){
      actions += link(recording,I('Play',16)+'30 秒实录','note-link');
      if(project)actions += link('#scenes/fireworks',I('Box',16)+'看微缩广场','note-link');
    }
    if(x.id==='shanhai'){
      actions = primary + link('#shanhai',I('Film',16)+'动作对照','note-link') + source;
    }
    if(x.id==='wenxiang'){
      const mode=(scene,text)=>link(u+(u.includes('?')?'&':'?')+'scene='+scene,e(text)+I('ArrowRight',15),'go');
      actions = primary + (project ? mode('answer','翻书') + mode('coins','掷铜钱') : '');
    }
    const showDetail=project || layout==='full' || (layout==='scene'&&!x.body);
    const note=layout==='scene'&&x.sceneNote ? `<p class="scene-hint">${e(x.sceneNote)}</p>` : '';
    return `<article class="card" data-card="${e(x.id)}">
      <div class="stage">${head}</div>
      <div class="copy">
        <span class="work-kind">${I(type(x)[1],16)}${e(tag(x))}</span>
        <h3>${link(u,e(x.title))}</h3>
        ${x.summary ? `<p class="work-summary">${e(x.summary)}</p>` : ''}
        ${showDetail && x.detail ? `<p class="work-detail">${e(x.detail)}</p>` : ''}
        ${note}
        <div class="jump">${actions}</div>
      </div>
    </article>`;
  }
  function collection(id, title, items) {
    if(!items.length) return '';
    const compact=id==='tools'||id==='fun';
    return `<section class="strip${compact?' compact':''}" id="s-${id}" aria-labelledby="h-${id}">
      <div class="heading"><h2 id="h-${id}">${title}</h2></div>
      <div class="shelf">${items.map(x=>card(x,compact?'compact':'full')).join('')}</div>
    </section>`;
  }
  function personal(x) {
    const [style, label] = {
      aboutme: ['journal', '飞书　/　' + (x.label || '随笔')],
      manual: ['entp', 'ENTP　/　自我探索'],
      letter: ['mail', '年度信　/　2026'],
    }[x.id];
    const cover = x.cover ? `<img src="${safe(x.cover)}" alt="" loading="lazy">` : '';
    return link(x.url,`<div><small>${e(label)}</small>
      <h3>${e(x.title)}</h3><p>${e(x.summary)}</p>
      <span>${e(x.action || '打开')}${I(external(x.url)?'ArrowUpRight':'ArrowRight',16)}</span></div>
      ${cover}`, 'personal '+style,`data-card="${e(x.id)}"`);
  }
  function journal(docs) {
    if(!docs.length)return '';
    const about=byId('aboutme');
    const recent=docs.slice(0,3), archive=docs.slice(3);
    const entry=x=>/^\d{1,2}\.\d{1,2}$/.test(x.label||'') ?
      link(target(x),'<span class="date">'+e(x.label)+'</span><div><strong>'+e(x.title)+'</strong><p>'+e(x.summary)+'</p></div>'+I('ArrowUpRight',17),'row journal-row') : row(x);
    return `<section id="s-docs" aria-labelledby="h-docs">
      <div class="heading"><h2 id="h-docs">文档与随笔</h2>${about ? link(about.url,'About Me 全文'+I('ArrowUpRight',16),'more') : ''}</div>
      <div class="rows">${recent.map(entry).join('')}</div>
      ${archive.length?'<details class="earlier"><summary>更多文章'+I('ChevronDown',16)+'</summary>'+archive.map(entry).join('')+'</details>':''}
    </section>`;
  }
  // Sections are shared with the local editor via site/catalog.js.
  function home() {
    const shelves = {games:[],scenes:[],fun:[],self:[],tools:[],docs:[]};
    for (const item of list) {
      const section=sectionFor(item);
      if(section==='games'&&scenes.includes(item))continue;
      shelves[section].push(item);
    }
    for (const items of Object.values(shelves)) items.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
    const cards = shelves.self.sort((a,b)=>personalOrder.indexOf(a.id)-personalOrder.indexOf(b.id));
    return hero()+`<div class="wrap home-wrap">
      ${cards.length ? `<section id="s-self" aria-labelledby="h-self"><div class="heading"><h2 id="h-self">关于我</h2></div><div class="portraits">${cards.map(personal).join('')}</div></section>` : ''}
      ${journal(shelves.docs)}
      ${scenes.length?'<section id="s-scenes" aria-labelledby="h-scenes"></section>':''}
      ${collection('games',cardSections.games,shelves.games)}
      ${collection('tools',cardSections.tools,shelves.tools)}
      ${collection('fun',cardSections.fun,shelves.fun)}
    </div>
    <div class="wrap"><footer><span>© 苏畅 · 蒜头的小站</span><button data-top>回到顶部 ${I('ArrowUp',15)}</button></footer></div>`;
  }
  // Card and dialog video playback. The ring has its own playback controller.
  const previews = new Map();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let suspended = false;
  function watchClip(video) {
    const button = video.closest('[data-watch]');
    const title = button && byId(button.dataset.watch).title;
    const area = button || video;
    const inDialog = !button;
    let inView = false;
    // The experiment grid can show several previews at once. Let readers choose one.
    const grid=button?.closest('#s-fun');
    let manual = grid ? false : null;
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
        if(grid && manual)for(const clip of grid.querySelectorAll('video')){
          if(clip!==video)previews.get(clip)?.stop();
        }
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
    previews.set(video, {sync, observer, stop(){manual=false;video.pause()}});
  }
  function refreshClips() {
    for (const {sync} of previews.values()) sync();
  }
  function releaseClip(container) {
    const video = container.querySelector('video');
    if (!video) return;
    previews.get(video)?.observer.disconnect();
    previews.delete(video);
    video.pause();
  }
  function showSceneCard(slot,x) {
    releaseClip(slot);
    slot.innerHTML=card(x,'scene');
    const video=slot.querySelector('video');
    if(video)watchClip(video);
  }

  // Article markup, modal history and search.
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
  function motionPlayer(x) {
    const options = [['field','实机片段'],['pair','新旧并排'],['old','旧版'],['new','新版']];
    return `<div class="motion-player" data-mode="field">
      <video controls playsinline loop muted preload="metadata" poster="${safe(x.poster || x.cover)}"
        src="${safe(videoFile(x))}" aria-label="落爪扬尘与观水双鳐"></video>
      <div class="motion-transport" hidden>
        <button type="button" disabled>播放</button>
        <input type="range" aria-label="扑击慢放进度（秒）" min="0" max="7" step="0.01" value="0" disabled>
        <output>0.00 秒</output>
      </div>
      <div class="motion-choices" role="group" aria-label="选择实录或对照角度">
      ${options.map(([key,label])=>`<button type="button" data-take="${key}" aria-pressed="${key==='field'}">${label}</button>`).join('')}
      </div>
      <p aria-live="polite">开发实录 · 章莪山落爪扬尘 / 观水双鳐</p>
    </div>`;
  }

  function wireMotionPlayer(player) {
    const field = player.querySelector('video');
    const hints = {field:'开发实录 · 章莪山落爪扬尘 / 观水双鳐', pair:'扑击慢放 · 左旧右新。暂停后切换版本，比较同一帧。', old:'扑击慢放 · 旧版。切到新版看同一时刻的姿态。', new:'扑击慢放 · 新版。留意肩背起伏和前爪伸出的方向。'};
    const pair = field.cloneNode(false);
    // Each half of this single recording shares exactly the same frame clock.
    pair.removeAttribute('src');
    pair.preload='metadata';
    pair.controls=false;
    const transport=player.querySelector('.motion-transport');
    const toggle=transport.querySelector('button');
    const scrub=transport.querySelector('input');
    const time=transport.querySelector('output');
    const reflect=()=>{
      toggle.textContent=pair.paused?'播放':'暂停';
      scrub.value=pair.currentTime;
      time.textContent=pair.currentTime.toFixed(2)+' 秒';
    };
    pair.addEventListener('loadedmetadata',()=>{
      scrub.max=pair.duration;
      toggle.disabled=scrub.disabled=false;
      reflect();
    });
    for(const event of ['pause','play','timeupdate','seeked'])pair.addEventListener(event,reflect);
    toggle.onclick=()=>pair.paused ? pair.play().catch(()=>{pair.controls=true}) : pair.pause();
    scrub.oninput=()=>{
      pair.pause();
      pair.currentTime=Number(scrub.value);
      reflect();
    };
    pair.addEventListener('error',()=>{player.querySelector('p').textContent='慢放加载失败，请重试或查看实机片段。'});
    pair.poster='./assets/shanhai/pounce.webp';
    pair.setAttribute('aria-label','狰的扑击慢放，左旧右新');
    player.querySelector('.motion-choices').onclick = ev=>{
      const key = ev.target.closest('[data-take]')?.dataset.take;
      if (!key || player.dataset.mode===key) return;
      const next = key==='field' ? field : pair;
      const active = player.querySelector('video');
      if (active!==next) {
        releaseClip(player);
        if (!next.hasAttribute('src')) next.src='./assets/shanhai/pounce.mp4';
        active.replaceWith(next);
        watchClip(next);
      }
      transport.hidden=next===field;
      player.dataset.mode=key;
      for (const b of player.querySelectorAll('[data-take]')) b.setAttribute('aria-pressed',String(b.dataset.take===key));
      player.querySelector('p').textContent=hints[key];
    };
  }
  function article(x) {
    const related = byId(x.related),
      src = linkOK(x.source),
      url = linkOK(x.url);
    return (
      topbar() +
      (x.id==='shanhai' && videoFile(x) ? motionPlayer(x) : videoFile(x)
        ? `<video controls playsinline muted preload="metadata" poster="${safe(x.poster || x.cover || x.screenshot)}" src="${safe(videoFile(x))}" aria-label="${e(x.title)}演示"></video>`
        : x.cover && x.type === 'video' && url
          ? `<a class="film-link" href="${safe(x.url)}" ${external(x.url) ? out : ''} aria-label="${e(x.action || '播放影片')}">${art(x)}</a>`
          : x.cover ? art(x) : '') +
      `<article>
<div class="sub">${e(group(x))}　/　${e(tag(x))}</div><h2>${e(x.title)}</h2>
${url || src ? `<div class="actions">${url ? btn(x.url, x.action || '查看作品', external(x.url) ? 'ArrowUpRight' : 'ArrowRight') : ''}${src ? btn(x.source, 'GitHub', 'ArrowUpRight', url ? 'outline' : 'primary', 'Github') : ''}</div>` : ''}
<div class="prose">${section(x.body || [x.summary,x.detail].filter(Boolean).join('\n\n'))}</div>
${x.frames?.length ? `<div class="series" data-series="${e(x.id)}">
${x.frames.map(f=>`<figure class="evidence">
<button type="button" data-enlarge aria-label="查看大图 · ${e(f.title)}"><img src="${safe(f.src)}" loading="lazy" alt="${e(f.title)}"></button>
<figcaption><strong>${e(f.title)}</strong>${e(f.caption)}</figcaption></figure>`).join('')}
</div>` : ''}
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
    releaseClip(inside);
    if (dlg.open) dlg.close();
    body.classList.remove('show-panel');
    modal = '';
    if (sourceFocus?.isConnected) sourceFocus.focus({ preventScroll: true });
    sourceFocus = null;
    refreshClips();
  }
  function show(id, html) {
    releaseClip(inside);
    if (!dlg.open) sourceFocus = document.activeElement;
    modal = id;
    inside.innerHTML = html;
    body.classList.add('show-panel');
    dlg.className = id === 'search' ? 'search-panel' : '';
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    const video = inside.querySelector('video');
    if (video) watchClip(video);
    if (id==='shanhai' && video) wireMotionPlayer(inside.querySelector('.motion-player'));
    refreshClips();
    inside.querySelector('input,button')?.focus({ preventScroll: true });
  }
  function dismiss() {
    const id = modal;
    hide();
    if (id !== 'search' && id) {
      const work=base==='scenes' && byId($('#s-scenes .sg-turn')?.dataset.work);
      history.replaceState(null, '', work ? '#scenes/'+work.id : '#'+base);
      document.title = (work ? work.title+' · 3D 场景' : pages[base]) + ' · 蒜头的小站';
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
        ...(scenes.length ? [{
          title: '3D 建模与游戏', summary: '旋转、缩放，近看 '+scenes.length+' 件作品',
          keywords: '3D场景', type: 'project', id: 'scenes', group: 'games',
        }] : []),
        ...list,
        { title: '关于我', summary: '苏畅 / 蒜头 · 站内简介与联系方式', type: 'doc', id: 'about', group: 'self' },
        { title: '个人简历', summary: '工作与实习经历 · 下载 PDF', type: 'doc', id: 'resume', group: 'self', url: './resume.html' },
      ];
      const sceneWords = x => x.scene ? ('3d 场景 3d场景 旋转 模型 ' + (x.sceneTitle || '')+' '+(x.sceneNote || '')).toLowerCase() : '';
      const found = items.filter(x => {
        const words = [
          x.title, x.body, x.summary, x.detail, sceneWords(x), x.keywords, x.label, x.id, type(x)[0], group(x),
          ...(x.frames || []).map(f => [f.title, f.caption].join(' ')),
        ].join(' ').toLowerCase();
        return q.every(bit => words.includes(bit));
      });
      matches.innerHTML = found.length
        ? found.map(x => {
            const preview = x.scene && q.some(bit => bit && sceneWords(x).includes(bit));
            return row(preview ? {...x, previewScene: true, summary: x.sceneNote || x.summary} : x);
          }).join('')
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
  // Retired exhibit bookmarks open the museum.
  const exhibitId = id=>['farm','well','tree','hawk','blender'].includes(id)&&!byId(id)?'earth':id;
  function route() {
    const work=new URLSearchParams(location.search).get('work');
    const path=location.hash.slice(1)||(['manual','letter'].includes(work)?'self':'home');
    if(path==='answer-book'||path==='bagua'){
      location.replace('./wenxiang/index.html?scene='+(path==='answer-book'?'answer':'coins'));
      return;
    }
    const sceneRoute=path.startsWith('scenes/');
    const requested=sceneRoute ? path.slice(7) : path;
    const current=exhibitId(requested);
    const sceneId=sceneRoute || requested!==current ? current : '';
    if(requested!==current)history.replaceState(null,'','#scenes/'+current);
    const hash=sceneId?'scenes':path;
    const item=byId(hash);
    const id=item||Object.hasOwn(pages,hash)?hash:'home';
    const scene=scenes.find(x=>x.id===sceneId);
    document.title=id==='home'?'蒜头的小站 · 苏畅':(scene?scene.title+' · 3D 场景':item?.title||pages[id])+' · 蒜头的小站';
    if (id==='resume') {location.replace('./resume.html');return;}
    if(item || id==='about'){
      show(id,item?article(item):biography());
      return;
    }
    if(modal) hide();
    if(sceneId)gallery?.select(sceneId);
    base=id;
    const dest=id==='all' ? $('.home-wrap > section') : $('#s-'+id) || (id==='games' && $('#s-scenes'));
    if(dest)dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else window.scrollTo(0,0);
  }

  function enlarge(trigger) {
    const viewer = document.createElement('dialog');
    const image = trigger.querySelector('img');
    viewer.className = 'still-viewer';
    viewer.setAttribute('aria-label', image.alt);
    viewer.innerHTML = `<button type="button" aria-label="关闭大图">${I('X', 22)}</button>`;
    viewer.firstElementChild.prepend(image.cloneNode());
    viewer.onclick = () => viewer.close();
    viewer.onclose = () => viewer.remove();
    inside.append(viewer);
    viewer.showModal();
  }
  function action(ev) {
    const hit = ev.target.closest('button,a');
    if (!hit || ev.defaultPrevented) return;
    const d = hit.dataset;
    if (hit.tagName === 'A') {
      const h = hit.getAttribute('href') || '';
      if (h.startsWith('#') && h !== '#content' && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) {
        ev.preventDefault();
        if(hit.closest('.sg-feature'))base='scenes';
        if (modal === 'search') hide();
        if (location.hash !== h) {
          history.pushState({ from: base }, '', h);
        }
        route();
      } else if (modal === 'search') hide();
    } else if ('enlarge' in d) enlarge(hit);
    else if ('copy' in d) copyContact(hit);
    else if ('close' in d) dismiss();
    else if ('search' in d) search();
    else if ('top' in d) window.scrollTo({ top: 0, behavior: 'smooth' });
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
  window.addEventListener('pagehide', () => { suspended = true; refreshClips(); });
  window.addEventListener('pageshow', () => { suspended = false; refreshClips(); });
  document.addEventListener('visibilitychange', refreshClips);
  reducedMotion.addEventListener('change', refreshClips);
  masthead();
  main.innerHTML=home();
  main.querySelectorAll('[data-watch] video').forEach(watchClip);
  if(scenes.length){
    gallery=window.sceneGallery($('#s-scenes'),scenes,{
      start:exhibitId(location.hash.split('/')[1]),
      showCard:showSceneCard,
      onSelect:(x,manual)=>{
        if(!manual)return;
        const newHash='#scenes/'+x.id;
        if(location.hash!==newHash)history.replaceState(null,'',newHash);
        base='scenes';
        document.title=x.title+' · 3D 场景 · 蒜头的小站';
      }
    });
  }
  // A shared link can scroll before the gallery initializes. Size both from the same header.
  const mast = $('#mast');
  const fitHeader = () => main.style.setProperty('--mast-height', mast.offsetHeight + 'px');
  fitHeader();
  new ResizeObserver(fitHeader).observe(mast);
  // The deferred ring script reveals the initial project card above all section links.
  document.addEventListener('DOMContentLoaded', route, {once:true});
})();
