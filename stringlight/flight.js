// The four excerpts are already rendered. Retime each one around its own visual cue.
(() => {
  const $=id=>document.getElementById(id);
  const v=document.querySelector('video');
  const shots=Array.from(document.querySelectorAll('.shots button'));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const cues=[770,450,3560,2820];
  const effects=['粉色从伞街中心炸开。','一团橙红点亮海面和摩天轮。','镜头冲向塔尖，烟花在楼顶绽开。','镜头加速，掠过星海中的鲸群。'];
  const shifts=cues.map(()=>0);
  let current=0,loop=false,frame;
  if(new URLSearchParams(location.search).get('from')==='foyer'){
    $('back').href='../index.html?work=stringlight';
    $('back').textContent='← 返回展环';
    for(const a of document.querySelectorAll('a[href="./live.html"]'))a.search='?from=foyer';
  }
  // The ends of each 4-second shot stay fixed. Only the time of the impact moves.
  function map(t,from,to){
    return t<=from ? t*to/from : to+(t-from)*(4000-to)/(4000-from);
  }
  function mark(i){
    current=i;
    shots.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $('offset').value=shifts[i];
    $('effect').textContent=effects[i];
    $('ref').style.left=cues[i]/40+'%';
    $('cue').style.left=(cues[i]+shifts[i])/40+'%';
    const ms=(shifts[i]>0?'+':'')+shifts[i]+' ms';
    document.querySelector('output').textContent=ms;
    $('offset').setAttribute('aria-valuetext',ms);
    $('minus').disabled=shifts[i]<=-300;
    $('plus').disabled=shifts[i]>=300;
  }
  function sync(){
    const raw=v.currentTime*1000;
    const i=Math.min(3,Math.floor(raw/4000));
    if(loop&&i!==current){v.currentTime=current*4;return}
    if(current!==i)mark(i);
    const hit=cues[i],target=hit+shifts[i],pos=raw-i*4000;
    const rate=pos<hit?hit/target:(4000-hit)/(4000-target);
    if(Math.abs(v.playbackRate-rate)>.0001)v.playbackRate=rate;
    const elapsed=map(pos,hit,target);
    $('cursor').style.left=elapsed/40+'%';
    $('seek').value=elapsed;
    $('clock').textContent='00:'+String(Math.floor(i*4+elapsed/1000)).padStart(2,'0')+' / 00:16';
  }
  function paint(){
    cancelAnimationFrame(frame);
    sync();
    if(!v.paused&&!document.hidden)frame=requestAnimationFrame(paint);
  }
  function play(){v.play().catch(()=>state())}
  function state(){
    $('toggle').setAttribute('aria-label',v.paused?'播放影片':'暂停影片');
    $('toggle').querySelector('path').setAttribute('d',v.paused?'M5 3l12 7-12 7Z':'M4 3h4v14H4zM12 3h4v14h-4z');
    paint();
  }
  function jump(ms){
    const hit=cues[current];
    v.currentTime=current*4+map(Math.min(3965,ms),hit+shifts[current],hit)/1000;
    paint();
  }
  function replay(i){
    mark(i);
    jump(0);
    play();
  }
  function adjust(ms){
    const view=Number($('seek').value);
    shifts[current]=Math.min(300,Math.max(-300,ms));
    mark(current);
    jump(view);
  }
  shots.forEach((button,i)=>button.onclick=()=>replay(i));
  $('seek').oninput=e=>{v.pause();jump(Number(e.target.value))};
  $('offset').oninput=e=>adjust(Number(e.target.value));
  $('minus').onclick=()=>adjust(shifts[current]-10);
  $('plus').onclick=()=>adjust(shifts[current]+10);
  $('reset').onclick=()=>adjust(0);
  $('loop').onclick=()=>{
    loop=!loop;
    $('loop').setAttribute('aria-pressed',String(loop));
    if(loop)replay(current);
  };
  $('replay').onclick=()=>replay(current);
  $('toggle').onclick=v.onclick=()=>v.paused?play():v.pause();
  $('expand').onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(v.parentElement.requestFullscreen)await v.parentElement.requestFullscreen();
      else v.webkitEnterFullscreen();
    }catch{v.controls=true}
  };
  v.onpause=v.onplay=state;
  v.onseeked=paint;
  v.onended=()=>replay(loop?current:0);
  v.onerror=()=>{$('effect').textContent='视频加载失败，请刷新后重试。'};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();else paint()});
  motion.addEventListener('change',()=>{if(motion.matches)v.pause()});
  mark(0);
  state();
  if(!motion.matches)play();
})();
