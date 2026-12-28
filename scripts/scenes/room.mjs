// Adapted from the original public sc-site miniature at 44de4a7:museum/mini-room.js.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// My Favorite Room — an open, hand-modelled miniature. All finishes are generated locally.
export function buildRoom() {
  const root = new T.Group(), p = Math.PI, turn = p / 2;
  root.name = 'My Favorite Room';
  let seed = 207;
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  const oak = 0x92512c, maple = 0xcd8951, walnut = 0x65321e, dark = 0x351e17;
  const gold = 0xc58b47, cream = 0xffe6b5, chili = 0xc93e31, ink = 0x21242c;
  const batches = new Map();
  const paint = new T.MeshStandardMaterial({vertexColors:true,roughness:.79});
  const brass = new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.64});
  const lit = new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const ghost = new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.19,depthWrite:false});
  function texture(w,h,draw,light=false,alpha=false) {
    const el=document.createElement('canvas');el.width=w;el.height=h;
    draw(el.getContext('2d'),w,h);
    const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const args={map,vertexColors:true,transparent:alpha,depthWrite:!alpha};
    return light ? new T.MeshBasicMaterial({...args,toneMapped:false}) : new T.MeshStandardMaterial({...args,roughness:.88});
  }
  function pose(parent,x,y,z,yaw=0,roll=0,pitch=0){
    const g=new T.Group();g.position.set(x,y,z);g.rotation.set(pitch,yaw,roll,'YXZ');
    if(parent)parent.add(g);g.updateWorldMatrix(true,false);return g;
  }
  const model=pose(null,0,.22,0);
  function shape(parent,geometry,color,x,y,z,r=[0,0,0],mat=paint) {
    const m = new T.Mesh(geometry,mat);
    m.position.set(x,y,z);m.rotation.set(r[0],r[1],r[2],'YXZ');
    parent.add(m);m.updateWorldMatrix(true,false);
    const g=geometry.index?geometry.toNonIndexed():geometry;
    g.applyMatrix4(m.matrixWorld);
    const col=new T.Color(color), pos=g.getAttribute('position');
    const tones=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const dx=pos.getX(i)+1.94,dz=pos.getZ(i)+1.84,dy=pos.getY(i)-2.77;
      const lamp=mat===paint?2.8/(1+dx*dx+dy*dy+dz*dz):0;
      const shade=mat===paint ? .65 : 1;
      tones[3*i]=col.r*(shade+lamp);tones[3*i+1]=col.g*(shade+.46*lamp);tones[3*i+2]=col.b*(shade+.13*lamp);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
    g.clearGroups();
    if(!batches.has(mat))batches.set(mat,[]);
    batches.get(mat).push(g);
    parent.remove(m);
  }
  function block(g,c,x,y,z,w,h,d,b=.012,r,mat){
    return shape(g,b>0?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d),c,x,y,z,r,mat);
  }
  function ball(g,c,x,y,z,w,h=w,d=w,r,mat){
    shape(g,new T.SphereGeometry(1,w>.125?22:12,w>.125?15:8).scale(w,h,d),c,x,y,z,r,mat);
  }
  function cyl(g,c,x,y,z,tr,br,h,r,mat,n=20){
    shape(g,new T.CylinderGeometry(tr,br,h,n),c,x,y,z,r,mat);
  }
  function ring(g,c,x,y,z,rad,t,r=[turn,0,0],mat){
    shape(g,new T.TorusGeometry(rad,t,7,30),c,x,y,z,r,mat);
  }
  function line(g,c,a,b,width,mat) {
    const v=new T.Vector3(...a),w=new T.Vector3(...b),mid=v.clone().lerp(w,.5);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());
    shape(g,new T.CylinderGeometry(width,width,v.distanceTo(mid)*2,7).applyQuaternion(q),c,mid.x,mid.y,mid.z,undefined,mat);
  }
  function panel(g,mat,x,y,z,w,h,r) {
    shape(g,new T.PlaneGeometry(w,h),0xffffff,x,y,z,r,mat);
  }
  function circle(ctx,x,y,r,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,p*2);ctx.fill();
  }
  function bloom(ctx,x,y,rad,colors){
    const grad=ctx.createRadialGradient(x,y,0,x,y,rad);
    colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));
    ctx.fillStyle=grad;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
  }
  const shadow=texture(128,128,c=>bloom(c,64,64,64,['#160806bc','#180c0875','#17080623','#00000000']),true,true);
  const shade=(g,x,z,w,d,y=.012)=>panel(g,shadow,x,y,z,w,d,[-turn,0,0]);
  const left=pose(model,-2.4,0,0,turn);
  const right=pose(model,0,0,-2.4);
  block(model,dark,0,-.128,0,5.22,.18,5.22,.05);
  block(model,gold,0,-.059,0,5.224,.022,5.224,.009,undefined,brass);
  const veneer=[0xb47044,0xbd7d4b,0x99592f,0xbd7d42,0xab6637,0xbd8253];
  for(let i=0;i<16;i++){
    const x=-2.6+(i+.5)*.325;
    let z=-2.6;
    for(let j=0;j<3;j++){
      const length=j===2?2.6-z:j===0 ? .34+rand()*1.95:1.85+rand()*.83;
      block(model,veneer[(rand()*veneer.length)|0],x,-.026,z+length/2,.323,.055,length-.006,.004);
      for(let a=0;a<3;a++)block(model,a===1?0xd3a16b:0x6d3a1f,x+.22*(rand()-.5),.002,z+length*(.25+.5*rand()),.004,.001,length*rand()*.46,0,undefined,ghost);
      z+=length;
    }
  }
  for(const g of [left,right]) {
    const glow=g===left?457:51;
    const plaster=texture(512,356,c=>{
      c.fillStyle='#976a4e';c.fillRect(0,0,512,356);
      bloom(c,glow,96,366,['#ffe8a2','#fbb854','#e19e5c70','#73381d00']);
      const base=c.createLinearGradient(0,220,0,356);base.addColorStop(0,'#4c261700');base.addColorStop(1,'#34161565');
      c.fillStyle=base;c.fillRect(0,0,512,356);
      function occlusion(x,y,w,h,r=0){
        c.save();c.translate(x,y);c.rotate(r);c.scale(w,h);
        const grad=c.createRadialGradient(0,0,0,0,0,1);
        grad.addColorStop(0,'#2d10057c');grad.addColorStop(.64,'#2d100547');
        grad.addColorStop(1,'#2d100500');
        c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore();
      }
      if(g===left) {
        occlusion(194,141,44,57);occlusion(193,86,17,67,.092);
        occlusion(353,130,71,69);occlusion(195,278,122,134);
        occlusion(78,275,58,88);occlusion(45,124,18,18);
      } else {
        occlusion(307,305,105,145);occlusion(169,292,76,151);
        occlusion(376,205,157,24);occlusion(469,338,66,74);
      }
      for(let i=0;i<9000;i++){c.fillStyle=rand()<.5?'#ffebcd11':'#421f1012';c.fillRect(rand()*512,rand()*356,1,1)}
    });
    block(g,walnut,0,1.785,-.099,5.2,3.58,.2,.022);
    panel(g,plaster,0,1.79,.003,5.18,3.56);
    block(g,oak,0,.105,.045,5.18,.21,.09);
    block(g,maple,0,.22,.05,5.18,.033,.12);
    block(g,0xb46e3a,0,3.57,-.102,5.23,.067,.234,.015);
    const end=g===left?-2.58:2.58;
    block(g,0x834220,end,1.79,-.087,.072,3.58,.24);
    // Rear walls are framed walnut boards with brass joinery.
    for(let i=0;i<16;i++){
      block(g,[0x77402a,0x6a3620,0x723922][i%3],-2.4375+i*.325,1.8,-.211,.32,3.48,.036,.005);
    }
    for(const y of [.15,3.4]) {
      block(g,oak,0,y,-.242,5.16,.19,.07);
      for(let i=-2;i<=2;i++)cyl(g,gold,i*1.13,y,-.291,.033,.033,.025,[turn,0,0],brass);
    }
    for(const x of [-2.46,2.46])block(g,walnut,x,1.78,-.242,.15,3.47,.066);
  }
  block(model,0xaa6b3e,-2.38,1.8,-2.38,.075,3.58,.075);
  // Contact gradients on the floor beneath the furniture.
  const floorShade=texture(512,512,c=>{
    function spot(x,z,w,d,alpha) {
      c.save();c.translate((x+2.6)*100,(z+2.6)*100);c.scale(w*100,d*100);c.globalAlpha=alpha;
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'#1b0f0a');g.addColorStop(.6,'#261006bd');g.addColorStop(1,'#33140800');
      c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    }
    spot(-1.94,.86,1.17,2.23,.8);spot(-1.25,.4,.77,1.16,.35);
    spot(-.99,-1.93,.76,1.33,.71);spot(.48,-1.77,.94,1.09,.74);
    spot(1.99,-1.68,.52,.69,.64);
    const g=c.createRadialGradient(104,137,26,104,137,486);
    g.addColorStop(0,'#faac4419');g.addColorStop(.3,'#642a0608');
    g.addColorStop(1,'#37120885');c.fillStyle=g;c.fillRect(0,0,512,512);
  },true,true);
  panel(model,floorShade,0,.005,0,5.18,5.18,[-turn,0,0]);
  // A brass lamp casts a baked pool of light on both walls.
  const lamp=pose(model,-1.86,0,-1.89);
  const silk=lit.clone();
  shade(lamp,0,0,1.22,1.14);
  cyl(lamp,dark,0,.056,0,.3,.34,.112,undefined,brass);
  cyl(lamp,gold,0,.118,0,.25,.305,.044,undefined,brass);
  cyl(lamp,gold,0,1.4,0,.034,.04,2.7,undefined,brass);
  for(const y of [.17,.23,2.48])ball(lamp,0xa3622c,0,y,0,.072,.062,.072,undefined,brass);
  cyl(lamp,0xffdc88,0,2.765,0,.238,.429,.565,undefined,silk,40);
  for(let i=0;i<36;i++){
    const a=2*p*i/36;
    line(lamp,0xffefb8,[.237*Math.cos(a),3.045,.237*Math.sin(a)],[.428*Math.cos(a),2.485,.428*Math.sin(a)],.007,silk);
  }
  ring(lamp,oak,0,3.05,0,.239,.014);ring(lamp,0xad6934,0,2.483,0,.43,.018);
  line(lamp,gold,[.25,2.5,.1],[.25,2.1,.1],.01,brass);ball(lamp,gold,.25,2.1,.1,.04);
  const light=texture(256,256,c=>bloom(c,128,128,128,['#ffda8880','#ffbd521f','#f2871700']),true,true);
  panel(lamp,light,.26,2.76,.26,2.3,2.3,[0,p/4,0]);
  panel(lamp,light,0,.009,0,2.2,2.2,[-turn,0,0]);
  // Deep-set window and the small nocturnal landscape beyond it.
  const sky=texture(512,356,c=>{
    const g=c.createLinearGradient(0,0,0,356);g.addColorStop(0,'#0d1740');g.addColorStop(1,'#2865c0');
    c.fillStyle=g;c.fillRect(0,0,512,356);
    for(let i=0;i<160;i++)circle(c,rand()*512,rand()*310,rand()*1.5,'#ddeeffba');
    bloom(c,120,96,112,['#d8efff91','#4d8ad340','#959fea00']);circle(c,120,96,28,'#def5ff');
    for(let j=0;j<2;j++){
      for(let i=-1;i<23;i++){
        const y=315+24*j-42*Math.cos(i*.41+j*.7)+18*rand();
        for(let a=0;a<6;a++)circle(c,i*25+rand()*34,y+rand()*35,rand()*26+15,j?'#0c1d37':'#172f5e');
      }
    }
  },true);
  const win=pose(right,1.02,2.36,.008);
  panel(win,sky,0,0,0,2.23,1.76);
  for(const x of [-1.14,0,1.14])block(win,walnut,x,0,.073,x ? .115 : .057,1.85,.15);
  for(const y of [-.896,.91])block(win,oak,0,y,.074,2.39,.115,.18);
  block(win,maple,0,-.97,.13,2.53,.09,.35);
  const props=pose(right,.42,0,.52);
  function cabinet(g,w,d,y,c,n) {
    shade(g,0,0,w*1.34,d*1.63);
    for(const a of [-1,1])for(const b of [-1,1])cyl(g,oak,a*(w*.5-.1),.11,b*(d*.5-.09),.064,.056,.22);
    block(g,walnut,0,(y+.17)/2,0,w,y-.17,d,.027);
    block(g,c,0,y-.013,0,w+.044,.064,d+.044,.015);
    for(let j=0;j<n;j++){
      const h=(y-.24)/n,cy=.198+(j+.5)*h;
      block(g,c,0,cy,d*.5,w-.08,h-.019,.062,.014);
      cyl(g,gold,0,cy,d*.5+.063,.04,.043,.064,[turn,0,0],brass);
    }
  }
  cabinet(props,1.11,.85,1.17,0xa6653a,3);
  const bear=pose(props,0,1.18,0,.35);
  const fur=0xc8864d,tan=0xf4c898;
  shade(bear,0,0,1.02,.8,.03);
  ball(bear,fur,0,.334,0,.301,.332,.253);
  ball(bear,tan,0,.318,.119,.234,.254,.168);
  for(const d of [-1,1]){
    ball(bear,fur,d*.261,.945,-.043,.129,.133,.098);
    ball(bear,0xe9ae7b,d*.27,.95,.018,.082,.085,.051);
    ball(bear,fur,d*.22,.166,.17,.135,.149,.217);
    ball(bear,tan,d*.22,.169,.354,.097,.104,.045);
    ball(bear,fur,d*.26,.398,.129,.111,.133,.19,[0,-d*.58,.11]);
  }
  ball(bear,fur,0,.742,0,.36,.323,.306);
  ball(bear,tan,0,.677,.274,.166,.123,.071);
  ball(bear,dark,0,.716,.346,.054,.036,.025);
  for(const d of [-1,1]){
    ball(bear,ink,d*.137,.788,.281,.033,.041,.024);
    ball(bear,0xfff9dc,d*.137-.007,.798,.303,.008,.008,.008,undefined,lit);
    ball(bear,0xe88b65,d*.188,.695,.259,.049,.028,.01,[0,d*.51,0]);
    ball(bear,chili,d*.061,.454,.29,.088,.103,.064,[0,0,d*-.44]);
  }
  cyl(bear,chili,0,.362,.288,.132,.012,.155,undefined,paint,16);
  // A split-leaf house plant, and two little pots on the window ledge.
  function planting(g,x,y,z,k) {
    const plant=pose(g,x,y,z);
    cyl(plant,0xb46632,0,.23*k,0,.32*k,.239*k,.46*k);
    for(let i=0;i<6;i++)ring(plant,0xcd8951,0,(i*.067+.064)*k,0,(.25+i*.012)*k,.014*k);
    cyl(plant,dark,0,.468*k,0,.309*k,.309*k,.032*k);
    for(let i=0;i<13;i++) {
      const a=i*2.399,r=(.22+.32*rand())*k;
      const end=[r*Math.cos(a),(.85+1.21*rand())*k,r*Math.sin(a)];
      line(plant,0x536129,[0,.42*k,0],end,.014*k);
      const leaf=pose(plant,...end,a*.35,(rand()-.5)*1.55,(rand()-.5)*.92);
      const clr=[0x335323,0x668128,0x3d652c,0x728b31][i%4];
      for(const d of [-1,1]){
        ball(leaf,clr,d*.077*k,0,0,.112*k,.249*k,.05*k,[0,d*.22,-d*.26]);
      }
      line(leaf,0x839643,[0,-.18*k,.052*k],[0,.19*k,.049*k],.006*k);
    }
  }
  shade(right,-.84,.6,1.15,1.03);
  planting(right,-.849,0,.6,1.05);planting(win,.7,-.92,.181,.273);planting(win,.99,-.92,.181,.253);
  // Television console.
  const tvUnit=pose(left,-.85,0,.50);
  cabinet(tvUnit,2.98,.78,.664,0x9a5c33,0);
  for(const d of [-1,1]){
    block(tvUnit,oak,.995*d,.396,.394,.927,.38,.047);
    block(tvUnit,gold,.995*d,.506,.43,.19,.027,.03,.007,undefined,brass);
  }
  block(tvUnit,dark,0,.391,.4,.968,.355,.019,0);
  block(tvUnit,ink,0,.342,.405,.72,.177,.088);
  block(tvUnit,0xb6d8c0,.22,.357,.457,.12,.032,.019,.001,undefined,lit);
  const tv=pose(tvUnit,.402,.698,.01);
  shade(tv,0,0,1.84,1,.01);
  block(tv,walnut,0,.461,0,1.54,.92,.596,.069);
  block(tv,dark,0,.464,.282,1.47,.84,.115,.056);
  block(tv,0x423732,-.148,.467,.338,1.123,.78,.096,.04);
  const sunset=texture(480,310,c=>{
    c.fillStyle='#83b4c5';c.fillRect(0,0,480,310);circle(c,309,141,69,'#ffe7a0');
    for(const [x,y] of [[87,83],[379,70],[214,110]]) {
      for(let i=-2;i<=2;i++)circle(c,x+13*i,y+rand()*13,15+rand()*8,'#ffedcb');
    }
    for(let j=0;j<4;j++){
      c.fillStyle=['#e3c29c','#e39767','#bb674a','#435f73'][j];
      c.beginPath();c.moveTo(0,310);
      for(let x=0;x<=480;x+=5)c.lineTo(x,175+j*37+34*Math.sin(x*.0142+j*2));
      c.lineTo(480,310);c.fill();
    }
    for(let i=0;i<310;i+=5){c.fillStyle='#4a15141c';c.fillRect(0,i,480,2)}
  },true);
  panel(tv,sunset,-.148,.469,.389,1.003,.65);
  for(const y of [.735,.514]){
    cyl(tv,0x966644,.583,y,.368,.085,.097,.068,[turn,0,0],brass);
    block(tv,ink,.583,y,.409,.112,.023,.022,.007,[0,0,y*2]);
  }
  for(let i=0;i<7;i++)block(tv,0x966644,.576,.152+i*.031,.353,.182,.011,.023,.003);
  ball(tv,ink,.05,.917,0,.164,.067,.148);
  for(const d of [-1,1]) {
    const tip=[.083+d*.239,1.32,-.023];line(tv,ink,[.055,.9,0],tip,.013);ball(tv,ink,...tip,.027);
  }
  for(let i=0;i<3;i++) {
    const g=pose(tvUnit,-.917,.71+.088*i,0,i*.115-.04);
    block(g,[0x5f3421,0x434a57,0x29454e][i],0,0,0,.612,.087,.454,.006);
    block(g,cream,-.023,0,.226,.52,.056,.014,.002);
  }
  ball(tvUnit,cream,-.889,1.088,0,.126,.161,.126);
  cyl(tvUnit,cream,-.889,1.25,0,.069,.056,.202);
  for(let i=0;i<11;i++) {
    const x=-.88+(rand()-.5)*.46,y=1.61+rand()*.24,z=rand()*.18-.09;
    line(tvUnit,0x8a5a27,[-.889,1.28,0],[x,y,z],.006);
    ball(tvUnit,[0xd39d4b,0x9d4327,0xe5bc67][i%3],x,y,z,.038,.061,.034);
  }
  // Wall-mounted guitar. The waist and headstock are separate from the soundboard.
  const guitar=pose(left,-.553,2.483,.099,.035,-.091);
  const body=new T.Shape();
  body.moveTo(0,.303);
  body.bezierCurveTo(.227,.308,.289,.187,.225,.081);
  body.bezierCurveTo(.129,-.072,.322,-.12,.317,-.301);
  body.bezierCurveTo(.31,-.518,.065,-.542,0,-.542);
  body.bezierCurveTo(-.065,-.542,-.31,-.518,-.317,-.301);
  body.bezierCurveTo(-.322,-.12,-.129,-.072,-.225,.081);
  body.bezierCurveTo(-.289,.187,-.227,.308,0,.303);
  const outline=new T.ExtrudeGeometry(body,{depth:.111,bevelThickness:.008,bevelSize:.009,bevelSegments:2});
  shape(guitar,outline,0x713116,0,0,0);
  shape(guitar,new T.ExtrudeGeometry(body,{depth:.012,bevelEnabled:false}),0xc37428,0,0,.119);
  cyl(guitar,dark,0,.019,.142,.094,.094,.019,[turn,0,0],paint,30);
  ring(guitar,0xfac980,0,.019,.152,.102,.008,[0,0,0]);
  block(guitar,dark,0,-.259,.152,.257,.053,.034);
  block(guitar,dark,0,.476,.126,.084,.732,.061);
  block(guitar,walnut,0,.902,.116,.126,.241,.077,.022);
  for(let i=0;i<11;i++)block(guitar,gold,0,.133+i*.062,.162,.093,.006,.009,0);
  for(let i=0;i<3;i++){
    for(const d of [-1,1]){
      ball(guitar,cream,.081*d,.824+.067*i,.115,.025,.018,.026);
      line(guitar,0xffde9c,[.011*(i+.5)*d,-.258,.171],[.009*(i+.5)*d,.918,.167],.002);
    }
  }
  const notes=pose(left,1.086,2.372,.066);
  block(notes,walnut,0,0,0,1.042,1.105,.086,.032);
  block(notes,0xa56632,0,0,.043,.935,1.01,.048);
  for(let i=0;i<4;i++){
    const post=pose(notes,i%2?.206:-.212,i<2?.231:-.201,.073,0,(rand()-.5)*.26);
    block(post,[0xffd779,0xf58965,0x78b8bc,cream][i],0,0,.012,.306,.318,.015,.004);
    for(let j=0;j<3;j++)block(post,0x73523d,-.043,-.016-.033*j,.021,.114+rand()*.067,.009,.002,0,undefined,ghost);
    ball(post,0x6e3024,0,.11,.031,.025);
  }
  const switchPlate=pose(left,-2.114,2.376,.072);
  cyl(switchPlate,cream,0,0,0,.115,.119,.09,[turn,0,0]);
  line(switchPlate,gold,[0,.32,.061],[0,-.71,.061],.008);
  ball(switchPlate,gold,0,-.746,.061,.04,.08,.04);
  // Woven rug with interrupted diamond rows and hand-tied fringe.
  const table=pose(model,.723,0,.819,turn);
  const rug=texture(704,428,c=>{
    c.fillStyle='#8e452e';c.fillRect(0,0,704,428);
    c.fillStyle='#e7ba83';c.fillRect(12,12,680,404);
    c.fillStyle='#a75139';c.fillRect(20,20,664,388);
    c.fillStyle='#ddb783';c.fillRect(36,36,632,356);
    function diamond(x,y,r,col){
      c.beginPath();c.moveTo(x-r,y);c.lineTo(x,y+r);c.lineTo(x+r,y);
      c.lineTo(x,y-r);c.closePath();c.fillStyle=col;c.fill();
    }
    for(let i=0;i<7;i++)for(let j=0;j<4;j++) {
      const x=82+i*90,y=82+j*88;
      diamond(x,y,22,'#a25a3c');diamond(x,y,13,'#e0a86a');diamond(x,y,7,'#96422f');
      if(j<3&&i<6)diamond(x+45,y+44,8,'#905031');
    }
    for(let i=0;i<41;i++)for(const y of [28,400])diamond(29+i*16,y,5,'#efd194');
    for(let i=0;i<24;i++)for(const x of [28,676])diamond(x,28+i*16,5,'#efd194');
    for(let i=0;i<704;i+=3){c.fillStyle='#42160a1c';c.fillRect(i,0,1,428);c.fillRect(0,i,704,1)}
    bloom(c,350,214,258,['#2b1108ad','#2b110865','#2b110800']);
  });
  block(table,0x893e24,0,.014,0,3.29,.018,2.065,.006);
  panel(table,rug,0,.026,0,3.29,2.065,[-turn,0,0]);
  for(let i=0;i<57;i++)for(const d of [-1,1]){
    block(table,i%2===0?0x9e683d:0xd19665,d*1.672,.013,(i-28)*.036,.083+rand()*.064,.017,.026,0);
  }
  shade(table,0,0,2.87,1.702,.032);
  for(const x of [-.889,.889])for(const z of [-.454,.454]){
    shade(table,x,z,.46,.397,.036);
    cyl(table,walnut,x,.226,z,.095,.072,.38);
  }
  block(table,walnut,0,.434,0,2.194,.178,1.212,.047);
  block(table,0x9a562b,0,.534,0,2.216,.062,1.232,.024);
  const book=pose(table,-.397,.584,.048,-.113);
  shade(book,0,0,1.371,.959,0);
  for(const d of [-1,1]){
    const page=pose(book,d*.256,.046,0,0,.116*d);
    block(page,0x672e1a,0,-.045,0,.542,.032,.766,.007);
    block(page,cream,0,-.006,0,.492,.054,.722,.009);
    for(let i=0;i<11;i++)block(page,0x8e7059,-.031,.024,(i-5)*.051,.202+rand()*.18,.003,.011,0);
  }
  const cup=pose(table,.511,.581,.096,-.248);
  shade(cup,0,0,.688,.645,0);
  block(cup,walnut,0,.014,0,.385,.044,.401);
  cyl(cup,0xfff1d3,0,.171,0,.14,.109,.269);
  cyl(cup,0x442114,0,.307,0,.125,.125,.006);
  ring(cup,cream,0,.308,0,.135,.011);
  ring(cup,cream,.143,.187,0,.078,.021,[0,0,0]);
  const bin=pose(right,1.862,0,.645);
  shade(bin,0,0,1,.929);
  cyl(bin,dark,0,.04,0,.234,.224,.076);
  for(let i=0;i<12;i++){
    const a=i*2*p/12;
    for(const d of [-1,1])line(bin,ink,[.226*Math.cos(a),0,.226*Math.sin(a)],[.318*Math.cos(a+d*.86),.672,.318*Math.sin(a+d*.86)],.01);
  }
  for(let i=0;i<7;i++)ring(bin,ink,0,.015+i*.108,0,.221+i*.016,.01);
  for(let i=0;i<8;i++)ball(bin,0xe4cdac,.143*Math.cos(i*2.4),.218+i*.053,.136*Math.sin(i*2.4),.116,.099,.125);
  // A tiny maker's mark on the back.
  const tag=pose(model,0,1.82,-2.677,p);
  block(tag,dark,0,0,0,2.036,1.04,.05,.024);
  const plate=texture(468,228,c=>{
    c.fillStyle='#222932';c.fillRect(0,0,468,228);c.lineWidth=4;
    c.strokeStyle='#d2a56e';c.strokeRect(11,10,446,208);c.fillStyle='#edd8ae';c.textAlign='center';
    c.font='42px Georgia';c.fillText('My Favorite Room',234,116);
    c.font='20px serif';c.fillText('S U   C H A N G    ·    2 0 2 6',234,163);
  });
  panel(tag,plate,0,0,.032,2.012,1.01);
  // Room coordinates are baked into the batches. The moonlight therefore
  // stays aligned to the two window panes when the miniature turns.
  root.userData.lampPoint=new T.Vector3(0,2.765,0).applyMatrix4(lamp.matrixWorld);
  const brightness={value:1};
  root.userData.setLight=value=>{
    brightness.value=light.opacity=Math.min(1,Math.max(0,value));
  };
  function nightLight(shader) {
    shader.uniforms.lampBrightness=brightness;
    shader.vertexShader='varying vec3 roomPos,roomNorm;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nroomPos=position;roomNorm=normal;');
    shader.fragmentShader='uniform float lampBrightness;\nvarying vec3 roomPos,roomNorm;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if(lampBrightness<1.0) {
          vec3 n=normalize(roomNorm);
          vec3 pane=roomPos-vec3(1.02,2.58,-2.392);
          vec2 uv=pane.xy+vec2(.27,.82)*pane.z;
          float edge=.014+.019*max(pane.z,0.);
          float beam=(1.-smoothstep(1.04-edge,1.04+edge,abs(uv.x)))
                    *(1.-smoothstep(.83-edge,.83+edge,abs(uv.y)))
                    *smoothstep(.046-edge,.046+edge,abs(uv.x))
                    *smoothstep(0.,.25,pane.z);
          float incidence=max(0.,dot(n,normalize(vec3(.27,.82,-1.))));
          float rim=1./(1.+.62*dot(pane,pane));
          vec3 toLamp=roomPos-vec3(-1.86,2.985,-1.89);
          float falloff=1./(1.+.64*dot(toLamp,toLamp));
          vec3 toTV=roomPos-vec3(-1.5,1.39,.6);
          float television=1./(1.+4.*dot(toTV,toTV));
          float luma=dot(outgoingLight,vec3(.27,.63,.1));
          vec3 diffuse=mix(outgoingLight,vec3(luma),.55);
          vec3 cool=diffuse*vec3(.104,.22,.59)/(1.+6.*falloff*falloff);
          cool+=vec3(.14,.42,1.)*(.054+luma)*(.32*rim+.59*beam*incidence);
          cool+=vec3(.9,.31,.1)*(.045+luma)*television;
          outgoingLight=mix(cool,outgoingLight,lampBrightness);
        }
        #include <opaque_fragment>`);
  }
  const combine=mergeGeometries;
  for(const [mat,batch] of batches){
    if(mat.isMeshStandardMaterial||mat===silk||mat===ghost)mat.onBeforeCompile=nightLight;
    const m=new T.Mesh(combine(batch,false),mat);
    m.castShadow=!mat.transparent;m.receiveShadow=!mat.transparent;
    root.add(m);batch.forEach(g=>g.dispose());
  }
  root.rotation.y=-p/4;
  return root;
}
