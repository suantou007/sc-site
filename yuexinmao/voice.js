// Each row plots the amplitude of the same two sentences from its own soundtrack.
const waves = [[17, 37, 33, 29, 18, 23, 16, 30, 22, 13, 27, 14, 21, 26, 28, 24, 23, 26, 23, 28, 29, 10, 2, 16, 34, 16, 20, 10, 10, 10, 2, 2, 2, 2, 2, 2, 2, 4, 36, 37, 38, 38, 27, 22, 33, 35, 32, 23, 15, 41, 27, 26, 39, 34, 35, 32, 16, 9, 34, 31, 30, 28, 26, 19, 22, 30, 9, 33, 23, 30, 26, 27, 26, 19, 31, 25, 18, 7, 2, 2], [2, 34, 34, 23, 35, 29, 33, 32, 17, 16, 27, 29, 33, 34, 30, 23, 25, 28, 23, 17, 29, 37, 15, 12, 14, 4, 3, 6, 2, 2, 2, 2, 2, 2, 16, 35, 41, 35, 41, 25, 30, 39, 40, 36, 36, 31, 26, 37, 24, 6, 38, 38, 40, 40, 37, 20, 37, 34, 36, 34, 25, 31, 25, 30, 20, 34, 28, 33, 29, 32, 34, 22, 14, 35, 30, 28, 24, 16, 6, 2]];
const players = [...document.querySelectorAll('video')];
const takes = [...document.querySelectorAll('.takes button')];
const full = document.querySelector('#full');
const statusText = document.querySelector('output');
const names = ['V12', 'V18'];
const duration = ['17.88', '16.16'];
let current = 1, excerpt = false, frame;

function update() {
  const video = players[current];
  const take = takes[current];
  const start = Number(take.dataset.start), stop = Number(take.dataset.stop);
  const progress = Math.max(0, Math.min(1, (video.currentTime - start) / (stop - start)));
  take.style.setProperty('--elapsed', progress * 100 + '%');
  if (excerpt && video.currentTime >= stop) video.pause();
}
function tick() {
  update();
  if (!players[current].paused) frame = requestAnimationFrame(tick);
}
function play(i, short) {
  cancelAnimationFrame(frame);
  players[current].pause();
  current = i;
  excerpt = short;
  players.forEach((v,k) => {v.hidden = k !== i;});
  takes.forEach(t => {
    t.setAttribute('aria-pressed', 'false');
    t.style.removeProperty('--elapsed');
  });
  const video = players[i];
  full.querySelector('span').textContent = '从头播放 ' + names[i] + ' 节选';
  statusText.textContent = names[i] + ' · ' + duration[i] + ' 秒';
  video.currentTime = short ? Number(takes[i].dataset.start) : 0;
  video.play().catch(error => {
    if (current === i && error.name !== 'AbortError') statusText.textContent = '请点视频播放';
  });
}
players.forEach((video,i) => {
  const button = takes[i];
  const bars = waves[i].map((h,k) => '<rect x="' + k * 4 + '" y="' + (21-h/2) + '" width="2.6" height="' + h + '" rx="1.3"/>').join('');
  const wave = '<svg viewBox="0 0 320 42" preserveAspectRatio="none">' + bars + '</svg>';
  const plot = button.querySelector('.wave');
  plot.innerHTML = wave + wave;
  // Silence measured on each original voice track, using the same -36 dB threshold.
  const { start, stop, gapStart, gapEnd } = button.dataset;
  plot.style.setProperty('--gap-left', (gapStart-start)/(stop-start)*100 + '%');
  plot.style.setProperty('--gap-width', (gapEnd-gapStart)/(stop-start)*100 + '%');
  button.onclick = () => {
    if (i === current && excerpt && !video.paused) video.pause();
    else play(i,true);
  };
  video.onplaying = () => {
    if (i !== current) return video.pause();
    button.setAttribute('aria-pressed', String(excerpt));
    cancelAnimationFrame(frame);
    tick();
  };
  video.onpause = () => {
    if (i !== current || !video.paused) return;
    cancelAnimationFrame(frame);
    excerpt = false;
    button.setAttribute('aria-pressed','false');
  };
  video.ontimeupdate = () => {if (i === current) update();};
  video.onseeked = () => {
    if (i === current && video.currentTime < Number(button.dataset.start) - .05) {
      excerpt = false;
      button.setAttribute('aria-pressed','false');
    }
  };
});
full.onclick = () => play(current,false);
document.addEventListener('visibilitychange', () => {if (document.hidden) players[current].pause();});
