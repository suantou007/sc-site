// Two shots from Stringlight Studio's flight, composed on one turntable.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export function buildAvenue(){
  const root=new T.Group(), tau=Math.PI*2, {cos,sin}=Math;
  const navy=0x142749, plum=0x442550, cream=0xffdfa6, brass=0xbc7846, mint=0x70ffec;
  const hues=[0xfc365b,0xffb726,0x12cbd2,0x8464ea,0xff5689,0x199984];
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const batches=new Map();
  function add(g,c,x,y,z,key='shell'){
    const rgb=new T.Color(c);
    const flat=g.index?g.toNonIndexed():g;
    if(flat!==g)g.dispose();
    const count=flat.attributes.position.count;
    const tint=new Float32Array(count*3);
    for(let i=0;i<count;i++)rgb.toArray(tint,i*3);
    flat.setAttribute('color',new T.BufferAttribute(tint,3));
    flat.deleteAttribute('uv');
    flat.translate(x,y,z);
    if(!batches.has(key))batches.set(key,[]);
    batches.get(key).push(flat);
  }
  const box=(c,x,y,z,w,h,d,k)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,k);
  const cyl=(c,x,y,z,a,b,h,n=20,k)=>add(new T.CylinderGeometry(a,b,h,n),c,x,y,z,k);
  const ball=(c,x,y,z,r,k)=>add(new T.SphereGeometry(r,8,5),c,x,y,z,k);
  function bar(p,q,c,r,k){
    const direction=q.clone().sub(p), mid=q.clone().lerp(p,.5);
    const g=new T.CylinderGeometry(r,r,direction.length(),5);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),direction.normalize()));
    add(g,c,mid.x,mid.y,mid.z,k);
  }
  function torus(c,x,y,z,r,w,k){
    add(new T.TorusGeometry(r,w,5,64),c,x,y,z,k);
  }
  // Enamel pier, mirrored paving, shop fronts facing the camera path.
  cyl(brass,0,.05,0,1.93,1.86,.1,80);
  cyl(navy,0,.12,0,1.91,1.91,.1,80);
  cyl(0x116488,0,.184,0,1.88,1.91,.048,80);
  add(new T.TorusGeometry(1.879,.013,5,80).rotateX(Math.PI/2),mint,0,.208,0,'lamps');
  box(0x232450,0,.25,.27,2.28,.105,2.3);
  for(let i=0;i<23;i++){
    const z=1.36-i*.1;
    box([0x384782,0x4c3679,0x283267][i%3],0,.31,z,1.025,.018,.096);
    for(const side of [-1,1]){
      box(0xb18593,side*.62,.328,z,.215,.062,.094);
      box(i%3?0xffc461:mint,side*.49,.324,z,.016,.006,.09,'lamps');
      const k=(i*47+(side+2)*21)%37;
      box(side<0?0x9b3b84:0x318da2,side*(.27+k/530),.323,z,.11+k/160,.004,.037);
    }
  }
  for(const s of [-1,1]){
    for(let j=0;j<3;j++){
      const c=[0xbf3d6b,0x5f4eb0,0xb94433,0x05697b,0xda6951,0x1c4585][j+(s>0?3:0)];
      const x=s*.946,z=1.04-j*.72,top=.97+[.07,.24,0][j]+.08*s;
      box(c,x,(top+.3)*.5,z,.422,top-.3,.67);
      box(navy,x,top,z,.5,.077,.71);
      box(cream,x,top+.043,z,.52,.018,.72,'lamps');
      box(c,x,top+.073,z,.43,.05,.67);
      for(const face of [s*.74,s*1.16]){
        for(let a=-1;a<=1;a++){
          box(navy,face,.533,z+a*.19,.022,.3,.17);
          box(a===0?0x92d5ff:0xffbb59,face,.56,z+a*.19,.035,.195,.136,'lamps');
          box(navy,face,top-.153,z+a*.19,.021,.156,.12);
          box(cream,face,top-.149,z+a*.19,.031,.11,.094,'lamps');
        }
      }
      for(let a=0;a<8;a++){
        const shade=a%2?cream:c;
        add(new T.BoxGeometry(.18,.029,.084).rotateZ(.32*s),shade,s*.654,.737,z+(a-3.5)*.084);
        box(shade,s*.57,.685,z+(a-3.5)*.084,.028,.065,.084);
      }
      for(const side of [-1,1]){
        box(navy,x,.525,z+side*.339,.345,.344,.016);
        for(let a=-1;a<=1;a++)
          box(0xffad4c,x+a*.10,.557,z+side*.35,.077,.206,.014,'lamps');
        box(cream,x,top-.15,z+side*.34,.32,.14,.018);
        for(let a=-1;a<=1;a++)
          box(c,x+a*.092,top-.15,z+side*.354,.054,.091,.016);
      }
    }
    for(const z of [1.33,.59,-.06,-.72]){
      cyl(navy,s*.548,.58,z,.017,.028,.57,8);
      cyl(brass,s*.548,.887,z,.062,.044,.05,8);
      ball(0xffedab,s*.548,.96,z,.07,'lamps');
      cyl(navy,s*.548,1.036,z,.009,.079,.07,8);
    }
    for(let j=0;j<8;j++){
      const a=(.15+j*.094)*Math.PI;
      box(j%2?0x62d8f3:0xffad66,s*(1.28+.19*sin(j*4)),.216,.77*cos(a),.14,.01,.014,'lamps');
    }
  }
  // Scalloped striped paper canopies, wooden ribs and handles.
  for(let i=0;i<4;i++){
    const z=1.18-i*.547,h=1.48+.09*sin(i*4.8);
    const key='row'+i;
    for(const s of [-1,1])cyl(brass,.975*s,(h+1)/2,z,.012,.016,h-1,6);
    bar(v(-.99,h,z),v(.99,h,z),brass,.008);
    for(let j=-1;j<=1;j++){
      const x=.512*j,y=h+.03+.05*cos(i+j*2),r=.232;
      const paint=hues[(i*3+j+1+i)%6];
      for(let a=0;a<12;a++){
        const angle=a*tau/12;
        const g=new T.SphereGeometry(r,3,4,angle,tau/12,0,1.48).scale(1,.56,1);
        add(g,a%3?paint:0xffeba4,x,y-.115,z,key);
        bar(v(x,y+.016,z),v(x-r*cos(angle),y-.105,z+r*sin(angle)),cream,.004,'lamps');
      }
      cyl(brass,x,y-.123,z,.009,.009,.295,6);
      ball(cream,x,y+.024,z,.018,'lamps');
      ball(0xffb048,x,y-.277,z,.021,'lamps');
    }
  }
  // The wheel turns, but the suspended gondolas stay upright.
  const hub=v(-.08,1.43,-.99), radius=1.025;
  box(brass,0,.286,-1,2.41,.115,.38);
  for(const s of [-1,1]){
    for(const z of [-.13,.13]){
      bar(v(hub.x+s*.52,.333,hub.z+z),v(hub.x,hub.y,hub.z+z),0xd65145,.038);
    }
    torus(0xff925f,0,0,s*.085,radius,.022,'wheel');
    torus(0xffdd88,0,0,s*.085,radius*.88,.012,'wheel');
    torus(0xf65c75,0,0,s*.085,.24,.014,'wheel');
  }
  const cabins=[];
  for(let i=0;i<18;i++){
    const a=i*tau/18,x=radius*cos(a),y=radius*sin(a);
    bar(v(0,0,0),v(x,y,0),i%2?0x76c1ea:0xffd795,.011,'wheel');
    bar(v(x,y,-.111),v(x,y,.111),cream,.014,'wheel');
    for(let n=0;n<3;n++){
      const b=a+n*tau/54;
      ball(i%3?cream:mint,radius*cos(b),radius*sin(b),.089,.022,'wheel');
    }
    const k='car'+i;
    box(hues[i%6],0,-.123,0,.137,.066,.126,k);
    box(cream,0,-.07,0,.106,.05,.113,k);
    cyl(hues[i%6],0,-.032,0,.03,.097,.053,8,k);
    cabins.push([a,k]);
  }
  add(new T.CylinderGeometry(.149,.149,.255,32).rotateX(Math.PI/2),0xec5952,0,0,0,'wheel');
  ball(cream,0,0,.124,.095,'wheel');
  // A striped balloon on the horizon.
  for(let i=0;i<12;i++){
    const g=new T.SphereGeometry(.28,3,10,tau*i/12,tau/12,0,Math.PI*.90).scale(1,1.24,1);
    add(g,i%3===0?cream:i%3===1?0xf06061:0xfc9a32,0,0,0,'balloon');
  }
  for(const s of [-1,1])bar(v(s*.115,-.29,0),v(s*.052,-.448,0),cream,.006,'balloon');
  cyl(brass,0,-.489,0,.083,.06,.11,8,'balloon');
  const pieces={};
  for(const [key,shapes] of batches){
    const glow=key!=='shell';
    const mat=glow?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}):
      new T.MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.21});
    const piece=new T.Mesh(mergeGeometries(shapes),mat);
    for(const shape of shapes)shape.dispose();
    piece.name=key;pieces[key]=piece;root.add(piece);
  }
  pieces.wheel.position.copy(hub);
  root.userData.tick=(t,boost=0)=>{
    const phase=t*.124;
    pieces.wheel.rotation.z=phase;
    for(const [a,k] of cabins)pieces[k].position.set(hub.x+radius*cos(a+phase),hub.y+radius*sin(a+phase),hub.z);
    pieces.balloon.position.set(1.22+.04*sin(.47*t),2.18+.083*cos(t),-.55);
    for(let i=0;i<4;i++){
      const hit=Math.pow(.5+.5*cos(t*4-i*1.57),4);
      pieces['row'+i].material.color.setScalar(.88+.12*hit+boost*(.18+1.5*hit));
      pieces['row'+i].position.y=boost*hit*.115;
    }
    pieces.lamps.material.color.setScalar(.87+.1*cos(4*t)+boost*.56);
  };
  root.userData.tick(0);
  return root;
}
