(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const key = 'sc.room.v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  let night = saved.night === true, lamp = saved.lamp === true, hints = saved.hints !== false;
  let note = typeof saved.note === 'string' ? saved.note.slice(0,160) : '';
  const candy = {
    book: ['书页里的风', '#d5934b', '翻开桌上的书'],
    mug: ['半杯午后', '#a77e61', '端起咖啡'],
    board: ['黏黏的纸角', '#de8563', '看看便签板'],
    tv: ['雪花信号', '#639687', '打开电视'],
    guitar: ['六根弦', '#be5c38', '摸摸吉他'],
    teddy: ['小熊的口袋', '#df8092', '抱抱小熊'],
    bin: ['纸团里的星星', '#8c83a9', '翻翻纸篓'],
    moon: ['窗沿月光', '#5a89be', '入夜后关掉灯']
  };
  const picked = new Set(Array.isArray(saved.picked) ? saved.picked.filter(s => Object.hasOwn(candy,s)) : []);
  const items = [
    ['switch','拉灯绳',12.2,40.8,5,15],
    ['guitar','吉他',25,33,9,22],
    ['board','便签板',38,25,10,15],
    ['light','落地灯',52.5,20,9,12],
    ['window','窗外',84.3,32.5,15,13],
    ['teddy','小熊',72,43,10,12],
    ['tv','电视',31.2,52,17,15],
    ['bin','纸篓',84.8,63.2,9,12],
    ['book','书',45,72.8,13,9],
    ['mug','咖啡',53.8,67.6,6,8]
  ];
  const pages = [
    ['下午四点半','在这一页，永远是下午四点半。\n阳光落在木地板上，咖啡还剩最后一口。'],
    ['山顶的愿望','去爬了一次山，回来写了一首歌，叫《胖人许愿指北》。\n想知道许了什么愿，可以去开一下电视。'],
    ['游戏的起点','还记得课间拍两下手，再比个手势的游戏吗？后来我和同学把它做成了一款回合制对战游戏。'],
    ['回到小岛','我用自己参与设计的游戏编辑器，把家乡莆田的妈祖文化做成一座小岛。\n愿我们永远平安幸福。']
  ];
  function store() {
    try {
      localStorage.setItem(key,JSON.stringify({night,lamp,hints,note,picked:[...picked]}));
      return true;
    } catch { return false; }
  }
  let toastTimer, spotTimer;
  function toast(t) {
    clearTimeout(toastTimer);
    $('toast').textContent = t;
    $('toast').classList.add('show');
    toastTimer = setTimeout(() => $('toast').classList.remove('show'),3200);
  }
  function sweet(id) {
    return '<svg aria-hidden="true" class="candy '+(picked.has(id)?'found':'')+'" style="--wrapper:'+candy[id][1]+'"><use href="#i-candy"/></svg>';
  }
  function updateRack() {
    $('rack').innerHTML = Object.keys(candy).map(sweet).join('');
    $('count').textContent = picked.size+' / 8';
    $('collection').setAttribute('aria-label','我的糖纸，已收集 '+picked.size+' 张，共 8 张。打开查看提示');
    for (const [id] of items) $('spot-'+id).classList.toggle('seen',picked.has(id));
  }
  function collect(id) {
    const fresh = !picked.has(id);
    picked.add(id);
    updateRack(); store();
    return (fresh ? (picked.size === 8 ? '集齐八张糖纸！最后一张 · ' : '捡到糖纸 · ') : '已收藏 · ')+candy[id][0];
  }
  function display(change = true) {
    document.documentElement.dataset.sky = night ? 'night' : 'day';
    const url = './'+(night?'night':'day')+'-'+(lamp?'on':'off')+'.webp';
    const img = $('illustration');
    if (img.getAttribute('src') !== url) {
      img.classList.remove('entering'); void img.offsetWidth;
      img.src = url; if (change) img.classList.add('entering');
    }
    img.alt = (night?'月光':'阳光')+'照进房间，窗边有熊，桌上摊着书。';
    $('clock').textContent = night ? '22 : 30' : '16 : 30';
    $('period').textContent = night ? '夜晚' : '午后';
    $('sky').querySelector('span').textContent = night ? '白天' : '入夜';
    $('sky').querySelector('use').setAttribute('href',night?'#i-sun':'#i-moon');
    $('lamp').querySelector('span').textContent = lamp ? '关灯' : '开灯';
    $('spot-window').setAttribute('aria-label',night?'切换到白天':'切换到夜晚');
    for(const id of ['switch','light']) $('spot-'+id).setAttribute('aria-label',lamp?'关灯':'开灯');
    $('scene').classList.toggle('hints',hints);
    $('hint').setAttribute('aria-pressed',hints);
    if (change && night && !lamp && !picked.has('moon')) toast(collect('moon'));
    if (change) store();
  }
  function changeSky(){night = !night; display()}
  function changeLight(){lamp = !lamp; display()}
  const dialog = document.querySelector('dialog');
  function open(tag,title,inner,id) {
    $('dialog-tag').textContent = tag;
    $('dialog-title').textContent = title;
    $('body').innerHTML = inner;
    $('reward').innerHTML = '';
    if (id) {
      const reward = collect(id);
      $('reward').innerHTML = sweet(id)+reward;
    }
    if (!dialog.open) dialog.showModal();
    $('dialog-title').focus({preventScroll:true});
    dialog.scrollTop = 0;
  }
  const cards = {
    guitar:['墙上的吉他','练习曲之外','如果把今天写成一首歌，你会用哪个声音开头？\n也许是门口的风铃，也许是朋友发来的那条语音。','写下这个声音'],
    mug:['桌上的咖啡','咖啡又凉了','咖啡变冷，往往说明刚才这十几分钟里，手头的文案或者代码写得非常顺利。\n你最近在忙什么，忙到忘了喝掉手边的饮料？','给自己留张便签'],
    teddy:['窗边的小熊','今天辛苦啦','小熊一直守着这扇窗。\n要是今天有点累，借你抱一会儿。','抱一下'],
    bin:['废纸篓','被揉皱的一页','如果把生活里每一件想记住的小事都做成纪念物，最后是不是就有了一座自己的博物馆？\n这个想法后来有了名字，叫 Earth Online。','记下我的小事']
  };
  function read(page=0) {
    const [title,text]=pages[page];
    open('随手翻翻  /  '+(page+1)+' · '+pages.length,title,'<p>'+text+'</p><div class="pager"><button aria-label="上一页"><svg><use href="#i-back"/></svg></button><button class="next" aria-label="下一页"><svg><use href="#i-back"/></svg></button><a href="../index.html#about">更多关于我 ↗</a></div>', 'book');
    document.querySelectorAll('.pager button').forEach((btn,i) => btn.onclick=()=>read((page+(i?1:-1)+pages.length)%pages.length));
  }
  function edit() {
    open('墙上的便签板','留给下次来的自己','<textarea class="note" aria-label="便签内容" maxlength="160" rows="4" placeholder="今天有什么想记住的事？"></textarea><button class="action" id="save">贴上便签</button><small id="privacy">仅保存在这台设备的浏览器中，最多 160 字。</small>', 'board');
    const input=document.querySelector('.note');
    input.value=note;
    function sync(){ $('save').textContent=input.value.trim()?'贴上便签':note?'取下便签':'贴上便签' }
    input.oninput=sync;sync();
    $('save').onclick=()=>{
      note=input.value.trim();
      const ok=store();dialog.close();
      toast(ok?(note?'已贴在便签板上':'已取下便签'):'浏览器限制存储，本次打开期间有效');
    };
  }
  function visit(id) {
    switch (id) {
      case 'window': return changeSky();
      case 'switch':case 'light': return changeLight();
      case 'book': return read();
      case 'board': return edit();
      case 'tv':
        return open('小电视  /  CH 01','胖人许愿指北','<p>一次爬山，一首讲许愿的歌。\n这是我用 AI 制作的音乐短片。</p><a class="action" href="https://www.bilibili.com/video/BV12tf2BdEne/" target="_blank" rel="noopener noreferrer">去哔哩哔哩观看 ↗</a>',id);
      default: {
        const [tag,title,text,action] = cards[id];
        open(tag,title,'<p>'+text+'</p><button class="action">'+action+'</button>',id);
        document.querySelector('#body button').onclick=id==='teddy'?()=>{dialog.close();toast('小熊也回抱了你一下。')}:edit;
      }
    }
  }
  function album() {
    const rows=Object.entries(candy).map(([id,[name,,hint]])=>{
      const known=picked.has(id);
      return '<button class="wrapper" data-id="'+id+'">'+sweet(id)+(known?name:hint)+'<span>'+(known?'已收藏':'找一找')+' ↗</span></button>';
    });
    open('糖纸收藏  /  '+picked.size+' · 8',picked.size===8?'八种味道，装满口袋。':'藏在房间里的糖纸',rows.join(''));
    document.querySelectorAll('.wrapper').forEach(el=>el.onclick=()=>{
      const id=el.dataset.id;
      dialog.close();
      if(id==='moon'){
        if(picked.has('moon')){night=true;lamp=false;display();toast('窗沿月光 · 只在熄灯的夜里看得见')}
        else toast(night?'关掉落地灯，等一等月光。':'点一下窗户，等夜色降临。');
      } else if (picked.has(id)) return visit(id);
      const spot=$('spot-'+(id==='moon'?(night?'light':'window'):id));
      clearTimeout(spotTimer);
      document.querySelector('.target')?.classList.remove('target');
      spot.classList.add('target');spot.focus();
      spotTimer=setTimeout(()=>spot.classList.remove('target'),2800);
    });
  }
  for (const [id,label,x,y,w,h] of items) {
    const button=document.createElement('button');
    button.className='spot';button.id='spot-'+id;
    button.setAttribute('aria-label',label);
    button.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--h:'+h+'%;--delay:'+(-x/14)+'s';
    button.innerHTML='<i></i><span>'+label+'</span>';
    button.onclick=()=>{button.classList.remove('target');visit(id)};
    $('spots').append(button);
  }
  $('close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
  $('sky').onclick=changeSky;
  $('lamp').onclick=changeLight;
  $('collection').onclick=album;
  $('hint').onclick=()=>{hints=!hints;display(false);store();toast(hints?'亮点标出了可以探索的物件':'提示已隐藏，仍可以点击物件')};
  display(false);updateRack();
  // Start loading alternative scenes only when the first one is visible.
  window.addEventListener('load', () => {
    if (navigator.connection?.saveData) return;
    const warm = () => {
      const current = $('illustration').getAttribute('src');
      for (const name of ['night-off','day-on','night-on','day-off']) {
        const url = './'+name+'.webp';
        if (url === current) continue;
        const image = new Image();
        image.fetchPriority = 'low';
        image.src = url;
      }
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm, {timeout: 2000});
    else setTimeout(warm, 500);
  }, {once:true});
})();
