(() => {
  'use strict';

  // The story follows the sections, so reordering or adding individual works is independent.
  const chapters = {
    games: [
      '大二那年，我想玩一款游戏。',
      '那时看小说，我常想，要是把八卦的不同组合变成招式，打起来会是什么样？隔了几年，我终于把这款游戏做给当年的自己玩了。',
    ],
    fun: [
      '另一个念头，是从山顶带回来的。',
      '那天爬山，我看见一个小女孩在许愿。下山以后，我把几个普普通通的愿望写成了一首歌，又给它做了支 MV。',
    ],
    tools: [
      '这个念头，是拖进度条拖出来的。',
      '调研游戏编辑器时，为了截一张图，我得把同一段录屏来回看好几遍。后来我写了个工具替我找那几帧画面，一份报告能省下约 40 分钟。',
    ],
    docs: [
      '做完了，还有些事想接着琢磨。',
      '比如，把一张照片做成 3D 纪念物，究竟要留下什么，才能让人一眼就回到那一天？这些没想完的事，我先写下来。',
    ],
    self: [
      '后来，我也有了舍不得扔的东西。',
      '有一天写需求，几个设计我怎么也舍不得删。那一刻，我忽然听懂了小时候外婆说过的话。',
      '那个瓶子，她想留着种花。',
    ],
  };

  // Each pair of leaves unfolds around its own stem. The last bud opens for the reader.
  const plant = `<svg class="story-plant" viewBox="0 0 800 500" aria-hidden="true">
    <defs>
      <linearGradient id="leafLight" x2=".7" y2="1">
        <stop stop-color="#f7ee8c"/><stop offset=".37" stop-color="#9cc654"/><stop offset="1" stop-color="#245745"/>
      </linearGradient>
      <linearGradient id="leafShade" x2=".25" y2="1">
        <stop stop-color="#adc355"/><stop offset="1" stop-color="#163f3d"/>
      </linearGradient>
      <path id="storyLeaf" d="M0 0C5-25 37-34 67-21C52-18 43 15 0 0Z"/>
      <g id="storyFoliage" stroke-linejoin="round">
        <use href="#storyLeaf" fill="url(#leafLight)" stroke="#b6cf5d"/>
        <path d="M0 0Q15-14 67-21Q57-17 48-8Q24 9 0 0" fill="url(#leafShade)" opacity=".76"/>
        <path d="M0 0Q23-14 58-19M18-8L28-22M29-12L43-11" fill="none" stroke="#efed98" stroke-width="1.25" opacity=".65"/>
      </g>
      <g id="storyBloom">
        <g fill="#fffce5" stroke="#ffd39e" stroke-width="1">
          <ellipse id="storyPetal" rx="7.4" ry="12" cy="-11"/>
          ${Array.from({length:6},(_,i)=>`<use href="#storyPetal" transform="rotate(${(i+1)*360/7})"/>`).join('')}
        </g>
        <circle r="7.5" fill="#f19f36" stroke="#ffd87b" stroke-width="3"/>
      </g>
    </defs>
    <g class="story-stalk">
      <path fill="none" stroke="#375839" stroke-width="5" stroke-linecap="round" d="M521 315Q525 276 510 239T524 165M520 295Q533 240 570 225M513 249Q489 219 466 219"/>
      <path fill="none" stroke="#adc44e" stroke-width="2" d="M519 308Q523 277 508 239T522 165M522 285Q535 240 570 224"/>
      <g transform="translate(519 281) rotate(30) scale(-1.12 1.2)"><use href="#storyFoliage"/></g>
      <g transform="translate(523 278) rotate(14)"><use href="#storyFoliage"/></g>
      <g transform="translate(540 251) rotate(-43) scale(.76)"><use href="#storyFoliage"/></g>
      <g transform="translate(554 234) rotate(19) scale(.74)"><use href="#storyFoliage"/></g>
      <g transform="translate(489 228) rotate(4) scale(-.73 .8)"><use href="#storyFoliage"/></g>
      <g transform="translate(503 221) rotate(42) scale(-.72 .86)"><use href="#storyFoliage"/></g>
      <g transform="translate(505 214) rotate(-17) scale(.87 .96)"><use href="#storyFoliage"/></g>
      <g transform="translate(514 183) rotate(15) scale(-.74 .7)"><use href="#storyFoliage"/></g>
      <g transform="translate(519 172) rotate(-22) scale(.52 .72)"><use href="#storyFoliage"/></g>
      <g class="story-flowers">
        <use href="#storyBloom" x="524" y="153"/>
        <use href="#storyBloom" transform="translate(572 219) rotate(13) scale(.7)"/>
        <use href="#storyBloom" transform="translate(459 212) scale(.56)"/>
      </g>
    </g>
  </svg>`;

  const scene = morning => `<div class="story-view" aria-hidden="true">
    <img src="./museum/windowsill.svg?v=1${morning?'#morning':''}" width="800" height="500" alt="">
    ${morning ? plant : ''}
    <i></i><i></i><i></i><i></i><i></i>
  </div>`;

  const opening = `<section id="s-story" class="story-spread" aria-labelledby="story-title">
    <div class="wrap">
      <div class="story-page">
        <p class="story-folio">序章<span></span>外婆的阳台</p>
        <h2 id="story-title">那些舍不得扔的念头</h2>
        <p>小时候，外婆总爱攒空的矿泉水瓶。<br>阳台上堆了好多，房间里也有。</p>
        <p>我那时候总想，留着它们干嘛呢？</p>
      </div>
      ${scene(false)}
    </div>
  </section>`;

  const ending = `<section id="s-window" class="story-spread" aria-labelledby="window-title">
    <div class="wrap">
      <div class="story-page">
        <p class="story-folio">尾声<span></span>我的窗台</p>
        <h2 id="window-title">有些念头，<br>留着留着，就长出来了。</h2>
        <form class="story-note" autocomplete="off">
          <label for="my-thought">你有什么舍不得扔掉的念头吗？</label>
          <div class="story-entry">
            <input id="my-thought" maxlength="80" placeholder="写下一个念头" required aria-describedby="note-status">
            <button type="submit">种下</button>
          </div>
        </form>
        <div class="story-keepsake" hidden>
          <p></p>
          <button type="button" data-rewrite>改写</button>
          <button type="button" data-clear-note>清除</button>
        </div>
        <p id="note-status" role="status">只保存在当前浏览器里，可以随时清除。</p>
      </div>
      ${scene(true)}
    </div>
  </section>`;

  function bindWindow(end) {
    const key = 'sc.windowsill.thought';
    const form = end.querySelector('form');
    const field = form.querySelector('input');
    const saved = end.querySelector('.story-keepsake');
    const status = end.querySelector('#note-status');
    const hint = status.textContent;
    let note = '';
    let stored = false;
    try {
      note = localStorage.getItem(key) || '';
      stored = !!note;
    } catch {}
    function display(focus = false) {
      const full = !!note;
      end.classList.toggle('planted', full);
      saved.querySelector('p').textContent = note;
      saved.hidden = !full;
      form.hidden = full;
      field.value = note;
      status.textContent = !full ? hint : stored ? '种好了。下次用这个浏览器来，它还在这里。' : '已种在这次打开的页面里，浏览器未能保存。';
      if (focus) (full ? saved.querySelector('button') : field).focus({preventScroll:true});
    }
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!field.value.trim()) {
        field.value = '';
        field.reportValidity();
        return;
      }
      note = field.value.trim();
      try { localStorage.setItem(key, note); stored = true; }
      catch { stored = false; }
      display(true);
    });
    saved.querySelector('[data-rewrite]').addEventListener('click', () => {
      saved.hidden = true;
      form.hidden = false;
      status.textContent = hint;
      field.focus();
    });
    saved.querySelector('[data-clear-note]').addEventListener('click', () => {
      try { localStorage.removeItem(key); }
      catch { if(stored) { status.textContent = '浏览器暂时无法清除，请稍后重试。'; return; } }
      note = '';
      stored = false;
      display(true);
    });
    field.addEventListener('keydown', event => {
      if(event.key === 'Escape' && note && !event.isComposing) display(true);
    });
    display();
  }

  window.mountStory = main => {
    const book = main.querySelector('.home-wrap');
    book.insertAdjacentHTML('beforebegin', opening);
    book.insertAdjacentHTML('afterend', ending);
    const end = main.querySelector('#s-window');
    const scenes = [end];
    let n = 0;
    for (const section of book.querySelectorAll(':scope > section')) {
      const lines = chapters[section.id.slice(2)];
      if (!lines) continue;
      const [title, text, reveal] = lines;
      const intro = document.createElement('div');
      intro.className = 'story-line';
      intro.innerHTML = `<span class="story-number" aria-hidden="true">${String(++n).padStart(2,'0')}</span>
        <div><p class="story-thought">${title}</p><p>${text}</p>${reveal?`<p class="story-answer">${reveal}</p>`:''}</div>`;
      section.prepend(intro);
      scenes.push(intro);
    }
    bindWindow(end);
    if ('IntersectionObserver' in window) {
      const show = new IntersectionObserver(entries => {
        for(const item of entries) if(item.isIntersecting) {
          item.target.classList.add('story-in');
          show.unobserve(item.target);
        }
      }, {rootMargin:'0px 0px -6%'});
      scenes.forEach(scene=>show.observe(scene));
    } else scenes.forEach(scene=>scene.classList.add('story-in'));
  };
})();
