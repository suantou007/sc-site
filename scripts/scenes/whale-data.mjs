// Authoring model for a light sculpture. X is the longitudinal station, Y the
// elevation, Z the transverse radius. All sections wrap through 360 degrees.
const pi=Math.PI, tau=2*pi, {sin,cos,sqrt,pow}=Math
const sat=v=>Math.min(1,Math.max(0,v))
const mix=(a,b,t)=>a+(b-a)*sat(t)
const blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const norm=v=>v.map(x=>x/Math.hypot(...v))
const sub=(a,b)=>a.map((x,i)=>x-b[i])
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
const unit=(x,y,z)=>[(x-835)/700,(435-y)/700,z/700]
const stations=[
 [29,245,249,4],[39,231,273,26],[64,221,301,50],[125,216,349,90],
 [210,220,410,127],[300,230,470,153],[415,254,533,176],[555,286,586,186],
 [735,339,626,178],[865,370,637,155],[994,399,628,132],[1108,411,601,105],
 [1210,403,565,84],[1320,373,501,65],[1387,344,440,51],[1434,299,374,41],
 [1464,250,308,33],[1479,232,266,26],[1488,231,240,10]]
function profile(x){
  let i=0
  while(i<stations.length-2 && x>stations[i+1][0])i++
  const a=stations[Math.max(i-1,0)],b=stations[i],c=stations[i+1],d=stations[Math.min(stations.length-1,i+2)]
  const h=c[0]-b[0],t=sat((x-b[0])/h),s=t*t
  return [1,2,3].map(k=>b[k]+(c[k]-b[k])*s*(3-2*t)+
    h*t*(1-t)*((1-t)*(c[k]-a[k])/(c[0]-a[0])-t*(d[k]-b[k])/(d[0]-b[0])))
}
function shell(x,a){
  const [top,bottom,beam]=profile(x)
  return unit(x,(top+bottom)/2-(bottom-top)*.5*cos(a),beam*sin(a))
}
function surface(fn,u,v,radial){
  const A=sub(fn(u+.001,v),fn(u-.001,v)),B=sub(fn(u,v+.001),fn(u,v-.001))
  const n=norm(cross(A,B))
  return n.reduce((s,x,i)=>s+x*radial[i],0)<0?n.map(v=>-v):n
}
function skin(x,a){return surface(shell,x,a,[0,cos(a),sin(a)])}
const cobalt=[.036,.255,.99],aqua=[.04,.74,1],silver=[.78,.945,1],sky=[.32,.67,1]
export function whale(n){
  let seed=491
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const dots=[]
  const lamp=(p,c,n,g=0,f=0)=>dots.push({p,c,n,g,f})
  const flank=(x,t,c)=>lamp(shell(x,t),c,skin(x,t))
  // Allocate lamps by exposed surface, so the trunk and peduncle share
  // the same density. A dark lip separates the rostrum from the throat.
  const cumulative=[0]
  for(let x=30;x<1488;x++){
    const [a,b,r]=profile(x),[d,e]=profile(x+.5)
    cumulative.push(cumulative.at(-1)+Math.hypot((b-a)*.5,r)*Math.hypot(1,d+e-a-b))
  }
  for(const side of [-1,1]){
    // Fine baleen grooves follow skewed geodesics over the underside.
    for(let j=0;j<10;j++){
      const count=51-j
      for(let i=0;i<count;i++){
        const q=(i+.06*rand())/count
        const x=45+19*j+q*(864-22*j)
        const a=1.295+.143*j+.695*pow(q,.74)-.138*sin(pi*q)
        if(a>3.12 || (x>470&&x<900&&a<1.96))continue
        flank(x,side*a,blend(silver,sky,.3*q+.24*rand()))
      }
    }
    for(let i=0;i<68;i++){
      const q=i/68,x=37+q*417,a=1.102+.074*q
      flank(x,side*a,blend(sky,cobalt,q))
      if(i<45)flank(x,side*(a+.22),silver)
    }
    for(let i=0;i<12;i++){
      const a=i*tau/12
      flank(476+19*cos(a),side*(1.32+.076*sin(a)),i===8?silver:cobalt)
    }
    flank(471,side*1.286,silver)
    // Pectorals are swept volumetric foils; a narrow lit leading edge
    // makes the nearer flipper legible even across the white belly.
    const fin=(u,a)=>{
      const s=Math.max(.001,sin(pi*(.07+.93*u)))
      const chord=(1-u)*42+46*pow(s,.75)
      return unit(551+410*u+cos(a)*chord*.59,421+292*u+45*sin(pi*u)-cos(a)*chord*.78,
        side*(168+203*pow(Math.max(0,u),1.14)+sin(a)*(20-13*u)*sqrt(s)))
    }
    // The two flukes meet at a shallow notch. Twist the airfoil about
    // its span so it reads in profile and shows a broad crescent end-on.
    const wing=(u,a)=>{
      const chord=61*(1-u)+69*pow(Math.max(0,sin(pi*u)),.83)
      const z=344*u
      const l=chord*cos(a),d=sin(a)*(19-16*u)
      const twist=.83+.20*u
      return unit(1464+94*u+21*sin(pi*u)+l*sin(twist)+d*cos(twist),
        261-116*u+28*sin(pi*u)-l*cos(twist)+d*sin(twist),side*z)
    }
    for(const [fn,group,num] of [[fin,side>0?2:3,332],[wing,1,351]]){
      for(let i=0;i<num;i++){
        const line=i<112
        const u=line?(Math.floor(i/2)+.33)/56:1-pow(1-rand(),.74)
        const a=line?(i%2)*pi:tau*rand()
        const center=blend(fn(u,0),fn(u,pi),.5)
        const p=fn(u,a),N=surface(fn,u,a,sub(p,center))
        const c=line?((i%2)?silver:aqua):blend(cobalt,sky,rand()*.78)
        lamp(p,c,N,group,u)
      }
    }
    for(let i=0;i<38;i++){
      const u=rand(),v=rand()
      lamp(unit(1124+116*u,411-47*u*v,side*13*(1-v)),blend(cobalt,sky,v),norm([-.24,.37,side]))
    }
  }
  for(let i=0;i<196;i++){
    const x=35+1447*i/196
    flank(x,.018*rand(),blend(aqua,sky,rand()))
    if(i%2===0)flank(x,pi,silver)
  }
  let i=0
  while(dots.length<n){
    const a=tau*((i++*.61803398875+rand()*.016)%1)
    const d=cumulative.at(-1)*((i*.754877666+rand()*.004)%1)
    let lo=0,hi=cumulative.length-1
    while(hi-lo>1){const m=lo+hi>>1;if(cumulative[m]<d)lo=m;else hi=m}
    const x=29.02+lo+rand()*.95
    const theta=Math.min(a,tau-a)
    if(x<480&&theta>1.088&&theta<1.332||Math.hypot(x-476,140*(theta-1.32))<29)continue
    if(x<820&&theta>1.49&&rand()<.74)continue
    const fleck=.5+.25*sin(.042*x+11*a)+.25*cos(.078*x-14*a)
    const tint=blend(cobalt,aqua,.13+.54*fleck*fleck+.17*rand())
    const color=blend(tint,silver,sat((theta-1.76)*.97)*(.56+.4*rand()))
    flank(x,a,color)
  }
  if(dots.length!==n)throw Error('Formation over budget')
  return dots
}
