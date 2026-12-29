import * as T from 'three'

// Only the village, the skyline and the live shell buffers are visible to
// this camera. No copy of the game world, simulation or particle data.
export const lakeLayer=1
const level=-.30
// Bake the shallow banks and the 16 floating lamps into two channels once.
// The remaining channels contain seamless, independent ripple phases.
function lakeField(shore,floats){
  const n=256,rgba=new Uint8Array(n*n*4)
  function mark(x,z,r,ch){
    const u=2*x+n/2-.5,v=2*z+n/2-.5,R=2*r
    for(let j=Math.max(0,Math.ceil(v-R));j<=Math.min(n-1,v+R);j++){
      for(let i=Math.max(0,Math.ceil(u-R));i<=Math.min(n-1,u+R);i++){
        const k=(n*j+i)*4+ch,d2=((i-u)**2+(j-v)**2)/(R*R)
        if(d2<1)rgba[k]=Math.max(rgba[k],Math.round(255*(1-Math.sqrt(d2))))
      }
    }
  }
  const p=shore?.geometry.attributes.position
  if(p)for(let i=0;i<p.count;i++){
    if(p.getY(i)<level)continue
    const x=p.getX(i),z=p.getZ(i)
    if(x*x+(z-5)**2<62*62)mark(x,z,6.2,0)
  }
  for(const {x,z} of floats)mark(x,z,3.25,1)
  let seed=16751
  for(let k=2;k<rgba.length;k+=4){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    rgba[k]=seed>>>24;rgba[k+1]=seed>>>16&255
  }
  const map=new T.DataTexture(rgba,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true;map.needsUpdate=true
  return map
}
const waterWaves=`
  uniform float time;
  uniform sampler2D basin;
  vec3 waves(vec2 p){
    // Capillary ripples ride two slower swells. The two meshes and the
    // luminous paths all sample the same field in metres.
    vec2 drift=texture2D(basin,p*.0023+vec2(.00044,-.00021)*time).ba-.5;
    vec2 grain=texture2D(basin,p*vec2(.016,.033)+vec2(-.0017,.0021)*time).ba-.5;
    float a=sin(dot(p,vec2(.52,.72))+.71*time+drift.x*2.5);
    float b=sin(dot(p,vec2(1.22,-.42))-.61*time+.84*a+drift.y*2.6);
    float c=sin(dot(p,vec2(1.9,4.56))+1.1*time+1.12*b+.71*a+1.35*grain.x);
    float d=sin(dot(p,vec2(-2.17,7.12))-1.32*time+1.3*c-.94*b+2.1*grain.y);
    float detail=1.-smoothstep(.21,1.1,length(fwidth(p)));
    return vec3(.51*a+.31*b+.18*grain.x,.3*b+.18*a+detail*(.32*c+.22*d+.3*grain.y),
      .5+detail*(.26*c+.18*d+.15*grain.x));
  }
`

function surface(uniforms){
  return new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:true,toneMapped:false,
    vertexShader:`
      uniform mat4 reflectedVP;
      varying vec3 world;
      varying vec4 mirror;
      void main(){
        vec3 p=position;
        if(abs(p.x)>115.)p.x*=3.7;
        if(abs(p.z)>102.)p.z*=3.7;
        world=(modelMatrix*vec4(p,1.)).xyz;
        mirror=reflectedVP*vec4(world,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:waterWaves+`
      varying vec3 world;
      varying vec4 mirror;
      uniform sampler2D reflection;
      uniform vec2 texel;
      void main(){
        vec3 ray=cameraPosition-world;
        float d=length(ray),grazing=1.-clamp(ray.y/max(d,.01),0.,1.);
        vec3 w=waves(world.xz);
        // Small waves appear as short horizontal strokes at eye level.
        float flow=sin(9.7*d+1.55*w.x+2.18*w.y-1.12*time)*(1.-smoothstep(.16,.67,fwidth(d)));
        float strength=1.-.69*smoothstep(43.,135.,d);
        vec2 edgeData=texture2D(basin,.5+world.xz/128.).rg;
        float lamp=edgeData.g;
        float ring=sin(22.*lamp+2.32*time+.66*w.x)*smoothstep(.04,.48,lamp);
        float angle=grazing*grazing;
        vec2 uv=.5+.5*mirror.xy/max(.001,mirror.w);
        vec2 swell=vec2(.0038*w.x+.0019*w.y,.011*w.y+.003*flow+.0017*w.x+.004*ring);
        uv+=swell*strength*(.78+.34*angle);
        vec2 dy=vec2(0.,texel.y*(.86+1.08*angle));
        vec3 image=texture2D(reflection,uv).rgb*.58+
          .21*(texture2D(reflection,uv+dy).rgb+texture2D(reflection,uv-dy).rgb);
        float edge=max(abs(uv.x-.5),abs(uv.y-.5));
        float valid=(1.-smoothstep(.47,.5,edge))*step(.001,mirror.w);
        float shallow=smoothstep(.02,.94,edgeData.r+.05*w.y);
        vec3 lake=mix(vec3(.025,.125,.222),vec3(.076,.162,.286),grazing);
        lake+=vec3(.007,.117,.118)*shallow*(1.-.48*angle);
        lake+=vec3(.022,.048,.066)*(.4*w.x+.39*w.y+.21*flow)*strength;
        lake+=valid*image*mix(.41,.62,angle)*(.89+.21*w.z);
        // Preserve the hot cores and hue of reflected sparks on dark water.
        float hot=max(image.r,max(image.g,image.b));
        lake+=valid*smoothstep(.48,.91,hot)*image*(.17+.31*w.z);
        float sparkle=smoothstep(.78,.97,.64*w.z+.36*flow);
        lake+=vec3(.077,.149,.208)*sparkle*strength;
        float ripple=smoothstep(.57,1.,ring+.27*flow);
        lake+=vec3(1.,.436,.075)*lamp*lamp*(.09+.57*lamp*lamp+.19*ring+.17*flow);
        lake+=vec3(.48,.325,.177)*lamp*ripple*(.49+.56*w.z);
        lake=mix(lake,vec3(.064,.115,.215),smoothstep(69.,196.,d));
        gl_FragColor=vec4(lake,1.-smoothstep(171.,249.,d));
      }`
  })
}

// Broken paths of reflected light on tilted wave facets. Each path runs
// toward its own source, with a peak at the exact planar reflection point.
function lightPaths(world,uniforms,windows,mobile){
  const a=windows?.geometry.attributes,lights=[]
  if(a)for(let i=0;i<a.radius.count;i++)if(a.radius.getX(i)>=4)lights.push(i)
  const slots=mobile?8:14,capacity=lights.length+slots
  const geom=new T.InstancedBufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3))
  geom.setIndex([0,1,2,0,2,3])
  const anchor=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4).setUsage(T.DynamicDrawUsage)
  const tint=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4).setUsage(T.DynamicDrawUsage)
  for(const [k,i] of lights.entries()){
    anchor.setXYZW(k,a.position.getX(i),a.position.getY(i),a.position.getZ(i),-1)
    tint.setXYZW(k,1,.47+.12*(k%3),.132,.92)
  }
  geom.instanceCount=capacity
  geom.setAttribute('anchor',anchor);geom.setAttribute('tint',tint)
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:true,toneMapped:false,blending:T.AdditiveBlending,
    side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
    uniforms,
    vertexShader:`
      attribute vec4 anchor,tint;
      uniform float time;
      varying vec3 world,energy;
      varying vec4 path;
      void main(){
        bool burst=anchor.w>=0.;
        float age=time-anchor.w;
        if(tint.w<=0.||(burst&&(age<0.||age>2.55))){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
        vec2 heading=anchor.xz-cameraPosition.xz;
        float d=max(.01,length(heading));
        vec2 across=vec2(heading.y,-heading.x)/d;
        float focus=clamp((cameraPosition.y+.3)/max(.1,cameraPosition.y+anchor.y+.6),.01,.99);
        float reach=burst?.84:1.;
        float t=mix(.008,reach,position.y);
        float radius=burst?mix(2.8,10.6,smoothstep(.0,1.5,age)):1.94;
        float width=radius*(.22+.86*t);
        world=vec3(0.,-.298,0.);
        world.xz=cameraPosition.xz+t*heading+across*width*position.x;
        path=vec4(position.x,t,focus,burst?1.:0.);
        float power=burst?(1.13*exp(-2.08*age)+.53*exp(-.98*age))*(1.-smoothstep(1.6,2.55,age)):1.;
        energy=tint.rgb*power*tint.w;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:waterWaves+`
      varying vec3 world,energy;
      varying vec4 path;
      void main(){
        float d=distance(cameraPosition,world);
        vec3 w=waves(world.xz);
        float flow=sin(d*10.75-1.7*time+1.67*w.x+2.7*w.y)*(1.-smoothstep(.17,.85,fwidth(d)));
        float x=path.x+.17*w.x+.21*w.y;
        float hot=exp(-27.*x*x),soft=exp(-5.2*x*x);
        float band=path.y-path.z;
        float spec=exp(-band*band*mix(21.,8.,path.w));
        float fade=smoothstep(.012,.092,path.y)*(1.-smoothstep(.68,1.-.16*path.w,path.y));
        float glitter=smoothstep(.34,.94,.73*flow+.27*w.z);
        float beam=(.56*hot+.19*soft)*(.15+glitter)+.074*soft;
        float result=fade*beam*(.31+.78*spec)*(1.19-.46*path.w);
        gl_FragColor=vec4(energy*result,1.);
      }`
  })
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geom,mat)
  mesh.name='湖上碎金与焰彩';mesh.frustumCulled=false;mesh.renderOrder=-1
  world.add(mesh)
  let cursor=0
  return {
    flash(pos,gain,hue){
      if(!pos||pos.y<2)return
      const k=lights.length+cursor
      cursor=(cursor+1)%slots
      anchor.setXYZW(k,pos.x,pos.y,pos.z,uniforms.time.value)
      tint.setXYZW(k,hue?.[0]??1,hue?.[1]??.58,hue?.[2]??.23,gain)
      anchor.needsUpdate=tint.needsUpdate=true
    },
    dispose(){mesh.removeFromParent();geom.dispose();mat.dispose()}
  }
}

export function createLake(scene,world,camera,renderer,mobile){
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,generateMipmaps:false})
  target.texture.name='水面倒影'
  const mirror=new T.PerspectiveCamera(),forward=new T.Vector3(),size=new T.Vector2()
  mirror.layers.set(lakeLayer)
  const matrix=new T.Matrix4(),frustum=new T.Frustum()
  const uniforms={time:{value:0},reflection:{value:target.texture},reflectedVP:{value:new T.Matrix4()},texel:{value:new T.Vector2()}}
  const material=surface(uniforms)
  const bounds=[[-75,-76,75,-17],[-76,-17,-27,36],[27,-17,76,36],[-75,36,75,80]]
    .map(([x,z,u,v])=>new T.Box3(new T.Vector3(x,level-.02,z),new T.Vector3(u,level+.02,v)))
  let paths,last=-1,aspect=0
  function attach(landscape,shore,floats){
    uniforms.basin={value:lakeField(shore,floats)}
    landscape?.traverse(obj=>obj.layers.enable(lakeLayer))
    shore?.layers.enable(lakeLayer)
    paths=lightPaths(world,uniforms,landscape?.getObjectByName('远岸窗火'),mobile)
  }
  function update(time){
    uniforms.time.value=time
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(!bounds.some(b=>frustum.intersectsBox(b))){last=-1;return}
    if(aspect!==camera.aspect){
      aspect=camera.aspect
      renderer.getDrawingBufferSize(size)
      const f=Math.min(.55,(mobile?432:736)/Math.max(size.x,size.y))
      const w=Math.max(1,Math.round(size.x*f)),h=Math.max(1,Math.round(size.y*f))
      target.setSize(w,h);uniforms.texel.value.set(1/w,1/h)
      last=-1
    }
    // Reproject the last image between samples. Rotation moves the water
    // immediately even when the secondary pass runs at a lower cadence.
    if(time>=last&&time-last<1/(mobile?18:30))return
    last=time
    mirror.position.copy(camera.position);mirror.position.y=2*level-camera.position.y
    camera.getWorldDirection(forward);forward.y*=-1
    mirror.up.set(0,1,0).applyQuaternion(camera.quaternion);mirror.up.y*=-1
    mirror.lookAt(forward.add(mirror.position))
    mirror.projectionMatrix.copy(camera.projectionMatrix)
    mirror.projectionMatrix.elements[0]*=.88;mirror.projectionMatrix.elements[5]*=.88
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
    mirror.updateMatrixWorld()
    uniforms.reflectedVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
    const prev=renderer.getRenderTarget()
    renderer.setRenderTarget(target)
    try{renderer.clear();renderer.render(scene,mirror)}
    finally{renderer.setRenderTarget(prev)}
  }
  return {material,attach,update,flash:(...args)=>paths?.flash(...args),
    dispose(){paths?.dispose();uniforms.basin?.value.dispose();target.dispose();material.dispose()}}
}
