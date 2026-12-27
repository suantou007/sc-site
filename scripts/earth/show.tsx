import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import {GalleryHall, ExhibitionTicket} from './src/gallery/GalleryHall';
import {hanging} from './src/gallery/hanging';
import {createRoom} from './src/gallery/room';
import {galleryStyle} from './src/gallery/presentation';
import type {GalleryPiece} from './src/gallery/presentation';
import type {ExhibitionWall} from './src/life-data';

declare const bundledMedia: Record<string,string>;
// Public sample exhibition from the project's walk-through and label checks.
const title='沿途的光', intro='从一粒薄荷色的拼豆，到驶向海边的一列慢车。';
const walls: ExhibitionWall[]=[
  {size:3,title:'五月的光',layout:1,niche:0},
  {size:2,title:'离开之前',layout:3,niche:0},
  {size:1,title:'驶向海边',layout:0,niche:0},
];
const pieces:GalleryPiece[]=[
  ['beads','薄荷色的夏天','春天种下的花，夏天收在手心里。'],
  ['camera','口袋里的相机','雨刚停，按下第一次快门。'],
  ['beads','离别时的花','那天你别在我书包上的花。'],
  ['cocktail','晚风里的柠檬','八点半的河边，薄荷碰着冰块。'],
  ['camera','车站的快门','晚班车进站前的最后一束光。'],
  ['station','下一站，海边','列车一过，整片海都露了出来。']
].map(([key,title,note])=>key==='station'
  ? {title,note,date:'',kind:'photo',poster:bundledMedia.station}
  : {title,note,date:'',kind:'object',poster:bundledMedia['/assets/life/model-cover-'+key+'.webp'],model:'/assets/life/souvenir-'+key+'.glb'});
const root=document.getElementById('root')!;

function Visit(){
  const [inside,enter]=useState(true);
  const [show,setShow]=useState({title,intro,host:'蒜头',pieces,walls,wallCover:0,...galleryStyle({})});
  if(!inside)return <main className="ticket">
    <ExhibitionTicket {...show} count={pieces.length} onEnter={()=>enter(true)}/>
    <a href="../index.html?work=earth">返回小站</a>
  </main>;
  return <GalleryHall {...show} onClose={()=>enter(false)}
    onStyle={s=>{setShow(previous=>({...previous,...s}));return true}}
    onWalls={(walls,notes,wallCover)=>{
      const edited=show.pieces.map((p,i)=>notes.has(i)?{...p,note:notes.get(i)!}:p);
      setShow(previous=>({...previous,pieces:edited,walls,wallCover}));
      return true;
    }}/>;
}

// The home carousel drives the very same renderer without the visitor controls.
async function preview(){
  const canvas=document.createElement('canvas');
  root.replaceChildren(canvas);
  const controller=new AbortController();
  window.addEventListener('pagehide',()=>controller.abort(),{once:true});
  const tell=(event:string)=>parent.postMessage('earth:'+event,location.origin);
  try {
    const hall=await createRoom(canvas,pieces,{
      title,intro,plan:hanging(walls,pieces),focus:-1,whole:false,...galleryStyle({}),
      resolve:async i=>bundledMedia[pieces[i].model!],onModel:()=>{},
      onPainted:()=>tell('ready')
    },controller.signal);
    const views=[()=>hall.focus(0,true),()=>hall.focus(1,false),()=>hall.focus(0,true),
      ()=>hall.focus(3,true),()=>hall.focus(5,true),()=>hall.home()];
    let timer=0, cursor=0;
    window.addEventListener('message',event=>{
      if(event.source!==parent || event.origin!==location.origin)return;
      if(event.data==='preview:pause'){clearInterval(timer);timer=0;hall.stop()}
      if(event.data==='preview:play'&&!timer&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        timer=window.setInterval(()=>views[cursor++%views.length](),2800);
    });
  }catch{tell('failed')}
}
// A bounded arc facing the first bay. Camera movement shifts the foreground,
// the display cases and the lake by different amounts, even when zoomed in.
async function orbitPreview(){
  const canvas=document.createElement('canvas');
  canvas.style.cssText='touch-action:pan-y pinch-zoom;cursor:grab;outline-offset:-3px';
  canvas.setAttribute('aria-label','沿途的光，左右拖动旋转展厅视角');
  canvas.tabIndex=0;
  root.replaceChildren(canvas);
  const target=location.protocol==='file:'?'*':location.origin;
  const tell=(message:string)=>{if(parent!==window)parent.postMessage('orbit:'+message,target)};
  const controller=new AbortController(),{signal}=controller;
  const clamp=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,value));
  const home={azimuth:34,elevation:1.8,zoom:1};
  const current={...home},goal={...home};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const degrees=Math.PI/180;
  let hall:Awaited<ReturnType<typeof createRoom>>|undefined;
  let spinning=false,direction=-1,pointer=-1,x=0,y=0,hidden=false;
  let ready=false;
  const camera={
    paused:false,
    frame(pose:{x:number;y:number;z:number;yaw:number;pitch:number},dt:number,aspect:number){
      if(spinning&&ready){
        goal.azimuth+=direction*dt*6;
        if(goal.azimuth<=-41||goal.azimuth>=54)direction=goal.azimuth<0?1:-1;
      }
      goal.azimuth=clamp(goal.azimuth,-41,54);
      goal.elevation=clamp(goal.elevation,-10,14);
      goal.zoom=clamp(goal.zoom,.74,1.78);
      const smooth=reduced.matches?1:1-Math.exp(-dt*(pointer<0?13:31));
      let moving=spinning&&ready;
      for(const name of ['azimuth','elevation','zoom'] as const){
        current[name]+=(goal[name]-current[name])*smooth;
        if(Math.abs(goal[name]-current[name])<.0007)current[name]=goal[name];
        else moving=true;
      }
      // Look a little down the corridor from the left, while keeping the
      // camera well in front of the plaster plane (z = -1.425 m).
      const a=current.azimuth*degrees,b=current.elevation*degrees;
      const distance=5.62*Math.cos(b);
      const offset=Math.max(0,Math.sin(a))*clamp(aspect-.65,.08,1.34)*1.8;
      pose.x=-distance*Math.sin(a);
      pose.z=distance*Math.cos(a)-1.425;
      pose.y=1.95+5.62*Math.sin(b);
      pose.yaw=Math.atan2(offset-pose.x,pose.z+1.425);
      pose.pitch=-b;
      return {moving,zoom:current.zoom*clamp(aspect/.92,.63,1)};
    }
  };
  const wake=()=>{if(!camera.paused)hall?.stop()};
  function action(message:string){
    switch(message){
      case 'orbit:spin':spinning=true;break;
      case 'orbit:stop':spinning=false;goal.azimuth=current.azimuth;break;
      case 'orbit:pause':hidden=true;camera.paused=true;return;
      case 'orbit:resume':hidden=false;camera.paused=document.hidden;break;
      case 'orbit:reset':Object.assign(goal,home);direction=-1;break;
      case 'orbit:left':goal.azimuth=clamp(goal.azimuth-25,-41,54);break;
      case 'orbit:right':goal.azimuth=clamp(goal.azimuth+25,-41,54);break;
      case 'orbit:in':goal.zoom=clamp(goal.zoom*1.15,.74,1.78);break;
      case 'orbit:out':goal.zoom=clamp(goal.zoom/1.15,.74,1.78);break;
      default:return;
    }
    wake();
  }
  window.addEventListener('message',event=>{
    if(event.source===parent&&(event.origin===location.origin||
       (location.protocol==='file:'&&event.origin==='null')))action(event.data);
  },{signal});
  document.addEventListener('visibilitychange',()=>{
    camera.paused=hidden||document.hidden;wake();
  },{signal});
  const manual=()=>{spinning=false;goal.azimuth=current.azimuth;tell('manual')};
  canvas.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||pointer!==-1)return;
    manual();pointer=event.pointerId;x=event.clientX;y=event.clientY;
    canvas.setPointerCapture(pointer);canvas.style.cursor='grabbing';
  },{signal});
  canvas.addEventListener('pointermove',event=>{
    if(pointer!==event.pointerId)return;
    goal.azimuth=clamp(goal.azimuth+(event.clientX-x)*110/Math.max(280,canvas.clientWidth),-41,54);
    if(event.pointerType!=='touch')goal.elevation=clamp(goal.elevation+(event.clientY-y)*42/Math.max(220,canvas.clientHeight),-10,14);
    x=event.clientX;y=event.clientY;wake();
  },{signal});
  canvas.addEventListener('lostpointercapture',()=>{
    pointer=-1;canvas.style.cursor='grab';
  },{signal});
  canvas.addEventListener('keydown',event=>{
    const cmd=({ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out',Home:'reset'} as Record<string,string>)[event.key];
    if(!cmd||event.ctrlKey||event.metaKey||event.altKey)return;
    event.preventDefault();manual();action('orbit:'+cmd);
  },{signal});
  const failed=()=>{if(!signal.aborted){tell('failed');controller.abort()}};
  canvas.addEventListener('webglcontextlost',failed,{signal});
  window.addEventListener('pagehide',event=>{if(!event.persisted)controller.abort()},{signal});
  try{
    hall=await createRoom(canvas,pieces,{
      title,intro,plan:hanging(walls,pieces),focus:-1,whole:false,...galleryStyle({}),
      resolve:async i=>bundledMedia[pieces[i].model!],onModel:()=>{},
      orbit:camera,onPainted:()=>{ready=true;tell('ready')}
    },signal);
  }catch{failed()}
}
const params=new URLSearchParams(location.search);
if(params.get('orbit')==='1')orbitPreview();
else if(params.has('preview')&&parent!==window)preview();
else createRoot(root).render(<Visit/>);
