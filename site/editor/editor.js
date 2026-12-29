(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  if (!['localhost','127.0.0.1','[::1]'].includes(location.hostname) && location.protocol !== 'file:') {
    $('loading').textContent = '这是本地编辑器。请在电脑上打开站点文件夹中的 editor.html。';
    return;
  }
  const script = document.createElement('script');
  script.src = './content.js?edit=' + Date.now();
  const missing = () => { $('loading').textContent = '未能读取内容。请确认编辑器和完整的 content.js 位于同一目录。'; };
  script.onerror = missing;
  script.onload = () => Array.isArray(window.entries) ? init(window.entries) : missing();
  document.head.append(script);

  function init(entries) {
    const rows = JSON.parse(JSON.stringify(entries));
    const {groups, types, pages, cardSections, sectionFor} = window.siteCatalog;
    const reserved = new Set([...Object.keys(pages), 'search']);
    for (const [value,label] of Object.entries(cardSections)) {
      $('section').add(new Option(label, value));
    }
    const props = ['title','summary','detail','section','group','type','url','video','featured','cover','body','action','source','id','scene','sceneCover','sceneTitle','sceneNote'];
    const auto = new WeakSet();
    const orig = new Map(rows.map(r=>[r,r.id]));
    const short = value => JSON.stringify(value);
    const nice = value => JSON.stringify(value,null,2);
    const form = $('fields');
    let selected = rows[0], baseline = short(rows), fileHandle, lastRead, dirty = false, busy = false;
    let lastImage = '', exporting = '', timer;
    $('workspace').hidden = $('actions').hidden = false;
    $('loading').hidden = true;
    function notice(msg, warning=false) {
      clearTimeout(timer);
      $('notice').hidden = false;
      $('notice').classList.toggle('warn',warning);
      $('notice').textContent = msg;
      timer = setTimeout(() => $('notice').hidden = true, warning ? 9000 : 5000);
    }
    function sync() {
      dirty = short(rows) !== baseline;
      $('state').textContent = busy ? '处理中…' : !dirty ? '已同步' : exporting === short(rows) ? '已导出，待替换' : '未保存';
      $('state').classList.toggle('dirty',dirty);
      $('save').disabled = $('download').disabled = busy || !dirty && !!fileHandle;
    }
    function lock(flag) {
      busy=flag;
      $('workspace').inert=flag;
      sync();
    }
    function list() {
      const q=$('filter').value.trim().toLowerCase();
      $('items').replaceChildren();
      $('count').textContent = rows.length;
      const frag=document.createDocumentFragment();
      rows.forEach(row => {
        const info=groups[row.group]+' · '+types[row.type][0]+(row.scene?' · 3D 场景':'');
        if(q && !(row.title+' '+info).toLowerCase().includes(q)) return;
        const btn=document.createElement('button');
        btn.type='button';
        btn.setAttribute('aria-current',String(selected===row));
        const name=document.createElement('b'),desc=document.createElement('small');
        name.textContent=row.title||'新内容';desc.textContent=(row.ring ? '展环 '+String(row.ring).padStart(2,'0')+' · ' : '')+info;
        btn.append(name,desc);
        if(row.featured){
          const star=document.createElement('em');star.textContent='★';star.setAttribute('aria-label','首页精选');btn.append(star);
        }
        btn.onclick=()=>pick(row,true);
        frag.append(btn);
      });
      if(!frag.childNodes.length) frag.textContent=q?'没有找到匹配内容':'还没有内容';
      $('items').append(frag);
    }
    $('filter').oninput=list;
    function inlineImage(v) {
      return /^data:image\/(png|jpeg|webp|avif);base64,/i.test(v);
    }
    function safe(value,cover=false) {
      if(!value) return true;
      if(cover&&inlineImage(value)) return true;
      if(/[\x00-\x1f\\]/.test(value) || value.startsWith('//') || /^\.\.(\/|$)/.test(value)) return false;
      try {
        if(/^[a-z][a-z\d+.\-]*:/i.test(value)) {
          return /^https?:\/\//i.test(value) && ['https:','http:'].includes(new URL(value).protocol);
        }
        const u=new URL(value,location.href);
        return u.origin===location.origin && u.protocol===location.protocol &&
          (location.protocol!=='file:' || u.href.startsWith(new URL('./',location.href).href));
      } catch { return false; }
    }
    function preview(force=false) {
      $('kicker').textContent=groups[selected.group]+' / '+types[selected.type][0];
      $('cardTitle').textContent=selected.title||'新内容';
      $('cardSummary').textContent=selected.summary||'';
      const hasDetail = Object.hasOwn(cardSections, sectionFor(selected));
      $('sectionField').hidden=!hasDetail;
      const autoSection = sectionFor({...selected, section:undefined});
      $('section').options[0].textContent=hasDetail ? '自动归类 · '+cardSections[autoSection] : '自动归类';
      $('detailField').hidden=!hasDetail;
      $('cardDetail').textContent=hasDetail ? selected.detail || '' : '';
      const src=selected.cover||'';
      const inline=inlineImage(src);
      $('clearCover').disabled=!src;
      $('pickText').textContent=inline?'更换图片 · '+Math.round(src.length*.75/1024)+' KB':'＋ 选择本地图片';
      if(src===lastImage&&!force)return;
      lastImage=src;
      const remote=/^https?:\/\//i.test(src);
      const art=$('art');
      $('remote').hidden=!remote||force;
      $('previewInfo').textContent='';
      art.hidden=true;art.removeAttribute('src');
      if(!src||!safe(src,true))return;
      if(remote&&!force){
        $('previewInfo').textContent='点「加载外部封面」后，浏览器会访问该图片地址。';
        return;
      }
      art.onerror=()=>{art.hidden=true;$('previewInfo').textContent='无法显示封面，请检查图片路径。'};
      art.onload=()=>{art.hidden=false;};
      art.src=src;
    }
    function pick(row,mobile=false) {
      selected=row;
      form.hidden=!row;
      $('empty').hidden=!!row;
      document.querySelector('.right').hidden=!row;
      list();sync();
      if(!row)return;
      $('editing').textContent=orig.has(row)?'编辑内容':'新增内容';
      const pos=rows.indexOf(row);
      $('up').disabled=pos===0;$('down').disabled=pos===rows.length-1;
      $('extra').open=false;
      for(const field of props){
        if(field==='featured') $(field).checked=!!row[field];
        else $(field).value=field==='cover'&&inlineImage(row[field])?'':row[field]||'';
      }
      ringOptions();
      if(mobile) $('panel').scrollIntoView({block:'nearest'});
      preview();
    }
    function ringOptions(){
      const field = $('ring');
      field.replaceChildren(new Option('仅在下方栏目展示', ''));
      const slots=Math.max(12,rows.filter(row=>row.ring).length+1,...rows.map(row=>row.ring||0));
      for(let n=1;n<=slots;n++){
        const other=rows.find(r=>r.ring===n);
        field.add(new Option(String(n).padStart(2,'0')+'　'+(other ? other.title || '新作品' : '空位'), n));
      }
      field.value=selected.ring||'';
    }
    $('ring').onchange=()=>{
      const slot=Number($('ring').value);
      const other=rows.find(r=>r.ring===slot);
      if(other){
        if(selected.ring)other.ring=selected.ring;
        else delete other.ring;
      }
      if(slot)selected.ring=slot;
      else delete selected.ring;
      ringOptions();list();sync();
    };
    function detect(v) {
      try{
        const url=new URL(v);
        if(/(^|\.)(feishu\.cn|larksuite\.com|feishu\.com)$/i.test(url.hostname))return 'doc';
        if(/(^|\.)github\.com$/i.test(url.hostname))return 'repo';
        if(/(^|\.)(bilibili\.com|b23\.tv|youtube\.com|youtu\.be)$/i.test(url.hostname))return 'video';
      }catch{}
    }
    function set(field,value){
      if(field==='type')auto.delete(selected);
      if(['section','scene','sceneCover','sceneTitle','sceneNote'].includes(field) && !value) delete selected[field];
      else selected[field]=value;
      if(field==='title' && selected.ring)ringOptions();
      if(field==='url'&&auto.has(selected)){
        const type=detect(value);
        if(type){
          selected.type=type;$('type').value=type;
          if(type==='repo'&&!selected.title){
            const name=new URL(value).pathname.split('/')[2];
            if(name) selected.title=$('title').value=name;
          }
        }
      }
      if(field==='featured'||field==='group'||field==='type'||field==='title'||field==='url'||field==='scene')list();
      preview();sync();
    }
    for(const field of props){
      $(field).oninput=ev=>{
        const t=ev.target;
        set(field,field==='featured'?t.checked:['url','id','source','cover','video','scene','sceneCover'].includes(field)?t.value.trim():t.value);
      };
    }
    form.onsubmit=e=>e.preventDefault();
    $('create').onclick=()=>{
      let id;
      do{id='entry-'+Math.random().toString(36).slice(2,10)}while(rows.some(e=>e.id===id));
      const row={id,title:'',summary:'',group:selected?.group||'games',type:'project',featured:false};
      rows.unshift(row);auto.add(row);
      $('filter').value='';
      pick(row,true);$('url').focus();
    };
    function reorder(step){
      const i=rows.indexOf(selected);
      if(i+step>=rows.length||i+step<0)return;
      rows.splice(i,1);rows.splice(i+step,0,selected);
      $('filter').value='';
      pick(selected);
      $('items').querySelector('[aria-current=true]').scrollIntoView({block:'nearest'});
    }
    $('up').onclick=()=>reorder(-1);
    $('down').onclick=()=>reorder(1);
    $('remove').onclick=()=>{
      if(!confirm('从列表移除「'+(selected.title||'新内容')+'」？保存到站点后生效。'))return;
      const i=rows.indexOf(selected);rows.splice(i,1);
      for(const row of rows) if(row.related===selected.id) delete row.related;
      $('filter').value='';
      pick(rows[Math.min(i,rows.length-1)]);
    };
    $('remote').onclick=()=>preview(true);
    $('clearCover').onclick=()=>{$('cover').value='';set('cover','');};
    $('file').onchange=async e=>{
      const file=e.target.files[0];
      if(!file)return;
      e.target.value='';
      if(file.size>24*1024*1024||!['image/png','image/jpeg','image/webp','image/avif'].includes(file.type)){
        notice('请选择不超过 24 MB 的 PNG、JPG、WebP 或 AVIF 图片。',true);return;
      }
      lock(true);
      try{
        const img=await createImageBitmap(file);
        const factor=Math.min(1,1280/img.width,1024/img.height);
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(img.width*factor));canvas.height=Math.max(1,Math.round(img.height*factor));
        const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';
        ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();
        $('cover').value='';
        set('cover',canvas.toDataURL('image/webp',.85));
        notice('封面已在本机压缩。');
      }catch{notice('图片读取失败，请换一张。',true);}
      finally{lock(false);}
    };
    function problem(row,field,text){
      $('filter').value='';
      pick(row);
      if($('extra').contains($(field)))$('extra').open=true;
      $(field).focus();$(field).scrollIntoView({block:'center'});
      notice(text,true);
      return false;
    }
    function validate(){
      const ids=new Set();
      for(const row of rows){
        if(!row.title?.trim()) return problem(row,'title','请为新内容填写标题。');
        if(!/^[a-z0-9][a-z0-9_-]*$/i.test(row.id)||reserved.has(row.id.toLowerCase())||ids.has(row.id)){
          return problem(row,'id','请使用唯一的英文或数字标识，避免与站点栏目重名。');
        }
        ids.add(row.id);
        if(row.ring&&!row.url&&!row.source&&!row.video&&!row.body&&!row.scene)return problem(row,'url','展环作品需要原作链接、视频、正文或场景。');
        if(row.ring&&!row.poster&&!row.cover&&!row.frames?.length&&!row.video)return problem(row,'cover','请给展环上的作品选择一张封面或填写预览视频。');
        if((row.scene||row.section==='scenes')&&!window.siteCatalog.sceneSource(row.scene))return problem(row,'scene','请使用站内 GLB 或支持 ?orbit=1 的网页路径。');
        if(row.scene&&!row.sceneCover&&!row.cover)return problem(row,'sceneCover','请为 3D 场景选择封面或填写场景预览图。');
        if(row.sceneCover&&!safe(row.sceneCover,true))return problem(row,'sceneCover','请使用有效的图片路径。');
        if(!row.url&&!row.body?.trim()&&!row.source&&!row.video&&!row.scene)return problem(row,'url','请填写作品链接、源码链接或正文，方便访客打开。');
        if(row.video&&!/\.(mp4|webm)([?#].*)?$/i.test(row.video))return problem(row,'video','请填写 MP4 或 WebM 视频直链，作品页链接可写入第一栏。');
        for(const field of ['url','cover','source','video']){
          if(!safe(row[field],field==='cover'))return problem(row,field,'请使用 http、https 或站点内相对路径。');
        }
      }
      return true;
    }
    const asScript=()=>'window.entries = '+nice(rows)+';\n';
    $('download').onclick=()=>{
      if(!validate())return;
      const file=new Blob([asScript()],{type:'text/javascript;charset=utf-8'});
      const target=document.createElement('a');
      target.href=URL.createObjectURL(file);target.download='content.js';
      target.click();setTimeout(()=>URL.revokeObjectURL(target.href),45000);
      exporting=short(rows);sync();
      notice('请将下载文件改名为 content.js，替换站点中的同名文件。',true);
    };
    // Compare the JSON data, never execute the file chosen from disk.
    function matchFile(raw){
      if(lastRead!==undefined&&lastRead!==raw)return null;
      const parts=raw.match(/^(\s*window\.entries\s*=\s*)(\[[\s\S]*\])(\s*;?\s*)$/);
      if(!parts)return null;
      try{return short(JSON.parse(parts[2]))===baseline?parts:null;}catch{return null;}
    }
    if(!window.showDirectoryPicker){
      $('save').hidden=true;$('guide').open=true;
    }
    async function persist(){
      if(!validate())return;
      if(!dirty){notice('所有内容都已同步。');return;}
      lock(true);
      let writer;
      try{
        if(!fileHandle){
          const dir=await window.showDirectoryPicker({mode:'readwrite'});
          await dir.getFileHandle('editor.html');
          const candidate=await dir.getFileHandle('content.js');
          if(!matchFile(await (await candidate.getFile()).text())){
            notice('此文件夹的内容与打开时不同，已停止保存。请确认目录，或先导出保留改动。',true);return;
          }
          fileHandle=candidate;
        }
        writer=await fileHandle.createWritable({mode:'exclusive'});
        const original=await (await fileHandle.getFile()).text();
        const parts=matchFile(original);
        if(!parts)throw Error('stale');
        const next=parts[1]+nice(rows)+parts[3];
        await writer.write(next);
        if(original!==await (await fileHandle.getFile()).text()) throw Error('stale');
        await writer.close();writer=null;
        if(next!==await (await fileHandle.getFile()).text())throw Error('changed');
        lastRead=next;baseline=short(rows);
        rows.forEach(r=>orig.set(r,r.id));
        $('editing').textContent='编辑内容';
        notice('已保存到本地站点。刷新主页即可查看。');
      }catch(err){
        if(writer)await writer.abort().catch(()=>{});
        if(err.name==='AbortError')return;
        if(err.message==='stale'||err.message==='changed'){
          notice('磁盘上的文件已变动。请先导出备份，再重新打开编辑器检查内容。',true);
        }else{
          if(!lastRead)fileHandle=null;
          notice('未能保存。请选择放有 editor.html 和 content.js 的文件夹并允许写入，也可使用「导出文件」。',true);
        }
      }finally{lock(false);}
    }
    $('save').onclick=persist;
    window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue='';}});
    document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
      e.preventDefault();if(!busy)($('save').hidden?$('download'):$('save')).click();
    }});
    pick(selected);
  }
})();
