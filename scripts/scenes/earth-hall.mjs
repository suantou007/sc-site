// A cutaway of Earth Online's lakeside gallery, scaled for the shared plinth.
// Only the turntable uses this model. The visitor view opens the original hall.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export function buildGallery(){
  const model=new T.Group(), pi=Math.PI;
  const gold=0xffc75d, cream=0xffebc6, stone=0xf3d7ae, teak=0x6c3925;
  const dark=0x122733, teal=0x076460, brass=0xb27132, carpet=0xb32130;
  const matte=[],metal=[],lit=[],water=[];
  const palette=new Map();
  let frame=new T.Matrix4();
  // Paint the architecture into four static batches, including the tiny fixtures.
  function add(g,c,x,y,z,batch=matte){
    if(g.index)g=g.toNonIndexed();
    g.translate(x,y,z).applyMatrix4(frame);
    if(!palette.has(c))palette.set(c,new T.Color(c));
    const color=palette.get(c), rgb=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i);
    g.setAttribute('color',new T.BufferAttribute(rgb,3));
    g.deleteAttribute('uv');
    batch.push(g);
  }
  function block(c,x,y,z,w,h,d,m,angle=0){
    add(new T.BoxGeometry(w,h,d).rotateY(angle),c,x,y,z,m);
  }
  function drum(c,x,y,z,r,h,m,rt=r,n=24,d=1){
    add(new T.CylinderGeometry(rt,r,h,n).scale(1,1,d),c,x,y,z,m);
  }
  function oval(c,x,y,z,w,h,d,m,turn=0){
    add(new T.SphereGeometry(1,10,6).scale(w,h,d).rotateZ(turn),c,x,y,z,m);
  }
  function hoop(c,x,y,z,r,t,m,arc=pi*2){
    add(new T.TorusGeometry(r,t,5,arc===pi?20:32,arc),c,x,y,z,m);
  }
  function post(x,z,y,h,r){
    drum(stone,x,y+h/2,z,r,h,matte,r*.88,12);
    for(const [dy,rad,c] of [[0,1.42,teak],[.045,1.42,cream],[.09,1.18,gold],[h-.095,1.04,gold],[h-.045,1.29,cream],[h,1.48,brass]]){
      drum(c,x,y+dy,z,r*rad,.047,c===gold?metal:matte,r*rad,12);
    }
  }
  // Rippled lake, stone terrace and carpeted stairs.
  drum(dark,0,.049,0,1.87,.098,matte,1.92,72);
  drum(gold,0,.092,0,1.915,.026,metal,1.925,72);
  drum(0x1ea9b6,0,.113,0,1.903,.025,water,1.903,72);
  drum(teal,0,.206,-.215,1.71,.18,matte,1.76,64,.635);
  drum(gold,0,.283,-.215,1.762,.034,metal,1.782,64,.635);
  drum(stone,0,.328,-.215,1.777,.064,matte,1.768,64,.635);
  for(let i=0;i<5;i++){
    const z=.874+.16*i, h=.36-i*.047;
    block(cream,0,(h+.12)/2,z,1.19,h-.12,.18);
    block(brass,0,h-.009,z+.095,1.196,.017,.018,metal);
    block(carpet,0,h-.01,z,.747,.036,.183);
    for(const side of [-1,1])block(gold,side*.35,h+.01,z,.017,.005,.174);
  }
  block(carpet,0,.364,.31,.747,.012,1.01);
  block(gold,0,.373,-.173,.715,.008,.019);
  for(const s of [-1,1]){
    block(gold,.35*s,.373,.31,.018,.008,1.01);
    for(let j=0;j<17;j++){
      const a=.47+j*.058, r=1.58+Math.cos(j*5)*.21;
      const x=s*r*Math.sin(a),z=r*Math.cos(a);
      if((x/1.8)**2+((z+.215)/1.14)**2<1.08)continue;
      block(j%4?0x84e0d6:cream,x,.131,z,.079+.052*Math.sin(j*4),.007,.02,lit,s*(a-.8));
    }
    for(const [x,z] of [[1.13,1.09],[1.38,.8],[.97,1.3]]){
      drum(0x408a64,s*x,.137,z,.106,.018,matte,.108,10,.88);
      for(const offset of [-1,1])oval(0xffb299,s*x+offset*.029,.171,z,.032,.039,.043,lit,offset*-.75);
      oval(0xffcb57,s*x,.181,z,.022,.024,.016,lit);
    }
  }

  // Three angled bays, with a gilded hood over each exhibit.
  function wall(w,h,c){
    block(c,0,.36+h/2,0,w,h,.19);
    block(teak,0,.434,.11,w,.11,.12);
    block(gold,0,.499,.124,w,.024,.11,metal);
    for(const [offset,t,d,color] of [[.006,.072,.41,teak],[.057,.028,.44,gold],[.105,.075,.50,teal],[.149,.026,.53,gold]]){
      block(color,0,.36+h+offset,0,w+.07,t,d,color===gold?metal:matte);
    }
    block(0xffdc87,0,.36+h-.046,.153,w-.095,.029,.056,lit);
    block(teal,0,.36+h+.171,0,w-.019,.019,.439,metal);
    for(const step of [-2,-1,0,1,2]){
      block(gold,step*w/5,.36+h+.185,0,.018,.015,.44,metal);
    }
    for(const s of [-1,1]){
      block(gold,s*(w/2-.1),.36+h/2,.098,.015,h-.145,.016,metal);
    }
  }
  function niche(r,y,c){
    const z=.12,bottom=.55;
    block(c,0,(y+bottom)*.5,z,r*2,y-bottom,.04);
    add(new T.CircleGeometry(r,24,0,pi),c,0,y,z+.021);
    for(const [rad,tint,t,m] of [[r+.042,teak,.044,matte],[r+.066,gold,.018,metal],[r,0xffdc92,.013,lit]]){
      const trim=z+(tint===teak?.039:.069);
      hoop(tint,0,y,trim,rad,t,m,pi);
      for(const s of [-1,1])drum(tint,s*rad,(y+bottom)*.5,trim,t,y-bottom,m,t,8);
    }
    block(cream,0,bottom,.216,2*r+.15,.059,.29);
    drum(teal,0,bottom+.078,.251,r*.69,.102,matte,r*.69,22,.64);
    drum(gold,0,bottom+.139,.251,r*.72,.033,metal,r*.72,22,.64);
  }
  frame.makeTranslation(0,0,-.735);
  wall(1.57,1.31,0x145a4f);
  niche(.444,1.061,0x173b38);
  // The daisy in "May Light".
  drum(0x67995e,0,.909,.33,.028,.426,matte,.026,10);
  oval(0x91cf73,-.084,.868,.33,.1,.041,.047,matte,.4);
  for(let k=0;k<6;k++){
    const a=k*pi/3;
    oval(k%2?0xffb294:0xfff1d9,.177*Math.cos(a),1.175+.177*Math.sin(a),.345,.123,.083,.082,lit,a);
  }
  oval(0xffba45,0,1.175,.408,.115,.115,.06,lit);
  for(const side of [-1,1])oval(dark,.044*side,1.192,.466,.013,.018,.01);
  for(const s of [-1,1]){
    post(.695*s,.178,.395,1.246,.081);
    for(let j=0;j<3;j++)block(gold,s*(.534+j*.028),1.423,.106,.012,.132-j*.029,.016,metal);
  }
  // The copper roof, built as a shallow lantern over the gallery.
  const profile=[[.783,1.816],[.764,1.87],[.715,1.88],[.715,2.003],[.75,2.016],[.74,2.068],[.668,2.109],[.579,2.245],[.435,2.364],[.251,2.442],[.138,2.458],[0,2.46]];
  add(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),48),0x167f78,0,0,.066,metal);
  for(const [y,r,h] of [[1.865,.764,.025],[2.009,.755,.027],[2.071,.741,.02],[2.453,.172,.04]]){
    drum(gold,0,y,.066,r,h,metal,r,48);
  }
  for(let k=0;k<16;k++){
    const a=k*pi/8,x=Math.sin(a),z=Math.cos(a);
    block(0xffda82,x*.716,1.944,.066+z*.716,.164,.09,.02,lit,a);
    const curve=new T.CatmullRomCurve3(profile.slice(5,-1).map(([r,y])=>new T.Vector3(r*x,y,z*r)));
    add(new T.TubeGeometry(curve,8,.013,4,false),gold,0,.004,.066,metal);
  }
  drum(teal,0,2.526,.066,.125,.14,matte,.125,12);
  drum(gold,0,2.656,.066,.17,.141,metal,.03,12);
  oval(gold,0,2.756,.066,.052,.052,.052,metal);

  for(const s of [-1,1]){
    frame.makeRotationY(-s*.71).setPosition(s*1.174,0,-.391);
    wall(1.08,1.086,s<0?0xc98856:0x254966);
    post(s*.504,.135,.39,1.01,.069);
    if(s<0){
      // The camera.
      niche(.29,1.018,0x402e29);
      drum(brass,0,.757,.279,.089,.089,metal,.062,12);
      block(cream,0,.933,.282,.436,.284,.117);
      drum(gold,-.121,1.093,.282,.032,.032,metal,.032,12);
      block(teal,0,.913,.344,.431,.157,.012);
      block(cream,.076,1.107,.287,.163,.073,.087);
      for(const [r,z,c] of [[.14,.377,gold],[.112,.414,dark],[.074,.451,0x51a2b4]]){
        add(new T.CylinderGeometry(r,r,.056,24).rotateX(pi/2),c,0,.931,z,c===gold?metal:matte);
      }
      oval(cream,-.022,.956,.481,.021,.021,.012,lit);
    }else{
      // Framed relief of the train by the lake, on the last wall.
      block(gold,0,.974,.157,.721,.671,.102,metal);
      block(cream,0,.974,.215,.665,.613,.034);
      block(0x72b7c7,0,.974,.236,.581,.535,.012,lit);
      oval(0xffde8d,-.136,1.098,.254,.086,.086,.012,lit);
      for(let i=-1;i<=1;i++)add(new T.ConeGeometry(.137,.182+.076*i,5),0x326367,.139*i,.951,.267);
      block(teal,0,.827,.327,.581,.244,.02);
      block(0xffbc56,0,.896,.358,.543,.111,.061,lit);
      for(let i=-2;i<3;i++)block(dark,i*.105,.914,.395,.068,.04,.01);
      block(cream,0,.813,.36,.53,.017,.012,lit);
    }
  }
  frame.identity();
  for(const s of [-1,1]){
    // A curved balustrade and lamps along the lake.
    for(let i=0;i<=8;i++){
      const a=.446+i*.11;
      const x=1.713*Math.sin(a)*s,z=1.077*Math.cos(a)-.215;
      drum(i%4?gold:teak,x,.465,z,i%4?.017:.038,.219,matte,i%4?.017:.038,8);
      if(i===0||i===8){
        drum(brass,x,.574,z,.062,.051,metal,.062,10);
        oval(0xffe8a5,x,.671,z,.08,.097,.08,lit);
        drum(teal,x,.771,z,.083,.068,metal,.014,10);
        drum(gold,x,.736,z,.087,.016,metal,.087,10);
        oval(gold,x,.813,z,.021,.024,.021,metal);
      }
      if(i>0){
        const mid=a-.055, dx=1.713*Math.cos(mid),dz=1.077*Math.sin(mid);
        block(gold,s*1.713*Math.sin(mid),.562,1.077*Math.cos(mid)-.215,Math.hypot(dx,dz)*.113,.033,.037,metal,s*Math.atan2(dz,dx));
      }
    }
  }
  for(const [parts,material] of [
    [matte,new T.MeshStandardMaterial({roughness:.71,vertexColors:true})],
    [metal,new T.MeshStandardMaterial({metalness:.4,roughness:.32,vertexColors:true})],
    [lit,new T.MeshBasicMaterial({toneMapped:false,vertexColors:true})],
    [water,new T.MeshStandardMaterial({metalness:.31,roughness:.22,vertexColors:true})]
  ]){
    model.add(new T.Mesh(mergeGeometries(parts),material));
  }
  return model;
}
