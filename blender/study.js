(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const fps = 60, total = 181;
  const seek = one('#seek'), play = one('#play'), speed = one('select');
  const cues = all('[data-frame]'), cameras = all('[data-camera]');
  let frame = Number(seek.value), movie = one('#pair'), tick = 0;

  function observe(f) {
    if (f <= 11) return '两边从相同的静止姿势出发。';
    if (f < 55) return '留意头部和前镰，两版开始预备动作的节奏不同。';
    if (f < 93) return '看腹部离地的距离。A 压得更低，B 抬起前镰。';
    if (f < 98) return 'B 已离地，A 的脚尖还贴着地面。';
    if (f < 110) return '两边都在空中。看前镰伸出的方向和脚尖的高度。';
    if (f < 118) return 'B 已经落地，A 还在空中。';
    if (f === 123) return 'B 的右前镰在这一帧转了 38.73°。点上一帧，看看转向是否过急。';
    if (f < 140) return '两边都已落地。切到局部，慢放观察前镰的转向。';
    return '对照起点看收势。B 最终比 A 向前多扑了 0.085 个单位。';
  }
  function display(f) {
    frame = Math.min(total,Math.max(1,f));
    seek.value = frame;
    seek.setAttribute('aria-valuetext','第 '+frame+' 帧');
    one('#frame').textContent = String(frame).padStart(3,'0')+' / '+total;
    one('#observation').textContent = observe(frame);
    for (const cue of cues) cue.setAttribute('aria-pressed',String(Number(cue.dataset.frame)===frame));
  }
  function playback(playing) {
    play.title = playing?'暂停':'播放';
    play.setAttribute('aria-label',play.title);
    cancelAnimationFrame(tick);
    if (playing) tick = requestAnimationFrame(progress);
  }
  function progress() {
    const next = Math.floor(movie.currentTime*fps+1e-5)+1;
    if (next!==frame && !movie.seeking) display(next);
    if (!movie.paused) tick = requestAnimationFrame(progress);
  }
  function pause() {
    movie.pause();
    playback(false);
  }
  function start() {
    if (frame===total) jump(1);
    movie.playbackRate = Number(speed.value);
    movie.play().catch(() => playback(false));
  }
  function jump(f) {
    pause();
    display(f);
    // Seek just inside the frame. A frame boundary can round down in Safari.
    movie.currentTime = (frame-1+.1)/fps;
  }
  for (const v of all('video')) {
    v.onplay = () => { if (movie===v) playback(true) };
    v.onpause = () => { if (movie===v) playback(false) };
    v.onended = () => { if (movie===v) display(total) };
    v.onerror = () => { one('#video-error').hidden=false };
  }
  play.onclick = () => movie.paused?start():pause();
  one('#prev').onclick = () => jump(frame-1);
  one('#next').onclick = () => jump(frame+1);
  seek.oninput = () => jump(Number(seek.value));
  speed.onchange = () => { movie.playbackRate=Number(speed.value) };
  for (const cue of cues) cue.onclick = () => jump(Number(cue.dataset.frame));
  for (const button of cameras) button.onclick = () => {
    const next = document.getElementById(button.dataset.camera);
    if (next===movie) return;
    const running = !movie.paused;
    pause();
    movie.hidden=true;
    movie=next;
    movie.hidden=false;
    for (const option of cameras) option.setAttribute('aria-pressed',String(option===button));
    if (movie.readyState===0) {
      movie.preload='auto';
      movie.load();
    }
    jump(frame);
    if (running) start();
  };
  const wipe=one('.wipe input');
  wipe.oninput=()=>{
    one('.wipe').style.setProperty('--cut',wipe.value+'%');
    wipe.setAttribute('aria-valuetext','Blender 占 '+wipe.value+'%');
  };
  function route() {
    const key=location.hash.slice(1);
    if (key==='source') return;
    const page=['web','export'].includes(key)?key:'motion';
    pause();
    for (const panel of all('[data-page]')) panel.hidden=panel.dataset.page!==page;
    for (const link of all('nav a')) {
      if (link.hash==='#'+page) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('pagehide',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  route();
  jump(frame);
})();
