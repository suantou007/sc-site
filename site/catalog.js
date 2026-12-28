// Shared by index.html and editor.html. Keep item data in content.js.
(() => {
  'use strict';
  const groups = {games:'游戏探索', fun:'趣味实验', self:'自我探索'};
  const types = {
    game: ['游戏', 'Gamepad2'],
    project: ['项目', 'Box'],
    video: ['视频', 'Film'],
    music: ['音乐', 'Music2'],
    doc: ['文章', 'BookOpen'],
    repo: ['开源工具', 'Github'],
  };
  const pages = {
    home: '个人主页',
    docs: '文档与随笔',
    tools: '工具与开源项目',
    scenes: '3D 场景',
    about: '关于我',
    resume: '个人简历',
    all: '全部作品',
    ...groups,
  };

  const cardSections = {games:'游戏与互动', scenes:pages.scenes, fun:'视频与趣味实验', tools:'工具与开源项目'};
  const sceneSource = path => typeof path==='string' &&
    /^\.\/(?:(?:[\w-]+\/)*[\w.-]+(?:\.glb|\.html\?orbit=1)|site\/scenes\/model\.html\?orbit=1#(?:room|shanhai|farm|stringlight))$/.test(path);

  // Dedicated letter and ENTP cards have custom artwork. Articles use compact rows.
  // For a regular work, an optional section overrides the inferred placement.
  function sectionFor(item) {
    if (item.id === 'letter' || item.id === 'manual') return 'self';
    if (item.type === 'doc') return 'docs';
    if (Object.hasOwn(cardSections, item.section)) return item.section;
    if (item.type === 'music' || item.type === 'video') return 'fun';
    if (item.type === 'repo') return 'tools';
    if (item.type === 'game' || item.group === 'games') return 'games';
    return 'fun';
  }

  window.siteCatalog = {groups, types, pages, cardSections, sectionFor, sceneSource};
})();
