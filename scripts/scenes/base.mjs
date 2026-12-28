import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const transparentGround = (size,alpha) => {
  const mat = new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{opacity:{value:alpha}},
    vertexShader:'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:'uniform float opacity; varying vec2 v; void main(){gl_FragColor=vec4(.028,.051,.078,opacity*(1.-smoothstep(.08,.5,length(v-.5))));}'
  });
  const m=new T.Mesh(new T.PlaneGeometry(size,size),mat);
  m.rotation.x=-Math.PI/2;
  return m;
};
let seed=184;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const pi=Math.PI;
// Keep the original mesh untouched. The small base and shadows belong to the viewer.
export function makeBase(stage,kind,r){
  const aircraft=kind==='hawk', grove=kind==='tree';
  function layer(top,bottom,y,depth,color){
    const mesh=new T.Mesh(new T.CylinderGeometry(top,bottom,depth,aircraft?96:48),
      new T.MeshStandardMaterial({color,roughness:.92,flatShading:true}));
    mesh.position.y=y;mesh.receiveShadow=true;stage.add(mesh);
  }
  const shadow=transparentGround(4.0*r,.56);
  shadow.position.set(.12*r,-.145*r,.05*r);
  stage.add(shadow);
  layer(r*.965,r*.92,-.102*r,.063*r,aircraft?0x1f2b38:grove?0x634837:0x594d41);
  layer(r*.974,r*.965,-.065*r,.028*r,aircraft?0xdda455:grove?0x985e3e:0x837565);
  layer(r,r*.975,-.028*r,.056*r,aircraft?0x445568:grove?0x769852:0x928a78);
  if(aircraft){
    for(const [inner,outer,color] of [[.95,.965,0xd8d19d],[.83,.838,0xaab6bd],[.5,.507,0xaab6bd]]){
      const ring=new T.Mesh(new T.RingGeometry(inner*r,outer*r,96), new T.MeshBasicMaterial({color}));
      ring.rotation.x=-pi/2;ring.position.y=.002;stage.add(ring);
    }
    return;
  }
  const parts=[];
  const piece=(geo,hex,x,y,z,sx,sy,sz,angle=0,lean=0)=>{
    const g=geo.index?geo.toNonIndexed():geo;
    const color=new T.Color(hex).multiplyScalar(.8+.35*rand());
    const values=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<values.length;i+=3)color.toArray(values,i);
    g.setAttribute('color',new T.BufferAttribute(values,3));
    g.deleteAttribute('uv');
    g.scale(sx,sy,sz).rotateZ(lean).rotateY(angle).translate(x,y,z);
    parts.push(g);
  };
  if(!grove){
    for(let i=0;i<31;i++){
      const a=i*2*pi/31;
      piece(new T.BoxGeometry(),0xb3a990,.878*r*Math.cos(a),0,.878*r*Math.sin(a),.2*r,.035*r,.16*r,-a);
    }
  }
  for(let i=0;i<(grove?50:18);i++){
    const a=rand()*pi*2, d=(grove ? .19+.72*rand():.70+.20*rand())*r;
    const x=Math.cos(a)*d,z=Math.sin(a)*d;
    const h=(.04+rand()*.09)*r;
    if(i%4===0)piece(new T.DodecahedronGeometry(1),grove?0x889188:0x93877c,x,0,z,h*1.2,h*.69,h,a);
    else{
      for(let j=-2;j<=2;j++){
        const c=j%2===0?0x899f42:0x5c8338;
        piece(new T.ConeGeometry(1,1,4),c,x-j*h*.17,h*.3,z,h*.13,h*(.7+rand()*.6),h*.14,a,j*.34);
      }
      if(i%3===1)piece(new T.IcosahedronGeometry(1),i%2?0xffdb6f:0xfff8d8,x,h*.9,z,h*.18,h*.15,h*.18);
    }
  }
  const vegetation=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}));
  vegetation.castShadow=vegetation.receiveShadow=true;
  stage.add(vegetation);
}
