// Adapted from 44de4a7:museum/exhibits.js and museum/hall.js.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau=2*Math.PI;
const emit=(color,opts)=>new T.MeshBasicMaterial({color,toneMapped:false,...opts});
function group(parent,x=0,y=0,z=0){
  const child=new T.Group();
  child.position.set(x,y,z);parent.add(child);return child;
}
function mesh(parent,geometry,material,x=0,y=0,z=0){
  const m=new T.Mesh(geometry,material);
  m.position.set(x,y,z);parent.add(m);
  if(!material.transparent)m.castShadow=m.receiveShadow=true;
  return m;
}

// Preserve the original 96 px radial gradient without a DOM or external assets.
function makeGlint(){
  const size=96, pixels=new Uint8Array(size*size*4);
  const stops=[[0,255],[.13,160],[.38,55],[1,0]];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const r=Math.min(1,Math.hypot(x+.5-size/2,y+.5-size/2)/(size/2));
    let k=1;
    while(stops[k][0]<r)k++;
    const [a,u]=stops[k-1],[b,v]=stops[k];
    const i=4*(y*size+x);
    pixels[i]=pixels[i+1]=pixels[i+2]=255;
    pixels[i+3]=Math.round(u+(v-u)*(r-a)/(b-a));
  }
  const map=new T.DataTexture(pixels,size,size,T.RGBAFormat);
  map.colorSpace=T.SRGBColorSpace;
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.anisotropy=4;
  map.needsUpdate=true;
  return map;
}

export function buildStringlight(){
  const root=new T.Group(), wheel=group(root,0,1.37,0);
  root.name='Stringlight Studio';
  root.userData.hub=new T.Vector3(0,1.37,.15);
  // The translucent halo extends below the base. Use the physical foot for placement.
  root.userData.baseY=.01;
  const brass=new T.MeshStandardMaterial({color:0xeacf8a,metalness:.77,roughness:.23});
  const black=new T.MeshStandardMaterial({color:0x173a48,metalness:.42,roughness:.3});
  for(const [r,y,h,mat] of [[1.41,.07,.12,brass],[1.38,.18,.12,black],[1.23,.26,.045,brass],[1.1,.31,.052,black]])
    mesh(root,new T.CylinderGeometry(r*.97,r,h,64),mat,0,y,0);
  const glint=makeGlint();
  const glow=emit(0x52ceff,{map:glint,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.58});
  mesh(wheel,new T.PlaneGeometry(3.5,3.5),glow,0,0,.13);
  mesh(wheel,new T.SphereGeometry(.125,24,12),emit(0xfff1dd),0,0,0);
  const layers=[];
  for (let i=0;i<6;i++){
    const ring=group(wheel),tint=[0xffb379,0xf294c8,0xb294fa,0x72f7ff,0xa1ffca,0xffde86][i];
    const path=[];
    for(let k=0;k<100;k++){
      const a=k*tau/100,r=(.44+i*.131)*(1+.215*Math.cos(a*10));
      path.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),.2*Math.sin(a*5)));
    }
    const curve=new T.CatmullRomCurve3(path,true);
    const core=emit(tint);
    mesh(ring,new T.TubeGeometry(curve,180,.012,5,true),core);
    const aura=emit(tint,{transparent:true,depthWrite:false,opacity:.125,blending:T.AdditiveBlending});
    mesh(ring,new T.TubeGeometry(curve,140,.042,4,true),aura);
    const beads=path.filter((_,n)=>n%10===0).map(v=>new T.SphereGeometry(.029,8,6).translate(...v.toArray()));
    mesh(ring,mergeGeometries(beads),emit(0xfffcda));
    beads.forEach(g=>g.dispose());
    layers.push(ring);
  }
  for(let i=0;i<2;i++){
    mesh(wheel,new T.TorusGeometry(1.45,.013,7,96),brass).rotation.y=(i-.5)*.75;
  }
  mesh(wheel,new T.TorusGeometry(1.415,.007,6,112),emit(0xffe9ad));
  // t is elapsed seconds. The original close-up animates bloom between 0 and 1.
  root.userData.tick=(t,bloom=0)=>{
    wheel.rotation.x=-.19;wheel.rotation.y=Math.sin(t*.67)*.27;
    layers.forEach((ring,i)=>{
      ring.rotation.z=t*(.13+i*.052)*(i%2?-1:1)+i*.17+bloom*i*.46;
      ring.rotation.x=Math.cos(i*.7+t)*.28+bloom*i*.36;
      ring.rotation.y=Math.sin(i*.7+t)*.32+bloom*i*.37;
      ring.scale.setScalar(.975+.057*Math.sin(t*3-i*.66));
    });
  };
  root.userData.tick(0);
  return root;
}
