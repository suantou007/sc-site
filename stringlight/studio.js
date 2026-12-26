'use strict';
const $=s=>document.querySelector(s);
const preview=document.documentElement.classList.contains('preview');
const canvas=$('#scene'),video=$('video'),audio=$('audio'),player=$('#player'),style=$('#style');
const wave=preview?null:$('#wave').getContext('2d');
let webgl,render,secs=0,total=24,previous=0,playing=!matchMedia('(prefers-reduced-motion)').matches;
let ctx,gain,analyser,fft,localURL,peaks;
const originalTip=$('#tip').textContent;

function initRenderer(){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
  if(!gl)throw Error('WebGL 2 unavailable');
  const hdr=gl.getExtension('EXT_color_buffer_float')&&gl.getExtension('OES_texture_float_linear');
  const tex=gl.createTexture(),target=gl.TEXTURE_2D,fb=gl.createFramebuffer();
  gl.bindTexture(target,tex);
  gl.texImage2D(target,0,hdr?gl.RGBA16F:gl.RGBA8,canvas.width,canvas.height,0,gl.RGBA,hdr?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);
  gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,target,tex,0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer unavailable');
  function make(source){
    const pass=gl.createProgram();
    function attach(type,src){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(pass,sh);gl.deleteShader(sh);
    }
    attach(gl.VERTEX_SHADER,`#version 300 es
    out vec2 uv;
    void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(uv*2.-1.,0.,1.);}`);
    attach(gl.FRAGMENT_SHADER,source);gl.linkProgram(pass);
    if(!gl.getProgramParameter(pass,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pass));
    const uniforms={};
    return values=>{
      gl.useProgram(pass);
      for(const [name,value] of Object.entries(values)){
        if(!(name in uniforms))uniforms[name]=gl.getUniformLocation(pass,name);
        gl.uniform1f(uniforms[name],value);
      }
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
  }
  const grade=make(programs.grade),passes={};
  const bars=gl.createTexture(),bins=new Uint8Array(128);
  gl.bindTexture(target,bars);
  gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(target,0,gl.R8,bins.length,1,0,gl.RED,gl.UNSIGNED_BYTE,null);
  return (name,params)=>{
    if(!passes[name])passes[name]=make(`#version 300 es
      precision highp float;
      in vec2 uv; out vec4 frag; uniform sampler2D bands;
      uniform float beat,bass,treble,hit,kick,zoom,light;
      ${programs[name]}
      void main(){ frag=vec4(light*${name}((uv-.5)*vec2(1.7777778,1.)/zoom,beat,kick,vec3(.08,.72,1.),vec3(1.,.32,.13)),1.); }`);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.bindTexture(target,bars);
    if(name==='loom'){
      for(let i=0;i<bins.length;i++)bins[i]=localURL&&fft?fft[i]:95+63*Math.sin(.45*i+params.beat*2.1);
      gl.texSubImage2D(target,0,0,0,bins.length,1,gl.RED,gl.UNSIGNED_BYTE,bins);
    }
    passes[name](params);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.bindTexture(target,tex);gl.generateMipmap(target);
    grade({beat:params.beat,cut:2});
    if(preview&&!ready&&gl.getError()!==gl.NO_ERROR)throw Error('Preview rendering failed');
  };
}

function fallback(error){
  console.info(error.message);
  webgl=false;canvas.hidden=true;video.hidden=false;
  if(preview){
    video.onloadeddata=notifyReady;
    video.muted=true;
    video.src='../assets/stringlight.mp4';
    syncPreview();
    return;
  }
  video.src='../assets/stringlight.mp4';video.muted=true;
  $('form').hidden=$('#reset').hidden=$('#open').hidden=true;
  $('h2').textContent='作品实录';$('aside h2').textContent='镜像花阵';
  $('#label').textContent='';$('#source').textContent='无声预览';
  $('#tip').textContent='当前设备无法启用实时渲染，正在播放弦光工作室录制的原始画面。';
  video.onloadedmetadata=()=>{total=video.duration;draw()};
  if(playing)video.play().catch(()=>pause());
}
function clock(t){return [Math.floor(t/60),Math.floor(t%60)].map(v=>String(v).padStart(2,'0')).join(':')}
function draw(){
  const phase=secs*$('#bpm').value/60;
  const beat=style.value==='kaleido'?4+(phase+4)%12:phase%16;
  if(webgl){
    let bass=.37,treble=.4,hit=.36,kick=.7*Math.exp(-(beat%1)*3);
    if(localURL&&analyser){
      analyser.getByteFrequencyData(fft);
      const mean=(a,b)=>fft.slice(a,b).reduce((x,y)=>x+y,0)/((b-a)*255);
      bass=mean(1,8);treble=mean(45,150);hit=mean(8,45);kick=bass*bass*1.7;
    }
    try{render(style.value,{beat,bass,treble,hit,kick,zoom:$('#zoom').value/100,light:$('#light').value/100*(localURL ? .43+bass+treble : 1)})}catch(error){webgl=false;if(localURL)removeTrack();fallback(error)}
  }
  if(preview)return;
  $('#seek').value=1000*secs/total;
  $('#time').textContent=clock(secs)+' / '+clock(total);
  wave.clearRect(0,0,1200,80);
  for(let i=0;i<240;i++){
    const h=peaks?peaks[i]*68+3:5+56*Math.exp(-i%5)+12*Math.abs(Math.sin(i*.53));
    wave.fillStyle=i/240<secs/total?'#64e3c3':'#45627d';
    wave.fillRect(i*5,40-h/2,3,h);
  }
  wave.fillStyle='#fff';wave.fillRect(secs/total*1197,0,3,80);
}
function tick(now){
  if(playing&&!document.hidden&&now-previous>=32){
    secs=localURL?audio.currentTime:!webgl?video.currentTime:(secs+(previous?(now-previous)/1000:0))%total;
    previous=now;draw();
  }
  if(!preview||webgl&&playing&&!document.hidden)frame=requestAnimationFrame(tick);
}
function update(){
  $('#play').textContent=playing?'Ⅱ':'▶';$('#play').setAttribute('aria-label',playing?'暂停':'播放');
  $('#label').textContent=webgl?style.selectedOptions[0].textContent:'';
  canvas.style.filter=$('#color').value;
  document.querySelectorAll('output').forEach((el,i)=>el.textContent=$('#'+el.parentNode.htmlFor).value+(i?'%':' BPM'));
  draw();
}
function pause(){playing=false;audio.pause();video.pause();update()}
function play(){
  previous=0;playing=true;
  if(localURL){ctx.resume();audio.play().catch(pause)}
  if(!webgl)video.play().catch(pause);
  update();
}
function seek(t){
  secs=t;if(localURL)audio.currentTime=t;if(!webgl)video.currentTime=t;
  previous=0;draw();
}
function removeTrack(){
  if(localURL)URL.revokeObjectURL(localURL);
  localURL=null;audio.pause();audio.removeAttribute('src');audio.load();
  peaks=null;secs=0;total=24;previous=0;
  $('#remove').hidden=$('#sound').hidden=true;
  $('#tip').textContent=originalTip;$('#source').textContent='模拟节拍 · 无声';update();
}
async function loadTrack(file){
  if(!file||!webgl)return;
  removeTrack();
  const url=localURL=URL.createObjectURL(file);
  function failed(){
    if(localURL!==url)return;
    removeTrack();$('#tip').textContent='无法读取音频，请尝试 MP3、AAC 或 WAV 文件。';
  }
  try{
    if(!ctx){
      ctx=new AudioContext();gain=ctx.createGain();analyser=ctx.createAnalyser();analyser.fftSize=1024;
      fft=new Uint8Array(analyser.frequencyBinCount);
      ctx.createMediaElementSource(audio).connect(analyser).connect(gain).connect(ctx.destination);
    }
    gain.gain.value=0;ctx.resume();
    $('#sound').textContent='开启声音';
    $('#remove').hidden=$('#sound').hidden=false;
    $('#source').textContent=file.name;
    audio.onerror=failed;
    audio.onloadedmetadata=()=>{if(isFinite(audio.duration)&&audio.duration>0)total=audio.duration};
    audio.src=url;play();
    if(file.size<30000000){
      const decoded=await ctx.decodeAudioData(await file.arrayBuffer());
      if(url!==localURL)return;
      const samples=decoded.getChannelData(0);
      peaks=Array.from({length:240},(_,i)=>{
        let max=0;
        for(let j=Math.floor(i*samples.length/240);j<(i+1)*samples.length/240;j+=13)max=Math.max(max,Math.abs(samples[j]));
        return max;
      });
      draw();
    }
  }catch{if(!audio.src||audio.error)failed()}
}
function bindControls(){
  $('#play').onclick=()=>playing?pause():play();
  $('#start').onclick=()=>seek(0);
  $('#seek').oninput=e=>seek(e.target.value/1000*total);
  $('form').oninput=update;
  $('#reset').onclick=()=>{$('form').reset();update()};
  $('#open').onclick=()=>$('#track').click();
  $('#track').onchange=e=>{loadTrack(e.target.files[0]);e.target.value=''};
  $('#remove').onclick=removeTrack;
  $('#sound').onclick=()=>{
    const on=gain.gain.value<.1;
    gain.gain.value=on?1:0;
    $('#sound').textContent=on?'静音':'开启声音';
  };
  document.ondragover=e=>e.preventDefault();
  document.ondrop=e=>{e.preventDefault();loadTrack(e.dataTransfer.files[0])};
  let sleep;
  function wake(){player.classList.add('awake');clearTimeout(sleep);sleep=setTimeout(()=>player.classList.remove('awake'),2200)}
  player.onpointermove=player.onpointerdown=wake;
  $('#expand').onclick=async()=>{
    if(document.fullscreenElement)return document.exitFullscreen();
    if(player.classList.contains('full'))return player.classList.remove('full');
    try{await player.requestFullscreen()}catch{player.classList.add('full')}
    wake();
  };
  document.onkeydown=e=>{
    if(e.key==='Escape')player.classList.remove('full');
    if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('#play').click()}
  };
  document.onvisibilitychange=()=>{previous=0};
}

let frame,ready=false;
function notifyReady(){
  if(ready)return;
  ready=true;
  if(parent!==window&&location.origin!=='null')parent.postMessage('stringlight:ready',location.origin);
}
function syncPreview(){
  cancelAnimationFrame(frame);
  previous=0;
  if(!playing||document.hidden){video.pause();return}
  if(webgl)frame=requestAnimationFrame(tick);
  else video.play().catch(()=>{ /* The poster remains visible under autoplay restrictions. */ });
}
function initPreview(){
  addEventListener('message',event=>{
    if(event.source!==parent||event.origin!==location.origin)return;
    if(event.data!=='preview:play'&&event.data!=='preview:pause')return;
    playing=event.data==='preview:play';
    syncPreview();
  });
  document.addEventListener('visibilitychange',syncPreview);
  canvas.addEventListener('webglcontextlost',()=>{
    if(webgl)fallback(Error('WebGL context lost'));
  });
  try{
    render=initRenderer();
    webgl=true;
    draw();
    if(webgl){notifyReady();syncPreview()}
  }catch(error){fallback(error)}
}
if(preview)initPreview();
else{
  bindControls();
  try{render=initRenderer();webgl=true;update()}catch(e){fallback(e);update()}
  frame=requestAnimationFrame(tick);
}
