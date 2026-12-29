import * as T from 'three'

// One small brush mask for the ruyi curls and their trailing ribbons. Bake
// the curves once so distant ornament can use mipmaps instead of shimmering.
function cloudMask(){
  const w=256,h=128,rgba=new Uint8Array(w*h*4)
  function brush(radius,x,y,...arcs){
    const path=new T.Path()
    path.moveTo(x,y)
    for(let i=0;i<arcs.length;i+=6)path.bezierCurveTo(...arcs.slice(i,i+6))
    const points=path.getPoints(22)
    for(let i=1;i<points.length;i++){
      const p=points[i-1],q=points[i],n=Math.ceil(p.distanceTo(q))
      for(let j=0;j<n;j++){
        const u=p.x+(q.x-p.x)*j/n,v=p.y+(q.y-p.y)*j/n
        for(let b=Math.floor(v)-3;b<=v+3;b++)for(let a=Math.floor(u)-3;a<=u+3;a++){
          const k=(b*w+a)*4,coverage=Math.min(1,radius+.5-Math.hypot(u-a,v-b))
          if(coverage>0)rgba[k]=Math.max(rgba[k],Math.round(255*coverage))
        }
      }
    }
  }
  brush(1.95,99,70,88,54,115,49,112,69,108,91,74,84,76,59,78,23,121,24,130,46,
    143,12,188,22,190,57,219,42,243,72,218,87,207,94,192,85,199,75,
    206,67,216,78,209,81)
  brush(1.55,151,78,165,83,166,57,149,57,127,57,121,85,147,95,
    174,106,220,85,245,105,200,92,165,130,111,103,78,87,50,107,11,84,
    39,93,53,75,76,77)
  brush(1.15,67,51,44,43,34,69,12,59)
  brush(1.1,180,59,177,38,151,31,140,49)
  brush(1.05,83,104,108,103,124,122,155,116)
  const mask=new T.DataTexture(rgba,w,h)
  mask.magFilter=T.LinearFilter;mask.minFilter=T.LinearMipmapLinearFilter
  mask.generateMipmaps=true;mask.needsUpdate=true
  return mask
}

// Both materials write display colours, like the original stage wash shader.
const vertex=`
  varying vec2 p;
  void main(){
    p=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const inlay=`
  varying vec2 p;
  float aa;
  float inside(float d){return 1.-smoothstep(-aa,aa,d);}
  float line(float d,float halfWidth){return inside(abs(d)-halfWidth);}
  const vec3 gold=vec3(1.,.812,.468);
  const vec3 silk=vec3(1.,.953,.763);
  const vec3 red=vec3(.675,.111,.191);
`
const deckFragment=inlay+`
  uniform sampler2D cloud;

  uniform vec2 plaques[6];
  float bar(vec2 q,vec2 a,vec2 b){
    vec2 v=b-a;
    return length(q-a-v*clamp(dot(q-a,v)/dot(v,v),0.,1.))-.019;
  }
  // Ink in the same plane as the gilding, so the labels have no depth
  // flicker even on devices with a short depth buffer.
  float padNumber(vec2 p,int digit){
    float zero=abs(length((p+vec2(.10,0.))*vec2(1.,.57))-.069)-.019;
    vec2 q=p-vec2(.10,0.);
    float d;
    if(digit==1){
      d=min(bar(q,vec2(.012,-.116),vec2(.012,.115)),bar(q,vec2(.012,-.116),vec2(-.046,-.081)));
    }else if(digit==2){
      float cap=abs(length(q-vec2(0.,-.049))-.068)-.019;
      d=min(max(cap,min(q.y+.049,q.y-q.x+.057)),bar(q,vec2(.048,.0),vec2(-.067,.115)));
      d=min(d,bar(q,vec2(-.067,.115),vec2(.067,.115)));
    }else if(digit==3){
      float lobes=abs(length(vec2(q.x,abs(q.y)-.058))-.059)-.019;
      d=min(max(lobes,-q.x-.016),bar(q,vec2(-.05,-.117),vec2(0.,-.117)));
      d=min(d,bar(q,vec2(-.05,.117),vec2(0.,.117)));
    }else if(digit==4){
      d=min(bar(q,vec2(.036,-.114),vec2(.036,.115)),bar(q,vec2(.036,-.114),vec2(-.073,.045)));
      d=min(d,bar(q,vec2(-.073,.045),vec2(.071,.045)));
    }else if(digit==5){
      float bowl=abs(length(q-vec2(0.,.049))-.067)-.019;
      d=max(bowl,min(-q.x-.03,.072-q.y));
      d=min(d,bar(q,vec2(-.058,-.115),vec2(.06,-.115)));
      d=min(d,bar(q,vec2(-.058,-.115),vec2(-.065,-.018)));
      d=min(d,bar(q,vec2(-.065,-.018),vec2(0.,-.018)));
    }else{
      float lower=abs(length((q-vec2(.0,.048))*vec2(1.,.94))-.068)-.019;
      float upper=abs(length((q-vec2(.036,.0))*vec2(1.,.87))-.106)-.019;
      upper=max(upper,max(q.y-.006,q.x-.064));
      float stem=max(abs(q.x+.070)-.019,abs(q.y-.024)-.027);
      d=min(lower,min(stem,upper));
    }
    return inside(min(zero,d));
  }

  void main(){
    vec2 q=(p-.5)*vec2(25.32,15.44);
    float x=q.x,z=q.y-3.055;
    float u=abs(x);
    aa=clamp(length(fwidth(q))*.46,.002,.14);

    // Polished blue-jade tiles with broad violet and turquoise light pools.
    float tone=.5+.29*sin(.38*x-.22*z)+.18*cos(.73*z+.14*x);
    vec3 c=mix(vec3(.24,.393,.723),vec3(.215,.737,.778),tone);
    float lilac=.5+.5*cos(.469*x+.336*z);
    c=mix(c,vec3(.643,.468,.858),lilac*.63);
    c+=.047*cos(.18*x+z*.9)+.042*sin(x*.93-z*.3);
    c+=vec3(.09,.072,.055)*exp(-.15*abs(z+2.5));
    vec2 tile=(fract((q-vec2(1.,.055))/2.)-.5)*2.;
    float seam=min(abs(tile.x),abs(tile.y));
    c*=1.-.106*line(seam,.011);
    c+=.04*line(seam-.029,.009);

    // A large, faint plum-blossom seal between the two rear dancers.
    vec2 centre=vec2(x,z+3.);
    float d=length(centre),a=atan(centre.x,centre.y+.00001);
    float bloom=d-(1.68+.29*cos(5.*a)+.025*cos(10.*a));
    c=mix(c,vec3(.83,.973,.988),.24*(line(bloom,.029)+line(bloom+.145,.013)+line(d-2.24,.018)));
    c=mix(c,gold,.30*(line(d-2.16,.019)+line(d-.56-.095*cos(5.*a),.044)));

    // Paired cloud scrolls occupy the open wings, not the dancers' silhouettes.
    vec2 curl=vec2((u-6.92)/6.23,(z+2.52)/3.18)+.5;
    float plume=texture2D(cloud,curl).r;
    c=mix(c,silk,.68*plume);
    curl=vec2((u-10.84)/2.78,(z-1.42)/1.47)+.5;
    c=mix(c,gold,.92*texture2D(cloud,curl).r);
    for(int i=0;i<6;i++){
      vec2 local=vec2(x,z)-plaques[i];
      if(abs(local.x)<1.05&&abs(local.y)<.48){
        float label=abs(local.x)*.27+abs(local.y);
        float lozenge=max(abs(local.x)-.39,label-.313);
        c=mix(c,vec3(.211,.242,.493),.83*inside(lozenge-.05));
        c=mix(c,mix(gold,silk,.54),inside(lozenge));
        c=mix(c,gold,.95*line(label-.34,.014)*inside(abs(local.x)-.93));
        c=mix(c,vec3(.125,.092,.096),padNumber(local,i+1));
        break;
      }
    }

    // Lacquer frame with a pair of gold stringers and a diamond brocade.
    vec2 side=vec2(12.66,7.72)-abs(q);
    float edge=min(side.x,side.y);
    float s=side.x<side.y?q.y:x;
    float pattern=abs(fract(s*1.42+.5)-.5)*.48+abs(edge-.216);
    vec3 trim=mix(red,vec3(.921,.237,.203),.5+.37*cos(s*.78)+.12*sin(17.*edge));
    trim=mix(trim,gold,.82*line(pattern-.106,.018)+.6*inside(pattern-.035));
    c=mix(c,trim,inside(edge-.43));
    c=mix(c,mix(gold,silk,.46+.42*sin(.71*s)),max(line(edge-.05,.031),line(edge-.423,.034)));
    c=mix(c,gold,.84*line(edge-.528,.012));
    gl_FragColor=vec4(c,1.);
  }`

// Model the raised lip at its actual height; a single flat decal intersects
// the brass ticks at r=.84..1.065 and floats over the lower outer bevel.
function buttonGeometry(pads){
  const profile=[[0,1.160],[.795,1.160],[.833,1.168],[1.07,1.168],[1.10,1.159],
    [1.13,1.15],[1.218,1.15],[1.25,1.137],[1.284,1.137]]
  const pos=[],uv=[],ids=[],indices=[],n=96
  for(let i=0;i<pads.length;i++){
    const {x,z}=pads[i],base=ids.length
    for(let k=0;k<profile.length;k++){
      const [r,y]=profile[k]
      for(let j=0;j<n;j++){
        const a=j*Math.PI*2/n,u=Math.cos(a)*r,v=Math.sin(a)*r
        pos.push(x+u,y,z+v);uv.push(u,v);ids.push(i)
        const l=base+k*n+j,h=base+k*n+(j+1)%n
        if(k)indices.push(l-n,h,l)
        if(k>1)indices.push(l-n,h-n,h)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('station',new T.Float32BufferAttribute(ids,1))
  g.setIndex(indices)
  return g
}
const buttonVertex=`
  attribute float station;
  varying float id;
  varying vec2 p;
  void main(){
    p=uv;id=station;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const buttonFragment=inlay+`
  varying float id;
  void main(){
    aa=clamp(length(fwidth(p))*.47,.001,.14);
    float r=length(p),a=atan(p.y,p.x+.00001);
    float sheen=.5+.5*cos(a*2.+id);
    vec3 fire=mix(vec3(.94,.571,.226),silk,.27+.73*sheen);
    vec3 jade=mix(vec3(.128,.35,.585),vec3(.091,.662,.706),.5+.5*cos(id*1.57));
    if(abs(id-2.)<.5)jade=vec3(.684,.149,.235);
    if(abs(id-3.)<.5)jade=vec3(.08,.62,.78);
    if(abs(id-4.)<.5)jade=vec3(.529,.234,.679);
    if(id>4.5)jade=vec3(.94,.243,.083);
    vec3 c=mix(jade,vec3(.113,.156,.35),.26+.36*r);
    float petal=.541+.107*cos(5.*a)+.017*cos(10.*a);
    float heart=length(vec2(r-.325,.19*sin(2.5*a)))-.153;
    c=mix(c,fire,.16*inside(r-petal)+.60*line(r-petal,.015)+.38*line(heart,.011));
    c=mix(c,fire,.9*line(r-.125,.018)+.65*inside(r-.076));
    c=mix(c,fire,.83*line(r-.757,.013));
    c=mix(c,mix(red,jade,.25),1.-inside(r-.819));
    float petals=abs(r-.945)-.059*cos(a*8.);
    c=mix(c,fire,.94*line(petals,.013)+.56*line(petals+.05,.009));
    float stud=abs(r-.94)+.16*abs(sin(8.*a));
    c=mix(c,fire,inside(stud-.056));
    c=mix(c,fire,max(line(r-.821,.024),line(r-1.068,.029)));
    c=mix(c,vec3(.16,.134,.31),1.-inside(r-1.105));
    c=mix(c,jade,line(r-1.163,.041));
    c=mix(c,fire,line(r-1.241,.021));
    gl_FragColor=vec4(c,1.);
  }`

export function createStageFloor(world,anchors){
  const pads=Array.from({length:6},(_,i)=>anchors['Pad'+(i+1)])
  const mask=cloudMask()
  const uniforms={cloud:{value:mask},plaques:{value:pads.map(p=>new T.Vector2(p.x+12,p.z+1.63))}}
  const deck=new T.Mesh(new T.PlaneGeometry(25.32,15.44),new T.ShaderMaterial({
    uniforms,vertexShader:vertex,fragmentShader:deckFragment,toneMapped:false
  }))
  deck.name='青玉舞台 · 流云织锦'
  deck.geometry.rotateX(-Math.PI*.5)
  // PlaneGeometry's V increases toward the back. Use the world +Z convention.
  const uv=deck.geometry.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i))
  deck.position.set(-12,1.128,-3.055)
  const buttons=new T.Mesh(buttonGeometry(pads),new T.ShaderMaterial({
    uniforms,vertexShader:buttonVertex,fragmentShader:buttonFragment,toneMapped:false
  }))
  buttons.name='六福花钿 · 舞点'
  deck.renderOrder=buttons.renderOrder=1
  world.add(deck,buttons)
  return {
    dispose(){
      world.remove(deck,buttons)
      for(const m of [deck,buttons]){m.geometry.dispose();m.material.dispose()}
      mask.dispose()
    }
  }
}
