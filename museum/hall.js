/* Shared midnight rotunda. Everything uses local space in metres. */
window.createRotunda = function (T, mount, front) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', {alpha:false, antialias:true, powerPreference:'high-performance'});
  if (!gl) throw Error('WebGL2');
  const renderer = new T.WebGLRenderer({canvas,context:gl,antialias:true});
  const scene = new T.Scene(), lens = new T.PerspectiveCamera(35,1,.08,85);
  const pi = Math.PI, tau=pi*2;
  const small = matchMedia('(pointer:coarse)').matches;
  let seed=422;
  const rnd=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  const rgb = c => new T.Color(c);
  scene.background = rgb(0x071423);
  scene.fog = new T.FogExp2(0x0a1a2c,.034);
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.04;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  const pm=new T.PMREMGenerator(renderer), env=new T.RoomEnvironment();
  scene.environment=pm.fromScene(env,.04).texture;
  scene.environmentIntensity=.36;
  env.dispose();pm.dispose();
  canvas.ariaHidden="true";
  mount.prepend(canvas);
  const metal=(color,metalness=.25,roughness=.44)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const emit=(color,opts)=>new T.MeshBasicMaterial({color,toneMapped:false,...opts});
  const group=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
  };
  const mesh=(g,geo,mat,x=0,y=0,z=0)=>{
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;
  };
  const box=(g,w,h,d,mat,x,y,z)=>mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);
  const drum=(g,r,h,mat,y,top=r)=>mesh(g,new T.CylinderGeometry(top,r,h,80),mat,0,y,0);
  const ring=(g,r,y,width,mat)=>{
    const m=mesh(g,new T.RingGeometry(r-width,r,128),mat,0,y,0);
    m.rotation.x=-pi/2;return m;
  };
  function texture(w,h,paint) {
    const c=document.createElement('canvas');c.width=w;c.height=h;
    paint(c.getContext('2d'),w,h);
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);return tex;
  }
  function radial(stops) {
    return texture(128,128,(c,w,h)=>{
      const grad=c.createRadialGradient(64,64,0,64,64,64);
      for(const [x,a] of stops)grad.addColorStop(x,`rgba(255,255,255,${a})`);
      c.fillStyle=grad;c.fillRect(0,0,w,h);
    });
  }
  const pool=radial([[0,1],[.34,.78],[.67,.22],[1,0]]);
  const contact=radial([[0,1],[.57,.95],[.75,.58],[.86,.17],[1,0]]);
  const lit=(color,map,opacity=1,add=true)=>emit(color,{transparent:true,opacity,map,blending:add?T.AdditiveBlending:T.NormalBlending,depthWrite:false});
  const wash=(g,x,y,z,w,d,material)=>{
    const m=mesh(g,new T.PlaneGeometry(w,d),material,x,y,z);m.rotation.x=-pi/2;return m;
  };
  const gold=metal(0xc69a60,.78,.27), old=metal(0x635437,.74,.35);
  const body=metal(0x18303b,.55,.41), base=metal(0x0b171f,.44,.32);
  const edge=emit(0xffd899), soft=emit(0x997e50);
  const col=metal(0x273b44,.42,.38);
  const stone=metal(0x29444d,.35,.3);
  const sky=texture(2048,768,(c,w,h)=>{
    let grad=c.createLinearGradient(0,0,0,h);
    for(const [pos,color] of [[0,'#051128'],[.39,'#10315c'],[.66,'#4883a3'],[.81,'#c4bc95'],[1,'#213c53']])grad.addColorStop(pos,color);
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    for(let j=0;j<1450;j++){
      c.fillStyle=`rgba(244,246,236,${rnd()**3*.9})`;
      const r=.35+rnd()*1.8;c.fillRect(rnd()*w,rnd()*h*.7,r,r);
    }
    for(let l=0;l<4;l++){
      c.fillStyle=['#396187','#22476c','#132f49','#0e223b'][l];
      c.beginPath();c.moveTo(0,h);
      for(let i=0;i<=w;i+=3)c.lineTo(i,h*(.69+l*.056)+Math.sin(i*.013+11*l)*24+Math.sin(i*.023+l*4)*12+Math.sin(i*.054)*7-rnd()*5);
      c.lineTo(w,h);c.fill();
    }
    for(let i=0;i<1700;i++){
      let x=rnd()*w,y=(.81+.13*rnd())*h;
      if(Math.cos(x*.019)<.15)continue;
      c.fillStyle=`rgba(255,194,118,${rnd()**2})`;c.fillRect(x,y,1+rnd()*3,1+rnd());
    }
  });
  // The window lights, vertical ribs and brass archivolts are layered at different depths.
  const archRadius=front?8.6:7.6, panelCount=front?14:16;
  const bay=2*archRadius*Math.tan(pi/panelCount);
  const height=front?7.8:7.6;
  const archW=bay*.77, r=archW/2, spring=front?3.74:3.24;
  const arches=group(scene);
  const skyMat=emit(0xb3cce5,{map:sky});
  const wallMat=metal(0x0c202c,.2,.72);
  const foot=lit(0xfebf6e,pool,.27);
  const glow=lit(0xffd59e,pool,.44);
  const stoneShadow=lit(0x010309,contact,.85,false);
  const nicheMat=emit(0x152835);
  const innerMat=emit(0x253f53);
  function arch(j) {
    const a=tau*j/panelCount;
    const g=group(arches,Math.sin(a)*archRadius,0,-Math.cos(a)*archRadius);
    g.rotation.y=-a;
    box(g,bay+.1,height,.35,wallMat,0,height*.5,-.2);
    const path=new T.Shape();
    path.moveTo(-r,.28);path.lineTo(-r,spring);path.absarc(0,spring,r,pi,0,true);
    path.lineTo(r,.28);path.closePath();
    const geo=new T.ShapeGeometry(path,26);
    const uv=geo.attributes.uv;
    for(let k=0;k<uv.count;k++)uv.setXY(k,((uv.getX(k)+r)/archW+(j+10)%5)/5,(uv.getY(k)-.28)/(spring+r-.28));
    mesh(g,geo,skyMat,0,0,.018);
    // Recessed arched reveal and real bronze mouldings.
    for(const [radius,width,z,mat] of [[r+.064,.1,.021,nicheMat],[r+.14,.017,.11,old],[r,.035,.056,gold],[r-.034,.008,.06,soft]]) {
      mesh(g,new T.TorusGeometry(radius,width,6,44,pi),mat,0,spring,z);
      for(const sign of [-1,1])box(g,width*1.7,spring,width*1.7,mat,sign*radius,spring/2,z);
    }
    for(const dx of [-.48,0,.48]) {
      const h=spring+Math.sqrt(r*r-(dx*r)**2);
      box(g,.022,h,.022,nicheMat,r*dx,h/2,.04);
    }
    for(const y of [spring,.53,spring-.083])box(g,2*r,.023,.024,nicheMat,0,y,.04);
    for(const [y,h,z,mat] of [[.22,.44,.15,body],[.08,.12,.21,base],[.455,.07,.22,stone],[.49,.012,.18,gold],[spring+r+.34,.14,.09,col],[spring+r+.44,.036,.12,gold],[spring+r+.63,.3,.1,body]])
      box(g,bay+.02,h,z,mat,0,y,z*.5);
    const column=group(g,bay*.5,0,.16);
    drum(column,.142,height,col,height*.5);
    for(const [y,rad,h,material] of [[.24,.23,.48,base],[.48,.215,.105,old],[.585,.16,.12,body],[.66,.17,.035,gold],[spring,.172,.09,gold],[spring+r+.33,.23,.2,old]])
      drum(column,rad,h,material,y);
    for(const s of [-1,0,1])box(column,.017,height,.02,old,s*.079,height/2,s===0?.142:.121);
    box(column,.025,spring*.62,.05,edge,0,spring*.65,.155);
    mesh(column,new T.PlaneGeometry(.5,spring*1.05),glow,0,spring*.65,.19);
    wash(column,0,.012,.1,1.3,2.6,foot);
  }
  for(let j=0;j<panelCount;j++)if(Math.cos(tau*j/panelCount)>-.51)arch(j);
  // Batch static architecture by material so rotation doesn't add a draw call per column.
  function bake(g){
    const buckets=new Map();
    g.updateMatrixWorld(true);
    g.traverse(m=>{
      if(!m.isMesh)return;
      let geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
      geo.applyMatrix4(m.matrixWorld);
      if(!buckets.has(m.material))buckets.set(m.material,[]);
      buckets.get(m.material).push(geo);
      m.geometry.dispose();
    });
    g.clear();
    for (const [mat,geos] of buckets){
      const combined=T.mergeGeometries(geos);
      mesh(g,combined,mat);
      geos.forEach(geo=>geo.dispose());
    }
  }
  bake(arches);
  // A slightly rough polished floor with inlaid slate tiles.
  const slab=new T.Reflector(new T.CircleGeometry(14,96),{textureWidth:small?320:560,textureHeight:small?256:360,clipBias:.002,multisample:0});
  slab.rotation.x=-pi/2;
  slab.material.vertexShader='varying vec2 tile;\n'+slab.material.vertexShader.replace('#include <logdepthbuf_vertex>','tile = position.xy;\n#include <logdepthbuf_vertex>');
  slab.material.fragmentShader='varying vec2 tile;\n'+slab.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',`
    vec2 st=vUv.xy/vUv.w;
    vec2 blur=vec2(.0032,.006);
    vec3 refl=base.rgb*.3;
    refl+=texture2D(tDiffuse,st+blur).rgb*.175;
    refl+=texture2D(tDiffuse,st-blur).rgb*.175;
    refl+=texture2D(tDiffuse,st+blur*vec2(1.,-1.)).rgb*.175;
    refl+=texture2D(tDiffuse,st-blur*vec2(1.,-1.)).rgb*.175;
    vec2 coord = (tile*.75+vec2(.25,.5));
    vec2 rim=abs(fract(coord)-.5)/max(fwidth(coord),vec2(.00001));
    float line=smoothstep(.0,.92,min(rim.x,rim.y));
    float grain=fract(sin(dot(floor(tile*160.),vec2(12.9898,78.233)))*43758.5453);
    vec3 stone=vec3(.009,.022,.034)*(.89+grain*.23);
    gl_FragColor=vec4((stone + min(refl,vec3(1.7))*vec3(.13,.18,.22))*(.55+.45*line),1.);
  `);
  scene.add(slab);
  const track=group(scene);
  for(const rad of [archRadius-.52,archRadius-.58,archRadius-1.58,archRadius-1.63])ring(track,rad,.016,.017,old);
  const trim=metal(0x597883,.52,.39);
  function lightRing(g,y,rad){
    for(const [s,h,offset,m] of [[1,.09,.03,gold],[.998,.028,-.02,edge],[1.014,.018,.098,old]]){
      mesh(g,new T.CylinderGeometry(rad*s,rad*s,h,96,1,true),m,0,y+offset,0).material.side=T.DoubleSide;
    }
    const band=ring(g,rad*1.003,y-.038,.07,edge);band.material.side=T.DoubleSide;
  }
  const crownY=front?5.25:4.65;
  lightRing(track,crownY,front?5.4:4.91);
  lightRing(track,crownY+.23,front?5.87:5.36);
  for(let k=0;k<16;k++){
    const a=tau*k/16,rad=front?5.4:4.91;
    box(track,.016,2,.016,old,rad*Math.sin(a),crownY+1,rad*Math.cos(a));
  }
  const oo=group(scene);
  const spotMat=new T.ShaderMaterial({
    uniforms:{color:{value:rgb(0xffe3ad)}},
    vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 color; varying vec2 vUv;void main(){
      float a=pow(max(0.,1.-pow(abs(vUv.x-.5)*2.,1.8)),2.4)*pow(vUv.y,1.9);
      gl_FragColor=vec4(color,.118*a);
    }`,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  });
  function beam(g,r,y){
    const w=r*1.85;
    const p=new T.PlaneGeometry(1,y,1,1);
    const v=p.attributes.position;
    for(let j=0;j<v.count;j++)v.setX(j,v.getX(j)*(v.getY(j)>0?w*.24:w*2.25));
    mesh(g,p,spotMat,0,y/2+.44,0);
    const sh=group(g,0,y+.44,0);
    drum(sh,r*.22,.13,old,0);
    drum(sh,r*.201,.03,edge,-.075);
    mesh(sh,new T.PlaneGeometry(r*1.9,.94),glow,0,-.1,.01);
  }
  function plinth(x,z,r,h,serial) {
    const baseGroup=group(oo,x,0,z);
    wash(baseGroup,0,.014,0,r*3.9,r*3.9,stoneShadow);
    ring(baseGroup,r*1.24,.018,.009,soft);
    ring(baseGroup,r*1.27,.018,.018,old);
    const shell=drum(baseGroup,r*.905,h*.80,body,h*.5,r*.88);
    shell.name='case-'+serial;
    for(const [y,rad,thick,mat] of [[.044,1.08,.088,base],[.091,1.066,.023,old],[.126,.99,.056,trim],[.17,.934,.036,gold],[.20,.92,.012,edge],[h-.147,.92,.052,old],[h-.099,.955,.042,edge],[h-.059,1,.062,gold],[h-.016,.984,.032,stone]])
      drum(baseGroup,r*rad,thick,mat,y);
    ring(baseGroup,r*.95,h+.003,.01,soft);
    const n=front?84:72;
    for(let i=0;i<n;i++){
      const a=i*tau/n;
      const d=box(baseGroup,.018,h-.32,.028,i%6===0?old:col,r*.9*Math.sin(a),(h+.035)*.5,r*.9*Math.cos(a));
      d.rotation.y=a;
    }
    const cap=texture(384,104,(c,w,h)=>{
      c.fillStyle='#bd9c68';c.fillRect(0,0,w,h);
      c.strokeStyle=c.fillStyle='#24272a';c.lineWidth=3;c.strokeRect(6,6,w-12,h-12);
      c.font='500 52px Georgia,serif';c.textAlign='center';c.fillText(serial,w*.5,69);
    });
    const badge=mesh(baseGroup,new T.PlaneGeometry(.56,.15),emit(0xffffff,{map:cap}),0,h*.52,r*.915+.015);
    wash(baseGroup,0,h+.006,0,r*1.96,r*1.96,lit(0x000111,contact,.78,false));
    wash(baseGroup,0,.022,0,r*3.4,r*3.4,lit(0xf4c875,pool,.125));
    if(!front)beam(baseGroup,r,crownY-.48);
    return {baseGroup,shell,badge};
  }
  const hemi=new T.HemisphereLight(0xfff5e6,0x9ab1cf,.86);
  scene.add(hemi);
  function sun(tint,intensity,x,y,z){
    const l=new T.DirectionalLight(tint,intensity);
    l.position.set(x,y,z);scene.add(l);
  }
  const key=new T.DirectionalLight(0xffe1bb,2.62);
  key.position.set(-3,7,3.5);
  key.castShadow=true;
  const extent=front?6.65:5.8;
  Object.assign(key.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:.2,far:19});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias=.012;key.shadow.bias=-.00027;
  key.shadow.radius=3;
  scene.add(key);
  sun(0x9dc9ff,1.62,3,4,-4);
  const points=[], colors=[];
  for(let j=0;j<290;j++){
    points.push((rnd()-.5)*11,rnd()*5,(rnd()-.5)*6);
    const s=rnd()**2;colors.push(s,.85*s,.57*s);
  }
  const particles=new T.BufferGeometry();
  particles.setAttribute('position',new T.Float32BufferAttribute(points,3));
  particles.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const dust=new T.Points(particles,new T.PointsMaterial({map:pool,vertexColors:true,transparent:true,opacity:.74,blending:T.AdditiveBlending,size:.031,depthWrite:false}));
  scene.add(dust);
  function resize(){
    const w=mount.clientWidth,h=mount.clientHeight;
    if(!w||!h)return;
    renderer.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(1420000/(w*h))));
    renderer.setSize(w,h,false);
    lens.aspect=w/h;
    lens.updateProjectionMatrix();
  }
  function draw(time){
    dust.rotation.y=time*.000017;
    renderer.render(scene,lens);
  }
  return {scene,canvas,renderer,lens,plinth,draw,resize,group,mesh,bake,texture,emit,finish:()=>bake(oo)};
};
// Draw only when visible and dirty. The two galleries share the same animation clock.
window.runGallery = function (hall, mount, update, resize) {
  let active=false, last=0, task=0, awake=true, failed=false, resized=true;
  const busy=()=>document.hidden || !!document.querySelector('dialog[open]');
  function tick(now) {
    task=0;
    if (!active || failed || busy()) {last=0;return;}
    if(last && now-last<(hall.fast?12:30)) {wake();return;}
    const dt=last?Math.min(.08,(now-last)/1000):1/30;
    last=now;
    // Setting the drawing buffer size clears it. Resize and draw in the same frame.
    if(resized) {hall.resize();resize();resized=false}
    const more=update(dt,now);
    hall.draw(now);
    if (!mount.classList.contains('drawn')) mount.classList.add('drawn');
    if (more) wake();
    else last=0;
  }
  function wake() {if(!task&&awake)task=requestAnimationFrame(tick)}
  const size=()=>{resized=true;wake()};
  new ResizeObserver(size).observe(mount);
  new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)wake()}).observe(mount);
  document.addEventListener('visibilitychange',wake);
  window.addEventListener('pagehide',()=>{awake=false;cancelAnimationFrame(task);task=0});
  window.addEventListener('pageshow',()=>{awake=true;wake()});
  new MutationObserver(wake).observe(document.body,{attributeFilter:['class']});
  hall.canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();failed=true;hall.canvas.hidden=true;mount.classList.remove('drawn');
  });
  hall.canvas.addEventListener('webglcontextrestored',()=>{failed=false;hall.canvas.hidden=false;wake()});
  size();wake();
  return wake;
};
window.litObject = model => model.traverse(m => {
  if(m.isMesh && !m.material.transparent) m.castShadow=m.receiveShadow=true;
});
