/* One miniature per work. Titles and destinations come from the site's content file. */
window.foyerWorks = function(T, hall) {
  const {group,mesh,emit}=hall;
  const tau=2*Math.PI;
  function souvenirs(){
    const root=new T.Group();
    const set=makeObjects(T);
    for(const [fn,x,z,s,y] of [['beads',-1.17,-.49,1.1,.29],['cocktail',1.17,-.49,1.1,-.22],['camera',0,.55,1.44,.21]]){
      const m=set[fn](),h=fn==='camera'?0:.64;
      if(h){
        const slate=new T.MeshStandardMaterial({color:0x26617a,metalness:.48,roughness:.35});
        mesh(root,new T.CylinderGeometry(.61,.7,h,56),slate,x,h/2,z);
        for(const y of [.055,.11,.55])mesh(root,new T.CylinderGeometry(.696-y*.135,.698-y*.135,.028,56),emit(0xdaba85),x,y,z);
      }
      m.position.set(x,h,z);m.scale.setScalar(s);m.rotation.y+=y;root.add(m);
    }
    return root;
  }
  function strings(){
    const root=new T.Group(), wheel=group(root,0,1.37,0);
    const brass=new T.MeshStandardMaterial({color:0xeacf8a,metalness:.77,roughness:.23});
    const black=new T.MeshStandardMaterial({color:0x173a48,metalness:.42,roughness:.3});
    for(const [r,y,h,mat] of [[1.41,.07,.12,brass],[1.38,.18,.12,black],[1.23,.26,.045,brass],[1.1,.31,.052,black]])
      mesh(root,new T.CylinderGeometry(r*.97,r,h,64),mat,0,y,0);
    const glint=hall.texture(96,96,(c,w,h)=>{
      const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      g.addColorStop(0,'#ffffff');g.addColorStop(.13,'#ffffffa0');g.addColorStop(.38,'#ffffff37');g.addColorStop(1,'#ffffff00');
      c.fillStyle=g;c.fillRect(0,0,w,h);
    });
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
      mesh(ring,T.mergeGeometries(beads),emit(0xfffcda));
      beads.forEach(g=>g.dispose());
      layers.push(ring);
    }
    for(let i=0;i<2;i++){
      mesh(wheel,new T.TorusGeometry(1.45,.013,7,96),brass).rotation.y=(i-.5)*.75;
    }
    mesh(wheel,new T.TorusGeometry(1.415,.007,6,112),emit(0xffe9ad));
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
  return {
    room:()=>{const room=buildMiniRoom(T);room.scale.setScalar(.554);return room},
    shanhai:()=>buildShanhai(T),
    farm:()=>buildFarm(T),
    stringlight:strings,
    earth:souvenirs
  };
};
