import * as T from 'three'
import {paperLantern,paperMaterial,glowMaterial} from './paper-lantern.js'

const smooth=T.MathUtils.smoothstep
// x, z, launch height, wind offset. All player waves stay over the lake.
const lanes=[
  [-4,-38,18.3,.02],[2,-48,23.5,.105],[-6,-57,26,-.065],
  [4,-41,19.7,-.09],[-1,-53,20.8,.06]
]
const laneFor=step=>lanes[step%lanes.length]
const lifetime=60000,spacing=330,waveLimit=lanes.length
const retiring=2,history=waveLimit+retiring
// Start above the truss, then fan out toward both horizons. The three
// central lamps remain visible even from the narrow entrance view.
const fan=[-.19,.15,-.62,.55,.015,-1.06,.9,-1.44,1.35]
const perWave=fan.length,stagger=.104
const horizon=112,capacity=horizon+history*perWave
const fract=x=>x-Math.floor(x)
// Deterministic angular strata break up the horizon without a uniform grid.
// Identical world positions and timestamps for players joining mid-flight.
const sky=Array.from({length:horizon},(_,i)=>{
  const seed=i*2.399963+.75
  const angle=i<60?((i+.5)/60-.5)*2.48:1.24+(i-59.5)/52*(2*Math.PI-2.48)
  const az=angle+.048*Math.sin(seed*3.1)
  const radius=83+53*fract(.376+i*.381967)
  const period=63000+Math.round(13000*fract(i*.7207))
  return {seed,period,offset:Math.round(period*fract(.573*i+.057*Math.cos(i))),
    x:Math.sin(az)*radius,z:9-Math.cos(az)*radius,
    y:14+8*fract(i*.2463),speed:.94+.57*fract(seed*.743),
    size:.85+.82*fract(seed*.794),alpha:.68+.31*fract(seed*.37)}
})

export function createLanterns(scene,camera){
  const mesh=new T.InstancedMesh(paperLantern(),paperMaterial(),capacity)
  const glow=new T.InstancedMesh(new T.PlaneGeometry(),glowMaterial(),capacity)
  mesh.name='孔明灯 · 竹骨纸灯'
  glow.name='孔明灯 · 暖光'
  // The backdrop and player launches share these two draws.
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage)
  glow.instanceMatrix=mesh.instanceMatrix
  glow.instanceColor=mesh.instanceColor
  mesh.frustumCulled=glow.frustumCulled=false
  mesh.renderOrder=1
  glow.renderOrder=2
  mesh.count=glow.count=0
  scene.add(mesh,glow)
  const item=new T.Object3D()
  const frustum=new T.Frustum(),vp=new T.Matrix4(),sphere=new T.Sphere()
  const center=new T.Vector3(),lampNdc=new T.Vector3()
  let count=0,dim=0,halfX=0,halfY=0
  function place(x,y,z,age,phase,size,alpha){
    if(alpha<.008)return
    sphere.center.set(x,y+.45*size,z);sphere.radius=2.5*size
    if(!frustum.intersectsSphere(sphere))return
    if(dim>0){
      lampNdc.copy(sphere.center).applyMatrix4(vp)
      const edge=Math.max(Math.abs(lampNdc.x-center.x)/halfX,Math.abs(lampNdc.y-center.y)/halfY)
      alpha*=1-dim*(1-smooth(edge,.93,1.36))
    }
    const pulse=1+.042*Math.sin(age*15+phase)+.021*Math.sin(age*29-phase*2)
    item.position.set(x,y+.046*Math.sin(age*1.35+phase),z)
    item.rotation.set(.061*Math.sin(age*1.1+phase),.16*age+phase*.29,.08*Math.cos(age*1.3+phase),'YXZ')
    item.scale.setScalar(size)
    item.updateMatrix()
    mesh.setMatrixAt(count,item.matrix)
    mesh.instanceColor.setXYZ(count,.52+.35*Math.sin(phase*1.42),pulse,alpha)
    count++
  }
  function update(ms,flight,showTime=-1,greeting=null,clock=0){
    count=0
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    // Follow the real shell in the player's view, including when turning
    // away. Keep the other lanterns lit as the lettering comes into focus.
    dim=0
    if(greeting){
      center.copy(greeting.center).applyMatrix4(camera.matrixWorldInverse)
      const depth=-center.z
      if(depth>1){
        center.applyMatrix4(camera.projectionMatrix)
        halfX=greeting.halfWidth*camera.projectionMatrix.elements[0]/depth
        halfY=greeting.halfHeight*camera.projectionMatrix.elements[5]/depth
        dim=.95*smooth(clock-greeting.start,0,.65)*smooth(greeting.end-clock,0,1.05)
      }
    }
    // Leave the main formation readable while keeping light on the wings.
    const duet=smooth(showTime,35,38.3)*(1-smooth(showTime,44,46.7))
    for(const lamp of sky){
      const {period,seed}=lamp,age=((ms+lamp.offset)%period)*.001
      const life=period*.001
      const alpha=smooth(age,0,3.4)*(1-smooth(age,life-13,life))
      const x=lamp.x+1.24*Math.sin(age*.195+seed)-.136*age
      const z=lamp.z+1.7*Math.cos(age*.184+seed)-.065*age
      const y=lamp.y+age*lamp.speed
      const behind=(1-smooth(Math.abs(x),18,51))*(1-smooth(y,52,76))*(z<0?1:0)
      place(x,y,z,age,seed,lamp.size,lamp.alpha*alpha*(1-.95*duet*behind))
    }
    for(let k=0;k<flight?.length;k++){
      const [at,,,step]=flight[k]
      if(ms<at||ms-at>=lifetime)continue
      // Crossfade the oldest wave instead of popping it out on the next tap.
      const next=flight[k+waveLimit]
      const weight=next?1-smooth(ms-next[0],0,spacing*retiring):1
      if(weight<=0)continue
      const [cx,cz,base,wind]=laneFor(step)
      for(let i=0;i<perWave;i++){
        const ph=step*2.113+i*2.37+.87
        const t=(ms-at)*.001-i*stagger
        if(t<0)continue
        const alpha=weight*smooth(t,0,.48)*(1-smooth(t,48,lifetime*.001-stagger*(perWave-1)))
        if(alpha<.008)continue
        // Clear the truss quickly, then float out over the water.
        const rise=t-.34*(1-Math.exp(-t/.34))
        const lane=fan[i]+wind+.038*Math.sin(ph)
        const x=cx+(26-cz)*lane+1.1*Math.sin(.26*t+ph)-rise*(.21+.046*lane)
        const z=cz+2.6*Math.cos(ph)-rise*(.29+.06*Math.sin(ph))
        const y=base+Math.sin(ph*3)*2.32+rise*(1.04+.17*Math.cos(ph))+10*(1-Math.exp(-rise/8))
        place(x,y,z,t,ph,1.59+.28*Math.sin(ph*.82),alpha)
      }
    }
    mesh.count=glow.count=count
    mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
  }
  function dispose(){
    for(const batch of [mesh,glow]){
      batch.removeFromParent()
      batch.geometry.dispose()
      batch.material.dispose()
      batch.dispose()
    }
  }
  return {update,dispose}
}
