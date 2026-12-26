// Keep the local GLBs separate so only the selected exhibit is loaded.
const collection = [
  {key:"camera", title:"借来的相机", en:"A borrowed camera", label:"镜头里那一点高光，是一颗小小的球。转到侧面，就能看清它的位置。"},
  {key:"beads", title:"像素花", en:"Pixel flower", label:"六块圆角拼豆围成一朵花。换个角度，花瓣从平面的色块变成了立体的小方糖。"},
  {key:"cocktail", title:"阵雨过后", en:"After the shower", label:"从杯口俯看，柠檬片、吸管和冰块叠在一起，像一幅薄荷色的静物画。"}
];
const $ = id => document.getElementById(id);
const stage = $("stage"), preview = $("preview");
let index = 0;
let viewer;
const cards = collection.map((item,i) => {
  const button = document.createElement("button");
  button.type = "button";
  const img = document.createElement("img");
  img.src = item.key+".webp"; img.alt = "";
  button.append(img, item.title);
  button.onclick = () => select(i);
  $("shelf").append(button);
  return button;
});
window.glassCase = {};
const models = new Map();
function loadModel(key) {
  if (!models.has(key)) models.set(key, new Promise((resolve,reject) => {
    const script = document.createElement("script");
    script.src = key+".js";
    script.onload = () => {
      const raw=atob(window.glassCase[key]);
      const binary=new Uint8Array(raw.length);
      for(let j=0;j<raw.length;j++)binary[j]=raw.charCodeAt(j);
      new MuseumKit.GLTFLoader().parse(binary.buffer,"",data=>resolve(data.scene),reject);
    };
    script.onerror = reject;
    document.body.append(script);
  }));
  return models.get(key);
}
const isTouch = matchMedia("(pointer:coarse)").matches;
function fallback() {
  preview.hidden = false;
  $("buttons").hidden = true;
  $("hint").textContent = "静态预览 · 可切换藏品";
  if (stage.querySelector("canvas")) stage.querySelector("canvas").hidden = true;
  stage.removeAttribute("tabindex");
  stage.setAttribute("aria-label","展品封面");
  stage.style.touchAction = "auto";
}
async function select(target) {
  index = ((target % collection.length) + collection.length) % collection.length;
  const entry = collection[index];
  $("title").textContent = entry.title;
  $("original").textContent = entry.en;
  $("label").textContent = entry.label;
  $("edition").textContent = "藏品 "+String(index+1).padStart(2,"0")+" / "+String(collection.length).padStart(2,"0");
  preview.src = entry.key+".webp"; preview.alt = entry.title;
  cards.forEach((card,j)=>card.setAttribute("aria-pressed",String(j===index)));
  if(!viewer) return fallback();
  if(!models.has(entry.key)){
    preview.hidden=false;
    stage.querySelector("canvas").style.visibility="hidden";
    $("hint").textContent="正在布展…";
  }
  try {
    const model = await loadModel(entry.key);
    if(collection[index]!==entry) return;
    viewer.show(model);
    stage.querySelector("canvas").style.visibility="";
    preview.hidden=true;
    $("buttons").hidden=false;
    $("hint").textContent=isTouch?"拖动旋转 · 双指缩放":"拖动旋转 · 滚轮缩放";
  } catch(e) { if(collection[index]===entry) fallback(); }
}
$("prev").onclick = ()=>select(index-1);
$("next").onclick = ()=>select(index+1);
function makeViewer() {
  const T=MuseumKit;
  const canvas=document.createElement("canvas");
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if (!gl) return null;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  stage.append(canvas);
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(28,1,.05,35);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.90;
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new T.RoomEnvironment();
  scene.environment=pmrem.fromScene(room,.025).texture;
  scene.environmentIntensity=.61;
  room.dispose();pmrem.dispose();
  scene.add(new T.HemisphereLight(0xbadfff,0x7b808a,1.2));
  const key=new T.DirectionalLight(0xffead5,2.5);
  key.position.set(-2,6,3);
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  key.shadow.bias=-.00025; key.shadow.normalBias=.009; key.shadow.radius=4;
  Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:1,far:12});
  key.shadow.camera.updateProjectionMatrix();
  scene.add(key);
  const rim=new T.DirectionalLight(0x99ffe9,2.1);
  rim.position.set(3,3,-4);scene.add(rim);
  const pivot=new T.Group();scene.add(pivot);
  const plane=new T.Mesh(new T.CircleGeometry(1.8,128), new T.ShadowMaterial({opacity:.17,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;
  plane.receiveShadow=true; scene.add(plane);
  function contact() {
    const tex=document.createElement("canvas");tex.width=tex.height=256;
    const draw=tex.getContext("2d");
    const grad=draw.createRadialGradient(128,128,0,128,128,128);
    for(const [p,c] of [[0,.95],[.5,.78],[.62,.42],[.75,.2],[1,0]])grad.addColorStop(p,'rgba(0,4,16,'+c+')');
    draw.fillStyle=grad;draw.fillRect(0,0,256,256);
    const m=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false}));
    m.rotation.x=-Math.PI/2; m.position.y=-.001;
    return m;
  }
  const shadow=contact();scene.add(shadow);
  let y=-.09, pitch=.32, speed=0, zoom=1, target=1, moving=false;
  let base=.65, radius=1, count=0, spinning=false;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function spin(on) {
    spinning=on;
    $("spin").setAttribute("aria-pressed",String(on));
    redraw();
  }
  function reset() {
    y=-.09;pitch=.32;speed=0;target=1;spin(false);
  }
  function changeZoom(amount) {target=clamp(amount,.72,1.72);redraw();}
  $("reset").onclick=reset;
  $("spin").onclick=()=>spin(!spinning);
  $("less").onclick=()=>changeZoom(target/1.17);
  $("more").onclick=()=>changeZoom(target*1.17);
  let last=0, task=0;
  function redraw(){if(!task)task=requestAnimationFrame(frame)}
  function frame(now) {
    task=0;
    if (!count) return;
    const dt=Math.min(.05,(now-last)/1000);last=now;
    if(!moving)y+=dt*(speed+(spinning ? .39 : 0));
    speed*=Math.exp(-5.7*dt);
    zoom+=(target-zoom)*.23;
    pivot.rotation.y=y;
    const dist=radius / Math.tan(camera.fov*Math.PI/360) * Math.max(1,1/camera.aspect) / zoom;
    camera.position.set(0,base+dist*Math.sin(pitch),dist*Math.cos(pitch));
    camera.lookAt(0,base,0);
    renderer.render(scene,camera);
    if(spinning||Math.abs(speed)>.001||Math.abs(target-zoom)>.001) redraw();
  }
  const resize=()=>{
    const {clientWidth:w,clientHeight:h}=stage;
    if(!w||!h) return;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    redraw();
  };
  new ResizeObserver(resize).observe(stage);resize();
  const fingers=new Map();
  let pinch=0, prevT=0;
  function separation(){const [a,b]=Array.from(fingers.values());return Math.hypot(a.x-b.x,a.y-b.y)}
  stage.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    stage.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    prevT=e.timeStamp;speed=0;moving=true;spin(false);
    if(fingers.size===2)pinch=separation();
  });
  stage.addEventListener("pointermove",e=>{
    if(!fingers.has(e.pointerId))return;
    const p=fingers.get(e.pointerId);
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;
    if(fingers.size===2) {
      const d=separation();
      if(pinch>3) changeZoom(target*d/pinch);
      pinch=d;
    } else {
      y+=dx*.011;
      pitch=clamp(pitch+dy*.008,.05,1.27);
      speed=clamp(dx*9/Math.max(8,e.timeStamp-prevT),-3,3);
    }
    prevT=e.timeStamp;
    redraw();
  });
  function up(e){
    if(!fingers.delete(e.pointerId))return;
    moving=fingers.size>0;
    if(e.timeStamp-prevT>80) speed=0;
    redraw();
  }
  for(const type of ["pointerup","pointercancel","lostpointercapture"]) stage.addEventListener(type,up);
  stage.addEventListener("wheel",e=>{
    if(e.ctrlKey)return;
    e.preventDefault();changeZoom(target*Math.exp(-.0014*e.deltaY));
  },{passive:false});
  stage.addEventListener("dblclick",reset);
  stage.addEventListener("keydown",e=>{
    const action={ArrowRight:()=>y+=.24,ArrowLeft:()=>y-=.24,ArrowDown:()=>pitch=clamp(pitch+.13,.05,1.27),ArrowUp:()=>pitch=clamp(pitch-.13,.05,1.27),"+":()=>changeZoom(target*1.1),"=":()=>changeZoom(target*1.1),"-":()=>changeZoom(target/1.1),"0":reset}[e.key];
    if(action){e.preventDefault();spin(false);action();redraw();}
  });
  return {
    show(model) {
      pivot.clear();pivot.add(model);canvas.dataset.active=collection[index].key;canvas.dataset.mesh=model.children[0].name;
      model.traverse(mesh=>{if(mesh.isMesh)mesh.castShadow=mesh.receiveShadow=true});
      const bounds=new T.Box3().setFromObject(model);
      const h=bounds.max.y;
      base=h*.45;
      const width=index===0 ? .8 : .62;
      radius=Math.max(h*.62+.10,width*1.29);
      shadow.scale.setScalar(width/.8);
      reset();zoom=1;
      count++;
      canvas.hidden=false;
      redraw();
    }
  };
}
try { viewer=makeViewer(); } catch { viewer=null; }
select(0);
