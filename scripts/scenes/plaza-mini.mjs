// 跨年灯舞广场。舞台、灯门、红毯和花树保留试玩版的场地坐标。
// 为了在展盘内看见远岸，缩短湖面距离，收拢山脊和村庄。
import * as T from 'three';
import {Parts, gold, honey, red, ruby, ink, mint, TAU} from '../../fireworks/play/plaza/parts.js';
import {createStageFloor} from '../../fireworks/play/plaza/stage-floor.js';
import {buildFireworks} from './fireworks.mjs';

const centerZ=9.5, radius=52;
const {cos,sin,PI}=Math;

function panel(parent,x,y,z,w,h,material,flat=false){
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),material);
  mesh.position.set(x,y,z);
  if(flat)mesh.rotation.x=-PI/2;
  parent.add(mesh);
  return mesh;
}

function paint(w,h,draw){
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  draw(canvas.getContext('2d'),w,h);
  const map=new T.CanvasTexture(canvas);
  map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;
  return new T.MeshBasicMaterial({map,toneMapped:false});
}

function plaque(parent,words,y,z,w,h){
  const material=paint(768,192,c=>{
    const bg=c.createLinearGradient(0,0,0,192);
    bg.addColorStop(0,'#e33837');bg.addColorStop(1,'#840d2d');
    c.fillStyle=bg;c.fillRect(0,0,768,192);
    c.strokeStyle='#ffd588';c.lineWidth=6;c.strokeRect(5,5,758,182);
    c.lineWidth=2;c.strokeRect(14,14,740,164);
    for(const x of [76,692]){
      c.save();c.translate(x,96);
      for(let i=0;i<4;i++){c.rotate(PI/4);c.strokeRect(-33,-33,66,66)}
      c.restore();
    }
    c.textBaseline='middle';c.textAlign='center';
    c.font='bold 124px KaiTi,STKaiti,"Noto Serif SC",serif';
    c.fillStyle='#fff1a6';c.fillText(words,384,104,500);
  });
  panel(parent,0,y,z,w,h,material);
}

function square(world,p,lit,glow,random){
  const tiles=paint(512,512,(c,w)=>{
    c.scale(w/55,w/53);c.translate(27.5,17);
    c.fillStyle='#161f3a';c.fillRect(-27.5,-17,55,53);
    for(let i=0;i<32;i++)for(let j=0;j<32;j++){
      const x=-27.5+i*55/32,z=-17+j*53/32;
      c.fillStyle='hsl(220 27% '+(27+random()*7)+'%)';
      c.fillRect(x,z,1.665,1.60);
    }
    for(let side of [-1,1]){
      for(const z of [2,11,20,30]){
        const x=(z===30?9:16.2)*side;
        const shade=c.createRadialGradient(x,z,0,x,z,4);
        shade.addColorStop(0,'#071120e6');shade.addColorStop(1,'#09142c00');
        c.fillStyle=shade;c.fillRect(x-4,z-4,8,8);
      }
      for(let i=0;i<7;i++){
        const x=side*(i<2?13.4:6.4),z=4.75+i*4.65;
        const spot=c.createRadialGradient(x,z,0,x,z,3.2);
        spot.addColorStop(0,'#fc845a69');spot.addColorStop(1,'#fb895200');
        c.fillStyle=spot;c.fillRect(x-3.2,z-3.2,6.4,6.4);
      }
    }
    c.fillStyle='#b61c39';c.fillRect(-2.67,5.5,5.34,29);
    c.fillStyle='#ffb14f';
    for(const x of [-2.56,2.4])c.fillRect(x,5.5,.14,29);
    c.fillStyle='#dc3843';c.strokeStyle='#ed8949';c.lineWidth=.12;
    for(let i=0;i<9;i++){
      c.save();c.translate(0,8+i*3);c.rotate(PI/4);
      c.fillRect(-.91,-.91,1.82,1.82);c.strokeRect(-.78,-.78,1.56,1.56);c.restore();
    }
  });
  p.box(0x213455,0,-.85,centerZ,55,1.64,53);
  panel(world,0,0,centerZ,55,53,tiles,true);
  function lamp(x,y,z,k){
    p.tube(gold,x,y+.51*k,z,.044*k,.55*k,undefined,6)
      .tube(gold,x,y-.63*k,z,.079*k,.43*k,.046*k,6);
    lit.orb(0xff4a21,x,y,z,.54*k,.45*k,.54*k,0,7)
      .tube(honey,x,y+.36*k,z,.31*k,.11*k,undefined,7)
      .tube(honey,x,y-.36*k,z,.31*k,.11*k,undefined,7);
    glow(x,y,z,3.8*k,0xff4c14);
  }
  for(const s of [-1,1]){
    for(const z of [2,11,20,30]){
      const x=(z===30?9:16.2)*s;
      p.tube(ink,x,.35,z,1.1,.72,1.33,8).tube(gold,x,.62,z,1.34,.12,undefined,8)
        .tube(0x55334c,x,1.9,z,.4,2.8,.22,7);
      for(let i=0;i<7;i++){
        const a=i*2.4,u=cos(a)*1.68,v=sin(a)*1.68,y=3.75+random()*1.8;
        const branch=new T.CylinderGeometry(.12,.2,Math.hypot(u,v,y-2.6),5);
        branch.applyQuaternion(new T.Quaternion().setFromUnitVectors(
          new T.Vector3(0,1,0),new T.Vector3(u,y-2.6,v).normalize()));
        p.add(branch,0x672943,x+u*.5,(y+2.6)*.5,z+v*.5);
        for(let j=0;j<5;j++){
          const k=.58+random()*.63,dy=random()*1.5;
          p.add(new T.IcosahedronGeometry(),dy<.39?0xb42555:dy>.94?0xff9aa6:0xf2467c,
            x+u+random()*1.9-.95,y+dy-.83,z+v+random()*1.9-.95,k,.87*k,k);
        }
        if(i%3===0)lamp(x+u,2.7,z+v,.68);
      }
    }
    for(let i=0;i<7;i++){
      const z=4.75+i*4.65,x=s*(i<2?13.4:6.4);
      p.tube(ink,x,1.72,z,.14,3.46,.092,7).tube(ink,x,.37,z,.45,.75,.25,7)
        .tube(gold,x,.75,z,.25,.11,undefined,7).box(gold,x,3.49,z,2.2,.14,.13);
      for(const d of [-.85,.85])lamp(x+d,2.83,z,.96);
    }
    for(let j=0;j<=17;j++){
      for(const [x,z] of [[s*26.9,-15+j*2.94],[-26+j*3.04,s<0?-16:35]]){
        p.tube(ink,x,.64,z,.185,1.3,.135,6);
        lit.orb(honey,x,1.33,z,.19,.19,.19,0,5);
        glow(x,1.38,z,1.5,0xffac59);
      }
    }
    p.box(0xd98750,s*26.9,1,centerZ,.13,.14,51)
      .box(0xd98750,0,1,s<0?-16:35,53.8,.14,.13);
    p.tube(red,s*4.85,3,15,.37,6,.33,10).tube(ink,s*4.85,.56,15,.61,1.14,.48,8)
      .tube(gold,s*4.85,1.15,15,.49,.19,undefined,8);
    for(const t of [3.63,5.98])lamp(s*t,4.39,15,1.57);
    p.tube(ruby,s*11.78,3.7,-5.44,.44,6.4,undefined,8)
      .box(ink,s*10.86,3.28,-6.12,1.29,4.38,1.56);
    for(let j=0;j<4;j++)lit.band(gold,s*10.86,1.83+j*.96,-5.31,.38,.067,true,10);
  }
  p.box(ruby,0,5.78,15,13.74,.73,.76).box(gold,0,5.4,15,13.82,.16,.91)
    .box(ink,0,6.32,15,14.28,.39,1.35).box(gold,0,6.56,15,14.42,.16,1.39);
  plaque(world,'跨年灯舞广场',5.96,15.74,7.92,1.85);
  p.box(0x233555,0,.52,-3.055,25.4,1.06,15.44)
    .box(ink,0,4.08,-6.6,21,6.02,.51);
  for(let j=0;j<6;j++){
    const x=-8.5+3.4*j;
    p.box(0x885b55,x,4.08,-6.95,.18,5.86,.18);
    for(const side of [-1,1])p.box(0x974d39,x,4.07,-7,.18,6.4,.21,side*.5);
  }
  for(const y of [1.19,6.99])lit.box(gold,0,y,-7.12,20.7,.16,.18);
  plaque(world,'新春大吉',4.25,-6.32,20.21,5.26);
  for(let i=0;i<5;i++){
    p.box(0x435275,0,.1+i*.19,6.45-i*.403,25.15,.2+i*.38,.424);
    lit.box(gold,0,.18+i*.19,6.68-i*.403,25.18,.071,.04);
  }
  for(let i=0;i<=48;i++){
    const x=i*.5-12,y=9.3-.0168*x*x;
    p.box(ink,x,y,-5.5,.65,.48,.54,-.0336*x);
    lit.orb(i%6?honey:mint,x,y,-5.15,i%6?.094:.22,.13,.13,0,5);
    if(i%6===3){
      const colour=[0xff2676,0xa13fff,0x31c3fe,0xffa13d][Math.floor(i/6)%4];
      lit.orb(colour,x,y-.53,-5.24,.36,.36,.36,0,6);
      glow(x,y-.53,-5,4,colour);
    }
  }
  const stage=new T.Group();stage.position.x=12;world.add(stage);
  const pads=[[-4.8,1],[-9.6,1],[-14.4,1],[-7.2,-3],[-16.8,-3],[-19.2,1]];
  createStageFloor(stage,Object.fromEntries(pads.map(([x,z],i)=>['Pad'+(i+1),{x,z}])));
}

function lake(world,p,lit,glow,random){
  p.tube(0x102346,0,-2.34,centerZ,50.5,3.8,52,96)
    .tube(0xb57b42,0,-3.63,centerZ,51.4,.64,51.6,96)
    .tube(0xf9b95b,0,-.61,centerZ,52,.22,52.08,96);
  const lamps=[];
  for(let i=0;i<18;i++){
    const a=i*.071-.53+.02*sin(i),r=41.7+3.58*sin(i*1.8);
    const x=sin(a)*r,z=cos(a)*r;
    if(z<37.7)continue;
    lamps.push([x,z]);
    const k=.65+.19*cos(i*.91);
    lit.tube(0xff6b24,x,-.08,centerZ+z,k,.68,k*.85,7)
      .tube(honey,x,.28,centerZ+z,k*.86,.12,k*.81,7);
    glow(x,.36,centerZ+z,4.8,0xff8b1f);
  }
  const water=paint(768,768,(c,w)=>{
    const grad=c.createRadialGradient(w/2,w/2,w*.28,w/2,w/2,w*.5);
    grad.addColorStop(0,'#1c7789');grad.addColorStop(.35,'#0d426b');
    grad.addColorStop(.78,'#113761');grad.addColorStop(1,'#2294a0');
    c.fillStyle=grad;c.fillRect(0,0,w,w);
    c.scale(w/104,w/104);c.translate(52,52);
    for(let i=0;i<6700;i++){
      const x=random()*104-52,z=random()*104-52;
      const near=Math.max(Math.abs(x)-27.5,Math.abs(z)-26.5);
      c.globalAlpha=random()*.49;
      c.fillStyle=near<3&&i%3?'#ffb14a':i%3?'#0a2445':'#6ed7e1';
      c.fillRect(x,z,.16+random()*1.7,.035+random()*.14);
    }
    for(const [x,z] of lamps){
      const spot=c.createRadialGradient(x,z,0,x,z,2.8);
      spot.addColorStop(0,'#ffa44c');spot.addColorStop(1,'#ff761e00');
      c.globalAlpha=.68;c.fillStyle=spot;c.fillRect(x-3,z-3,6,6);
      c.strokeStyle='#f9b163';c.lineWidth=.095;
      for(let j=0;j<3;j++){
        c.globalAlpha=.74-.17*j;
        c.beginPath();c.arc(x,z,1+.6*j,j,3.9+j);c.stroke();
      }
    }
    for(let i=0;i<360;i++){
      const u=sin(i*10.531),x=(i%3===1?-15:15)+u*5+(i%2?4:-4);
      const z=36.3+6.8*(.5+.5*cos(i*2.7));
      c.globalAlpha=.42*(.5+.5*sin(i*3.927));
      c.fillStyle=(i%3?'#fba394':'#f9c876');
      c.fillRect(x,z,.32+.71*cos(i),.066+.059*Math.abs(sin(i)));
    }
  });
  const pool=new T.Mesh(new T.CircleGeometry(radius,96),water);
  pool.rotation.x=-PI/2;pool.position.set(0,-.39,centerZ);world.add(pool);

  // An undulating ridge with exposed stone faces, islands of snow and two coves.
  const peaks=[[-1.93,5],[-1.35,13],[-.89,19],[-.57,13],[-.19,9],
    [.14,11],[.59,18],[.88,14],[1.36,11],[1.92,5]];
  const height=(a,r)=>{
    const top=Math.max(...peaks.map(([x,y])=>y*Math.exp(-33*(a-x)**2)));
    const slope=Math.max(0,1-Math.abs((r-46-1.42*sin(11*a))/8));
    return -.52+slope*(1.5+top*(.93+.126*cos(23*a)+.081*sin(56*a))+.77*sin(16*a))-.24*(r-48>0?(r-48)**2:0);
  };
  const path=(a,r)=>[r*sin(a),centerZ-r*cos(a)];
  let prev;
  for(let i=0;i<=108;i++){
    const row=[];
    for(let j=0;j<=9;j++){
      const a=-2.35+4.7*i/108+(random()-.5)*.035;
      const r=36+15.6*j/9+(random()-.5)*.54;
      const [x,z]=path(a,r),y=j===0||j===9||!i||i===108?-.48:height(a,r)+random()*1.3;
      row.push(new T.Vector3(x,y,z));
      if(!prev||!j)continue;
      const face=(u,v,w)=>{
        const tri=new T.Triangle(u,v,w);
        const normal=tri.getNormal(new T.Vector3());
        const avg=(u.y+v.y+w.y)/3;
        const snow=avg+normal.y*4+random()*3>13;
        const c=snow?0xb8d8ff:avg<3?0x195763:0x395580;
        const color=new T.Color(c).multiplyScalar(.58+random()*.63);
        const n=p.positions.length/3;
        for(const point of [u,v,w]){
          p.positions.push(...point);p.normals.push(...normal);p.colors.push(...color);
        }
        p.indices.push(n,n+1,n+2);
      };
      face(prev[j-1],row[j-1],row[j]);
      face(prev[j-1],row[j],prev[j]);
    }
    prev=row;
  }
  for(let i=0;i<158;i++){
    const a=random()*4.38-2.19,r=40+random()*5;
    const [x,z]=path(a,r),y=height(a,r);
    if(y<.6||y>7.6)continue;
    const h=1.8+random()*3.1;
    for(let j=0;j<3;j++)p.tube(j===2&&i%3===0?0xb5dfff:j?0x137071:0x0b344c,x,y+(.13+j*.22)*h,z,
      (.34-.066*j)*h,.66*h,.03,6);
  }
  for(const [a,tower] of [[-1.6,1],[-1.45],[-1.28],[-.45],[-.3],[-.15],[.1,1],[.25],[1.38],[1.52],[1.67],[1.82],[1.98]]){
    const r=38.8,[x,z]=path(a,r),y=Math.max(1.45,height(a,r)+.95);
    const w=tower?4.15:4.46+random(),d=3.85;
    const place=(parts,c,u,v,b,width,h,depth)=>parts.box(c,
      x+u*cos(a)-b*sin(a),y+v,z+u*sin(a)+b*cos(a),width,h,depth,0,-a);
    p.tube(0x355069,x,y*.5-.6,z,4.05,y+1.2,3.5,9);
    place(p,0xc9976a,0,0,0,w+.7,.43,d+.9);
    for(let j=0;j<(tower?4:2);j++){
      const base=j*(tower?2.8:2.1),width=w-j*.36,depth=d-j*.31;
      place(p,tower?0xb63639:0xc5784b,0,base+1,0,width,2,depth);
      for(const s of [-1,1])for(const k of [-1,0,1])
        place(lit,k?honey:0xffb14b,k*width*.303,base+1.12,s*depth*.51,width*.205,1,.094);
      place(lit,gold,0,base+1.98,0,width+1,.15,depth+.98);
      p.add(new T.CylinderGeometry(.46,1,1.1,4).rotateY(PI/4),j%2?0x124867:0x184567,
        x,y+base+2.55,z,(width+1.25)*.707,1,(depth+1.2)*.707,0,-a);
      glow(x,y+base+1,z,8,0xff953d);
    }
    if(tower)p.tube(gold,x,y+12,z,.28,2.4,.045,7);
  }
}

// Emit the glowing lanterns and the firework trails in one draw. Each trail
// samples the earlier flight of its head, so the tail drops under gravity too.
function sky(world,random){
  const pos=[],tint=[],direction=[],seed=[];
  function add(x,y,z,c,size,phase=-1,tail=0,extra=0,u=0,v=0,w=0){
    pos.push(x,y,z);
    tint.push(...new T.Color(c).convertLinearToSRGB());
    direction.push(u,v,w);
    seed.push(size,phase,tail,extra);
  }
  const glow=(x,y,z,size,c)=>add(x,y,z,c,size);
  for(let i=0;i<38;i++){
    const a=random()*TAU,r=23+20*random(),h=7+random()*19;
    add(r*sin(a),h,centerZ+r*cos(a),0xff932f,5.4+random()*4.3,-2,random(),random());
  }
  const shells=[
    [-27,25,-12,13,.27,0xffab46],[23,29,-12,14,.18,0xff5583],
    [37,19,6,9,.64,0x61efff],[-8,33,-20,9,.84,0xff9b48],
    [-38,18,9,8,.42,0xff5782],[6,32,-9,14,.2,0xffac36]
  ];
  shells.forEach(([x,y,z,r,phase,colour],k)=>{
    for(let i=0;i<88;i++){
      const a=2.39996*i,v=(i+.5)/44-1,off=Math.sqrt(1-v*v);
      const mag=(i%4?.84:.56)*r*(1+random()*.24);
      const c=i%6?colour:0xfff5ce;
      for(let j=0;j<14;j++)add(x,y,z,c,1.77,phase,j/14,k,
        cos(a)*off*mag,v*mag,sin(a)*off*mag);
    }
  });
  function build(){
    const g=new T.BufferGeometry();
    for(const [key,a,n] of [['position',pos,3],['tint',tint,3],['direction',direction,3],['seed',seed,4]])
      g.setAttribute(key,new T.Float32BufferAttribute(a,n));
    const uniforms={time:{value:0},pixels:{value:1},level:{value:0}};
    const mat=new T.ShaderMaterial({
      uniforms,transparent:true,depthWrite:false,toneMapped:false,
      blending:T.CustomBlending,blendSrc:T.OneMinusDstColorFactor,blendDst:T.OneFactor,
      blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
      vertexShader:`
        attribute vec3 tint, direction;
        attribute vec4 seed;
        uniform float time, pixels, level;
        varying vec3 light;
        varying float type;
        void main(){
          vec3 p=position;
          float width=seed.x;
          type=seed.y;light=tint;
          if(type>=0.){
            float t=fract(.25*time+type);
            float h=max(0.,t-.162*seed.z);
            p+=direction*(1.-exp(-6.*h));
            p.y-=13.*h*h;
            float gain=seed.w>3.5?level:1.;
            light*=gain*smoothstep(.01,.08,h)*(1.-smoothstep(.43,.78,t))*(1.-.93*seed.z);
            width*=1.-.45*seed.z;
          }else if(type< -1.5){
            p.x+=1.42*sin(time*.68+seed.z*29.);
            p.y+=2.5*sin(time*.41+seed.w*31.)+level*5.;
          }else light*=.43;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(pixels*width*length(modelViewMatrix[0].xyz)/max(.1,-eye.z),1.55,76.);
        }`,
      fragmentShader:`
        varying vec3 light;
        varying float type;
        void main(){
          vec2 q=gl_PointCoord*2.-1.;
          float r=dot(q,q);
          vec3 c=light*(exp(-5.*r)*.26+exp(-32.*r)*1.45);
          if(type< -1.5){
            vec2 d=abs(q)*vec2(1.36+.8*q.y,1.);
            float body=1.-smoothstep(.16,.28,max(d.x,d.y));
            c=light*(.52*exp(-6.*r)+body*(1.28+.34*sin(q.y*13.)));
          }else if(type<0.)c=light*exp(-5.*r);
          c=clamp(c,0.,1.);
          gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));
        }`
    });
    const points=new T.Points(g,mat),size=new T.Vector2();
    points.frustumCulled=false;
    points.onBeforeRender=(renderer,scene,camera)=>{
      uniforms.pixels.value=renderer.getDrawingBufferSize(size).y*.5*camera.projectionMatrix.elements[5];
    };
    world.add(points);
    return (t,level)=>{uniforms.time.value=t;uniforms.level.value=level};
  }
  return {glow,build};
}

export function buildPlazaMini(){
  let seed=2027;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const root=new T.Group(),world=new T.Group();
  root.add(world);
  world.position.set(0,4.25,-centerZ);
  root.rotation.y=-.29;
  root.scale.setScalar(3.96/(2*radius));
  const p=new Parts(),lit=new Parts();
  const {glow,build}=sky(world,random);
  lake(world,p,lit,glow,random);
  square(world,p,lit,glow,random);
  const tick=build();
  p.bake(world,'雪岭与灯舞广场');
  const lamps=lit.bake(world,'街灯与山村窗火');
  lamps.material.dispose();
  lamps.material=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});

  // Use the original animated whale and spray without its standalone plinth.
  const whale=buildFireworks(),lights=whale.children[0],geo=lights.geometry;
  const joint=geo.getAttribute('joint');
  let count=0;
  while(count<joint.count&&joint.getX(count)>=-1)count++;
  geo.setDrawRange(0,count);
  lights.position.set(0,0,0);
  lights.scale.setScalar(16.5);
  whale.rotation.y=-.16;
  world.add(whale);
  root.userData.baseY=0;
  root.userData.tick=(t,level=0)=>{
    whale.position.set(2.6*sin(.62*t),19.4+sin(t),-5.6);
    whale.userData.tick(t,level);
    tick(t,level);
  };
  root.userData.tick(0);
  return root;
}
