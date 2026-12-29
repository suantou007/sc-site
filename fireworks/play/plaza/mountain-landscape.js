import * as T from 'three'

const TAU=Math.PI*2
const smooth=T.MathUtils.smoothstep

// A small, seamless, mipmapped rock and cloud field. Bake the octaves once;
// a distant screen pixel should not have to evaluate a noise loop.
function alpineTexture(random){
  const size=128,bytes=new Uint8Array(size*size*4)
  const grid=Float32Array.from({length:size*size},random)
  const ease=x=>x*x*(3-2*x)
  function noise(x,y,n){
    const u=x*n/size,v=y*n/size,i=u|0,j=v|0,a=(i+1)%n,b=(j+1)%n
    const sx=ease(u-i),sy=ease(v-j)
    return (grid[j*size+i]*(1-sx)+grid[j*size+a]*sx)*(1-sy)
      +(grid[b*size+i]*(1-sx)+grid[b*size+a]*sx)*sy
  }
  for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i+=4){
    const a=noise(x,y,5),b=noise(y,x,11),c=noise(x,y,23),d=noise(y,x,47)
    bytes[i]=255*(.48*a+.29*b+.16*c+.07*d)
    bytes[i+1]=255*(1-Math.abs(.95*b+.59*c+.46*d-1))
    bytes[i+2]=255*(.56*c+.44*d)
    bytes[i+3]=255*grid[y*size+x]
  }
  const map=new T.DataTexture(bytes,size,size)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipMapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

function alpineMaterial(field,clock,shore){
  // The PCG bank retains its UV atlas and the playable inner shoreline.
  // Work in the same display space as the adjoining lake shader.
  return new T.ShaderMaterial({
    toneMapped:false,
    defines:shore?{ORIGINAL_BANK:1}:{},
    uniforms:{field:{value:field},clock,atlas:{value:shore}},
    vertexShader:`
      varying vec3 p,up;
      varying vec2 st;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        up=mat3(modelMatrix)*normal;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p,up;
      varying vec2 st;
      uniform sampler2D field;
      uniform float clock;
      #ifdef ORIGINAL_BANK
        uniform sampler2D atlas;
      #endif
      void main(){
        #ifdef ORIGINAL_BANK
          // From under the lake only the silhouette above the waterline
          // should occlude distant reflections. Skip rock layers in this pass.
          if(cameraPosition.y<-.30){
            if(p.y<-.299)discard;
            float ice=smoothstep(6.,12.,p.y+2.6*up.y);
            gl_FragColor=vec4(mix(vec3(.029,.065,.108),vec3(.215,.28,.39),ice),1.);
            return;
          }
          float belt=0.;
          vec3 old=sqrt(max(vec3(0.),texture2D(atlas,st).rgb));
        #else
          float belt=st.x;
          vec3 old=vec3(.22,.29,.33);
        #endif
        vec3 face=normalize(cross(dFdx(p),dFdy(p)));
        vec3 n=normalize(mix(up,face,.22+.075*belt));
        float slope=1.-clamp(n.y,0.,1.);
        float d=distance(p,cameraPosition);
        // Project the rock field outward on every slope so that the rear
        // of the basin gets the same grain as the front, even on cliffs.
        vec2 contour=p.xz*(1.+.61*p.y/max(18.,length(p.xz)));
        vec4 fold=texture2D(field,contour*.025);
        vec4 ledge=texture2D(field,contour*.074+vec2(.015,-.019)*p.y+.021*fold.rg);
        float stone=dot(old,vec3(.28,.5,.22))-.29;
        float sun=clamp(dot(n,vec3(-.69,.47,.54))+.12*(fold.g-.5),0.,1.);
        float gullies=(fold.g-.57)*.29+(ledge.r-.5)*.43+stone*.32;
        // Cool skylight also reaches the slopes facing away from the moon.
        float skylight=.13*max(0.,n.y)+.08*fold.g;
        float exposure=sun+(1.-sun)*skylight;
        vec3 shale=mix(vec3(.049,.079,.16),vec3(.19,.264,.38),exposure);
        shale*=.93+gullies+.13*ledge.b;
        // Wind-scoured outcrops, snowy gullies, and occasional pockets of
        // snow among the lower tree line. The higher ridges stay paler.
        float altitude=p.y/(8.6+9.*belt);
        float frost=min(altitude,1.31)-.69*slope+.65*(fold.r-.5)+.32*(ledge.g-.6)+.43*stone;
        float ice=smoothstep(.81,1.04,frost);
        vec3 snow=mix(vec3(.235,.319,.504),vec3(.645,.764,.91),exposure);
        snow*=.99+.17*(fold.g-.59)+.14*(ledge.b-.5);
        vec3 green=mix(vec3(.024,.094,.147),vec3(.071,.212,.261),exposure);
        float forest=(1.-smoothstep(.22,.84,altitude+.4*fold.r+.26*slope))
          *smoothstep(.08,1.8,p.y);
        vec3 color=mix(mix(shale,green*(.79+.43*ledge.a),forest),snow,ice);
        vec4 bank=texture2D(field,p.xz*.009+vec2(clock*.00064,clock*.00013));
        float mist=1.-smoothstep(.0,4.7,abs(p.y-.8-5.5*bank.r));
        float air=smoothstep(24.,172.,d);
        float depth=.28*air+.23*belt+mist*(.20+.36*bank.b)*smoothstep(23.,61.,d);
        depth+=.22*belt*(1.-smoothstep(4.,21.,p.y));
        vec3 haze=mix(vec3(.109,.183,.318),vec3(.279,.327,.492),.35*bank.r+.5*mist);
        color=mix(color,haze,clamp(depth,0.,.84));
        // Keep submerged pieces of the original inner shore continuous
        // with the separate outer lake, including its rectangular opening.
        vec3 shallows=vec3(.054,.121,.223)+.065*old+.029*(ledge.r-.5);
        color=mix(shallows,color,smoothstep(-.36,.16,p.y));
        gl_FragColor=vec4(color,1.);
      }`
  })
}

// Shape the existing lake bed into a continuous third range. Work in polar
// coordinates around the square so that the back and both banks join up.
const lakeCenterZ=5
function encircleLake(source){
  const g=source.clone(),p=g.attributes.position
  const {sin,cos,abs}=Math
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),dz=z-lakeCenterZ
    const r=Math.hypot(x,dz)
    if(r>=98)continue
    const a=Math.atan2(x,-dz)
    // Submerge the unused flats between the pier and the villages. Keep
    // the platform foundations, the bell tower and the far slopes intact.
    if(r<58){
      const apron=Math.max(abs(x)-27.5,abs(z-9.5)-26.5)
      const quay=Math.max(abs(x-36.25)-8.75,abs(z+9)-7)
      const shore=49+1.65*sin(a*5+.55)+1.2*cos(a*9)
      const inlet=smooth(Math.min(apron,quay),0,1.7)*(1-smooth(r,shore,shore+6))
      const h=p.getY(i)
      p.setY(i,h+inlet*Math.min(0,-1.16-h))
    }
    if(r<50)continue
    const crest=78+3.8*sin(4*a+.36)+2.7*cos(7*a-.86)+1.55*sin(17*a)
    const slope=r-crest,b=a+.006*slope+.026*sin(8*a+.22*slope)
    // The north pass frames the stage. Fold the flanks further inward
    // opposite it so the rear view from the high deck has a middle distance.
    const pass=smooth(cos(a),.51,.98)
    const mass=1-.66*pass
    const peak=mass*(13.7+2.95*cos(5*b+.7)+1.87*sin(11*b)+1.26*cos(19*b-.56)
      +.94*sin(32*b)-1.8*abs(sin(22*b+.74*cos(6*b))))
    const width=slope<0?23+3.3*sin(7*a):14
    const shoulder=Math.max(0,1-abs(slope/width)**1.24)
    const spur=1.55*sin(14*b+1.8*cos(4*a))+.56*cos(43*b+.26*slope)
    const ridge=(peak+2.5)*shoulder+spur*shoulder*(1-shoulder)*3-2.5
    // Leave a rolling, wooded shelf at the foot of the steeper slopes.
    // Inlets between the spurs keep the outline from looking like a wall.
    const offset=r-(62+2.8*cos(7*a)+1.8*sin(13*a))
    const shelf=.91+1.18*cos(6*a+.65)+.82*sin(11*a)+.25*cos(.56*x-.35*z)
      +offset*(.23-.041*offset)
    const profile=Math.max(ridge,shelf-4*pass)
    const old=p.getY(i)
    // Leave the rectangular mesh perimeter submerged, even along the
    // shortest radius to the southern edge.
    const blend=smooth(r,50,57)*(1-smooth(r,90,98))
    p.setY(i,old+blend*Math.max(0,profile-old))
  }
  // The archive stores signed byte normals. Accumulate the new smooth
  // normals in floating point so neighbouring triangles have equal weight.
  g.deleteAttribute('normal')
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere()
  return g
}

// Closed, genuinely three-dimensional ridges. Offsetting the summits and
// carving diagonal spurs makes the two ranges separate in a moving camera.
function ridges(mobile){
  const p=[],uv=[],indices=[]
  const {sin,cos,abs}=Math
  for(const far of [0,1]){
    const n=mobile?272:448,rows=mobile?8:12,base=p.length/3
    for(let j=0;j<=rows;j++)for(let i=0;i<n;i++){
      const a=TAU*i/n,b=a+far*1.47,v=2*j/rows-1
      const twist=b+v*.094+.029*sin(10*b+v*3.7)
      const shoulder=1-abs(v)**1.19
      const folds=.47*sin(twist*5)+.28*cos(twist*11)+.19*sin(twist*18+2.3)
        +.14*cos(twist*31+1.4)+.08*sin(twist*63)+.05*cos(twist*93)
      const cut=.22*abs(sin(17*twist+2.2*sin(twist*5)))+.082*abs(sin(51*twist))
      // A low saddle behind the centre of the show leaves the skyline open.
      const saddle=1-.43*smooth(cos(a),.90,1)
      const wrap=1-smooth(cos(a),.18,.9)
      const peak=((far?29:17)+wrap*(far?8:5))*(1+.41*folds-.85*cut)*saddle
      const r=(far?145:111)+v*(far?16:21)+6.3*sin(4*b)+3.7*cos(13*b+v*.81)
      const y=-2.9+shoulder*(3+peak)+1.6*sin(Math.PI*v)*cos(29*twist)
      p.push(r*sin(a),y,lakeCenterZ-r*cos(a))
      uv.push(far?1:.47,0)
      if(j<rows){
        const k=base+j*n+i,l=base+j*n+(i+1)%n
        indices.push(k,l,k+n,l,l+n,k+n)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  return g
}

// One batch for snow-dusted firs, cottages and the hilltop pavilion. Keep
// real geometry at the water line so the observation deck sees roofs.
function foothills(bank,mobile,random,group,clock){
  const p=[],colors=[],indices=[],glints=[],tint=[],sizes=[]
  function vertex(x,y,z,rgb,shade=1){
    p.push(x,y,z)
    for(const c of rgb)colors.push(Math.min(255,Math.round(c*shade)))
    return p.length/3-1
  }
  function quad(a,b,c,d){indices.push(a,b,c,a,c,d)}
  function ember(x,y,z,size,rgb){
    glints.push(x,y,z);tint.push(...rgb);sizes.push(size)
  }
  const snow=[130,162,196],slate=[53,63,89],beam=[72,40,49],honey=[255,182,91]
  const red=[202,50,32],sill=[103,58,54],gold=[255,126,41]
  const villages=[]
  const a=bank.geometry.attributes.position,n=bank.geometry.attributes.normal
  // Sample only the foot of each terrace. A one-sided slope can otherwise
  // make the lake-facing wall look like a tall square supporting pillar.
  const ground=new Map()
  const cell=(i,j)=>i*128+j
  for(let i=0;i<a.count;i++){
    const id=cell(Math.floor(a.getX(i)/4),Math.floor(a.getZ(i)/4))
    if(!ground.has(id))ground.set(id,[])
    ground.get(id).push(i)
  }
  function groundAt(x,_,z){
    let best=30,h=0
    const i=Math.floor(x/4),j=Math.floor(z/4)
    for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
      for(const k of ground.get(cell(u,v))||[]){
        const d=(x-a.getX(k))**2+(z-a.getZ(k))**2
        if(d<best){best=d;h=a.getY(k)}
      }
    }
    return h
  }
  // Light stucco, projecting concrete balconies and hipped tile roofs around
  // the lake. The pagoda keeps its original four tiers of swept eaves.
  // Each footprint has its own roof profile, masonry, trim and silhouette.
  const masonry=[[242,210,158],[227,231,212],[113,137,171],[214,125,82]]
  const tiles=[[201,65,44],[42,138,130],[48,69,120],[146,70,43]]
  const cornice=[[218,164,96],[76,126,122],[221,168,90],[253,206,130]]
  const trim=[210,204,190],glass=[45,76,104],iron=[51,54,66]
  function house(x,y,z,tower){
    const yaw=Math.atan2(-x,-z)+.28*(random()-.5),sn=Math.sin(yaw),cs=Math.cos(yaw)
    const at=(u,v,h)=>[x+cs*u+sn*v,h,z-sn*u+cs*v]
    const span=tower?2.15:1.78+.47*random()
    const style=tower?2:Math.floor(random()*3)
    const type=tower?-1:Math.abs(Math.round(x*3.7-z*2.2))%8
    const family=[0,1,2,1,3,0,2,3][type]??0
    const wing=type===0||type===1||type===5,stepped=family===2
    const wall=masonry[family],accent=cornice[family],indigo=family===2
    const hand=Math.sin(x*2.9+z)>.07?1:-1
    const floors=tower?4:type===5||type===6||type===7?3:2
    const front=span*(.75+.04*style)
    let w=wing?span*.683:span
    villages.push([x,z,span])
    if(!tower){
      const low=Math.min(...[-1,0,1].map(s=>groundAt(...at(span*.86*s,front+1,0))))
      const drop=Math.max(0,y-low)
      y=Math.max(.035,y-Math.min(.59,drop*.34))
      // Stepped stone plinth and a planted garden terrace under the porch.
      // Extend the foundation downslope so the corners meet uneven banks.
      const stone=[87,87,93],edge=[166,151,131],lawn=[42,80,76]
      function terrace(left,right,near,far,lo,hi,surface,wall){
        const dot=(u,v,h,col,k)=>vertex(...at(u,v,y+h),col,k)
        const l=dot(left,near,hi,surface,.84),r=dot(right,near,hi,surface,.92)
        const q=dot(right,far,hi,surface,1),s=dot(left,far,hi,surface,1.1)
        quad(l,r,q,s)
        let i=0
        for(const [u,v,U,V] of [[left,near,right,near],[right,near,right,far],
          [right,far,left,far],[left,far,left,near]]){
          const shade=[.5,.67,.94,.79][i++]
          quad(dot(u,v,lo,wall,shade*.39),dot(U,V,lo,wall,shade*.39),
            dot(U,V,hi,wall,shade),dot(u,v,hi,wall,shade))
        }
      }
      const W=span+.155,end=front+(wing?1.12:.89)
      const ledge=Math.min(.87,.22+drop*.34)
      // A low stepped embankment and a hedge mask the footing on steep sites.
      terrace(-W,W,-front-.18,end,-3.3,.055,lawn,[56,64,75])
      if(drop>.56){
        terrace(-W-.13,W+.13,end-.02,end+.48,-3.55,-ledge,[44,86,72],slate)
        terrace(-W-.06,W+.06,end+.02,end+.33,-ledge-.02,-ledge+.29,[43,94,73],[28,65,61])
      }
      const gate=wing?-hand*(span-w):0
      for(const k of [-1,1]){
        const a=k<0?-W:gate+.47,b=k<0?gate-.47:W
        terrace(a,b,end-.255,end,.053,.30,lawn,[24,59,54])
        if(type!==3){
          const U=k*(W-.15)
          terrace(U-.115,U+.115,end-.23,end+.01,.05,.568,stone,edge)
          const light=(u,v)=>vertex(...at(U+u,end+.029,y+v),honey)
          quad(light(-.086,.349),light(.086,.349),light(.086,.52),light(-.086,.52))
          ember(...at(U,end+.04,y+.435),1.12,honey)
        }
      }
      terrace(gate-.46,gate+.46,front+.455,end+.07,.05,.154,trim,stone)
      if(drop>.48){
        for(let j=0;j<3;j++){
          const start=end+.08+.214*j
          terrace(gate-.46,gate+.46,start,start+.221,-ledge-.3,.05-ledge*(j+1)/3,edge,slate)
        }
      }
      if(wing){
        // The side wing runs perpendicular to the main roof. Its lower
        // gable faces the water, with a glazed sitting room on the corner.
        const inner=2*w-span-.055,outer=span+.104,mid=(inner+outer)*.5
        const depth=front+.81,back=-front*.68,cap=y+(floors===3?3.17:1.89)
        const col=family===0?[181,88,65]:[141,173,162],roofCol=tiles[family]
        const pt=(u,v,h,c,f)=>vertex(...at(hand*u,v,h),c,f)
        const face=(u,h,c,f=1)=>pt(u,depth+.019,h,c,f)
        for(const u of [inner,outer]){
          quad(pt(u,back,y,col,.49),pt(u,depth,y,col,.6),pt(u,depth,cap,col,.83),pt(u,back,cap,col,.6))
        }
        for(const v of [back,depth]){
          const tone=v===back?.61:.88
          quad(pt(inner,v,y,col,.6),pt(outer,v,y,col,.6),pt(outer,v,cap,col,tone),pt(inner,v,cap,col,tone))
          indices.push(pt(inner,v,cap,col,tone),pt(outer,v,cap,col,tone),pt(mid,v,cap+.68,col,tone))
        }
        for(let i=0;i<floors-1;i++){
          const h=y+i*1.45,base=h+.36,top=h+1.389
          const panel=(l,r,lo,hi,push,c,k)=>quad(pt(l,depth+push,lo,c,.69*k),pt(r,depth+push,lo,c,.69*k),
            pt(r,depth+push,hi,c,k),pt(l,depth+push,hi,c,k))
          panel(inner+.09,outer-.09,base-.06,top+.055,.018,iron,1)
          panel(inner+.138,outer-.138,base,top,.026,i?glass:honey,1.08)
          for(const u of [mid-.225,mid+.225])panel(u-.023,u+.023,base,top,.041,beam,.86)
          panel(inner+.135,outer-.135,top-.242,top-.19,.043,beam,1)
          for(const v of [back+.78,depth-.72]){
            const pane=(d,l)=>pt(outer+.024,v+d,l,i?honey:glass,.87)
            quad(pane(-.346,base),pane(.346,base),pane(.346,top),pane(-.346,top))
          }
        }
        const lamp=cap+.215
        quad(face(mid-.145,lamp,honey),face(mid,lamp+.145,honey),face(mid+.145,lamp,honey),face(mid,lamp-.145,honey))
        for(const u of [inner-.128,outer+.182]){
          const roof=(t,v,color,shade)=>pt(u+(mid-u)*t,v,cap+t*.8,color,shade)
          const v=depth+.187,B=back-.18
          quad(roof(0,B,roofCol,.66),roof(0,v,roofCol,.9),roof(1,v,roofCol,1.17),roof(1,B,roofCol,.88))
          quad(roof(0,v,trim,1),roof(1,v,trim,1),pt(mid,v,cap+.68,trim,.72),pt(u,v,cap-.12,trim,.72))
          quad(pt(u,B,cap-.12,iron,1),pt(u,v,cap-.12,iron,1),roof(0,v,snow,1),roof(0,B,snow,.69))
        }
      }
    }
    let h=y
    // Deterministic room occupancy without changing the tree distribution
    // between mobile and desktop or introducing any live lights.
    const lights=()=>Array.from({length:4},(_,i)=>(i===0||tower||random()>.52)?random()*.32+.66:0)
    const baseLights=lights()
    for(let floor=0;floor<floors;floor++){
      const upper=floor>0,top=floor===floors-1
      const inset=stepped&&top
      const b=tower?w*.94:inset?front*.697:front,e=h+(tower?1.37:upper?1.49:1.72)
      if(inset)w=span*.704
      const shift=wing?-hand*(span-w):inset?hand*(span-w)*.74:0
      const project=(u,v,h)=>at(u+shift,v,h)
      if(inset){
        const deck=(u,v,l,col,k)=>vertex(...at(u,v,h+l),col,k)
        const W=span+.124,D=front+.131
        quad(deck(-W,-D,0,slate,.66),deck(W,-D,0,slate,.8),deck(W,D,0,snow,.91),deck(-W,D,0,snow,1.1))
        for(const s of [-1,1]){
          quad(deck(s*W,-D,-.12,slate,1),deck(s*W,D,-.12,slate,1),deck(s*W,D,.254,trim,.93),deck(s*W,-D,.254,trim,.72))
          quad(deck(-W,s*D,-.12,slate,1),deck(W,s*D,-.12,slate,1),deck(W,s*D,.254,trim,.9),deck(-W,s*D,.254,trim,.84))
        }
      }
      const roofHeight=tower ? .93 : [1.14,.81,.74,1.23][family]+.048*style
      const overhang=tower ? .78 : [.31,.47,.32,.29][family]
      const ridge=tower ? 0 : w*[.59,.38,.31,.82][family]
      const foot=upper?(tower?h-.51:h):y-1.47,lit=upper&&tower?lights():baseLights
      for(let side=0;side<4;side++){
        const end=side%2,half=end?b:w,depth=end?w:b,front=side===0
        const point=(u,v,H)=>side===0?project(u,v,H):side===1?project(v,-u,H):side===2?project(-u,-v,H):project(-v,u,H)
        const dot=(u,v,H,rgb,tone=1)=>vertex(...point(u,depth+v,H),rgb,tone)
        function panel(lo,hi,base,cap,rgb,push,shade=1){
          quad(dot(lo,push,base,rgb,shade*.79),dot(hi,push,base,rgb,shade*.79),
            dot(hi,push,cap,rgb,shade),dot(lo,push,cap,rgb,shade))
        }
        const shade=[.8,.59,.66,.84][side]
        panel(-half,half,foot,e,tower?beam:family===3&&upper?[248,188,103]:wall,0,shade)
        if(!upper)panel(-half,half,foot,h+.21,slate,.019,shade)
        panel(-half-.03,half+.03,e-.144,e,tower?sill:accent,.024,shade*1.27)
        const covered=wing&&!top&&side===(hand>0?1:3)
        const bays=covered?0:end&&!tower?2:3
        for(let j=0;j<bays;j++){
          const center=((j+.5)/bays-.5)*half*1.84
          const door=front&&j===1&&!upper&&!tower
          const size=half*(door?.193:tower?.199:.67/bays),lo=center-size,hi=center+size
          const low=h+(door?.15:upper?.31:.42),high=e-.297
          const light=front&&j===1||tower||((j+floor+style+side)%3!==0&&(lit[side]>.52||end&&j===floor%2))
          const tone=light?(lit[side]||.71)*(front?1.28:1.12):.85
          const pane=light?((j+floor)%2?gold:[255,204,124]):glass
          panel(lo-.05,hi+.05,low-.05,high+.049,tower?beam:indigo?accent:iron,.029)
          panel(lo,hi,low,high,pane,.043,tone)
          if(front||!mobile||tower){
            panel(center-.021,center+.021,low,high,tower?sill:indigo?accent:slate,.057)
            if(front&&(!mobile||!upper)||tower)panel(lo,hi,high-.21,high-.18,iron,.057)
          }
        }
        if(front&&!upper){
          // A single reflection anchor per building. All secondary lights
          // use a radius below four, including the other pagoda floors.
          ember(...point(0,depth+.52,h+(tower?.91:2.06)),span*3.12,honey)
        }else if(tower||front||lit[side]>.85){
          ember(...point(0,depth+.1,h+.79),tower?2.55:1.91,honey)
        }
        if(tower){
          for(const k of [-1,1]){
            const u=k*(half-.065)
            panel(u-.07,u+.07,foot,e,red,.055,.73)
            quad(dot(u,.29,e+.06,red),dot(u+.16,.29,e-.16,gold),dot(u,.29,e-.41,red),dot(u-.16,.29,e-.16,gold))
            ember(...point(u,depth+.31,e-.17),1.15,gold)
          }
        }else if(front&&!inset){
          // Recessed entry below the projecting loggia. Square columns cast
          // their own baked side shade; rail returns are visible from above.
          const span=half*[.82,.95,.88,.85][family],d=.46
          function slab(level){
            quad(dot(-span,.01,level,slate),dot(span,.01,level,slate),
              dot(span,d,level,trim,.83),dot(-span,d,level,trim,.83))
            panel(-span,span,level-.103,level,trim,d,.92)
            for(const u of [-span,span])quad(dot(u,0,level-.103,slate),dot(u,d,level-.103,slate),
              dot(u,d,level,trim,.82),dot(u,0,level,trim,.82))
          }
          if(!upper)slab(h+.21)
          if(!top||family===1)slab(e)
          for(const k of [-1,1]){
            const u=k*(span-.074)
            if(!top||family===1){
              panel(u-.063,u+.063,upper?h:h+.21,e-.1,trim,d-.03,.99)
              const a=u-k*.063
              quad(dot(a,d-.17,h,slate),dot(a,d-.03,h,slate),dot(a,d-.03,e-.1,trim,.66),dot(a,d-.17,e-.1,trim,.66))
            }
            if(upper)quad(dot(u,.01,h+.414,iron),dot(u,d,h+.414,iron),
              dot(u,d,h+.49,trim),dot(u,.01,h+.49,trim))
          }
          if(!upper&&family===0){
            for(const k of [-1,1]){
              const u=k*(span-.115),v=d+.178,cy=e-.497
              // Silk lanterns hang from the two ends of the loggia.
              panel(u-.019,u+.019,cy-.42,e-.081,gold,v)
              const first=p.length/3
              for(let j=0;j<6;j++){
                const a=j*TAU/6,s=Math.sin(a),c=Math.cos(a)
                dot(u+s*.123,v+c*.123,cy-.208,red,.94)
                dot(u+s*.185,v+c*.185,cy,[255,83,28],1.2)
                dot(u+s*.123,v+c*.123,cy+.208,red,1.19)
                const l=first+j*3,r=first+((j+1)%6)*3
                quad(l,r,r+1,l+1);quad(l+1,r+1,r+2,l+2)
              }
              ember(...point(u,depth+v+.181,cy),1.52,[255,73,27])
            }
          }
          if(upper&&family===3){
            // Long garden boxes, trailing leaves and coral flowers.
            for(const k of [-1,1]){
              const u=span*.57*k
              panel(u-.389,u+.389,h+.176,h+.366,beam,d+.041)
              panel(u-.414,u+.414,h+.335,h+.51,[41,99,66],d+.064)
              for(let j=-1;j<=1;j++){
                const c=j===0?honey:[244,78,74],x=u+j*.241,H=h+.53+.036*j
                quad(dot(x-.098,d+.095,H,c),dot(x,d+.095,H-.092,c),dot(x+.098,d+.095,H,c),dot(x,d+.095,H+.112,c))
              }
            }
          }
          if(upper){
            const bars=mobile?4:10
            for(let j=0;j<=bars;j++){
              const u=(2*j/bars-1)*(span-.06)
              panel(u-.019,u+.019,h,h+.46,iron,d+.011)
            }
            panel(-span,span,h+.413,h+.487,trim,d+.026)
          }
        }
        if(!top&&!tower)continue
        // Each tile course is shaded from the overlap to the turned lip.
        // The four faces join on common hip lines, with snow on their edges.
        const hip=end||tower,peak=end?ridge:0
        const shadeRoof=[1.03,.71,.81,1.09][side],tile=tower?snow:tiles[family]
        const courses=tower?2:mobile?4:8
        const roof=(s,t,pad,col,tone)=>{
          const u=s*((half+overhang)*(1-t)+(end?0:ridge)*t)
          const v=overhang-t*(depth+overhang-peak)
          const l=tower ? .32*s*s*(1-t)+roofHeight*t*(.39+.61*t) : roofHeight*t
          return dot(u,v,e+l+pad,col,tone)
        }
        const steps=tower?4:1
        for(let i=0;i<steps;i++){
          const a=2*i/steps-1,b=a+2/steps
          quad(roof(a,0,-.144,iron,1),roof(b,0,-.144,iron,1),
            roof(b,0,0,trim,shadeRoof),roof(a,0,0,trim,shadeRoof))
          for(let j=0;j<courses;j++){
            const l=j/courses,r=(j+1)/courses
            const c=j===0&&!tower?snow:tile
            const left=roof(a,l,0,c,shadeRoof*1.04),right=roof(b,l,0,c,shadeRoof*1.04)
            const topR=roof(b,r,0,tile,shadeRoof*(tower?.99:.64))
            if(hip&&j===courses-1)indices.push(left,right,topR)
            else quad(left,right,topR,roof(a,r,0,tile,shadeRoof*(tower?.99:.64)))
          }
        }
        if(!tower){
          for(const k of [-1,1]){
            const start=roof(k,0,.014,snow,.94),heel=roof(k*.958,0,.014,snow,.94)
            const tip=roof(k,1,.014,snow,.94)
            if(hip)indices.push(start,heel,tip)
            else quad(start,heel,roof(k*.958,1,.014,snow,.94),tip)
          }
          if(front)quad(roof(-1,1,0,slate,.8),roof(1,1,0,slate,.8),
            roof(1,1,.087,snow,1.16),roof(-1,1,.087,snow,1.16))
        }
      }
      if(top&&!tower){
        const peak=e+roofHeight
        const v=(u,d,l,c,f=1)=>vertex(...project(u,d,l),c,f)
        if(family===1){
          // A square belvedere with a second, swept jade roof.
          const high=peak+.605,base=peak-.39
          const crown=v(0,0,high+.612,honey)
          for(let j=0;j<4;j++){
            const axis=(u,d,H,c,s)=>j===0?v(u,d,H,c,s):j===1?v(d,-u,H,c,s):
              j===2?v(-u,-d,H,c,s):v(-d,u,H,c,s)
            const strip=(w,d,Y,Z,c)=>quad(axis(-w,d,Y,c,.7),axis(w,d,Y,c,.72),axis(w,d,Z,c,1),axis(-w,d,Z,c,1))
            strip(.451,.451,base,high,beam)
            strip(.348,.461,peak+.067,high-.058,j===2?glass:honey)
            strip(.035,.469,peak+.057,high,accent)
            strip(.715,.715,high-.048,high+.039,trim)
            for(const k of [-1,1]){
              indices.push(axis(.715*k,.715,high+.039,tiles[1],1.12),axis(0,.715,high+.039,tiles[1],.71),crown)
            }
          }
        }else if(indigo){
          // A broad slatted shade on the open side of the setback terrace.
          const outer=-hand*(span-.09)-shift,inner=-hand*(w-.08)
          for(const k of [-1,1]){
            const D=k*front*.83
            quad(v(outer-.042,D,h,accent),v(outer+.042,D,h,accent),v(outer+.042,D,e,accent),v(outer-.042,D,e,accent))
            quad(v(outer,D,e-.128,accent),v(inner,D,e-.128,accent),v(inner,D,e,trim),v(outer,D,e,trim))
          }
          for(let j=-3;j<=3;j++){
            const D=j*front*.261
            quad(v(outer,D-.077,e,accent),v(inner,D-.077,e,accent),v(inner,D+.077,e,trim),v(outer,D+.077,e,trim))
          }
        }else if(family===3){
          // A stepped, capped brick chimney at one end of the long ridge.
          const u=w*.56*hand,d=-b*.48
          for(const [r,low,high,col] of [[.226,e+.27,peak+.368,wall],[.284,peak+.361,peak+.473,trim]]){
            const k=p.length/3
            for(const [U,D] of [[-r,-r],[r,-r],[r,r],[-r,r]]){
              const a=v(u+U,d+D,low,col,.63)
              v(u+U,d+D,high,col)
              const b=a===k+6?k:a+2
              quad(a,b,b+1,a+1)
            }
            quad(k+1,k+3,k+5,k+7)
          }
        }
      }
      if(tower){h=e+roofHeight*.59;w*=.8}
      else h=e
    }
    if(tower){
      const a=vertex(...at(-.18,0,h+.32),honey),b=vertex(...at(.18,0,h+.32),honey)
      indices.push(a,b,vertex(...at(0,0,h+1.61),honey))
      ember(x,h+1.46,z,2.35,[255,125,40])
    }else if(style!==1||wing){
      // Small round evergreens beside the porches, in the same batch as the
      // mountain pines. Keep their centres to one side of the lit windows.
      const u=(wing?-hand:x*z<0?-1:1)*(span+.55),v=span*.58,bark=[65,52,51]
      const trunk=(d,l)=>vertex(...at(u+d,v,y+l),bark)
      quad(trunk(-.081,-1.19),trunk(.081,-1.19),trunk(.079,1.86),trunk(-.079,1.86))
      const foliage=style===0?[29,72,69]:[42,85,63],sides=mobile?6:8
      for(const [offset,H,r] of (mobile?[[0,1.93,1.06],[.52,1.48,.82]]:[[0,1.88,.97],[.55,1.51,.75],[-.51,1.4,.83]])){
        const top=vertex(...at(u,v+offset,y+H+r),foliage,1.41)
        const bottom=vertex(...at(u,v+offset,y+H-r),foliage,.44)
        for(let j=0;j<sides;j++){
          const a=TAU*j/sides,L=top+2+j*2,R=top+2+((j+1)%sides)*2
          const hue=.96+.24*Math.cos(a+x)
          for(const layer of [-1,1]){
            const width=r*(layer>0?.82:.96)
            vertex(...at(u+width*Math.sin(a),v+offset+width*Math.cos(a),y+H+layer*r*.42),foliage,hue+layer*.16)
          }
          indices.push(top,L+1,R+1,bottom,R,L)
          quad(L,R,R+1,L+1)
        }
      }
    }
  }
  const candidates=[],slopes=[]
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
    const ny=n.getY(i)
    if(y<.27||y>11.7||ny<.58)continue
    // Never decorate the playable plaza, clock, boardwalk or sky platform.
    if(z> -33&&z<52&&x> -42&&x<51&&Math.hypot(x,z-lakeCenterZ)<54)continue
    if(ny>=.79&&y<=10.3)candidates.push([x,y,z,ny])
    else if(z> -31&&Math.hypot(x,z-lakeCenterZ)<82)slopes.push([x,y,z,ny])
  }
  const occupied=(x,z,r)=>villages.some(([a,b,w])=>(a-x)**2+(b-z)**2<(w+r)**2)
  // Small hamlets follow the contour instead of spanning the lake in rows.
  function cottageSite(x,z,radius,tower=false){
    let best=radius*radius,site
    for(const b of candidates){
      if(b[3]<(tower ? .92 : .88)||b[1]>7.4)continue
      const d=(b[0]-x)**2+(b[2]-z)**2+32*(1-b[3])
      if(d<best&&!occupied(b[0],b[2],3.9)){best=d;site=b}
    }
    if(site)house(site[0],site[1],site[2],tower)
  }
  for(const [x,z,count] of [[15,-65,6],[-66,-22,5],[49,-51,5],[-33,-59,4],[78,-73,4]]){
    for(let i=0;i<count;i++){
      const u=x+(i?(i%2?1:-1)*Math.ceil(i/2)*6.5:0),v=z+(i?(random()-.5)*9:0)
      cottageSite(u,v,5,i===0&&x===15)
    }
  }
  for(const [angle,amount] of [[78,3],[106,4],[128,3],[166,4],[192,3],[225,4],[248,3]]){
    for(let i=0;i<amount;i++){
      const a=angle*Math.PI/180+(i-(amount-1)*.5)*.119
      const r=61+3.9*Math.sin(i*2.36+angle)
      cottageSite(r*Math.sin(a),lakeCenterZ-r*Math.cos(a),8,angle===225&&i===1)
    }
  }
  // Fill the long empty coves without lining the entire shore in a row.
  for(const [x,z] of [[46,-29],[51,-21],[56,-13],[45,43],[24,56],[-28,57],[-38,45],
    [-57,11],[-58,2],[-58,-8],[-48,-30],[-40,-39],[-33,-45],[-10,-54]])cottageSite(x,z,6.1)
  const pine=[16,41,55],tips=[46,84,101]
  for(const [x,y,z,ny] of [...candidates,...slopes]){
    const grove=.51+.25*Math.sin(.37*x+.14*z)+.24*Math.cos(.26*z-.09*x)
    const density=ny<.79 ? (mobile ? .33 : .54) : (mobile ? .20 : .36)
    if(random()>density*grove||occupied(x,z,1.85))continue
    const h=(1.55+2.42*random())*(1-.32*smooth(y,6,10)),r=h*(.22+.12*random())
    const start=random()*TAU,silver=random()<.47+.035*y
    const shade=.77+.41*random(),sides=mobile?8:10
    for(let tier=0;tier<3;tier++){
      const peak=vertex(x,y+h*(.48+.26*tier),z,silver?snow:tips,shade*(.53+.21*tier))
      const first=peak+1
      for(let i=0;i<sides;i++){
        const inner=i%2,q=start+i*TAU/sides+tier*.7,l=r*(1-.24*tier)*(inner?.61:1.15)
        const height=-.13+.305*tier+random()*.083+inner*.115
        vertex(x+Math.cos(q)*l,y+h*height,z+Math.sin(q)*l,
          silver&&inner&&tier?tips:pine,shade*(.65+.31*Math.cos(q)+tier*.21))
        indices.push(peak,first+i,first+(i+1)%sides)
      }
    }
  }
  function geometry(vertices,rgb){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    g.setAttribute('paint',new T.Uint8BufferAttribute(rgb,3,true))
    return g
  }
  const verts=geometry(p,colors)
  verts.setIndex(indices)
  const village=new T.Mesh(verts,new T.ShaderMaterial({
    side:T.DoubleSide,toneMapped:false,
    vertexShader:`
      attribute vec3 paint;
      varying vec3 tint;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        float haze=.29*smoothstep(42.,152.,-view.z);
        tint=mix(paint,vec3(.14,.21,.32),haze);
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader:`
      varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.);}`
  }))
  village.name='雪松与远村'
  const points=geometry(glints,tint)
  points.setAttribute('radius',new T.Float32BufferAttribute(sizes,1))
  const windows=new T.Points(points,new T.ShaderMaterial({
    uniforms:{clock},transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float clock;
      attribute vec3 paint;
      attribute float radius;
      varying vec3 glow;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        glow=paint*(.36+.025*sin(clock*1.19+position.x));
        float focal=cameraPosition.y<-.3 ? 206. : 580.;
        gl_PointSize=clamp(focal*radius/max(1.,-v.z),1.,48.);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`
      varying vec3 glow;
      void main(){
        vec2 v=2.*gl_PointCoord-1.;
        float r=dot(v,v);
        gl_FragColor=vec4(glow,exp(-6.8*r)+.61*exp(-61.*r));
      }`
  }))
  windows.name='远岸窗火'
  group.add(village,windows)
}

export function dressMountains(obj,world,mobile){
  const bank=obj.getObjectByName('PCGShoreTerrain')
  if(!bank)return {update(){},dispose(){}}
  let seed=20270101
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const clock={value:0},field=alpineTexture(random),original=bank.material
  const near=alpineMaterial(field,clock,original.map)
  const source=bank.geometry,enclosed=encircleLake(source)
  bank.geometry=enclosed
  bank.material=near
  const group=new T.Group()
  group.name='远山夜雪'
  group.position.copy(obj.position);group.quaternion.copy(obj.quaternion);group.scale.copy(obj.scale)
  const outer=new T.Mesh(ridges(mobile),alpineMaterial(field,clock,null))
  outer.name='叠岭'
  group.add(outer)
  foothills(bank,mobile,random,group,clock)
  world.add(group)
  return {
    landscape:group,shore:bank,
    update(t){clock.value=t},
    dispose(){
      if(bank.material===near)bank.material=original
      if(bank.geometry===enclosed)bank.geometry=source
      enclosed.dispose()
      group.removeFromParent()
      for(const child of group.children){child.geometry.dispose();child.material.dispose()}
      near.dispose();field.dispose()
    }
  }
}
