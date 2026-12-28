// Pastoral Dreams • a tiny orchard, pasture and working mill, modelled in metres.
import * as T from 'three';

export function buildFarm() {
  const root=new T.Group(), rotor=new T.Group(), pi=Math.PI, full=2*pi;
  root.name='Pastoral Dreams';
  let seed=31202;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const ivory=0xffecc1, oak=0x98471e, cedar=0x67341e, ink=0x301d21, gold=0xf9ac25;
  const batches=new Map(), world=new T.Matrix4(), tmp=new T.Matrix4(), pos=new T.Vector3(), normal=new T.Vector3();
  const shapes=new Map(), material=new T.MeshStandardMaterial({vertexColors:true,roughness:.8});
  let target=root;
  function compose(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
    return tmp.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz));
  }
  function group(x,y,z,yaw,fn,rz=0,scale=1) {
    const prev=world.clone();
    world.multiply(compose(x,y,z,0,yaw,rz,scale,scale,scale));
    fn();world.copy(prev);
  }
  function geom(key,make){
    if(!shapes.has(key))shapes.set(key,make().toNonIndexed());
    return shapes.get(key);
  }
  function draw(g,c,matrix){
    const mat=matrix.premultiply(world), inv=mat.clone().invert().transpose();
    const rgb=new T.Color(c), {position:p,normal:n}=g.attributes;
    if(!batches.has(target))batches.set(target,{points:[],normals:[],colors:[]});
    const buf=batches.get(target);
    for(let i=0;i<p.count;i++) {
      pos.fromBufferAttribute(p,i).applyMatrix4(mat);
      normal.fromBufferAttribute(n,i).transformDirection(inv);
      buf.points.push(pos.x,pos.y,pos.z);
      buf.normals.push(normal.x,normal.y,normal.z);
      const ao=target===root&&pos.y>=.2 ? .76+Math.min(.24,(pos.y-.2)*1.32) : .96;
      buf.colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao);
    }
  }
  const box=(c,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>draw(geom('block',()=>new T.BoxGeometry()),c,compose(x,y,z,rx,ry,rz,w,h,d));
  function oval(c,x,y,z,w,h=w,d=w,rz=0,n=7){
    draw(geom('sphere'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.65))),c,compose(x,y,z,0,0,rz,w,h,d));
  }
  function drum(c,x,y,z,r,h,top=r,n=14,rx=0){
    const f=top/r;
    draw(geom('drum'+n+'/'+f,()=>new T.CylinderGeometry(f,1,1,n)),c,compose(x,y,z,rx,0,0,r,h,r));
  }
  // Chamfered turf, earth strata and the foot of the diorama.
  drum(0x593520,0,.032,0,1.66,.064,1.76,64);
  drum(0xa96630,0,.096,0,1.76,.07,1.79,64);
  drum(0x4c851d,0,.145,0,1.79,.06,1.81,64);
  drum(0x9ebf2c,0,.192,0,1.81,.047,1.77,64);
  const pumpkin=(x,z,s)=>group(x,.218,z,0,()=>{
    for(let j=0;j<8;j++) {
      const a=j*pi/4;
      oval(j%2===0?0xf36b0c:0xff9111,.067*Math.sin(a),.098,.067*Math.cos(a),.073,.096,.073,0,6);
    }
    box(0x517217,0,.207,0,.04,.09,.035,.31);
  },0,s);
  // Mill, half-timbered annexe and illuminated sash windows.
  const yaw=.20, mx=-.31, mz=-.46;
  function windowPane(x,y,z,w,h) {
    box(cedar,x,y,z,w+.044,h+.045,.041);
    box(0xffac25,x,y,z+.022,w,h,.014);
    box(cedar,x,y,z+.034,.014,h,.018);
    box(cedar,x,y,z+.034,w,.014,.018);
    box(ivory,x,y-h/2-.016,z+.02,w+.08,.031,.08);
  }
  group(mx,0,mz,yaw,()=>{
    drum(ivory,0,.968,0,.56,1.51,.39,24);
    for(const [y,r,h,c] of [[.292,.578,.148,cedar],[.384,.556,.046,oak],[.935,.506,.048,cedar],[1.655,.431,.107,cedar]])
      drum(c,0,y,0,r,h,r,24);
    for(let j=0;j<8;j++)group(0,0,0,(j+.5)*pi/4,()=>{
      box(oak,0,.98,.476,.037,1.32,.025,0,-.113);
      windowPane(0,1.223,.445,.115,.187);
      if(j>0&&j<7)windowPane(0,.61,.514,.14,.212);
    });
    // Wide arched double door and brass handles
    for(const [r,z,c] of [[.192,.557,cedar],[.154,.575,0x18796d]]) {
      box(c,0,.413,z,2*r,.37,.047);
      drum(c,0,.595,z,r,.047,r,22,pi/2);
    }
    for(let j=-3;j<=3;j++)box(0x19483f,j*.043,.423,.601,.007,.343,.009);
    for(let j of [-1,1])oval(gold,j*.034,.47,.617,.019);
    drum(0x5c241d,0,1.713,0,.545,.095,.54,32);
    for(let j=0;j<5;j++) {
      const r=.566-j*.103;
      drum([0xe74227,0xc8251a,0xf54929,0xd6220e,0xff5630][j],0,1.804+j*.097,0,r,.119,r-.128,32);
    }
    oval(gold,0,2.25,0,.061,.079,.061);
    box(cedar,0,2.337,0,.017,.18,.017);
    box(0xea2814,.105,2.37,0,.211,.099,.025,.09);
    drum(cedar,0,1.62,.538,.076,.37,.068,14,pi/2);
    group(-.795,0,-.005,-.09,()=>{
      box(0xf6c37c,0,.653,0,.8,.875,.74);
      // Gable boards fill the triangular space beneath the tiled roof.
      for(let j=0;j<9;j++){
        const width=.753-.082*j;
        box(j%2===0?0xeeb779:0xf9c782,0,1.097+.027*j,0,width,.028,.74);
      }
      box(cedar,0,1.17,.369,.034,.24,.042);
      for(const s of [-1,1]) {
        box(cedar,s*.371,.633,.369,.066,.847,.05);
        box(0xb9210c,s*.229,1.177,0,.644,.082,.908,-.6*s);
        for(let j=0;j<5;j++)
          box(j%2?0xe63618:0xf75523,s*(.047+j*.104),1.342-j*.071,0,.155,.05,.907,-.6*s);
        box(ivory,s*.224,1.155,.454,.66,.05,.044,-.6*s);
      }
      box(cedar,0,1.05,.366,.797,.047,.054);
      box(cedar,0,.319,0,.816,.205,.751);
      windowPane(0,.744,.388,.336,.315);
      box(0x983820,-.17,1.385,-.171,.14,.287,.163);
      box(0xf8c997,-.17,1.524,-.171,.19,.073,.209);
    });
  });
  // The only moving batch rotates around the actual axle.
  target=rotor;
  rotor.position.set(mx+Math.sin(yaw)*.69,1.62,mz+Math.cos(yaw)*.69);
  rotor.rotation.order='YXZ';rotor.rotation.y=yaw;
  for(let j=0;j<4;j++)group(0,0,0,0,()=>{
    box(cedar,0,.411,0,.043,.821,.042);
    box(0xffedb9,-.106,.518,-.014,.192,.564,.023);
    for(let k=0;k<=6;k++)box(oak,-.099,.239+k*.095,.007,.213,.018,.024);
    for(const x of [-.2,-.102])box(oak,x,.523,.007,.018,.585,.026);
    box(0xd52f15,-.101,.769,.003,.161,.052,.019);
  },j*pi/2);
  drum(cedar,0,0,.017,.109,.094,.109,18,pi/2);
  drum(gold,0,0,.078,.072,.046,.054,16,pi/2);
  target=root;
  root.add(rotor);
  root.userData.hub=rotor.position.clone();
  rotor.name='Mill sails';
  // A gust uses the original 2.85 s close-up effect from museum/inspection.js.
  // Keep the petals dormant until requested so static framing sees only the model.
  const duration=2.85;
  let clock=0, windStart=null, extra=0, petals;
  const leaf=new T.Object3D();
  function createPetals(){
    const m=new T.InstancedMesh(new T.SphereGeometry(1,5,4),
      new T.MeshBasicMaterial({toneMapped:false}),25);
    m.name='Windblown petals';
    m.frustumCulled=false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    for(let i=0;i<m.count;i++){
      m.setColorAt(i,new T.Color([0xefda90,0xffc65d,0xbada72,0xffe9b4][i%4]));
    }
    root.add(m);
    return m;
  }
  const gustTime=t=>9*duration/pi*(1-Math.cos(pi*Math.min(1,Math.max(0,t/duration))));
  root.userData.blowWind=(at=clock)=>{
    if(windStart!==null)extra+=gustTime(at-windStart);
    windStart=at;
  };
  root.userData.tick=t=>{
    clock=t;
    const dt=windStart===null?0:Math.max(0,t-windStart);
    rotor.rotation.z=.64+(t+extra+gustTime(dt))*.55;
    if(windStart===null)return;
    if(dt>=duration){
      extra+=gustTime(duration);
      windStart=null;
      if(petals){petals.visible=false;petals.count=0;petals.boundingBox=null;}
      return;
    }
    if(!petals)petals=createPetals();
    const power=Math.sin(pi*dt/duration);
    petals.visible=true;
    petals.count=25;
    for(let i=0;i<petals.count;i++){
      const a=dt/duration*4.4+i*2.42;
      leaf.position.set(Math.cos(a)*1.6,.32+dt*.75+Math.sin(a*2+i)*.32,Math.sin(a)*1.6);
      leaf.scale.set(.064*power,.009*power,.024*power);
      leaf.rotation.set(a*2,a,a*.73);
      leaf.updateMatrix();
      petals.setMatrixAt(i,leaf.matrix);
    }
    petals.instanceMatrix.needsUpdate=true;
    petals.boundingBox=null;
  };
  root.userData.tick(0);
  // Apple orchard, a short bent gate and an understory of little shrubs.
  function tree(x,z,s) {
    group(x,.215,z,0,()=>{
      drum(cedar,0,.436,0,.107,.892,.064,9);
      for(let j of [-1,1])box(oak,j*.142,.655,0,.086,.475,.075,-j*.76);
      for(let [a,b,c,d,color] of [[0,1.014,-.16,.477,0x3e7719],[.27,.94,0,.342,0x8eba17],[-.25,1,.039,.36,0x6dad20],
        [.125,1.24,.055,.298,0x94ce2f],[-.111,1.35,-.047,.339,0xc5d929],[.008,1.045,.214,.266,0x579e24]]) {
        oval(color,a,b,c,d,d*1.055,d,0,10);
      }
      for(let [x,y,z] of [[-.37,.93,.361],[-.094,1.16,.438],[.241,.929,.324],[.44,1.027,.264],[.14,1.381,.299],[-.265,1.39,.249]]) {
        oval(0xe32c11,x,y,z,.077,.089,.075);
        oval(0x285512,x+.023,y+.083,z,.053,.027,.044,.53);
      }
    },0,s);
  }
  tree(1.035,-.55,1.02);tree(.416,-1.13,.66);tree(-1.4,.246,.5);
  for(let j=0;j<31;j++){
    const a=.99+j*.143, r=1.47+.076*random(), q=.127+random()*.136;
    oval([0x458014,0x87b124,0xb0d421][j%3],Math.sin(a)*r,.311,Math.cos(a)*r,q,q*1.14,q);
  }
  function fence(x,z,a,n) {
    group(x,.218,z,a,()=>{
      for(let i=0;i<n;i++){
        box(ivory,i*.24,.167,0,.067,.333,.063);
        drum(0xf2c483,i*.24,.358,0,.052,.058,0,4);
        if(i)for(const y of [.099,.242])box(0xffdd98,i*.24-.117,y,0,.245,.049,.047);
      }
    });
  }
  fence(.555,.071,-.09,5);fence(1.511,.156,-1.835,4);fence(-1.49,.215,-1.183,4);
  // Wheat rows, a pumpkin patch and stepping stones.
  group(-.816,.217,.724,.208,()=>{
    for(let i=-2;i<=2;i++) {
      box(0x975421,0,.019,i*.148,1.012,.046,.115);
      for(let j=0;j<11;j++) {
        const x=(j-5)*.091+random()*.027, z=i*.148+random()*.03;
        const h=.174+random()*.129;
        box(0xda9914,x,h*.5,z,.016,h,.018,.05);
        oval([0xfcaf0e,0xffcd21,0xffe454][(i+j+3)%3],x-.024,h,z,.039,.092,.042,.314,5);
        box(0xd2b226,x+.028,h*.497,z,.03,.135,.021,-.547);
      }
    }
  });
  for(let j=0;j<10;j++) {
    const x=-.119+Math.sin(j*.58)*.14;
    oval(j%2?0xe2bb89:0xc69970,x,.219+j*.001,.213+.158*j,.18,.025,.12,.0,9);
  }
  pumpkin(-.733,1.395,.958);pumpkin(-.537,1.439,.75);pumpkin(-.97,1.259,.72);
  // A pair of woolly sheep, each tuft placed in local space around its body.
  function sheep(x,z,s,yaw) {
    group(x,.218,z,yaw,()=>{
      for(const dx of [-.118,.118])for(const dz of [-.142,.142]) {
        drum(ink,dx,.095,dz,.034,.183,.031,6);
      }
      oval(ivory,0,.292,0,.217,.217,.288,0,10);
      for(let i=-1;i<2;i++)for(let j=0;j<7;j++) {
        const a=j*full/7;
        oval(0xfff5ce,Math.sin(a)*.125,.296+Math.cos(a)*.119,i*.155,.129,.127,.139,0,7);
      }
      oval(0x442b25,0,.338,.304,.158,.178,.147,0,11);
      for(const j of [-1,1]){
        oval(cedar,j*.174,.398,.283,.097,.051,.061,j*.371);
        oval(ivory,j*.061,.378,.439,.033,.042,.025);
        oval(ink,j*.061,.38,.456,.018,.023,.014);
        oval(0xffdbc2,j*.031,.285,.442,.047,.032,.017);
      }
      for(const j of [-1,0,1])oval(ivory,j*.071,.494,.318,.071,.075,.084);
      oval(ink,0,.294,.457,.023,.018,.016);
      drum(gold,0,.173,.312,.047,.065,.026,7);
    },0,s);
  }
  sheep(.678,.659,.968,-.39);sheep(1.179,.85,.656,-.91);
  // Daisies and poppies dot the edge of the pasture.
  for(const [x,z] of [[.24,1.22],[.4,1.281],[.5,1.156],[.655,1.256],[.906,1.098],[.22,1.463],[.339,.343],[.483,.225],[1.22,.324],[1.36,.421],[-1.434,.663],[-1.268,.914],[-.381,1.331]]){
    const h=.29+random()*.123;
    box(0x568b0f,x,h*.5+.103,z,.019,h-.206,.017);
    for(let i of [-1,1])oval(0x629e1f,x+i*.033,h-.05,z,.057,.024,.028,i*.61,5);
    const color=random()>.5?0xff4521:0xfff7d4;
    for(let j=0;j<5;j++){
      const a=j*full/5;
      oval(color,x+.035*Math.sin(a),h+.027*Math.cos(a),z-.021*Math.cos(a),.028,.028,.024,0,5);
    }
    oval(0xffba16,x,h+.007,z+.014,.029,.026,.021,0,5);
  }
  for(let j=0;j<75;j++) {
    const a=random()*full,r=1.55+random()*.155,x=Math.sin(a)*r,z=Math.cos(a)*r;
    if(x>-.44&&x<.133&&z>1.3)continue;
    const h=.046+.073*random();
    for(let i=-1;i<=1;i++)box(i===0?0x538a21:0x6c9b19,x+i*.024,.216+h*.48,z,.021,h,.017,-i*.39);
    if(j%3===0)oval([0xffdda0,0xff492c,0xffc120][j%7%3],x,.215+h,z,.037,.035,.037,0,5);
  }
  for(const [group,{points,normals,colors}] of batches){
    const g=new T.BufferGeometry();
    for(const [name,array] of [['position',points],['normal',normals],['color',colors]])
      g.setAttribute(name,new T.Float32BufferAttribute(array,3));
    const mesh=new T.Mesh(g,material);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  return root;
}
