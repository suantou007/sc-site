/* Offline container UI: one accessible modal and recoverable rendering failures. */
const SpaceUI = (() => {
  let previousFocus = null;
  let closeAction = null;
  const screen = document.querySelector('#space-screen');
  const card = screen.querySelector('.modal-card');
  const world = document.querySelector('#ritual-world');
  const clear = node => { while (node.firstChild) node.removeChild(node.firstChild); };

  function hide() {
    screen.classList.remove('active');
    screen.setAttribute('aria-hidden', 'true');
    world.removeAttribute('aria-hidden');
    if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    closeAction = null;
  }
  function show({ title, message, content = [], actions = [], dismiss = true }) {
    if (!screen.classList.contains('active')) previousFocus = document.activeElement;
    document.querySelector('#space-screen-title').textContent = title;
    document.querySelector('#space-screen-message').textContent = message;
    const body = document.querySelector('#space-screen-content');
    const buttons = document.querySelector('#space-screen-actions');
    clear(body); clear(buttons);
    content.forEach(node => body.appendChild(node));
    actions.forEach(action => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = action.label;
      button.addEventListener('click', action.run);
      buttons.appendChild(button);
    });
    closeAction = dismiss ? hide : null;
    screen.classList.add('active');
    screen.setAttribute('aria-hidden', 'false');
    card.scrollTop = 0;
    card.focus({ preventScroll: true });
    world.setAttribute('aria-hidden', 'true');
  }
  screen.addEventListener('keydown', event => {
    if (event.key === 'Escape' && closeAction) { event.preventDefault(); closeAction(); }
    if (event.key !== 'Tab') return;
    const nodes = [...card.querySelectorAll('button, [href], input, select, [tabindex="0"]')].filter(node => !node.disabled);
    if (!nodes.length) { event.preventDefault(); return; }
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === card)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === card)) { event.preventDefault(); first.focus(); }
  });

  function stopActivity() {
    try {
      isCasting = false;
      resetThreeCoins();
      stopAnswerTimers(); stopWhiteNoise(0.05); stopPageTurnSound();
      throwCoins.disabled = false; resetCast.disabled = false;
    } catch (_) { /* Initialisation may not have completed. */ }
  }
  function returnToBook() {
    hide();
    document.querySelector('[data-enter-scene="answer"]').click();
  }
  function graphicsFailure() {
    stopActivity();
    show({ title: '立体画面暂时休息了', message: '已保留本轮落定的记录。可以恢复画面继续这一投，也可以先翻一页书。', dismiss: false,
      actions: [{ label: '恢复画面', run: () => {
        const canvas = document.querySelector('#coin-canvas');
        const gl = coinRenderer && coinRenderer.getContext();
        if (gl && gl.isContextLost()) {
          const extension = gl.getExtension('WEBGL_lose_context');
          if (extension) { try { extension.restoreContext(); } catch (_) { /* OS may restore later. */ } }
          document.querySelector('#space-screen-message').textContent = '正在等待图形恢复。也可以先体验翻书。';
          return;
        }
        recoverThreeCoins();
        if (threeCoinsReady) { canvas.classList.remove('is-hidden'); hide(); }
        else document.querySelector('#space-screen-message').textContent = '当前环境暂未提供立体画面，请先体验翻书。';
      } }, { label: '先体验翻书', run: returnToBook }] });
  }

  window.addEventListener('error', event => {
    // A blocked or missing asset also gets a recovery surface instead of a blank view.
    if (event.target && event.target.tagName === 'IMG') return;
    stopActivity();
    show({ title: '这次加载遇到一点问题', message: '可以返回案台重新开始；若仍有问题，请退出作品后重新进入。', dismiss: false,
      actions: [{ label: '返回案台', run: () => {
        try { resetCasting(); resetAnswer.click(); setScene('threshold'); hide(); }
        catch (_) { document.querySelector('#space-screen-message').textContent = '资源尚未加载完整，请退出作品后重新进入。'; }
      } }] });
  }, true);
  document.addEventListener('visibilitychange', () => {
    try {
      if (document.hidden) {
        if (audioContext && audioContext.state === 'running') audioContext.suspend().catch(() => {});
        if (answerTimer) resetAnswer.click();
      } else if (audioContext && audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    } catch (_) { /* Audio may be unavailable. */ }
  });
  return { show, hide, graphicsFailure };
})();
