(() => {
  const back = document.querySelector('#back');
  if (new URLSearchParams(location.search).get('from') === 'foyer') {
    back.href = '../index.html?work=fireworks';
    document.querySelector('.model').href = './play/index.html?from=foyer';
    back.querySelector('span').textContent = '返回项目经历';
  }
  const video = document.querySelector('video');
  const chapters = Array.from(document.querySelectorAll('[data-start]'));
  function selectChapter() {
    const current = chapters.findLast(button => Number(button.dataset.start) <= video.currentTime);
    for (const button of chapters) {
      if (button === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
  }
  const play = () => video.play().catch(() => {
    // Native controls remain available if autoplay is restricted.
    if (video.error) document.querySelector('#fallback').hidden = false;
  });
  for (const button of chapters) {
    button.addEventListener('click', () => {
      video.currentTime = Number(button.dataset.start);
      selectChapter();
      play();
    });
  }
  video.addEventListener('timeupdate', selectChapter);
  video.addEventListener('error', () => document.querySelector('#fallback').hidden = false);
  if (video.error) document.querySelector('#fallback').hidden = false;
  else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
})();
