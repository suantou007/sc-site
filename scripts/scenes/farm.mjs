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
    if(!shapes.has(key))shapes.set(key,make());
    return shapes.get(key);
  }
  function draw(g,c,matrix){
    const mat=matrix.premultiply(world), inv=mat.clone().invert().transpose();
    const rgb=new T.Color(c), {position:p,normal:n}=g.attributes;
    if(!batches.has(target))batches.set(target,{points:[],normals:[],colors:[],indices:[]});
    const buf=batches.get(target), offset=buf.points.length/3;
    for(let i=0;i<(g.index?.count ?? p.count);i++)buf.indices.push(offset+(g.index?g.index.getX(i):i));
    for(let i=0;i<p.count;i++) {
      pos.fromBufferAttribute(p,i).applyMatrix4(mat);
      normal.fromBufferAttribute(n,i).transformDirection(inv);
      buf.points.push(pos.x,pos.y,pos.z);
      buf.normals.push(normal.x,normal.y,normal.z);
      const ao=target===root&&pos.y>=.2 ? .66+Math.min(.34,(pos.y-.2)*1.6) : .96;
      if(g.attributes.color)rgb.fromBufferAttribute(g.attributes.color,i);
      buf.colors.push(rgb.r*ao,rgb.g*ao,rgb.b*ao);
    }
  }
  const box=(c,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>draw(geom('block',()=>new T.BoxGeometry()),c,compose(x,y,z,rx,ry,rz,w,h,d));
  const blade=(c,x,y,z,w,h,d,rz,ry=0)=>draw(geom('leaf',()=>new T.OctahedronGeometry()),c,compose(x,y,z,0,ry,rz,w,h,d));
  const choose=colors=>colors[Math.floor(random()*colors.length)];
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
  drum(0x7dae2c,0,.19,0,1.81,.047,1.77,84);
  // Bake stains and soft contact shadows into the grass. The gallery shares the
  // same lighting for all exhibits, so we keep these details in vertex colors.
  const grass=new T.RingGeometry(0,1.77,84,24).rotateX(-pi/2), turf=[];
  const p=grass.attributes.position,soil=new T.Color(0x91be36);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i);
    const f=.5+.22*Math.sin(x*12+z*3)+.12*Math.cos(x*28-z*21)+.15*Math.sin(28*z);
    let shade=1;
    for(const [a,b,w,d] of [[-.38,-.4,.83,.84],[.91,-.58,.53,.39],[-.8,.78,.63,.54],
                            [.68,.64,.34,.275],[1.21,.85,.26,.19],[-1.19,-.25,.55,.51]]){
      shade*=1-.8*Math.exp(-(((a-x)/w)**2+((b-z)/d)**2));
    }
    turf.push(soil.r*(.76+1.15*f)*shade,soil.g*(.94+.53*f)*shade,soil.b*(.68+.78*f));
  }
  grass.setAttribute('color',new T.Float32BufferAttribute(turf,3));
  draw(grass,0xffffff,compose(0,.216,0));
  // The edge exposes the dry-stone retaining wall beneath the orchard.
  for(let j=0;j<53;j++)group(0,0,0,j*full/53,()=>{
    const h=.084+random()*.032;
    box(choose([0x8c6652,0x9a6a46,0xb58a59,0xd1a962]),0,.098,1.75,.196,h,.092,.08*(random()-.5));
    oval(choose([0x738f18,0x689b19,0x7fb027]),0,.174,1.758,.128,.037+.027*random(),.081,0,5);
  });
  const pumpkin=(x,z,s)=>group(x,.218,z,0,()=>{
    for(let j=0;j<8;j++) {
      const a=j*pi/4;
      oval(j%2===0?0xf36b0c:0xff9111,.067*Math.sin(a),.098,.067*Math.cos(a),.073,.096,.073,0,6);
    }
    box(0x517217,0,.207,0,.04,.09,.035,.31);
  },0,s);
  // Mill, half-timbered annexe and illuminated sash windows.
  const yaw=.20, mx=-.31, mz=-.46;
  const terracotta=[0x9c3021,0xb53c1e,0xd34828,0xd75921,0xfb622c,0xf77832];
  const grayStone=[0xb69d82,0xd1b69b,0xe3be8d,0xa58a6c];
  function flowerBox(x,y,z,w) {
    box(cedar,x,y,z,w,.085,.108);
    for(let i=0;i<6;i++){
      const dx=x+(i-2.5)*w/6;
      box(i%2?oak:0xac562f,dx,y,z+.055,w/6-.005,.079,.015);
      blade(i%2?0x98be34:0x447529,dx,y+.069,z+.016,.043,.067,.055,(i-2.5)*-.55);
      oval([0xe84920,0xffbc33,0xffffff][i%3],dx,y+.072+random()*.034,z+.063,.031,.032,.028,0,5);
    }
    for(const s of [-1,1])box(cedar,x+s*w*.37,y-.062,z,.022,.07,.056,0,.57);
  }
  function windowPane(x,y,z,w,h) {
    box(0x4c231d,x,y,z,w+.044,h+.045,.041);
    box(0xe68117,x,y,z+.022,w,h,.014);
    box(0xffca4d,x,y+h*.13,z+.026,w*.9,h*.57,.011);
    box(cedar,x,y,z+.034,.014,h,.018);
    box(cedar,x,y,z+.034,w,.014,.018);
    box(ivory,x,y-h/2-.016,z+.02,w+.08,.031,.08);
    box(oak,x,y+h/2+.015,z+.014,w+.066,.021,.064);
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
    // Trusses follow the taper of the tower. A wraparound balcony clears the
    // sails and the cottage roof by stopping short of the shared wall.
    for(let j=0;j<8;j++)group(0,0,0,j*pi/4,()=>{
      for(const s of [-1,1]){
        box(cedar,s*.067,1.48,.423,.025,.218,.023,s*.69,-.1);
        box(oak,s*.137,.78,.488,.024,.3,.024,s*.36,-.11);
      }
      if(j!==6)for(let k=-1;k<=1;k++)group(0,0,0,k*pi/12,()=>{
        box(oak,0,.928,.556,.16,.039,.173);
        box(0xce8140,0,.941,.634,.171,.029,.046);
        box(cedar,.081,1.038,.606,.025,.197,.025);
        box(cedar,0,1.129,.608,.168,.028,.032);
        box(0xe8a452,0,1.144,.608,.172,.009,.035);
        box(oak,0,1.033,.608,.154,.017,.017);
        box(cedar,0,.846,.546,.039,.155,.044,0,.78);
      });
      for(let k=0;k<3;k++){
        const a=k+.5;
        group(0,0,0,a*pi/12,()=>{
          for(const h of [.257,.339])if(j!==7&&j!==0||k===(j===7?0:2)){
            box(choose(grayStone),0,h,.569,.146,.071,.055);
          }
          box(cedar,0,1.646,.465,.05,.119,.143,0,.53);
        });
      }
    });
    // Wide arched double door and brass handles
    for(const [r,z,c] of [[.192,.557,cedar],[.154,.575,0x18796d]]) {
      box(c,0,.413,z,2*r,.37,.047);
      drum(c,0,.595,z,r,.047,r,22,pi/2);
    }
    for(let j=-3;j<=3;j++)box(0x19483f,j*.043,.423,.601,.007,.343,.009);
    for(let j=0;j<13;j++)group(0,.596,.591,0,()=>{
      box(choose(grayStone),0,.187,0,.046,.052,.049);
    },(j-6)*pi/13);
    for(const s of [-1,1]){
      for(let j=0;j<5;j++)box(choose(grayStone),s*.186,.261+.074*j,.591,.05,.067,.049);
      box(cedar,s*.149,.437,.615,.015,.264,.013);
      for(const h of [.314,.546]){
        box(ink,s*.102,h,.614,.089,.016,.014);
        oval(gold,s*.065,h,.625,.007,.009,.008,0,4);
      }
    }
    box(0x49382d,0,.591,.605,.294,.018,.017);
    for(const x of [-.08,-.04,0,.04,.08])box(0xdf9637,x,.636,.606,.018,.068-Math.abs(x)*.38,.013);
    box(0x877464,0,.24,.656,.45,.061,.186);
    box(0xdfbe92,0,.273,.666,.449,.027,.179);
    for(let j of [-1,1])oval(gold,j*.034,.47,.617,.019);
    drum(0x5c241d,0,1.713,0,.545,.095,.54,32);
    drum(0xf5a74d,0,1.693,0,.557,.021,.557,38);
    // Shingles narrow at the upper end of each course to fit the round cap.
    for(let j=0;j<6;j++){
      const r=.535-j*.084, n=34-j*5, h=1.776+j*.083;
      drum(0x802a1f,0,h,0,r+.044,.1,r-.052,n);
      const tile=geom('shingle'+j,()=>{
        const g=new T.BoxGeometry(),v=g.attributes.position;
        for(let i=0;i<v.count;i++)v.setX(i,v.getX(i)*(r+v.getZ(i)*.109)*full/n*.95);
        return g;
      });
      for(let k=0;k<n;k++)group(0,0,0,(k+j*.5)*full/n,()=>{
        draw(tile,choose(terracotta),compose(0,h+.026,r+.006,.615,0,0,1,.043,.145));
      });
    }
    drum(gold,0,2.258,0,.108,.081,.056,16);
    oval(gold,0,2.305,0,.061,.064,.061);
    drum(cedar,0,2.434,0,.014,.214,.012,7);
    oval(gold,0,2.55,0,.025);
    for(let j=0;j<10;j++){
      const x=.015+.029*j, y=2.457+.023*Math.sin(16*x);
      const h=.128-.044*x-Math.max(0,j-6)*.027;
      for(const s of [-1,1])box(j===1?gold:0xe32614,x,y+s*(.065-h*.25),.044*Math.sin(18*x),.037,h/2,.019,0,0,-.59*Math.cos(18*x));
    }
    drum(cedar,0,1.62,.538,.076,.37,.068,14,pi/2);
    group(-.795,0,-.005,-.09,()=>{
      box(0xf6c37c,0,.653,0,.8,.875,.74);
      // Gable boards fill the triangular space beneath the tiled roof.
      for(let j=0;j<9;j++){
        const width=.753-.082*j;
        box(j%2===0?0xeeb779:0xf9c782,0,1.097+.027*j,0,width,.028,.74);
      }
      for(const a of [0,pi])group(0,0,0,a,()=>{
        box(cedar,0,1.17,.369,.034,.24,.042);
        for(const s of [-1,1]){
          box(cedar,s*.371,.633,.369,.066,.847,.05);
          box(cedar,s*.224,1.155,.454,.66,.076,.065,-.6*s);
          box(ivory,s*.224,1.155,.494,.66,.027,.02,-.6*s);
          box(cedar,s*.298,.965,.381,.027,.223,.031,-s*.75);
          const x=s*.274;
          for(let j=0;j<3;j++)box(j%2?0x146b60:0x228579,x+(j-1)*.037,.751,.393,.034,.34,.032);
          for(const y of [.62,.876])box(0x15493a,x,y,.414,.115,.028,.02);
          box(0x176a55,x,.751,.415,.027,.284,.018,.34*s);
        }
        box(cedar,0,1.05,.366,.797,.047,.054);
        windowPane(0,.744,.388,.336,.315);
        flowerBox(0,.529,.4,.446);
        drum(cedar,0,1.174,.405,.085,.044,.078,16,pi/2);
        drum(0xe79b36,0,1.174,.432,.065,.017,.065,16,pi/2);
        for(const s of [0,1])box(cedar,0,1.174,.447,.015,.14,.021,pi*s/2);
      });
      for(const s of [-1,1]) {
        box(0xb9210c,s*.229,1.177,0,.644,.082,.908,-.6*s);
        for(let j=0;j<6;j++)for(let k=-4;k<=4;k++){
          box(choose(terracotta),s*(.04+j*.089),1.377-j*.061,k*.104,.141,.042,.1,-.51*s);
        }
        box(cedar,s*.474,1.009,0,.065,.073,.935);
      }
      for(let j=-4;j<=4;j++)drum(choose(terracotta),0,1.4,.103*j,.047,.105,.044,9,pi/2);
      box(0x6f4431,0,.319,0,.816,.205,.751);
      for(let k=0;k<2;k++)for(let j=-2;j<=2;j++){
        for(const s of [-1,1])box(choose(grayStone),j*.155,.271+.098*k,s*.379,.146,.087,.059);
        box(choose(grayStone),-.4,.271+.098*k,j*.145,.051,.087,.135);
      }
      group(0,0,0,-pi/2,()=>{
        windowPane(0,.739,.415,.329,.346);
        flowerBox(0,.505,.427,.358);
        for(const s of [-1,1])box(cedar,s*.291,.716,.405,.032,.609,.028,.199*s);
      });
      box(0x983820,-.17,1.385,-.171,.14,.287,.163);
      box(0xf8c997,-.17,1.524,-.171,.19,.073,.209);
      drum(0x722a19,-.17,1.608,-.171,.067,.112,.055,9);
      drum(0xbd5835,-.17,1.661,-.171,.076,.022,.076,9);
      drum(ink,-.17,1.674,-.171,.055,.009,.055,9);
    });
  });
  // The only moving batch rotates around the actual axle.
  target=rotor;
  rotor.position.set(mx+Math.sin(yaw)*.69,1.62,mz+Math.cos(yaw)*.69);
  rotor.rotation.order='YXZ';rotor.rotation.y=yaw;
  for(let j=0;j<4;j++)group(0,0,0,0,()=>{
    box(cedar,0,.428,0,.052,.855,.052);
    for(let k=0;k<7;k++){
      const y=.259+k*.085;
      box(k===6?0xc82b16:k===5?0xf3a127:0xffefc6,-.114,y,-.006,.193,.077,.018,0,-.28);
      for(const s of [-1,1])box(0xad5621,-.103,y-.042,s*.024,.239,.013,.014);
    }
    for(const s of [-1,1]){
      box(oak,-.113,.812,s*.024,.23,.018,.018);
      for(const x of [-.213,-.11])box(cedar,x,.517,s*.021,.015,.615,.026);
      box(0xb56828,-.103,.288,s*.034,.018,.226,.017,-1.007);
    }
    for(const y of [.176,.535,.808])drum(gold,0,y,.03,.013,.014,.013,6,pi/2);
  },j*pi/2);
  drum(cedar,0,0,.017,.109,.094,.109,18,pi/2);
  drum(gold,0,0,.078,.072,.046,.054,16,pi/2);
  for(let i=0;i<8;i++)oval(gold,.087*Math.cos(i*pi/4),.087*Math.sin(i*pi/4),.066,.011,.011,.012,0,4);
  drum(cedar,0,0,.108,.032,.024,.029,8,pi/2);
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
  // Place leaves along the actual canopy, using alternating spirals so each
  // tree has a different silhouette from the back as well as from the front.
  function foliage(x,y,z,r,n,shade){
    const low=[0x275f2a,0x378034,0x689c27],high=[0x86b922,0x9cca28,0xb1cc27];
    oval(shade,x,y,z,r*.91,r*.95,r*.92,0,7);
    for(let i=0;i<n;i++){
      const v=2*(i+.5)/n-1,a=i*2.4+x*16;
      const q=Math.sqrt(1-v*v),dx=Math.cos(a)*q,dz=Math.sin(a)*q;
      const s=r*(.31+random()*.17),t=r*(.73+random()*.044);
      const u=x+t*dx,b=y+t*v,c=z+t*dz;
      const green=v+random()*.67>.37 ? (v>.65 ? high[2] : choose(high)) : choose(low);
      draw(geom('bough',()=>new T.DodecahedronGeometry()),green,
        compose(u,b,c,0,a,dx*.44,s,s*(.9+random()*.24),s*.93));
      if(i%2===0)for(const j of [-1,1]){
        blade(v>.2 ? 0xc2d933 : 0x87ae1d,u+s*dx*.84,b+s*v*.89,c+s*dz*.86,
          s*.36,s*.54,s*.22,.7*j,-a);
      }
    }
  }
  // Apple orchard, a short bent gate and an understory of little shrubs.
  function tree(x,z,s) {
    group(x,.215,z,0,()=>{
      drum(cedar,0,.436,0,.107,.892,.064,9);
      for(let j=0;j<5;j++)group(0,0,0,full*j/5,()=>{
        box(oak,.142,.602,0,.061,.475,.068,-.76);
        box(cedar,.085,.053,0,.193,.064,.073,-.44);
        blade(0x4d7a1f,.147,.07,0,.048,.17,.025,-.73);
      });
      for(let [a,b,c,d,color] of [[0,.98,-.16,.438,0x356226],[.27,.94,0,.35,0x448625],[-.25,1,.039,.35,0x62901a],
        [.125,1.24,.055,.286,0x6e9e27],[-.111,1.35,-.047,.327,0x79ac26],[.008,1.045,.214,.259,0x6a8c25]]) {
        foliage(a,b,c,d,Math.round(10+12*s),color);
      }
      for(let [x,y,z] of [[-.37,.93,.392],[-.094,1.16,.463],[.235,.879,.369],[.44,1.027,.326],[.16,1.381,.322],[-.265,1.39,.264],
        [.42,.89,-.309],[-.54,.936,-.147],[-.14,.84,-.553],[.094,1.167,-.585],[-.202,1.406,-.357],[-.451,1.22,-.174]]){
        oval(0xed2811,x,y,z,.076,.081,.075,0,6);
        box(cedar,x,y+.078,z,.014,.058,.014,.147);
        blade(0x296214,x+.031,y+.088,z,.066,.029,.038,.53);
      }
    },0,s);
  }
  tree(1.035,-.55,1.02);tree(.416,-1.13,.66);tree(-1.4,.246,.5);
  for(let j=0;j<31;j++){
    const a=.99+j*.143, r=1.47+.076*random(), q=.127+random()*.136;
    if(j>9&&j<14)continue;
    const x=Math.sin(a)*r,z=Math.cos(a)*r;
    foliage(x,.311,z,q,6,[0x458014,0x7aab19,0x65991d][j%3]);
    for(let i=0;i<3;i++) {
      const dy=q*.52+.035*i;
      oval(i===1?0xffefe2:0xf97a3f,x+Math.sin(a+.55*i)*q*.82,.298+dy,z+Math.cos(a+.55*i)*q*.82,.025,.026,.025,0,4);
    }
  }
  function fence(x,z,a,n) {
    group(x,.218,z,a,()=>{
      for(let i=0;i<n;i++){
        box(ivory,i*.24,.167,0,.067,.333,.063);
        drum(0xf2c483,i*.24,.358,0,.052,.058,0,4);
        if(i)for(const y of [.099,.242]){
          box(0xffdd98,i*.24-.117,y,0,.245,.049,.047);
          drum(cedar,i*.24,y,.033,.009,.012,.009,5,pi/2);
        }
      }
    });
  }
  fence(.555,.071,-.09,5);fence(1.511,.156,-1.835,4);fence(-1.49,.215,-1.183,4);
  // A harvest cart sits at the opening in the hedge behind the mill.
  group(.728,.216,-1.182,-.476,()=>{
    box(cedar,0,.14,0,.466,.035,.264);
    for(const s of [-1,1]){
      box(cedar,.364,.151,s*.096,.372,.034,.034,.045);
      for(const j of [-1,1])box(cedar,j*.227,.23,s*.132,.025,.225,.025);
      for(let k=0;k<3;k++){
        box(0xc5813d,0,.18+k*.064,s*.132,.437,.049,.021);
        box(0xb57639,s*.222,.18+k*.064,0,.019,.049,.25);
      }
      drum(cedar,0,.128,s*.168,.136,.048,.136,15,pi/2);
      drum(0x51301c,0,.128,s*.196,.109,.014,.109,15,pi/2);
      for(let k=0;k<5;k++)box(0xd68739,0,.128,s*.207,.216,.015,.019,k*pi/5);
      drum(gold,0,.128,s*.219,.029,.027,.034,7,pi/2);
    }
    for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++)
      oval(choose([0xd72f11,0xf36c0a,0xfea80d]),j*.081,.33+random()*.054,k*.085,.054,.054,.054,0,5);
  });
  // Wheat rows, a pumpkin patch and stepping stones.
  group(-.816,.217,.724,.208,()=>{
    for(let i=-2;i<=2;i++) {
      box(0x975421,0,.019,i*.148,1.012,.046,.115);
      for(let j=0;j<11;j++) {
        const x=(j-5)*.091+random()*.027, z=i*.148+random()*.03;
        const h=.174+random()*.129;
        box(0xc98508,x,h*.5,z,.014,h,.016,.083);
        const color=choose([0xf9ad10,0xffc61c,0xffe454]);
        for(let k=0;k<4;k++){
          for(const s of [-1,1]){
            blade(k<2?color:0xffdc5b,x-.015-k*.009+.018*s,h-.015+k*.034,z+s*.011,
              .023,.047,.025,-s*.51);
          }
        }
        blade(0xffde5b,x-.057,h+.117,z,.019,.055,.017,.278);
        for(const s of [-1,1])blade(s<0?0xb59017:0x9ba824,x+.03*s,h*.497,z,.026,.121,.014,-s*.483);
      }
    }
  });
  for(let j=0;j<10;j++) {
    const x=-.119+Math.sin(j*.58)*.14;
    const z=.232+.153*j;
    oval(j%2?0xe2bb89:0xc69970,x,.222+j*.001,z,.18,.025,.117,.0,9);
    for(let k=0;k<4;k++){
      const side=k%2?-1:1;
      oval(choose(grayStone),x+(.176+.067*random())*side,.221,z+.086*random(),.022,.014,.021,0,5);
      if(j>2)blade(choose([0x89ab22,0x63871b,0xc3cb1c]),x+(.22+.09*random())*side,.239,z+.132*random(),.014,.039,.015,.48*side);
    }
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
    for(let i=-1;i<=1;i++)blade(i===0?0x538a21:0x6c9b19,x+i*.024,.216+h*.43,z,.017,h*.68,.014,-i*.49);
    if(j%3===0)oval([0xffdda0,0xff492c,0xffc120][j%7%3],x,.215+h,z,.037,.035,.037,0,5);
  }
  for(let j=0;j<280;j++){
    const x=random()*3-1.5,z=random()*2.1-.48;
    if(x*x+z*z>2.89||Math.abs(x+.119-Math.sin((z-.232)*3.79)*.14)<.222)continue;
    const h=.016+.044*random();
    for(const d of [-1,1])blade(choose([0x95c328,0xb3d325,0x527b18,0xacb51a]),x+d*.015,.219+h*.38,z,.015,h,.009,-.55*d,j);
  }
  for(const [group,{points,normals,colors,indices}] of batches){
    const g=new T.BufferGeometry();
    g.setIndex(indices);
    for(const [name,array] of [['position',points],['normal',normals],['color',colors]])
      g.setAttribute(name,new T.Float32BufferAttribute(array,3));
    const mesh=new T.Mesh(g,material);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  return root;
}
