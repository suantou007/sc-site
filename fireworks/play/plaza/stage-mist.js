import * as T from 'three'

// Two neighbouring depth slices packed into RG. Linear filtering blends
// across x/y, so a single lookup gives continuous noise in three dimensions.
function mistTexture(){
  const data=new Uint8Array(128*128*2)
  let seed=73
  for(let k=0;k<data.length;k+=2){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    data[k]=seed>>>24
  }
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    data[(y*128+x)*2+1]=data[(((y+31)&127)*128+((x+17)&127))*2]
  }
  const texture=new T.DataTexture(data,128,128,T.RGFormat)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.minFilter=texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  return texture
}

// A shallow volume *behind* the row of numbered floor plates. Trace only
// its visible silhouette, leaving the avatar and the front of the stage dry.
export function createMist(parent){
  const uniforms={mask:{value:mistTexture()},clock:{value:0},live:{value:0}}
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,toneMapped:false,
    vertexShader:`
      varying vec3 entry;
      void main(){
        entry=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D mask;
      uniform float clock,live;
      varying vec3 entry;
      float field(vec3 p){
        vec3 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        vec2 pair=texture2D(mask,(i.xy+f.xy+i.z*vec2(17.,31.)+.5)/128.).rg;
        return mix(pair.r,pair.g,f.z);
      }
      void main(){
        vec3 eye=cameraPosition-vec3(0.,1.807,-4.04);
        vec3 ray=normalize(entry-eye);
        vec3 edge=vec3(11.75,.68,3.16);
        vec3 span=(edge-sign(ray)*entry)/max(abs(ray),vec3(.0001));
        float ds=min(span.x,min(span.y,span.z))/6.;
        vec3 p=entry+ray*(ds*.5);
        float density=0.,t=clock;
        for(int i=0;i<6;i++){
          // Low plumes from opposite wings fold towards the centre. Stream
          // the fine noise at a different speed so the curls shear apart.
          float y=p.y+.68;
          vec3 q=p*vec3(.58,1.52,.76);
          q.x+=clamp(p.x*.21,-1.,1.)*.34*t;
          q.y-=.12*t;
          float v=field(q);
          float detail=field(q*2.26+vec3(v*1.8,.09*t,.17*t));
          float wisps=field(q*5.52+vec3(-.28*t,detail*2.4,.07*t));
          float f=.51*v+.31*detail+.18*wisps;
          float cover=smoothstep(.18,.71,f-.39*y);
          float bank=1.-smoothstep(.52,1.,max(abs(p.x)/edge.x,abs(p.z)/edge.z));
          // Leave the two rear dancers and their number plates clear.
          bank*=smoothstep(1.86,3.55,max(abs(abs(p.x)-4.8),1.04-p.z));
          density+=cover*bank*(1.-smoothstep(.53,1.26,y));
          p+=ray*ds;
        }
        float rim=.5+.5*sin(entry.x*.88+.56*t+entry.z*.39);
        vec3 light=mix(vec3(.73,.88,1.),vec3(1.,.81,.98),rim);
        light+=vec3(.1,.108,.12)*smoothstep(-.4,.25,entry.y);
        float alpha=1.-exp2(-density*ds*(.38+.94*live));
        gl_FragColor=vec4(light,alpha*.79);
      }`
  })
  const mist=new T.Mesh(new T.BoxGeometry(23.5,1.36,6.32),material)
  mist.name='StageLighting/LowHaze'
  mist.position.set(-12,1.807,-4.04)
  mist.renderOrder=1
  parent.add(mist)
  return (time,live)=>{
    uniforms.clock.value=time
    uniforms.live.value=live
  }
}
