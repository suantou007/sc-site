// script.js selects this renderer when WebGL is unavailable or its context is lost.
(() => {
  const mini = window.WenxiangMini = { flat: false, settleFlat: null };
  let tray;
  let pending;
  let timer;

  mini.resetFlatCoins = () => {
    if (!tray) return;
    clearTimeout(timer);
    mini.settleFlat = null;
    if (pending) pending(null);
    pending = null;
    for (const coin of tray.children) {
      coin.className = 'flat-coin';
      coin.removeAttribute('style');
    }
  };

  mini.useFlatCoins = () => {
    if (mini.flat) return;
    mini.flat = true;
    resetThreeCoins();
    hide(coinCanvas);
    hide(coinFallback);

    // The live throw log already announces which side landed for each coin.
    tray = ui('div', { class: 'flat-tray', 'aria-hidden': 'true' });
    const faces = ['yang', 'yin'].map(side => makeCoinFaceTexture(null, side).toDataURL('image/png'));
    for (let i = 0; i < 3; i++) {
      tray.appendChild(ui('div', { class: 'flat-coin' }, faces.map(src => ui('img', { src, alt: '' }))));
    }
    coinCanvas.parentNode.appendChild(tray);
  };

  mini.tossFlatCoins = () => new Promise(resolve => {
    // Draw once. Skipping a throw must keep the same three faces.
    const values = Array.from({ length: 3 }, () => Math.random() < .5);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    pending = resolve;
    const coins = [...tray.children];
    for (const coin of coins) {
      coin.style.setProperty('--from', coin.classList.contains('down') ? '180deg' : '0deg');
      coin.className = 'flat-coin';
      coin.style.animation = '';
      coin.style.transform = '';
    }
    void tray.offsetWidth; // Restart the animation even on consecutive identical throws.
    coins.forEach((coin, i) => coin.classList.add(values[i] ? 'up' : 'down'));

    function settle(skipped) {
      clearTimeout(timer);
      mini.settleFlat = null;
      pending = null;
      if (skipped) {
        coins.forEach((coin, i) => {
          coin.style.animation = 'none';
          coin.style.transform = values[i] ? 'rotateX(0)' : 'rotateX(180deg)';
        });
      }
      resolve(values);
      if (!skipped && !document.hidden) CoinSound.play(audioContext, 1, .4, null, masterVolume);
    }
    mini.settleFlat = () => settle(true);
    timer = setTimeout(() => settle(false), reduced ? 220 : 1020);
  });
})();
