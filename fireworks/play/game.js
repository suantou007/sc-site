import * as T from 'three'
import {createPlaza,ground,onStage} from './plaza/town.js'
import {createPyro} from './plaza/pyro.js'
import {createLanterns} from './plaza/lanterns.js'
import {plan,DURATION} from './plaza/sequence.js'
import {festivalChild} from './plaza/festival.js'
import {buildFireworks} from '../../scripts/scenes/fireworks.mjs'

const get=id=>document.getElementById(id)
const {clamp,smoothstep}=T.MathUtils
const V=T.Vector3
const aim=new V(),ray=new V(),target=new V()

export async function start(){
  const canvas=get('stage'),touch=matchMedia('(pointer: coarse)').matches
  const mobile=touch||Math.min(innerWidth,innerHeight)<550
  const renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.07,320)
  const plaza=createPlaza(scene,camera,renderer,mobile)
  const {root:hero,stride}=festivalChild(0)
  const shadow=new T.Mesh(new T.CircleGeometry(.56,28).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({color:0x090921,depthWrite:false,transparent:true,opacity:.47}))
  const pyro=createPyro(scene,plaza.flash,mobile)
  const lights=createLanterns(scene,camera)
  const whale=buildFireworks()
  whale.traverse(m=>{m.layers.enable(1)})
  whale.visible=false
  scene.add(hero,shadow,whale)
  let sec=0,last=0,x=0,z=25,yaw=0,pitch=.12,walk=0,weight=0,face=0,step=0
  let dancing=false,jumpAt=-3,nextShot=0,nextLamp=0,counter=0,autoAt=0,nextFire=2
  let show=false,elapsed=0,cues=[],cursor=0,kind='corolla',flight=[]
  const held=new Set()
  let stickX=0,stickY=0,stickId=null,look=null
  const palette=Array.from(document.querySelectorAll('[data-kind]'))
  const note=get('notice'),guide=get('guide'),joystick=get('joystick'),knob=joystick.firstElementChild
  if(touch)guide.textContent='摇杆移动 · 拖动转向 · 点夜空放烟花'
  let closeNote=0
  function notice(message){
    guide.classList.add('fade')
    note.textContent=message
    clearTimeout(closeNote)
    closeNote=setTimeout(()=>note.textContent='',2000)
  }
  function resize(){
    const w=innerWidth,h=innerHeight
    camera.aspect=w/h
    camera.fov=w<h?72:66
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt((mobile?1030000:2250000)/(w*h))))
    renderer.setSize(w,h,false)
    if(show)prepare()
  }
  function pick(i){
    kind=palette[i].dataset.kind
    palette.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  }
  function launch(u=0,v=.39){
    if(show||sec<nextShot)return
    nextShot=sec+(kind==='text'?1.45:.32)
    const scale=Math.min(1.3,camera.aspect*1.11)
    const from=new V(x-Math.sin(yaw)*1.45,ground(x,z)+.32,z-Math.cos(yaw)*1.45)
    // The sky is a plane perpendicular to the horizontal view. Lift shots aimed
    // at the pavement above the roof line, including when turning by the lake.
    ray.set(u,Math.max(v,.21),.1).unproject(camera).sub(camera.position).normalize()
    aim.copy(camera.position).addScaledVector(ray,46/Math.max(.42,Math.hypot(ray.x,ray.z)))
    aim.y=clamp(aim.y,16,51)
    const text=['新年快乐','2027','跨年了'][counter++%3]
    if(kind==='text'){
      aim.set(x-Math.sin(yaw)*48,25,z-Math.cos(yaw)*48)
    }
    pyro.launch(kind,from,aim,kind==='jelly'?scale*.97:scale,{travel:1.12,fitGreeting:true,text,duration:3.6})
    pyro.launch('fountain',from,from,.19,{duration:.95})
    if(pitch<.11)pitch=.12
  }
  function lantern(){
    if(show||sec<nextLamp)return
    nextLamp=sec+.45
    // The original flight paths fan out over the water behind the stage.
    yaw=0;pitch=.15
    flight.push([sec*1000,0,0,step++])
    if(flight.length>7)flight.shift()
    notice('孔明灯升空了')
  }
  function jump(){
    if(!show&&sec-jumpAt>.74)jumpAt=sec
  }
  function prepare(){
    cues=plan(camera.aspect)
    cursor=cues.findIndex(cue=>cue.at>=elapsed)
    if(cursor<0)cursor=cues.length
  }
  function toggleShow(){
    show=!show
    get('show').setAttribute('aria-pressed',String(show))
    get('show').textContent=show?'返回广场':'看烟花秀'
    get('controls').hidden=show
    get('show-time').hidden=!show
    guide.classList.add('fade')
    clearInput();notice('')
    pyro.clear();hero.visible=shadow.visible=!show
    whale.visible=false
    if(show){
      elapsed=0;prepare()
      flight=[]
    }else nextFire=sec+1
  }
  function updateShow(dt){
    elapsed+=dt
    while(cursor<cues.length&&cues[cursor].at<=elapsed){
      const {kind,from,to,scale,options}=cues[cursor++]
      const type=kind==='silverFan'?'silverSheaf':kind==='ring'?'brooch':kind
      pyro.launch(type,from,to,scale,{...options,delay:0,fitGreeting:type==='text'})
    }
    const t=elapsed,portrait=camera.aspect<1
    const weight=smoothstep(t,11,14)*(1-smoothstep(t,24,27.8))
    whale.visible=weight>.001
    if(whale.visible){
      whale.scale.setScalar(Math.min(13.5,15*camera.aspect)*weight)
      whale.position.set((19-t)*.51,portrait?32:27,-43)
      whale.children[0].position.y=0
      whale.rotation.z=.12*Math.sin(t*.83)
      whale.userData.tick(t-11,smoothstep(t,16.4,18.2)*(1-smoothstep(t,20,22)))
    }
    const remaining=Math.ceil(DURATION-elapsed)
    const event=t<11?'点亮 2027':t<27.8?'蓝鲸巡游':t<51?'跨年焰火':t<60?'新年快乐':'湖畔齐放'
    const label=event+'  ·  '+Math.max(0,remaining)+' 秒'
    if(get('show-time').textContent!==label)get('show-time').textContent=label
    if(t>=DURATION)toggleShow()
  }
  function ambient(){
    if(sec<nextFire)return
    nextFire=sec+2.18+Math.random()*.72
    const x=(Math.random()-.5)*Math.min(63,47*camera.aspect)
    const launch=(kind,u,h,d)=>pyro.launch(kind,new V(u*.5,.83,-12),new V(u,h,-43),
      Math.min(1.23,.58+camera.aspect),{delay:d,travel:1.19})
    launch(['peony','dahlia','senrin','brooch'][autoAt++%4],x,23+Math.random()*13,0)
    launch('palm',-x*.8,25+Math.random()*13,.45)
  }
  function move(dt){
    const pressed=(a,b)=>Number(held.has(a)||held.has(b))
    const dx=stickX+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')
    const dy=stickY+pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown')
    const len=Math.hypot(dx,dy),s=Math.min(1,len)
    const speed=dt*5.6/Math.max(1,len),cs=Math.cos(yaw),sn=Math.sin(yaw)
    if(s>.08){
      guide.classList.add('fade')
      x+=(dx*cs-dy*sn)*speed;z+=(-dy*cs-dx*sn)*speed
      const dir=yaw+Math.atan2(-dx,dy)-face
      face+=Math.atan2(Math.sin(dir),Math.cos(dir))*(1-Math.exp(-dt*16))
      x=clamp(x,-26,26);z=clamp(z,-14.8,34.35)
      if(Math.abs(x)<12.94&&z< -4.95)z=-4.95
      for(const [u,v,r] of plaza.barriers){
        const d=Math.hypot(x-u,z-v)
        if(d<r&&d>0){x=u+(x-u)*r/d;z=v+(z-v)*r/d}
      }
    }
    const pad=onStage(x,z)
    const j=clamp((sec-jumpAt)/.72,0,1),inAir=j>0&&j<1
    const dance=pad>=0&&s<.08&&!inAir
    if(dance&&!dancing)notice('舞点 '+(pad+1)+' · 移动即可离开')
    dancing=dance
    const beat=sec*(4.8+pad*.68),height=(ground(x,z)+.012)
    hero.position.set(x,height+j*(1-j)*4.15+(dance?.13*Math.abs(Math.sin(beat)):0),z)
    shadow.position.set(x,height+.03,z);shadow.scale.setScalar(.89-.17*Math.sin(Math.PI*j))
    if(dance)face=Math.PI+Math.sin(beat)*.46
    hero.rotation.set(0,face,dance?.11*Math.sin(beat*2):0)
    weight+=(s-weight)*(1-Math.exp(-12*dt))
    walk+=dt*weight*13.1
    stride(sec,dance?beat:walk,dance?.56:weight,dance?1:0,inAir?.92:0)
  }
  function view(){
    if(show){
      camera.position.set(Math.sin(elapsed*.31)*1.9,6.6,12)
      target.set(0,camera.aspect<1?34:28.3,-42);camera.lookAt(target)
    }else{
      // Shorten the boom when the backdrop is directly behind the camera.
      const cos=Math.cos(yaw)
      let range=camera.aspect<1?7.25:7.75
      if(Math.abs(x)<13&&cos<0&&z>=-4.95)range=Math.min(range,(-5.65-z)/cos)
      camera.position.set(x+Math.sin(yaw)*range,ground(x,z)+2.08,z+cos*range)
      camera.rotation.set(pitch,yaw,0,'YXZ')
    }
    camera.updateMatrixWorld()
  }
  function clearInput(){
    held.clear();look=null;stickX=stickY=0;stickId=null
    knob.style.transform='none'
  }
  palette.forEach((b,i)=>b.onclick=()=>pick(i))
  get('fire').onclick=()=>launch()
  get('jump').onclick=jump
  get('lamp').onclick=lantern
  get('show').onclick=toggleShow
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(e.code==='Space'&&e.target.matches('button:focus-visible'))return
    if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
    held.add(e.code)
    if(e.repeat)return
    if(e.code==='KeyF'||e.code==='Escape'&&show)toggleShow()
    else if(e.code==='Space')jump()
    else if(e.code==='KeyE')launch()
    else if(e.code==='KeyL')lantern()
    else if(/^Digit[1-5]$/.test(e.code))pick(Number(e.key)-1)
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  window.addEventListener('blur',clearInput)
  document.addEventListener('visibilitychange',()=>{clearInput();last=0})
  function thumb(e){
    if(e.pointerId!==stickId)return
    const r=joystick.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2
    const span=r.width*.33,len=Math.max(span,Math.hypot(dx,dy))
    stickX=dx/len;stickY=-dy/len
    knob.style.transform='translate('+stickX*span+'px,'+(-stickY*span)+'px)'
  }
  joystick.onpointerdown=e=>{
    if(stickId!==null)return
    stickId=e.pointerId;joystick.setPointerCapture(stickId);thumb(e)
  }
  joystick.onpointermove=thumb
  joystick.onlostpointercapture=joystick.onpointerup=joystick.onpointercancel=e=>{
    if(e.pointerId===stickId){stickX=stickY=0;stickId=null;knob.style.transform='none'}
  }
  canvas.onpointerdown=e=>{
    if(show||look||e.button!==0)return
    look={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,drag:false}
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    if(look?.id!==e.pointerId)return
    const dx=e.clientX-look.x,dy=e.clientY-look.y
    if(Math.hypot(dx,dy)>6)look.drag=true
    if(!look.drag)return
    yaw=look.yaw+dx*4.1/Math.max(410,innerWidth)
    pitch=clamp(look.pitch+dy*2.2/innerHeight,-.36,.94)
  }
  canvas.onpointerup=e=>{
    if(look?.id!==e.pointerId)return
    if(!look.drag)launch(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
    look=null
  }
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(look?.id===e.pointerId)look=null}
  window.addEventListener('resize',resize)
  function frame(time){
    const dt=last?clamp((time-last)/1000,0,.11):.016
    last=time;sec+=dt
    if(sec>9)guide.classList.add('fade')
    if(show)updateShow(dt)
    else {move(dt);ambient()}
    view()
    pyro.update(dt,camera)
    lights.update(sec*1000,flight,show?elapsed:-1,pyro.greeting,pyro.clock)
    plaza.update(sec,dt,dancing&&!show,show||sec-nextShot<2.62||sec-nextLamp<1.8)
    renderer.render(scene,camera)
    requestAnimationFrame(frame)
  }
  resize();view()
  pyro.launch('peony',new V(-8,.45,-10),new V(-10,26,-39),1.41,{travel:.19})
  pyro.launch('dahlia',new V(11,.45,-12),new V(13,37,-44),1.3,{travel:.67})
  // Use the same animation clock from the first draw, including on a cold start.
  frame(await new Promise(resolve=>requestAnimationFrame(resolve)))
}
