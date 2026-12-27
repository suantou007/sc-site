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
if(new URLSearchParams(location.search).has('preview')&&parent!==window)preview();
else createRoot(root).render(<Visit/>);
