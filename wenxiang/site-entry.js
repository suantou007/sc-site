// Both activities and the shared table return to the same project.
(() => {
  // Embedded previews use the parent site's navigation.
  if (window.self !== window.top) document.querySelector('#back-to-site').hidden = true;
  const query = new URLSearchParams(location.search);
  const scene = query.get('scene');
  const entry = scene === 'answer' || scene === 'coins';
  if (query.get('from') === 'foyer') {
    const back = document.querySelector('#back-to-site');
    back.href = '../index.html?work=wenxiang';
    back.textContent = '← 作品展环';
  }
  if (entry) document.querySelector('[data-enter-scene="' + scene + '"]').click();

  const world = document.querySelector('#ritual-world');
  function syncScene() {
    const active = world.dataset.scene;
    const name = active === 'result' ? 'coins' : active;
    const url = new URL(location.href);
    if (name === 'threshold') url.searchParams.delete('scene');
    else url.searchParams.set('scene', name);
    document.title = (name === 'answer' ? '答案之书 · ' : name === 'coins' ? '八卦 · 铜钱六爻 · ' : '') + '问象室';
    // A shared link opens the activity, never the question or the generated reading.
    if (location.protocol !== 'file:' && url.href !== location.href) history.replaceState(null, '', url);
  }
  syncScene();
  new MutationObserver(syncScene).observe(world, {attributes:true, attributeFilter:['data-scene']});
})();
