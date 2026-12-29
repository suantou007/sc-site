// 幻彩水母 · An inclined double break with falling silver rain.
// The crown and the falling stars live in world space. Both use the same
// drag / gravity curve as the shared GPU spark and ribbon pools.
export function seaBloom(p,t,s,count,trails,dots,dust){
  const tau=Math.PI*2,rand=(a,b)=>a+Math.random()*(b-a)
  const pearl=[.9,.97,1],ice=[.28,.78,1],lilac=[.69,.41,1]
  const rose=[1,.29,.52],amber=[1,.74,.39]
  const colors=[ice,lilac,rose,amber,ice,lilac]
  const rays=Math.max(44,count(76)),drops=Math.max(17,count(27))
  const roll=rand(.115,.22)*(p.x<0?1:-1),tilt=p.y>40?.17:.035
  const cr=Math.cos(roll),sr=Math.sin(roll),ct=Math.cos(tilt),st=Math.sin(tilt)
  const drag=2.38,g=.33*s,radial=12.25*s*drag
  const spin=rand(-.42,.42),tint=Math.floor(rand(0,colors.length))
  const tip={x:0,y:0,z:0},grain={x:0,y:0,z:0}

  // Release stars all around the inner rim. Stagger neighbouring strands
  // and give each a little angular momentum before gravity takes over.
  function fall(i,at,dx,dy,dz,color){
    const age=.48+.086*(i*4%7)+rand(-.041,.053)
    const decay=Math.exp(-drag*age),d=(1-decay)/drag
    tip.x=p.x+dx*d
    tip.y=p.y+dy*d-.5*g*age*age
    tip.z=p.z+dz*d
    const birth=at+age,life=rand(2.14,2.54),seed=rand(0,90)
    const turn=rand(.051,.092)*(p.x<0?1:-1)
    const vx=dx*decay*.48-dz*turn,vz=dz*decay*.48+dx*turn,vy=-rand(4.45,5.65)*s
    const resistance=.92,wind=rand(.46,.88)*s
    const distance=(1-Math.exp(-resistance*life))/resistance
    // Leave several metres of clear sky below even the lowest salvo.
    const gravity=Math.min(rand(3.65,4.35)*s,2*(tip.y-4+vy*distance)/(life*life))
    // Subdue the side crossing the crown in projection. The negative
    // space above the skirt should remain visible from the main plaza.
    const light=rand(.88,1.07)*(.82-.22*dz/Math.hypot(dx,dz))
    const glint=i%3?pearl:color
    trails.write(tip,birth,vx,vy,vz,life,resistance,gravity,wind,0,
      glint,1.23*light,.34*s,rand(1.72,2.09),seed,10)
    dots.write(tip,birth,vx,vy,vz,life,resistance,gravity,wind,0,
      glint,1.51*light,1.34*s,0,seed,10)
    const n=Math.max(3,count(6))
    for(let j=0;j<n;j++){
      const a=(j+Math.random())/n*life*.85,f=(1-Math.exp(-resistance*a))/resistance
      grain.x=tip.x+vx*f+wind*a*a/(1+a)
      grain.y=tip.y+vy*f-.5*gravity*a*a
      grain.z=tip.z+vz*f
      dots.write(grain,birth+a,rand(-.45,.45)*s,-.66*s,rand(-.44,.44)*s,
        rand(.24,.59),1.66,2.05*s,.2*s,0,j%3?pearl:color,light,.72*s,0,rand(0,90),1)
    }
  }

  // Launch a fan of short radial dashes on a tilted plane. Each dash has
  // a silver tip and slower flecks, followed by a separate coloured ring.
  // Leave the middle empty as soon as the initial crack burns out.
  let stream=0
  for(let i=0;i<rays;i++){
    const angle=tau*(i+spin+rand(-.08,.08))/rays
    const u=Math.cos(angle),v=Math.sin(angle)
    const velocity=radial*rand(.976,1.026)
    const dx=velocity*(cr*u+sr*st*v),dy=velocity*(sr*u-cr*st*v),dz=velocity*ct*v
    const birth=t+rand(0,.032),life=rand(3.59,4.04)
    const color=colors[(tint+Math.floor(6*i/rays))%colors.length]
    const seed=rand(0,90),light=rand(.83,1.17),head=i%8?pearl:color
    trails.write(p,birth,dx,dy,dz,life,drag,g,0,0,head,.72*light,.3*s,.195,seed,10)
    dots.write(p,birth,dx,dy,dz,life,drag,g,0,0,head,1.33*light,1.27*s,0,seed,10)
    const width=rand(.135,.18)
    for(let j=1;j<=3;j++){
      const k=1-width*j/3
      dots.write(p,birth,k*dx,k*dy,k*dz,life-.047*j,drag,g,0,0,
        j===3?color:pearl,light*(1.25-.17*j),(.99-.064*j)*s,0,seed+j,0)
    }
    const k=rand(.714,.739),at=birth+.083
    dots.write(p,at,k*dx,k*dy,k*dz,life-.13,drag,g,0,0,
      i%5?color:pearl,1.27*light,1.13*s,0,seed+7,0)
    // Pick one actual star per sector, including the rear half of the ring.
    if(stream<drops&&i===Math.floor(rays*(stream+.42)/drops)){
      fall(stream++,at,k*dx,k*dy,k*dz,color)
    }
  }
  dust(p,t,.78*s,pearl,24,8.1,.31)
}
