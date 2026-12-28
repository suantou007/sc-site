import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Restored from museum/shanhai.js at 44de4a7.
// 山海图鉴 — a carved jade dragon, a vermilion sun and a landscape in miniature.
export function buildDragon() {
  const group=new T.Group(), tau=2*Math.PI;
  group.name='山海图鉴';
  const v=(...p)=>new T.Vector3(...p);
  const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.13});
  const gilding=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.64});
  const matte=new T.MeshStandardMaterial({vertexColors:true,roughness:.86});
  const light=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const gold=0xf6b746, pale=0xffdc88, ivory=0xffefd3, dark=0x162336;
  const jade=0x15b59e, blue=0x06616a, mint=0x7febbd, coral=0xb33415;
  const batches=new Map();
  let pose=null;
  function add(g,c,material=enamel) {
    if(pose)g.applyMatrix4(pose);
    const n=g.attributes.position.count, data=new Float32Array(n*3);
    const color=typeof c==='function'?null:new T.Color(c);
    for(let i=0;i<n;i++) (color||c(i,g.attributes.position)).toArray(data,i*3);
    g.setAttribute('color',new T.Float32BufferAttribute(data,3));
    g.clearGroups();
    if(!batches.has(material))batches.set(material,[]);
    // Flat-shaded crags and foliage share the same non-indexed batch.
    batches.get(material).push(g.index && material===matte ? g.toNonIndexed():g);
  }
  function orb(c,x,y,z,a,b=a,d=a,r=0,m=enamel,k=10) {
    add(new T.SphereGeometry(1,k,Math.ceil(.61*k)).scale(a,b,d).rotateZ(r).translate(x,y,z),c,m);
  }
  function stroke(c,pts,rad,m=enamel,n=7,k=6) {
    const line=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:v(...p)));
    line.arcLengthDivisions=32;
    const g=new T.TubeGeometry(line,n,1,k,false), a=g.attributes.position;
    const p=v();
    for(let i=0;i<=n;i++) {
      const center=line.getPointAt(i/n);
      const t=i/n*(rad.length-1), f=Math.floor(t);
      const r=rad[f]+((rad[f+1]??rad[f])-rad[f])*(t-f);
      for(let j=0;j<=k;j++) {
        const ix=i*(k+1)+j;
        p.fromBufferAttribute(a,ix).sub(center).multiplyScalar(r).add(center);
        a.setXYZ(ix,p.x,p.y,p.z);
      }
    }
    add(g,c,m);
  }
  // Water, a stepped bronze lip, and the rising sun.
  for(const [r,h,y,c] of [[1.46,.09,.045,dark],[1.48,.026,.095,gold],[1.45,.07,.14,blue],[1.42,.01,.18,jade]])
    add(new T.CylinderGeometry(r,r,h,64).translate(0,y,0),c,c===gold?gilding:enamel);
  for(const r of [1.39,1.32,1.19,.98,.65])
    add(new T.TorusGeometry(r,.008,4,52).rotateX(Math.PI/2).translate(0,.186,0),r>1.35?gold:mint);
  const sun=[-.68,1.95,-.73];
  const disc=light.clone();
  add(new T.CylinderGeometry(.545,.545,.064,64).rotateX(Math.PI/2).translate(...sun),
    (i,a)=>new T.Color(0xff401a).lerp(new T.Color(0xffac46),.55*(2.5-a.getY(i))),disc);
  for(const r of [.544,.589])add(new T.TorusGeometry(r,.011,5,64).translate(...sun),pale,gilding);
  let seed=332;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  function crag(x,z,h,r) {
    const g=new T.CylinderGeometry(.09*r,r,h,9,5,false),a=g.attributes.position;
    for(let i=0;i<a.count;i++) {
      const f=.5+a.getY(i)/h, d=1+.14*Math.sin(21*f+x)+.084*Math.sin(6*a.getZ(i));
      a.setXYZ(i,x+a.getX(i)*d+f*f*r*.36,a.getY(i)+h*.5+.179,z+a.getZ(i)*d);
    }
    const rock=g.toNonIndexed();
    rock.computeVertexNormals();
    const darkStone=new T.Color(0x15374e), brightStone=new T.Color(0x409897), moss=new T.Color(0xc1d166);
    add(rock,(i,p)=>{
      // The stored Float32 base height may round just below .179.
      const f=Math.max(0,(p.getY(i)-.179)/h);
      return darkStone.clone().lerp(brightStone,Math.pow(f,1.5)).lerp(moss,Math.max(0,(f-.8)*4));
    },matte);
  }
  for(const [x,z,h,r] of [[.16,-.58,1.49,.57],[.64,-.36,1.15,.44],[-.22,-.42,1.16,.41],[-.61,-.14,.76,.5],[.23,.07,.93,.57],[.92,.13,.58,.38],[-.18,.27,.61,.38]]) {
    crag(x,z,h,r);
    for(let j=0;j<5;j++){
      const a=tau*j/5;
      crag(x+.72*r*Math.cos(a),z+.72*r*Math.sin(a),h*(.37+.52*rnd()),r*.45);
    }
  }
  function pine(x,y,z,s) {
    pose=new T.Matrix4().makeScale(s,s,s).setPosition(x,y,z);
    stroke(0x512e2b,[[0,-.08,0],[.026,.1,0],[-.04,.17,0],[.037,.29,0]],[.036,.024,.016,.008],matte);
    for(const [a,b,w] of [[.155,.165,.14],[-.118,.225,.124],[.023,.305,.127]]) {
      stroke(0x542d24,[[0,b-.07,0],[a*.8,b-.047,0],[a,b,0]],[.013,.01,.007],matte,4,5);
      orb(0x0c5048,a,b,0,w,.045,w*.82,0,matte,7);
      orb(0x619c44,a,b+.024,0,w*.94,.042,w*.72,0,matte,7);
      for(let i=0;i<6;i++){
        const theta=tau*i/6,d=w*(.26+.31*rnd());
        orb(i%2?0x85b348:0x578a3e,a+Math.cos(theta)*d,b+.038+rnd()*.015,Math.sin(theta)*d,w*.46,.024,w*.34,0,matte,5);
      }
    }
    pose=null;
  }
  pine(.35,1.63,-.58,.9);pine(-.91,.58,.05,1.4);pine(.75,.74,.17,.87);
  // A single transported frame carries the scales, ventral plates, and gilt fins.
  const spine=new T.CatmullRomCurve3([
    [.27,1.99,.46],[.68,2.06,.23],[1.16,1.88,.055],[1.37,1.45,.14],[1.19,1.06,.63],
    [.6,.88,1.06],[-.06,.8,1.16],[-.74,.58,.99],[-1.23,.64,.59],[-1.38,.97,.14],
    [-1.19,1.24,-.08],[-.85,1.29,-.16],[-.64,1.09,-.2],[-.68,.9,-.21],[-.85,.86,-.2]
  ].map(p=>v(...p)));
  const segments=114,sides=24;
  const radius=t=>.21*Math.pow(1-t,.64)+.032;
  const skin=new T.TubeGeometry(spine,segments,1,sides,false), pos=skin.attributes.position;
  const frame=(i,angle,r)=>spine.getPointAt(i/segments)
      .addScaledVector(skin.normals[i],Math.cos(angle)*r)
      .addScaledVector(skin.binormals[i],Math.sin(angle)*r);
  const up=Math.atan2(skin.binormals[0].y,skin.normals[0].y);
  for(let i=0;i<=segments;i++) {
    const r=radius(i/segments);
    for(let j=0;j<=sides;j++){
      const theta=up+tau*j/sides, ix=i*(sides+1)+j;
      const p=frame(i,theta,r);
      pos.setXYZ(ix,p.x,p.y,p.z);
    }
  }
  skin.computeVertexNormals();
  add(skin,i=>{
    const j=i%(sides+1), y=Math.abs(j-sides/2);
    return new T.Color(y<3?ivory:y===3?gold:y===4?mint:y<9?jade:blue);
  });
  for(let i=2;i<segments-3;i+=3) {
    const r=radius(i/segments);
    stroke(gold,[frame(i-1,up,r*.91),frame(i,up,r*1.5),frame(i+2,up,r*1.76)],[r*.32,r*.17,.001],gilding,4,5);
  }
  // Join adjacent scallops over the flank, following the curvature of the spine.
  for(let i=1;i<segments-4;i+=3) {
    for(const sign of [-1,1]) {
      const path=[];
      for(let j=0;j<=24;j++) {
        const d=i+Math.sin(Math.PI*(j%6)/6)*1.09;
        const r=radius(d/segments),theta=up+sign*(.395+j*.074);
        const k=Math.floor(d);
        path.push(frame(k,theta,r*1.008).lerp(frame(k+1,theta,r*1.008),d-k));
      }
      const w=radius(i/segments)*.027;
      stroke(i%6===1?mint:pale,path,[.001,w,w,w,.001],enamel,24,4);
    }
  }
  // The head is modelled facing local +Z. Pair the brows, branched horns, fangs and whiskers.
  pose=new T.Matrix4().makeRotationFromEuler(new T.Euler(.18,-1.05,-.03,'YXZ')).setPosition(.27,1.99,.46);
  orb(jade,0,.01,.03,.281,.263,.31,0,enamel,18);
  orb(blue,0,-.086,.25,.212,.135,.268,0,enamel,14);
  orb(jade,0,.017,.309,.172,.135,.232,0,enamel,14);
  orb(mint,0,.022,.505,.194,.105,.126,0,enamel,14);
  orb(coral,0,-.139,.368,.18,.048,.231,0,matte,12);
  orb(ivory,0,-.195,.357,.157,.054,.24,0,enamel,14);
  orb(0x11645b,0,.216,.148,.058,.048,.073);
  orb(gold,0,.238,.164,.04,.034,.048,0,gilding);
  for(const s of [-1,1]) {
    stroke(gold,[[s*.027,.238,.132],[s*.089,.258,.066],[s*.071,.281,-.047],[s*.02,.298,-.211]],[.012,.019,.021,.001],gilding);
    for(let i=0;i<6;i++){
      const f=i/5;
      stroke(i%2?gold:coral,[[s*.18,.146-f*.26,.03],[s*.305,.175-.37*f,-.09],[s*(.31+.033*f),.237-.53*f,-.236],[s*.255,.35-.58*f,-.49+.089*f]],[.079,.096,.048,.001],i%2?gilding:enamel,9,7);
    }
    stroke(gold,[[s*.15,.163,0],[s*.21,.32,-.028],[s*.218,.392,-.204],[s*.298,.535,-.345]],[.082,.055,.034,.001],gilding,10,7);
    stroke(pale,[[s*.216,.36,-.105],[s*.273,.436,-.074],[s*.305,.554,-.106]],[.037,.024,.001],gilding);
    stroke(pale,[[s*.207,.41,-.219],[s*.182,.516,-.194],[s*.174,.555,-.198]],[.03,.019,.001],gilding);
    orb(blue,.176*s,.059,.211,.101,.097,.094);
    orb(gold,.191*s,.062,.231,.089,.078,.084);
    orb(dark,.222*s,.062,.27,.055,.058,.047);
    orb(ivory,.24*s,.088,.292,.019,.019,.017,0,light,7);
    orb(blue,.101*s,.088,.569,.048,.034,.04);
    stroke(pale,[[.105*s,.11,.29],[s*.21,.15,.229],[s*.305,.188,.139],[s*.34,.259,.035]],[.053,.056,.035,.001],gilding);
    stroke(ivory,[[.133*s,-.063,.468],[.147*s,-.124,.46],[.143*s,-.17,.426]],[.036,.023,0],enamel,5);
    stroke(pale,[[s*.129,.019,.528],[s*.257,.006,.541],[s*.37,-.084,.452],[s*.531,-.18,.221],[s*.697,-.106,.143],[s*.779,.07,.154]],[.027,.021,.016,.012,.003],gilding,19);
    stroke(gold,[[.078*s,-.193,.452],[.126*s,-.286,.38],[.136*s,-.366,.256],[.123*s,-.47,.311]],[.051,.056,.036,.001],gilding);
  }
  pose=null;
  // The pearl, small gold sparks and ivory clouds.
  orb(0xff8324,-.57,1.552,.92,.109,.109,.109,0,enamel,16);
  orb(0xffeca4,-.592,1.628,.988,.028,.022,.017,0,light,9);
  add(new T.TorusGeometry(.134,.011,6,32).translate(-.57,1.552,.92),gold,gilding);
  for(let i=0;i<14;i++) {
    const a=rnd()*tau,r=.16+rnd()*.15;
    orb(pale,-.57+r*Math.cos(a),1.552+r*Math.sin(a),.92+rnd()*.2,.014,.021,.015,0,light,5);
  }
  function cloud(x,y,z,s,yaw) {
    pose=new T.Matrix4().makeRotationY(yaw).scale(v(s,s,s)).setPosition(x,y,z);
    orb(ivory,0,0,0,.55,.075,.136);
    for(const [a,b,r] of [[-.23,.045,.11],[-.07,.097,.16],[.11,.073,.12],[.21,.018,.084]]) {
      orb(ivory,a,b,0,r,r*.87,.15);
    }
    stroke(gold,[[-.58,-.013,.13],[-.09,-.014,.149],[.048,.067,.148],[-.045,.189,.151],[-.149,.11,.154],[-.093,.045,.157],[-.065,.091,.16]],[.003,.014,.013,.001],gilding,17,5);
    pose=null;
  }
  cloud(-.55,.295,1.193,.92,-.21);cloud(.355,.346,1.23,1.14,.2);
  cloud(1.077,.419,.654,.74,.67);cloud(-1.038,1.728,-.46,.8,.06);
  for(let j=0;j<21;j++){
    const a=-.35+j*.138;
    const len=.629+(j%2)*.043;
    stroke(pale,[[sun[0]+.61*Math.cos(a),sun[1]+.61*Math.sin(a),sun[2]],
                  [sun[0]+len*Math.cos(a),sun[1]+len*Math.sin(a),sun[2]]],[.009,.003],gilding,2,4);
  }
  for(const [material,pieces] of batches) {
    const full=mergeGeometries(pieces);
    pieces.forEach(g=>g.dispose());
    group.add(new T.Mesh(full,material));
  }
  const face=group.children.find(o=>o.material===disc);
  const tones=face.geometry.attributes.color;
  const daytime=tones.array.slice(),lunar=new T.Color(0xa7e4ff);
  let night=-1;
  group.userData.sun=new T.Vector3(...sun);
  group.userData.setNight=t=>{
    if(t===night)return;
    night=t;
    for(let i=0;i<tones.count;i++){
      tones.setXYZ(i,daytime[i*3]*(1-t)+lunar.r*t,daytime[i*3+1]*(1-t)+lunar.g*t,daytime[i*3+2]*(1-t)+lunar.b*t);
    }
    tones.needsUpdate=true;
    enamel.emissive.setRGB(.004*t,.035*t,.077*t);
    gilding.emissive.setRGB(.052*t,.034*t,.009*t);
  };
  return group;
}
