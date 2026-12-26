/* The three models use Earth Online's original create-life-souvenirs geometry. */
(() => {
  const notify=state=>parent.postMessage('earth:'+state,location.origin);
  try {
    const T=window.MuseumKit;
    const hall=createRotunda(T,document.body,false);
    const {scene,lens,renderer}=hall;
    const make=makeObjects(T);
    const places=[
      ['beads',-2.76,-.72,1,1.04,1.18],
      ['camera',0,.32,1.14,1.16,1.36],
      ['cocktail',2.76,-.72,1,1.04,1.17]
    ];
    const models=places.map(([id,x,z,r,h,scale],n)=>{
      const stand=hall.plinth(0,0,r,h,String(n+1).padStart(2,'0'));
      hall.bake(stand.baseGroup);
      stand.baseGroup.position.set(x,0,z);
      const model=make[id]();
      model.scale.setScalar(scale);
      litObject(model);
      const pivot=hall.group(scene,x,h+.014,z);
      pivot.add(model);
      return pivot;
    });
    const view={x:0,y:0}, pointer={x:0,y:0};
    let first=true, active=true, raf=0, time=0, previous=0, dirty=true;
    function resize(){
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(495000/(innerWidth*innerHeight))));
      renderer.setSize(innerWidth,innerHeight,false);
      lens.aspect=innerWidth/innerHeight;
      lens.updateProjectionMatrix();
    }
    function turn(t){
      raf=0;
      if(!active||document.hidden)return;
      if(!first&&t-previous<40){wake();return}
      if(dirty){resize();dirty=false}
      const dt=Math.min(.085,(t-previous)/1000);
      previous=t;time+=dt;
      const ease=1-Math.exp(-5*dt);
      view.x+=(pointer.x-view.x)*ease;
      view.y+=(pointer.y-view.y)*ease;
      const angle=Math.sin(time*.44)*.19+view.x*.31;
      const radius=Math.max(7.08,12.58/lens.aspect);
      lens.position.set(Math.sin(angle)*radius,2.54-view.y*.95,Math.cos(angle)*radius);
      lens.lookAt(0,1.52,0);
      models.forEach((m,i)=>m.rotation.y=(1-i)*.3+Math.sin(.72*time+1.27*i)*.32+view.x*.2);
      hall.draw(t);
      if(first){first=false;notify('ready')}
      wake();
    }
    function wake(){if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(turn)}
    window.addEventListener('message',e=>{
      if(e.source!==parent||e.origin!==location.origin)return;
      if(e.data==='preview:pause'){active=false;return}
      if(e.data==='preview:play'){active=true;wake();return}
      if(Number.isFinite(e.data?.x)&&Number.isFinite(e.data?.y)){
        pointer.x=e.data.x;pointer.y=e.data.y;
      }
    });
    addEventListener('resize',()=>{dirty=true;wake()});
    document.addEventListener('visibilitychange',wake);
    hall.canvas.addEventListener('webglcontextlost',()=>{active=false;notify('failed')});
    wake();
  } catch {notify('failed')}
})();
