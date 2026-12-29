/* Three.js r183 · see ../../mazu/THREE-LICENSE.txt */
(()=>{var lx=Object.defineProperty;var hx=(r,e)=>{for(var t in e)lx(r,t,{get:e[t],enumerable:!0})};window.createRotunda=function(r,e,t){let n=document.createElement("canvas"),i=n.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!i)throw Error("WebGL2");let s=new r.WebGLRenderer({canvas:n,context:i,antialias:!0}),o=new r.Scene,a=new r.PerspectiveCamera(35,1,.08,85),c=Math.PI,l=c*2,u=matchMedia("(pointer:coarse)").matches,f=422,h=()=>((f=f*16807%2147483647)-1)/2147483646,d=ue=>new r.Color(ue);o.background=d(463907),o.fog=new r.FogExp2(662060,.034),s.toneMapping=r.ACESFilmicToneMapping,s.toneMappingExposure=1.04,s.shadowMap.enabled=!0,s.shadowMap.type=r.PCFShadowMap;let p=new r.PMREMGenerator(s),x=new r.RoomEnvironment;o.environment=p.fromScene(x,.04).texture,o.environmentIntensity=.36,x.dispose(),p.dispose(),n.ariaHidden="true",e.prepend(n);let g=(ue,F=.25,j=.44)=>new r.MeshStandardMaterial({color:ue,roughness:j,metalness:F}),m=(ue,F)=>new r.MeshBasicMaterial({color:ue,toneMapped:!1,...F}),_=(ue,F=0,j=0,ie=0)=>{let de=new r.Group;return ue.add(de),de.position.set(F,j,ie),de},v=(ue,F,j,ie=0,de=0,ae=0)=>{let te=new r.Mesh(F,j);return te.position.set(ie,de,ae),ue.add(te),te},y=(ue,F,j,ie,de,ae,te,Re)=>v(ue,new r.BoxGeometry(F,j,ie),de,ae,te,Re),A=(ue,F,j,ie,de,ae=F)=>v(ue,new r.CylinderGeometry(ae,F,j,80),ie,0,de,0),S=(ue,F,j,ie,de)=>{let ae=v(ue,new r.RingGeometry(F-ie,F,128),de,0,j,0);return ae.rotation.x=-c/2,ae};function T(ue,F,j){let ie=document.createElement("canvas");ie.width=ue,ie.height=F,j(ie.getContext("2d"),ue,F);let de=new r.CanvasTexture(ie);return de.colorSpace=r.SRGBColorSpace,de.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),4),de}function M(ue){return T(128,128,(F,j,ie)=>{let de=F.createRadialGradient(64,64,0,64,64,64);for(let[ae,te]of ue)de.addColorStop(ae,`rgba(255,255,255,${te})`);F.fillStyle=de,F.fillRect(0,0,j,ie)})}let b=M([[0,1],[.34,.78],[.67,.22],[1,0]]),E=M([[0,1],[.57,.95],[.75,.58],[.86,.17],[1,0]]),C=(ue,F,j=1,ie=!0)=>m(ue,{transparent:!0,opacity:j,map:F,blending:ie?r.AdditiveBlending:r.NormalBlending,depthWrite:!1}),U=(ue,F,j,ie,de,ae,te)=>{let Re=v(ue,new r.PlaneGeometry(de,ae),te,F,j,ie);return Re.rotation.x=-c/2,Re},O=g(13015648,.78,.27),V=g(6509623,.74,.35),z=g(1585211,.55,.41),k=g(726815,.44,.32),H=m(16767129),Me=m(10059344),ge=g(2571076,.42,.38),Te=g(2704461,.35,.3),Ie=T(2048,768,(ue,F,j)=>{let ie=ue.createLinearGradient(0,0,0,j);for(let[de,ae]of[[0,"#051128"],[.39,"#10315c"],[.66,"#4883a3"],[.81,"#c4bc95"],[1,"#213c53"]])ie.addColorStop(de,ae);ue.fillStyle=ie,ue.fillRect(0,0,F,j);for(let de=0;de<1450;de++){ue.fillStyle=`rgba(244,246,236,${h()**3*.9})`;let ae=.35+h()*1.8;ue.fillRect(h()*F,h()*j*.7,ae,ae)}for(let de=0;de<4;de++){ue.fillStyle=["#396187","#22476c","#132f49","#0e223b"][de],ue.beginPath(),ue.moveTo(0,j);for(let ae=0;ae<=F;ae+=3)ue.lineTo(ae,j*(.69+de*.056)+Math.sin(ae*.013+11*de)*24+Math.sin(ae*.023+de*4)*12+Math.sin(ae*.054)*7-h()*5);ue.lineTo(F,j),ue.fill()}for(let de=0;de<1700;de++){let ae=h()*F,te=(.81+.13*h())*j;Math.cos(ae*.019)<.15||(ue.fillStyle=`rgba(255,194,118,${h()**2})`,ue.fillRect(ae,te,1+h()*3,1+h()))}}),Ce=t?8.6:7.6,Be=t?14:16,Z=2*Ce*Math.tan(c/Be),we=t?7.8:7.6,Y=Z*.77,Q=Y/2,ee=t?3.74:3.24,Ee=_(o),Pe=m(11783397,{map:Ie}),De=g(794668,.2,.72),We=C(16695150,b,.27),ke=C(16766366,b,.44),le=C(66313,E,.85,!1),ve=m(1386549),L=m(2441043);function B(ue){let F=l*ue/Be,j=_(Ee,Math.sin(F)*Ce,0,-Math.cos(F)*Ce);j.rotation.y=-F,y(j,Z+.1,we,.35,De,0,we*.5,-.2);let ie=new r.Shape;ie.moveTo(-Q,.28),ie.lineTo(-Q,ee),ie.absarc(0,ee,Q,c,0,!0),ie.lineTo(Q,.28),ie.closePath();let de=new r.ShapeGeometry(ie,26),ae=de.attributes.uv;for(let Re=0;Re<ae.count;Re++)ae.setXY(Re,((ae.getX(Re)+Q)/Y+(ue+10)%5)/5,(ae.getY(Re)-.28)/(ee+Q-.28));v(j,de,Pe,0,0,.018);for(let[Re,Ge,st,je]of[[Q+.064,.1,.021,ve],[Q+.14,.017,.11,V],[Q,.035,.056,O],[Q-.034,.008,.06,Me]]){v(j,new r.TorusGeometry(Re,Ge,6,44,c),je,0,ee,st);for(let Nt of[-1,1])y(j,Ge*1.7,ee,Ge*1.7,je,Nt*Re,ee/2,st)}for(let Re of[-.48,0,.48]){let Ge=ee+Math.sqrt(Q*Q-(Re*Q)**2);y(j,.022,Ge,.022,ve,Q*Re,Ge/2,.04)}for(let Re of[ee,.53,ee-.083])y(j,2*Q,.023,.024,ve,0,Re,.04);for(let[Re,Ge,st,je]of[[.22,.44,.15,z],[.08,.12,.21,k],[.455,.07,.22,Te],[.49,.012,.18,O],[ee+Q+.34,.14,.09,ge],[ee+Q+.44,.036,.12,O],[ee+Q+.63,.3,.1,z]])y(j,Z+.02,Ge,st,je,0,Re,st*.5);let te=_(j,Z*.5,0,.16);A(te,.142,we,ge,we*.5);for(let[Re,Ge,st,je]of[[.24,.23,.48,k],[.48,.215,.105,V],[.585,.16,.12,z],[.66,.17,.035,O],[ee,.172,.09,O],[ee+Q+.33,.23,.2,V]])A(te,Ge,st,je,Re);for(let Re of[-1,0,1])y(te,.017,we,.02,V,Re*.079,we/2,Re===0?.142:.121);y(te,.025,ee*.62,.05,H,0,ee*.65,.155),v(te,new r.PlaneGeometry(.5,ee*1.05),ke,0,ee*.65,.19),U(te,0,.012,.1,1.3,2.6,We)}for(let ue=0;ue<Be;ue++)Math.cos(l*ue/Be)>-.51&&B(ue);function R(ue){let F=new Map;ue.updateMatrixWorld(!0),ue.traverse(j=>{if(!j.isMesh)return;let ie=j.geometry.index?j.geometry.toNonIndexed():j.geometry.clone();ie.applyMatrix4(j.matrixWorld),F.has(j.material)||F.set(j.material,[]),F.get(j.material).push(ie),j.geometry.dispose()}),ue.clear();for(let[j,ie]of F){let de=r.mergeGeometries(ie);v(ue,de,j),ie.forEach(ae=>ae.dispose())}}R(Ee);let K=new r.Reflector(new r.CircleGeometry(14,96),{textureWidth:u?320:560,textureHeight:u?256:360,clipBias:.002,multisample:0});K.rotation.x=-c/2,K.material.vertexShader=`varying vec2 tile;
`+K.material.vertexShader.replace("#include <logdepthbuf_vertex>",`tile = position.xy;
#include <logdepthbuf_vertex>`),K.material.fragmentShader=`varying vec2 tile;
`+K.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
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
  `),o.add(K);let q=_(o);for(let ue of[Ce-.52,Ce-.58,Ce-1.58,Ce-1.63])S(q,ue,.016,.017,V);let xe=g(5863555,.52,.39);function oe(ue,F,j){for(let[de,ae,te,Re]of[[1,.09,.03,O],[.998,.028,-.02,H],[1.014,.018,.098,V]])v(ue,new r.CylinderGeometry(j*de,j*de,ae,96,1,!0),Re,0,F+te,0).material.side=r.DoubleSide;let ie=S(ue,j*1.003,F-.038,.07,H);ie.material.side=r.DoubleSide}let I=t?5.25:4.65;oe(q,I,t?5.4:4.91),oe(q,I+.23,t?5.87:5.36);for(let ue=0;ue<16;ue++){let F=l*ue/16,j=t?5.4:4.91;y(q,.016,2,.016,V,j*Math.sin(F),I+1,j*Math.cos(F))}let w=_(o),W=new r.ShaderMaterial({uniforms:{color:{value:d(16769965)}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color; varying vec2 vUv;void main(){
      float a=pow(max(0.,1.-pow(abs(vUv.x-.5)*2.,1.8)),2.4)*pow(vUv.y,1.9);
      gl_FragColor=vec4(color,.118*a);
    }`,transparent:!0,depthWrite:!1,side:r.DoubleSide,blending:r.AdditiveBlending});function se(ue,F,j){let ie=F*1.85,de=new r.PlaneGeometry(1,j,1,1),ae=de.attributes.position;for(let Re=0;Re<ae.count;Re++)ae.setX(Re,ae.getX(Re)*(ae.getY(Re)>0?ie*.24:ie*2.25));v(ue,de,W,0,j/2+.44,0);let te=_(ue,0,j+.44,0);A(te,F*.22,.13,V,0),A(te,F*.201,.03,H,-.075),v(te,new r.PlaneGeometry(F*1.9,.94),ke,0,-.1,.01)}function ye(ue,F,j,ie,de){let ae=_(w,ue,0,F);U(ae,0,.014,0,j*3.9,j*3.9,le),S(ae,j*1.24,.018,.009,Me),S(ae,j*1.27,.018,.018,V);let te=A(ae,j*.905,ie*.8,z,ie*.5,j*.88);te.name="case-"+de;for(let[je,Nt,en,ul]of[[.044,1.08,.088,k],[.091,1.066,.023,V],[.126,.99,.056,xe],[.17,.934,.036,O],[.2,.92,.012,H],[ie-.147,.92,.052,V],[ie-.099,.955,.042,H],[ie-.059,1,.062,O],[ie-.016,.984,.032,Te]])A(ae,j*Nt,en,ul,je);S(ae,j*.95,ie+.003,.01,Me);let Re=t?84:72;for(let je=0;je<Re;je++){let Nt=je*l/Re,en=y(ae,.018,ie-.32,.028,je%6===0?V:ge,j*.9*Math.sin(Nt),(ie+.035)*.5,j*.9*Math.cos(Nt));en.rotation.y=Nt}let Ge=T(384,104,(je,Nt,en)=>{je.fillStyle="#bd9c68",je.fillRect(0,0,Nt,en),je.strokeStyle=je.fillStyle="#24272a",je.lineWidth=3,je.strokeRect(6,6,Nt-12,en-12),je.font="500 52px Georgia,serif",je.textAlign="center",je.fillText(de,Nt*.5,69)}),st=v(ae,new r.PlaneGeometry(.56,.15),m(16777215,{map:Ge}),0,ie*.52,j*.915+.015);return U(ae,0,ie+.006,0,j*1.96,j*1.96,C(273,E,.78,!1)),U(ae,0,.022,0,j*3.4,j*3.4,C(16042101,b,.125)),t||se(ae,j,I-.48),{baseGroup:ae,shell:te,badge:st}}let fe=new r.HemisphereLight(16774630,10138063,.86);o.add(fe);function N(ue,F,j,ie,de){let ae=new r.DirectionalLight(ue,F);ae.position.set(j,ie,de),o.add(ae)}let G=new r.DirectionalLight(16769467,2.62);G.position.set(-3,7,3.5),G.castShadow=!0;let $=t?6.65:5.8;Object.assign(G.shadow.camera,{left:-$,right:$,top:$,bottom:-$,near:.2,far:19}),G.shadow.camera.updateProjectionMatrix(),G.shadow.mapSize.set(1024,1024),G.shadow.normalBias=.012,G.shadow.bias=-27e-5,G.shadow.radius=3,o.add(G),N(10340863,1.62,3,4,-4);let pe=[],X=[];for(let ue=0;ue<290;ue++){pe.push((h()-.5)*11,h()*5,(h()-.5)*6);let F=h()**2;X.push(F,.85*F,.57*F)}let ne=new r.BufferGeometry;ne.setAttribute("position",new r.Float32BufferAttribute(pe,3)),ne.setAttribute("color",new r.Float32BufferAttribute(X,3));let me=new r.Points(ne,new r.PointsMaterial({map:b,vertexColors:!0,transparent:!0,opacity:.74,blending:r.AdditiveBlending,size:.031,depthWrite:!1}));o.add(me);function be(){let ue=e.clientWidth,F=e.clientHeight;!ue||!F||(s.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(142e4/(ue*F)))),s.setSize(ue,F,!1),a.aspect=ue/F,a.updateProjectionMatrix())}function Ae(ue){me.rotation.y=ue*17e-6,s.render(o,a)}return{scene:o,canvas:n,renderer:s,lens:a,plinth:ye,draw:Ae,resize:be,group:_,mesh:v,bake:R,texture:T,emit:m,finish:()=>R(w)}};window.runGallery=function(r,e,t,n){let i=!1,s=0,o=0,a=!0,c=!1,l=!0,u=()=>document.hidden||!!document.querySelector("dialog[open]");function f(p){if(o=0,!i||c||u()){s=0;return}if(s&&p-s<(r.fast?12:30)){h();return}let x=s?Math.min(.08,(p-s)/1e3):1/30;s=p,l&&(r.resize(),n(),l=!1);let g=t(x,p);r.draw(p),e.classList.contains("drawn")||e.classList.add("drawn"),g?h():s=0}function h(){!o&&a&&(o=requestAnimationFrame(f))}let d=()=>{l=!0,h()};return new ResizeObserver(d).observe(e),new IntersectionObserver(([p])=>{i=p.isIntersecting,i&&h()}).observe(e),document.addEventListener("visibilitychange",h),window.addEventListener("pagehide",()=>{a=!1,cancelAnimationFrame(o),o=0}),window.addEventListener("pageshow",()=>{a=!0,h()}),new MutationObserver(h).observe(document.body,{attributeFilter:["class"]}),r.canvas.addEventListener("webglcontextlost",p=>{p.preventDefault(),c=!0,r.canvas.hidden=!0,e.classList.remove("drawn")}),r.canvas.addEventListener("webglcontextrestored",()=>{c=!1,r.canvas.hidden=!1,h()}),d(),h(),h};window.litObject=r=>r.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.castShadow=e.receiveShadow=!0)});window.makeObjects=function(r){let{RoundedBoxGeometry:e}=r,t=(v,y={})=>new r.MeshStandardMaterial({color:v,roughness:.42,metalness:.12,...y}),n=t("#f6ebd1"),i=t("#9cc5ad"),s=t("#638d73"),o=t("#e9b5a5"),a=t("#c7a976",{metalness:.48}),c=t("#a5becb"),l=t("#354752");function u(v,y,A,S=0,T=0,M=0){let b=new r.Mesh(y,A);return b.position.set(S,T,M),v.add(b),b}function f(v,y,A,S,T,M=0,b=0,E=0,C=.06){return u(v,new e(y,A,S,4,C),T,M,b,E)}function h(v,y,A,S,T,M=0,b=0,E=0){return u(v,new r.CylinderGeometry(y,A,S,48),T,M,b,E)}function d(v,y,A,S,T,M){return u(v,new r.SphereGeometry(y,24,16),A,S,T,M)}function p(v,y,A,S,T,M,b){return u(v,new r.TorusGeometry(y,A,12,48),S,T,M,b)}function x(v,y=.68){h(v,y,y,.12,n,0,.06),h(v,y*.99,y*.99,.035,a,0,.025)}function g(){let v=new r.Group;v.name="Pixel flower \u2014 local sculpture",x(v,.62),f(v,.12,.76,.15,s,0,.52);let y=d(v,.19,i,-.2,.55,0);y.scale.set(1.35,.45,.4),y.rotation.z=.4;let A=[i,o,n,i,o,n];for(let T=0;T<6;T++){let M=T*Math.PI/3,b=f(v,.32,.32,.18,A[T],Math.cos(M)*.32,1.16+Math.sin(M)*.32,0,.08);b.rotation.z=M}h(v,.17,.17,.22,a,0,1.16,.025).rotation.x=Math.PI/2,d(v,.025,l,-.06,1.18,.15),d(v,.025,l,.06,1.18,.15);let S=p(v,.045,.009,o,0,1.11,.153);return S.scale.y=.6,v.rotation.y=-.15,v}function m(){let v=new r.Group;v.name="After the Shower \u2014 local sculpture",x(v,.62),h(v,.27,.31,.05,i,0,.155),h(v,.05,.065,.45,a,0,.39);let y=t("#afcdb9",{roughness:.22,metalness:.25,side:r.DoubleSide});u(v,new r.CylinderGeometry(.48,.12,.53,64,1,!0),y,0,.88),h(v,.43,.25,.22,i,0,.94);let A=p(v,.48,.027,a,0,1.145,0);A.rotation.x=Math.PI/2;for(let[E,C,U]of[[-.15,-.07,.2],[.12,.04,-.3],[-.05,.19,.5]])f(v,.18,.18,.18,t("#e8f2db",{roughness:.18}),E,1.095,C,.04).rotation.set(U,U*.6,U);let S=h(v,.22,.22,.065,t("#efd891"),.33,1.27,0);S.rotation.z=Math.PI/2;let T=h(v,.175,.175,.067,n,.33,1.27,0);T.rotation.z=Math.PI/2;let M=h(v,.022,.022,.63,o,-.23,1.21,-.16);M.rotation.z=.2;let b=d(v,.055,i,-.35,1.22,.34);return b.scale.y=1.4,v}function _(){let v=new r.Group;v.name="A borrowed camera \u2014 local sculpture",x(v,.8),f(v,.72,.145,.29,a,0,.19,0,.032),f(v,1.22,.8,.47,c,0,.66,0,.12),f(v,1.16,.17,.48,n,0,.96,0,.06),f(v,.25,.48,.04,n,.43,.66,.25,.025);let y=h(v,.32,.34,.16,a,-.12,.66,.31);y.rotation.x=Math.PI/2;let A=h(v,.27,.29,.18,l,-.12,.66,.4);A.rotation.x=Math.PI/2;let S=h(v,.2,.2,.012,t("#65909c",{metalness:.55,roughness:.15}),-.12,.66,.498);S.rotation.x=Math.PI/2,d(v,.055,n,-.19,.74,.52),f(v,.22,.14,.07,l,.34,.96,.25,.03),f(v,.13,.07,.08,n,.34,.96,.294,.02),h(v,.08,.08,.05,o,.39,1.095,0),h(v,.095,.095,.07,a,-.36,1.095,0);let T=p(v,.08,.024,a,.65,.8,0);return T.rotation.y=Math.PI/2,v.rotation.y=-.22,v}return{camera:_,beads:g,cocktail:m}};var Fn={};hx(Fn,{ACESFilmicToneMapping:()=>gu,AddEquation:()=>zi,AddOperation:()=>ad,AdditiveAnimationBlendMode:()=>Au,AdditiveBlending:()=>hu,AgXToneMapping:()=>_u,AlphaFormat:()=>Tu,AlwaysCompare:()=>vd,AlwaysDepth:()=>ua,AlwaysStencilFunc:()=>oh,AmbientLight:()=>ja,AnimationAction:()=>cc,AnimationClip:()=>Ti,AnimationLoader:()=>Th,AnimationMixer:()=>Uh,AnimationObjectGroup:()=>Nh,AnimationUtils:()=>Sh,ArcCurve:()=>Ca,ArrayCamera:()=>sc,ArrowHelper:()=>su,AttachedBindMode:()=>sh,Audio:()=>oc,AudioAnalyser:()=>Dh,AudioContext:()=>wo,AudioListener:()=>Ph,AudioLoader:()=>Rh,AxesHelper:()=>ru,BackSide:()=>Jt,BasicDepthPacking:()=>fd,BasicShadowMap:()=>Jm,BatchedMesh:()=>Sa,BezierInterpolant:()=>Ya,Bone:()=>Ss,BooleanKeyframeTrack:()=>bi,Box2:()=>Xh,Box3:()=>Rt,Box3Helper:()=>nu,BoxGeometry:()=>bt,BoxHelper:()=>tu,BufferAttribute:()=>Qe,BufferGeometry:()=>Ye,BufferGeometryLoader:()=>nc,ByteType:()=>yu,Cache:()=>Qn,Camera:()=>ur,CameraHelper:()=>eu,CanvasTexture:()=>As,CapsuleGeometry:()=>Aa,CatmullRomCurve3:()=>yi,CineonToneMapping:()=>mu,CircleGeometry:()=>Wi,ClampToEdgeWrapping:()=>$t,Clock:()=>Vh,Color:()=>Se,ColorKeyframeTrack:()=>Mo,ColorManagement:()=>ot,Compatibility:()=>N0,CompressedArrayTexture:()=>yh,CompressedCubeTexture:()=>Mh,CompressedTexture:()=>ar,CompressedTextureLoader:()=>wh,ConeGeometry:()=>vi,ConstantAlphaFactor:()=>sd,ConstantColorFactor:()=>nd,Controls:()=>au,CubeCamera:()=>ic,CubeDepthTexture:()=>wa,CubeReflectionMapping:()=>hi,CubeRefractionMapping:()=>Qi,CubeTexture:()=>ws,CubeTextureLoader:()=>Ah,CubeUVReflectionMapping:()=>xr,CubicBezierCurve:()=>ho,CubicBezierCurve3:()=>Ra,CubicInterpolant:()=>Xa,CullFaceBack:()=>lu,CullFaceFront:()=>Hf,CullFaceFrontBack:()=>Km,CullFaceNone:()=>Gf,Curve:()=>Sn,CurvePath:()=>Pa,CustomBlending:()=>mr,CustomToneMapping:()=>xu,CylinderGeometry:()=>_t,Cylindrical:()=>Hh,Data3DTexture:()=>er,DataArrayTexture:()=>Qs,DataTexture:()=>on,DataTextureLoader:()=>Eh,DataUtils:()=>lh,DecrementStencilOp:()=>f0,DecrementWrapStencilOp:()=>p0,DefaultLoadingManager:()=>wd,DepthFormat:()=>ei,DepthStencilFormat:()=>ts,DepthTexture:()=>Hi,DetachedBindMode:()=>cd,DirectionalLight:()=>dr,DirectionalLightHelper:()=>Qh,DiscreteInterpolant:()=>qa,DodecahedronGeometry:()=>qi,DoubleSide:()=>_n,DstAlphaFactor:()=>$f,DstColorFactor:()=>ed,DynamicCopyUsage:()=>C0,DynamicDrawUsage:()=>Cu,DynamicReadUsage:()=>w0,EdgesGeometry:()=>Ea,EllipseCurve:()=>cr,EqualCompare:()=>gd,EqualDepth:()=>da,EqualStencilFunc:()=>_0,EquirectangularReflectionMapping:()=>Ro,EquirectangularRefractionMapping:()=>Io,Euler:()=>Zt,EventDispatcher:()=>Ln,ExternalTexture:()=>lo,ExtrudeGeometry:()=>Es,FileLoader:()=>xn,Float16BufferAttribute:()=>mh,Float32BufferAttribute:()=>Le,FloatType:()=>an,Fog:()=>va,FogExp2:()=>_a,FramebufferTexture:()=>vh,FrontSide:()=>Gn,Frustum:()=>Gi,FrustumArray:()=>ba,GLBufferAttribute:()=>kh,GLSL1:()=>I0,GLSL3:()=>Ru,GreaterCompare:()=>xd,GreaterDepth:()=>ma,GreaterEqualCompare:()=>Jc,GreaterEqualDepth:()=>pa,GreaterEqualStencilFunc:()=>b0,GreaterStencilFunc:()=>y0,GridHelper:()=>jh,Group:()=>ft,HalfFloatType:()=>Un,HemisphereLight:()=>Ka,HemisphereLightHelper:()=>Jh,IcosahedronGeometry:()=>Zi,ImageBitmapLoader:()=>To,ImageLoader:()=>Rs,ImageUtils:()=>xa,IncrementStencilOp:()=>u0,IncrementWrapStencilOp:()=>d0,InstancedBufferAttribute:()=>Hn,InstancedBufferGeometry:()=>tc,InstancedInterleavedBuffer:()=>zh,InstancedMesh:()=>ni,Int16BufferAttribute:()=>dh,Int32BufferAttribute:()=>ph,Int8BufferAttribute:()=>hh,IntType:()=>hc,InterleavedBuffer:()=>_i,InterleavedBufferAttribute:()=>ti,Interpolant:()=>si,InterpolateBezier:()=>rh,InterpolateDiscrete:()=>vs,InterpolateLinear:()=>ys,InterpolateSmooth:()=>ra,InterpolationSamplingMode:()=>D0,InterpolationSamplingType:()=>L0,InvertStencilOp:()=>m0,KeepStencilOp:()=>ds,KeyframeTrack:()=>gn,LOD:()=>Ma,LatheGeometry:()=>hr,Layers:()=>tr,LessCompare:()=>md,LessDepth:()=>fa,LessEqualCompare:()=>Kc,LessEqualDepth:()=>xs,LessEqualStencilFunc:()=>v0,LessStencilFunc:()=>x0,Light:()=>ci,LightProbe:()=>Qa,Line:()=>Dn,Line3:()=>qh,LineBasicMaterial:()=>kt,LineCurve:()=>uo,LineCurve3:()=>Ia,LineDashedMaterial:()=>Wa,LineLoop:()=>or,LineSegments:()=>pn,LinearFilter:()=>dt,LinearInterpolant:()=>yo,LinearMipMapLinearFilter:()=>t0,LinearMipMapNearestFilter:()=>e0,LinearMipmapLinearFilter:()=>hn,LinearMipmapNearestFilter:()=>Ps,LinearSRGBColorSpace:()=>qt,LinearToneMapping:()=>du,LinearTransfer:()=>eo,Loader:()=>Vt,LoaderUtils:()=>Wn,LoadingManager:()=>bo,LoopOnce:()=>ld,LoopPingPong:()=>ud,LoopRepeat:()=>hd,MOUSE:()=>Ym,Material:()=>It,MaterialBlending:()=>jm,MaterialLoader:()=>ec,MathUtils:()=>Bo,Matrix2:()=>Wh,Matrix3:()=>et,Matrix4:()=>Ve,MaxEquation:()=>Zf,Mesh:()=>Ze,MeshBasicMaterial:()=>lt,MeshDepthMaterial:()=>_o,MeshDistanceMaterial:()=>vo,MeshLambertMaterial:()=>Ji,MeshMatcapMaterial:()=>Ha,MeshNormalMaterial:()=>Ga,MeshPhongMaterial:()=>ka,MeshPhysicalMaterial:()=>ln,MeshStandardMaterial:()=>gt,MeshToonMaterial:()=>Va,MinEquation:()=>Yf,MirroredRepeatWrapping:()=>_s,MixOperation:()=>od,MultiplyBlending:()=>fu,MultiplyOperation:()=>Co,NearestFilter:()=>wt,NearestMipMapLinearFilter:()=>Qm,NearestMipMapNearestFilter:()=>$m,NearestMipmapLinearFilter:()=>es,NearestMipmapNearestFilter:()=>Po,NeutralToneMapping:()=>vu,NeverCompare:()=>pd,NeverDepth:()=>ha,NeverStencilFunc:()=>g0,NoBlending:()=>li,NoColorSpace:()=>Ai,NoNormalPacking:()=>o0,NoToneMapping:()=>Xn,NormalAnimationBlendMode:()=>Zc,NormalBlending:()=>gs,NormalGAPacking:()=>c0,NormalRGPacking:()=>a0,NotEqualCompare:()=>_d,NotEqualDepth:()=>ga,NotEqualStencilFunc:()=>M0,NumberKeyframeTrack:()=>ri,Object3D:()=>at,ObjectLoader:()=>Ch,ObjectSpaceNormalMap:()=>dd,OctahedronGeometry:()=>Cs,OneFactor:()=>$i,OneMinusConstantAlphaFactor:()=>rd,OneMinusConstantColorFactor:()=>id,OneMinusDstAlphaFactor:()=>Qf,OneMinusDstColorFactor:()=>gr,OneMinusSrcAlphaFactor:()=>ki,OneMinusSrcColorFactor:()=>jf,OrthographicCamera:()=>wi,PCFShadowMap:()=>Eo,PCFSoftShadowMap:()=>Wf,PMREMGenerator:()=>tl,Path:()=>Yi,PerspectiveCamera:()=>At,Plane:()=>Rn,PlaneGeometry:()=>mn,PlaneHelper:()=>iu,PointLight:()=>ji,PointLightHelper:()=>Kh,Points:()=>ii,PointsMaterial:()=>Ts,PolarGridHelper:()=>$h,PolyhedronGeometry:()=>Xi,PositionalAudio:()=>Lh,PropertyBinding:()=>ut,PropertyMixer:()=>ac,QuadraticBezierCurve:()=>fo,QuadraticBezierCurve3:()=>po,Quaternion:()=>xt,QuaternionKeyframeTrack:()=>oi,QuaternionLinearInterpolant:()=>Za,R11_EAC_Format:()=>Sc,RED_GREEN_RGTC2_Format:()=>qc,RED_RGTC1_Format:()=>Wc,REVISION:()=>Vf,RG11_EAC_Format:()=>wc,RGBADepthPacking:()=>i0,RGBAFormat:()=>cn,RGBAIntegerFormat:()=>mc,RGBA_ASTC_10x10_Format:()=>Bc,RGBA_ASTC_10x5_Format:()=>Uc,RGBA_ASTC_10x6_Format:()=>Fc,RGBA_ASTC_10x8_Format:()=>Oc,RGBA_ASTC_12x10_Format:()=>zc,RGBA_ASTC_12x12_Format:()=>kc,RGBA_ASTC_4x4_Format:()=>Ec,RGBA_ASTC_5x4_Format:()=>Cc,RGBA_ASTC_5x5_Format:()=>Rc,RGBA_ASTC_6x5_Format:()=>Ic,RGBA_ASTC_6x6_Format:()=>Pc,RGBA_ASTC_8x5_Format:()=>Lc,RGBA_ASTC_8x6_Format:()=>Dc,RGBA_ASTC_8x8_Format:()=>Nc,RGBA_BPTC_Format:()=>Vc,RGBA_ETC2_EAC_Format:()=>bc,RGBA_PVRTC_2BPPV1_Format:()=>vc,RGBA_PVRTC_4BPPV1_Format:()=>_c,RGBA_S3TC_DXT1_Format:()=>No,RGBA_S3TC_DXT3_Format:()=>Uo,RGBA_S3TC_DXT5_Format:()=>Fo,RGBDepthPacking:()=>s0,RGBFormat:()=>wu,RGBIntegerFormat:()=>n0,RGB_BPTC_SIGNED_Format:()=>Gc,RGB_BPTC_UNSIGNED_Format:()=>Hc,RGB_ETC1_Format:()=>yc,RGB_ETC2_Format:()=>Mc,RGB_PVRTC_2BPPV1_Format:()=>xc,RGB_PVRTC_4BPPV1_Format:()=>gc,RGB_S3TC_DXT1_Format:()=>Do,RGDepthPacking:()=>r0,RGFormat:()=>Ls,RGIntegerFormat:()=>pc,RawShaderMaterial:()=>xo,Ray:()=>Vi,Raycaster:()=>Ao,RectAreaLight:()=>$a,RedFormat:()=>dc,RedIntegerFormat:()=>Lo,ReinhardToneMapping:()=>pu,RenderTarget:()=>ro,RenderTarget3D:()=>Fh,RepeatWrapping:()=>xi,ReplaceStencilOp:()=>h0,ReverseSubtractEquation:()=>qf,RingGeometry:()=>Ki,SIGNED_R11_EAC_Format:()=>Tc,SIGNED_RED_GREEN_RGTC2_Format:()=>Yc,SIGNED_RED_RGTC1_Format:()=>Xc,SIGNED_RG11_EAC_Format:()=>Ac,SRGBColorSpace:()=>Tt,SRGBTransfer:()=>pt,Scene:()=>ir,ShaderChunk:()=>it,ShaderLib:()=>ui,ShaderMaterial:()=>St,ShadowMaterial:()=>za,Shape:()=>Vn,ShapeGeometry:()=>Ua,ShapePath:()=>ou,ShapeUtils:()=>kn,ShortType:()=>Mu,Skeleton:()=>rr,SkeletonHelper:()=>Zh,SkinnedMesh:()=>sr,Source:()=>$n,Sphere:()=>Dt,SphereGeometry:()=>Ot,Spherical:()=>Gh,SphericalHarmonics3:()=>So,SplineCurve:()=>mo,SpotLight:()=>fr,SpotLightHelper:()=>Yh,Sprite:()=>ya,SpriteMaterial:()=>co,SrcAlphaFactor:()=>la,SrcAlphaSaturateFactor:()=>td,SrcColorFactor:()=>Jf,StaticCopyUsage:()=>E0,StaticDrawUsage:()=>to,StaticReadUsage:()=>T0,StereoCamera:()=>Ih,StreamCopyUsage:()=>R0,StreamDrawUsage:()=>S0,StreamReadUsage:()=>A0,StringKeyframeTrack:()=>Si,SubtractEquation:()=>Xf,SubtractiveBlending:()=>uu,TOUCH:()=>Zm,TangentSpaceNormalMap:()=>ns,TetrahedronGeometry:()=>Fa,Texture:()=>Et,TextureLoader:()=>Is,TextureUtils:()=>cu,Timer:()=>rc,TimestampQuery:()=>P0,TorusGeometry:()=>Kt,TorusKnotGeometry:()=>Oa,Triangle:()=>In,TriangleFanDrawMode:()=>yr,TriangleStripDrawMode:()=>Oo,TrianglesDrawMode:()=>Eu,TubeGeometry:()=>Mi,UVMapping:()=>lc,Uint16BufferAttribute:()=>oo,Uint32BufferAttribute:()=>ao,Uint8BufferAttribute:()=>uh,Uint8ClampedBufferAttribute:()=>fh,Uniform:()=>Oh,UniformsGroup:()=>Bh,UniformsLib:()=>Ue,UniformsUtils:()=>jc,UnsignedByteType:()=>vn,UnsignedInt101111Type:()=>Su,UnsignedInt248Type:()=>vr,UnsignedInt5999Type:()=>bu,UnsignedIntType:()=>Nn,UnsignedShort4444Type:()=>uc,UnsignedShort5551Type:()=>fc,UnsignedShortType:()=>_r,VSMShadowMap:()=>pr,Vector2:()=>_e,Vector3:()=>D,Vector4:()=>mt,VectorKeyframeTrack:()=>ai,VideoFrameTexture:()=>_h,VideoTexture:()=>Ta,WebGL3DRenderTarget:()=>ch,WebGLArrayRenderTarget:()=>ah,WebGLCoordinateSystem:()=>bn,WebGLCubeRenderTarget:()=>nl,WebGLRenderTarget:()=>Yt,WebGLRenderer:()=>Hd,WebGLUtils:()=>bg,WebGPUCoordinateSystem:()=>Ms,WebXRController:()=>nr,WireframeGeometry:()=>Ba,WrapAroundEnding:()=>Qr,ZeroCurvatureEnding:()=>ps,ZeroFactor:()=>Kf,ZeroSlopeEnding:()=>ms,ZeroStencilOp:()=>l0,createCanvasElement:()=>yd,error:()=>qe,getConsoleFunction:()=>O0,log:()=>io,setConsoleFunction:()=>F0,warn:()=>Ne,warnOnce:()=>so});var Vf="183",Ym={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gf=0,lu=1,Hf=2,Km=3,Jm=0,Eo=1,Wf=2,pr=3,Gn=0,Jt=1,_n=2,li=0,gs=1,hu=2,uu=3,fu=4,mr=5,jm=6,zi=100,Xf=101,qf=102,Yf=103,Zf=104,Kf=200,$i=201,Jf=202,jf=203,la=204,ki=205,$f=206,Qf=207,ed=208,gr=209,td=210,nd=211,id=212,sd=213,rd=214,ha=0,ua=1,fa=2,xs=3,da=4,pa=5,ma=6,ga=7,Co=0,od=1,ad=2,Xn=0,du=1,pu=2,mu=3,gu=4,xu=5,_u=6,vu=7,sh="attached",cd="detached",lc=300,hi=301,Qi=302,Ro=303,Io=304,xr=306,xi=1e3,$t=1001,_s=1002,wt=1003,Po=1004,$m=1004,es=1005,Qm=1005,dt=1006,Ps=1007,e0=1007,hn=1008,t0=1008,vn=1009,yu=1010,Mu=1011,_r=1012,hc=1013,Nn=1014,an=1015,Un=1016,uc=1017,fc=1018,vr=1020,bu=35902,Su=35899,Tu=1021,wu=1022,cn=1023,ei=1026,ts=1027,dc=1028,Lo=1029,Ls=1030,pc=1031,n0=1032,mc=1033,Do=33776,No=33777,Uo=33778,Fo=33779,gc=35840,xc=35841,_c=35842,vc=35843,yc=36196,Mc=37492,bc=37496,Sc=37488,Tc=37489,wc=37490,Ac=37491,Ec=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Vc=36492,Gc=36494,Hc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286,ld=2200,hd=2201,ud=2202,vs=2300,ys=2301,ra=2302,rh=2303,ps=2400,ms=2401,Qr=2402,Zc=2500,Au=2501,Eu=0,Oo=1,yr=2,fd=3200,i0=3201,s0=3202,r0=3203,ns=0,dd=1,Ai="",Tt="srgb",qt="srgb-linear",eo="linear",pt="srgb",o0="",a0="rg",c0="ga",l0=0,ds=7680,h0=7681,u0=7682,f0=7683,d0=34055,p0=34056,m0=5386,g0=512,x0=513,_0=514,v0=515,y0=516,M0=517,b0=518,oh=519,pd=512,md=513,gd=514,Kc=515,xd=516,_d=517,Jc=518,vd=519,to=35044,Cu=35048,S0=35040,T0=35045,w0=35049,A0=35041,E0=35046,C0=35050,R0=35042,I0="100",Ru="300 es",bn=2e3,Ms=2001,P0={COMPUTE:"compute",RENDER:"render"},L0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},D0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},N0={TEXTURE_COMPARE:"depthTextureCompare"};function ux(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var fx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function jr(r,e){return new fx[r](e)}function U0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function no(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yd(){let r=no("canvas");return r.style.display="block",r}var kp={},bs=null;function F0(r){bs=r}function O0(){return bs}function io(...r){let e="THREE."+r.shift();bs?bs("log",e,...r):console.log(e,...r)}function B0(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ne(...r){r=B0(r);let e="THREE."+r.shift();if(bs)bs("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function qe(...r){r=B0(r);let e="THREE."+r.shift();if(bs)bs("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function so(...r){let e=r.join(" ");e in kp||(kp[e]=!0,Ne(...r))}function z0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var k0={[ha]:ua,[fa]:ma,[da]:ga,[xs]:pa,[ua]:ha,[ma]:fa,[ga]:da,[pa]:xs},Ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vp=1234567,js=Math.PI/180,$s=180/Math.PI;function Pn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function $e(r,e,t){return Math.max(e,Math.min(t,r))}function Md(r,e){return(r%e+e)%e}function dx(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function px(r,e,t){return r!==e?(t-r)/(e-r):0}function oa(r,e,t){return(1-t)*r+t*e}function mx(r,e,t,n){return oa(r,e,1-Math.exp(-t*n))}function gx(r,e=1){return e-Math.abs(Md(r,e*2)-e)}function xx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function _x(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function vx(r,e){return r+Math.floor(Math.random()*(e-r+1))}function yx(r,e){return r+Math.random()*(e-r)}function Mx(r){return r*(.5-Math.random())}function bx(r){r!==void 0&&(Vp=r);let e=Vp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sx(r){return r*js}function Tx(r){return r*$s}function wx(r){return(r&r-1)===0&&r!==0}function Ax(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ex(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cx(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,c*f,c*h,a*l);break;case"YZY":r.set(c*h,a*u,c*f,a*l);break;case"ZXZ":r.set(c*f,c*h,a*u,a*l);break;case"XZX":r.set(a*u,c*p,c*d,a*l);break;case"YXY":r.set(c*d,a*u,c*p,a*l);break;case"ZYZ":r.set(c*p,c*d,a*u,a*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Bo={DEG2RAD:js,RAD2DEG:$s,generateUUID:Pn,clamp:$e,euclideanModulo:Md,mapLinear:dx,inverseLerp:px,lerp:oa,damp:mx,pingpong:gx,smoothstep:xx,smootherstep:_x,randInt:vx,randFloat:yx,randFloatSpread:Mx,seededRandom:bx,degToRad:Sx,radToDeg:Tx,isPowerOfTwo:wx,ceilPowerOfTwo:Ax,floorPowerOfTwo:Ex,setQuaternionFromProperEuler:Cx,normalize:nt,denormalize:dn},_e=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],h=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(f!==x||c!==h||l!==d||u!==p){let g=c*h+l*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,a=Math.sin(a*_)/v,c=c*m+h*a,l=l*m+d*a,u=u*m+p*a,f=f*m+x*a}else{c=c*m+h*a,l=l*m+d*a,u=u*m+p*a,f=f*m+x*a;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(s/2),h=c(n/2),d=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=i+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xu.copy(this).projectOnVector(e),this.sub(Xu)}reflect(e){return this.sub(Xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new D,Gp=new xt,et=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],v=i[4],y=i[7],A=i[2],S=i[5],T=i[8];return s[0]=o*x+a*_+c*A,s[3]=o*g+a*v+c*S,s[6]=o*m+a*y+c*T,s[1]=l*x+u*_+f*A,s[4]=l*g+u*v+f*S,s[7]=l*m+u*y+f*T,s[2]=h*x+d*_+p*A,s[5]=h*g+d*v+p*S,s[8]=h*m+d*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=h*x,e[4]=(u*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qu.makeScale(e,t)),this}rotate(e){return this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new et,Hp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){let r={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return so("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return so("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qt]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),r}var ot=Rx();function Bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $r(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Pr,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=no("canvas")),Pr.width=e.width,Pr.height=e.height;let i=Pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Bi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ix=0,$n=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Yu(i[o].image)):s.push(Yu(i[o]))}else s=Yu(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Yu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Px=0,Zu=new D,Et=class r extends Ln{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=$t,i=$t,s=dt,o=hn,a=cn,c=vn,l=r.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Pn(),this.name="",this.source=new $n(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case $t:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case $t:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=lc;Et.DEFAULT_ANISOTROPY=1;var mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,A=(m+1)/2,S=(u+h)/4,T=(f+x)/4,M=(p+g)/4;return v>y&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=S/n,s=T/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=M/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=T/s,i=M/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new Et(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $n(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ah=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Qs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},er=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wt,this.minFilter=wt,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ch=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new er(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ve=class r{constructor(e,t,n,i,s,o,a,c,l,u,f,h,d,p,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,u,f,h,d,p,x,g)}set(e,t,n,i,s,o,a,c,l,u,f,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Dx)}lookAt(e,t,n){let i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),os.crossVectors(n,En),os.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),os.crossVectors(n,En)),os.normalize(),pl.crossVectors(En,os),i[0]=os.x,i[4]=pl.x,i[8]=En.x,i[1]=os.y,i[5]=pl.y,i[9]=En.y,i[2]=os.z,i[6]=pl.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],A=n[15],S=i[0],T=i[4],M=i[8],b=i[12],E=i[1],C=i[5],U=i[9],O=i[13],V=i[2],z=i[6],k=i[10],H=i[14],Me=i[3],ge=i[7],Te=i[11],Ie=i[15];return s[0]=o*S+a*E+c*V+l*Me,s[4]=o*T+a*C+c*z+l*ge,s[8]=o*M+a*U+c*k+l*Te,s[12]=o*b+a*O+c*H+l*Ie,s[1]=u*S+f*E+h*V+d*Me,s[5]=u*T+f*C+h*z+d*ge,s[9]=u*M+f*U+h*k+d*Te,s[13]=u*b+f*O+h*H+d*Ie,s[2]=p*S+x*E+g*V+m*Me,s[6]=p*T+x*C+g*z+m*ge,s[10]=p*M+x*U+g*k+m*Te,s[14]=p*b+x*O+g*H+m*Ie,s[3]=_*S+v*E+y*V+A*Me,s[7]=_*T+v*C+y*z+A*ge,s[11]=_*M+v*U+y*k+A*Te,s[15]=_*b+v*O+y*H+A*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=c*d-l*h,v=a*d-l*f,y=a*h-c*f,A=o*d-l*u,S=o*h-c*u,T=o*f-a*u;return t*(x*_-g*v+m*y)-n*(p*_-g*A+m*S)+i*(p*v-x*A+m*T)-s*(p*y-x*S+g*T)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-n*o,v=t*c-i*o,y=t*l-s*o,A=n*c-i*a,S=n*l-s*a,T=i*l-s*c,M=u*x-f*p,b=u*g-h*p,E=u*m-d*p,C=f*g-h*x,U=f*m-d*x,O=h*m-d*g,V=_*O-v*U+y*C+A*E-S*b+T*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/V;return e[0]=(a*O-c*U+l*C)*z,e[1]=(i*U-n*O-s*C)*z,e[2]=(x*T-g*S+m*A)*z,e[3]=(h*S-f*T-d*A)*z,e[4]=(c*E-o*O-l*b)*z,e[5]=(t*O-i*E+s*b)*z,e[6]=(g*y-p*T-m*v)*z,e[7]=(u*T-h*y+d*v)*z,e[8]=(o*U-a*E+l*M)*z,e[9]=(n*E-t*U-s*M)*z,e[10]=(p*S-x*y+m*_)*z,e[11]=(f*y-u*S-d*_)*z,e[12]=(a*b-o*C-c*M)*z,e[13]=(t*C-n*b+i*M)*z,e[14]=(x*v-p*A-g*_)*z,e[15]=(u*A-f*v+h*_)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,p=s*f,x=o*u,g=o*f,m=a*f,_=c*l,v=c*u,y=c*f,A=n.x,S=n.y,T=n.z;return i[0]=(1-(x+m))*A,i[1]=(d+y)*A,i[2]=(p-v)*A,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(h+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+v)*T,i[9]=(g-_)*T,i[10]=(1-(h+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Lr.set(i[0],i[1],i[2]).length(),a=Lr.set(i[4],i[5],i[6]).length(),c=Lr.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Kn.copy(this);let l=1/o,u=1/a,f=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,t.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,o,a=bn,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===bn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ms)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=bn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===bn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ms)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new D,Kn=new Ve,Lx=new D(0,0,0),Dx=new D(1,1,1),os=new D,pl=new D,En=new D,Xp=new Ve,qp=new xt,Zt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qp.setFromEuler(this),this.setFromQuaternion(qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nx=0,Yp=new D,Dr=new xt,Pi=new Ve,ml=new D,qo=new D,Ux=new D,Fx=new xt,Zp=new D(1,0,0),Kp=new D(0,1,0),Jp=new D(0,0,1),jp={type:"added"},Ox={type:"removed"},Nr={type:"childadded",child:null},Ku={type:"childremoved",child:null},at=class r extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new Zt,n=new xt,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new et}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Jp,e)}translateOnAxis(e,t){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ml.copy(e):ml.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(qo,ml,this.up):Pi.lookAt(ml,qo,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Dr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ox),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};at.DEFAULT_UP=new D(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},gl={h:0,s:0,l:0};function Ju(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Md(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ju(o,s,e+1/3),this.g=Ju(o,s,e),this.b=Ju(o,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=V0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ot.workingToColorSpace(sn.copy(this),e),Math.round($e(sn.r*255,0,255))*65536+Math.round($e(sn.g*255,0,255))*256+Math.round($e(sn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(sn.copy(this),t);let n=sn.r,i=sn.g,s=sn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Tt){ot.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,i=sn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(gl);let n=oa(as.h,gl.h,t),i=oa(as.s,gl.s,t),s=oa(as.l,gl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Se;Se.NAMES=V0;var _a=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},va=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new D,Li=new D,ju=new D,Di=new D,Ur=new D,Fr=new D,$p=new D,$u=new D,Qu=new D,ef=new D,tf=new mt,nf=new mt,sf=new mt,In=class r{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jn.subVectors(i,t),Li.subVectors(n,t),ju.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Li),c=Jn.dot(ju),l=Li.dot(Li),u=Li.dot(ju),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(tf,s.x),o.addScaledVector(nf,s.y),o.addScaledVector(sf,s.z),o}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),Li.subVectors(e,t),Jn.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ur.subVectors(i,n),Fr.subVectors(s,n),$u.subVectors(e,n);let c=Ur.dot($u),l=Fr.dot($u);if(c<=0&&l<=0)return t.copy(n);Qu.subVectors(e,i);let u=Ur.dot(Qu),f=Fr.dot(Qu);if(u>=0&&f<=u)return t.copy(i);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ur,o);ef.subVectors(e,s);let d=Ur.dot(ef),p=Fr.dot(ef);if(p>=0&&d<=p)return t.copy(s);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Fr,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return $p.subVectors(s,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector($p,a);let m=1/(g+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(Ur,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(s,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),_l.subVectors(this.max,Yo),Or.subVectors(e.a,Yo),Br.subVectors(e.b,Yo),zr.subVectors(e.c,Yo),cs.subVectors(Br,Or),ls.subVectors(zr,Br),Bs.subVectors(Or,zr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Bs.y,Bs.x,0];return!rf(t,Or,Br,zr,_l)||(t=[1,0,0,0,1,0,0,0,1],!rf(t,Or,Br,zr,_l))?!1:(vl.crossVectors(cs,ls),t=[vl.x,vl.y,vl.z],rf(t,Or,Br,zr,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,xl=new Rt,Or=new D,Br=new D,zr=new D,cs=new D,ls=new D,Bs=new D,Yo=new D,_l=new D,vl=new D,zs=new D;function rf(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){zs.fromArray(r,s);let a=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Oi=zx();function zx(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Mn(r){Math.abs(r)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),r=$e(r,-65504,65504),Oi.floatView[0]=r;let e=Oi.uint32View[0],t=e>>23&511;return Oi.baseTable[t]+((e&8388607)>>Oi.shiftTable[t])}function ia(r){let e=r>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[e]+(r&1023)]+Oi.exponentTable[e],Oi.floatView[0]}var lh=class{static toHalfFloat(e){return Mn(e)}static fromHalfFloat(e){return ia(e)}},zt=new D,yl=new _e,kx=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==to&&(e.usage=this.usage),e}},hh=class extends Qe{constructor(e,t,n){super(new Int8Array(e),t,n)}},uh=class extends Qe{constructor(e,t,n){super(new Uint8Array(e),t,n)}},fh=class extends Qe{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},dh=class extends Qe{constructor(e,t,n){super(new Int16Array(e),t,n)}},oo=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ph=class extends Qe{constructor(e,t,n){super(new Int32Array(e),t,n)}},ao=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mh=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=ia(this.array[e*this.itemSize]);return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=Mn(t),this}getY(e){let t=ia(this.array[e*this.itemSize+1]);return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=Mn(t),this}getZ(e){let t=ia(this.array[e*this.itemSize+2]);return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=Mn(t),this}getW(e){let t=ia(this.array[e*this.itemSize+3]);return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=Mn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(i),this.array[e+3]=Mn(s),this}},Le=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vx=new Rt,Zo=new D,of=new D,Dt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(of)),this.expandByPoint(Zo.copy(e.center).sub(of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gx=0,zn=new Ve,af=new at,kr=new D,Cn=new Rt,Ko=new Rt,Xt=new D,Ye=class r extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ux(e)?ao:oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Cn.min,Ko.min),Cn.expandByPoint(Xt),Xt.addVectors(Cn.max,Ko.max),Cn.expandByPoint(Xt)):(Cn.expandByPoint(Ko.min),Cn.expandByPoint(Ko.max))}Cn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),Xt.add(kr)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new D,c[M]=new D;let l=new D,u=new D,f=new D,h=new _e,d=new _e,p=new _e,x=new D,g=new D;function m(M,b,E){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),h.fromBufferAttribute(s,M),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,E),u.sub(l),f.sub(l),d.sub(h),p.sub(h);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(C),a[M].add(x),a[b].add(x),a[E].add(x),c[M].add(g),c[b].add(g),c[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,b=_.length;M<b;++M){let E=_[M],C=E.start,U=E.count;for(let O=C,V=C+U;O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new D,y=new D,A=new D,S=new D;function T(M){A.fromBufferAttribute(i,M),S.copy(A);let b=a[M];v.copy(b),v.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(c[M])<0?-1:1;o.setXYZW(M,v.x,v.y,v.z,C)}for(let M=0,b=_.length;M<b;++M){let E=_[M],C=E.start,U=E.count;for(let O=C,V=C+U;O<V;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new Qe(h,u,f)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=to,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new D,ti=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hx=0,It=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=gs,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ki,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ki&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},co=class extends It{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Jo=new D,Gr=new D,Hr=new D,Wr=new _e,jo=new _e,G0=new Ve,Ml=new D,$o=new D,bl=new D,Qp=new _e,cf=new _e,em=new _e,ya=class extends at{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Ye;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _i(t,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new ti(n,3,0,!1)),Vr.setAttribute("uv",new ti(n,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),G0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Hr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Sl(Ml.set(-.5,-.5,0),Hr,o,Gr,i,s),Sl($o.set(.5,-.5,0),Hr,o,Gr,i,s),Sl(bl.set(.5,.5,0),Hr,o,Gr,i,s),Qp.set(0,0),cf.set(1,0),em.set(1,1);let a=e.ray.intersectTriangle(Ml,$o,bl,!1,Jo);if(a===null&&(Sl($o.set(-.5,.5,0),Hr,o,Gr,i,s),cf.set(0,1),a=e.ray.intersectTriangle(Ml,bl,$o,!1,Jo),a===null))return;let c=e.ray.origin.distanceTo(Jo);c<e.near||c>e.far||t.push({distance:c,point:Jo.clone(),uv:In.getInterpolation(Jo,Ml,$o,bl,Qp,cf,em,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Sl(r,e,t,n,i,s){Wr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(jo.x=s*Wr.x-i*Wr.y,jo.y=i*Wr.x+s*Wr.y):jo.copy(Wr),r.copy(e),r.x+=jo.x,r.y+=jo.y,r.applyMatrix4(G0)}var Tl=new D,tm=new D,Ma=class extends at{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Tl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Tl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Tl.setFromMatrixPosition(e.matrixWorld),tm.setFromMatrixPosition(this.matrixWorld);let n=Tl.distanceTo(tm)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Ui=new D,lf=new D,wl=new D,hs=new D,hf=new D,Al=new D,uf=new D,Vi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lf.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(lf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=hs.dot(this.direction),c=-hs.dot(wl),l=hs.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lf).addScaledVector(wl,h),d}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,s){hf.subVectors(t,e),Al.subVectors(n,e),uf.crossVectors(hf,Al);let o=this.direction.dot(uf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,e);let c=a*this.direction.dot(Al.crossVectors(hs,Al));if(c<0)return null;let l=a*this.direction.dot(hf.cross(hs));if(l<0||c+l>o)return null;let u=-a*hs.dot(uf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class extends It{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=new Ve,ks=new Vi,El=new Dt,im=new D,Cl=new D,Rl=new D,Il=new D,ff=new D,Pl=new D,sm=new D,Ll=new D,Ze=class extends at{constructor(e=new Ye,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Pl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(ff.fromBufferAttribute(f,e),o?Pl.addScaledVector(ff,u):Pl.addScaledVector(ff.sub(t),u))}t.add(Pl)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),ks.copy(e.ray).recast(e.near),!(El.containsPoint(ks.origin)===!1&&(ks.intersectSphere(El,im)===null||ks.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(s).invert(),ks.copy(e.ray).applyMatrix4(nm),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,A=v;y<A;y+=3){let S=a.getX(y),T=a.getX(y+1),M=a.getX(y+2);i=Dl(this,m,e,n,l,u,f,S,T,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=Dl(this,o,e,n,l,u,f,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,A=v;y<A;y+=3){let S=y,T=y+1,M=y+2;i=Dl(this,m,e,n,l,u,f,S,T,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;i=Dl(this,o,e,n,l,u,f,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Wx(r,e,t,n,i,s,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Gn,a),c===null)return null;Ll.copy(a),Ll.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Ll);return l<t.near||l>t.far?null:{distance:l,point:Ll.clone(),object:r}}function Dl(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,Cl),r.getVertexPosition(c,Rl),r.getVertexPosition(l,Il);let u=Wx(r,e,t,n,Cl,Rl,Il,sm);if(u){let f=new D;In.getBarycoord(sm,Cl,Rl,Il,f),i&&(u.uv=In.getInterpolatedAttribute(i,a,c,l,f,new _e)),s&&(u.uv1=In.getInterpolatedAttribute(s,a,c,l,f,new _e)),o&&(u.normal=In.getInterpolatedAttribute(o,a,c,l,f,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new D,materialIndex:0};In.getNormal(Cl,Rl,Il,h.normal),u.face=h,u.barycoord=f}return u}var rm=new D,om=new mt,am=new mt,Xx=new D,cm=new Ve,Nl=new D,df=new Dt,lm=new Ve,pf=new Vi,sr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),df.copy(this.boundingSphere),df.applyMatrix4(i),e.ray.intersectsSphere(df)!==!1&&(lm.copy(i).invert(),pf.copy(e.ray).applyMatrix4(lm),!(this.boundingBox!==null&&pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;om.fromBufferAttribute(i.attributes.skinIndex,e),am.fromBufferAttribute(i.attributes.skinWeight,e),rm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=am.getComponent(s);if(o!==0){let a=om.getComponent(s);cm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Xx.copy(rm).applyMatrix4(cm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},on=class extends Et{constructor(e=null,t=1,n=1,i,s,o,a,c,l=wt,u=wt,f,h){super(null,o,a,c,l,u,i,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new Ve,qx=new Ve,rr=class r{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:qx;hm.multiplyMatrices(a,t[s]),hm.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new on(t,e,e,cn,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(Ne("Skeleton: No bone found with UUID:",s),o=new Ss),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Hn=class extends Qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new Ve,um=new Ve,Ul=[],fm=new Rt,Yx=new Ve,Qo=new Ze,ea=new Dt,ni=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),fm.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),ea.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xr),um.multiplyMatrices(n,Xr),Qo.matrixWorld=um,Qo.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){let c=Ul[o];c.instanceId=s,c.object=this,t.push(c)}Ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new on(new Float32Array(i*this.count),i,this.count,dc,an));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mf=new D,Zx=new D,Kx=new et,Rn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mf.subVectors(n,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kx.getNormalMatrix(e),i=this.coplanarPoint(mf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Dt,Jx=new _e(.5,.5),Fl=new D,Gi=class{constructor(e=new Rn,t=new Rn,n=new Rn,i=new Rn,s=new Rn,o=new Rn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],_=s[12],v=s[13],y=s[14],A=s[15];if(i[0].setComponents(l-o,d-u,m-p,A-_).normalize(),i[1].setComponents(l+o,d+u,m+p,A+_).normalize(),i[2].setComponents(l+a,d+f,m+x,A+v).normalize(),i[3].setComponents(l-a,d-f,m-x,A-v).normalize(),n)i[4].setComponents(c,h,g,y).normalize(),i[5].setComponents(l-c,d-h,m-g,A-y).normalize();else if(i[4].setComponents(l-c,d-h,m-g,A-y).normalize(),t===bn)i[5].setComponents(l+c,d+h,m+g,A+y).normalize();else if(t===Ms)i[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Jx.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fl.x=i.normal.x>0?e.max.x:e.min.x,Fl.y=i.normal.y>0?e.max.y:e.min.y,Fl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pi=new Ve,mi=new Gi,ba=class r{constructor(){this.coordinateSystem=bn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mi.setFromProjectionMatrix(pi,i.coordinateSystem,i.reversedDepth),mi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mi.setFromProjectionMatrix(pi,i.coordinateSystem,i.reversedDepth),mi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mi.setFromProjectionMatrix(pi,i.coordinateSystem,i.reversedDepth),mi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mi.setFromProjectionMatrix(pi,i.coordinateSystem,i.reversedDepth),mi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mi.setFromProjectionMatrix(pi,i.coordinateSystem,i.reversedDepth),mi.containsPoint(e))return!0}return!1}clone(){return new r}};function gf(r,e){return r-e}function jx(r,e){return r.z-e.z}function $x(r,e){return e.z-r.z}var Rf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},yn=new Ve,Qx=new Se(1,1,1),dm=new Gi,e1=new ba,Ol=new Rt,Gs=new Dt,ta=new D,pm=new D,t1=new D,xf=new Rf,rn=new Ze,Bl=[];function n1(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,r.getComponent(s,o))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Hs(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Sa=class extends Ze{constructor(e,t,n=t*2,i){super(new Ye,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new on(t,e,e,cn,an);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new on(t,e,e,Lo,Nn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new on(t,e,e,cn,an);n.colorSpace=ot.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),f=new Qe(u,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Qe(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,yn),this.getBoundingBoxAt(s,Ol).applyMatrix4(yn),e.union(Ol)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,yn),this.getBoundingSphereAt(s,Gs).applyMatrix4(yn),e.union(Gs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(gf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;yn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Qx.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(gf),c=this._availableGeometryIds.shift(),s[c]=i):(c=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let f=t.getAttribute(u),h=n.getAttribute(u);n1(f,h,c);let d=f.itemSize;for(let p=f.count,x=l;p<x;p++){let g=c+p;for(let m=0;m<d;m++)h.setComponent(g,m,0)}h.needsUpdate=!0,h.addUpdateRange(c*d,l*d)}if(i){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,c+o.getX(h));for(let h=o.count,d=f;h<d;h++)s.setX(u+h,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=l,d=s.index,p=d.array,x=e-f;for(let g=u;g<u+h;g++)p[g]=p[g]+x;d.array.copyWithin(t,u,u+h),d.addUpdateRange(t,h),d.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,h=s.attributes;for(let d in h){let p=h[d],{array:x,itemSize:g}=p;x.copyWithin(e*g,u*g,(u+f)*g),p.addUpdateRange(e*g,f*g),p.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Rt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(ta.fromBufferAttribute(a,u))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Dt;this.getBoundingBoxAt(e,Ol),Ol.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,u=i.start+i.count;l<u;l++){let f=l;o&&(f=o.getX(f)),ta.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(ta))}s.radius=Math.sqrt(c),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(gf);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);Hs(this._multiDrawCounts,i),Hs(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ye,this._initializeGeometry(s));let o=this.geometry;s.index&&Hs(s.index.array,o.index.array);for(let a in s.attributes)Hs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;rn.material=this.material,rn.geometry.index=o.index,rn.geometry.attributes=o.attributes,rn.geometry.boundingBox===null&&(rn.geometry.boundingBox=new Rt),rn.geometry.boundingSphere===null&&(rn.geometry.boundingSphere=new Dt);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=i[l];rn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,rn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,rn.geometry.boundingBox),this.getBoundingSphereAt(l,rn.geometry.boundingSphere),rn.raycast(e,Bl);for(let f=0,h=Bl.length;f<h;f++){let d=Bl[f];d.object=this,d.batchId=a,t.push(d)}Bl.length=0}rn.material=null,rn.geometry.index=null,rn.geometry.attributes={},rn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=1;s.wireframe&&(c=2,a=i.attributes.position.count>65535?4:2);let l=this._instanceInfo,u=this._multiDrawStarts,f=this._multiDrawCounts,h=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,x=p.image.data,g=n.isArrayCamera?e1:dm;d&&!n.isArrayCamera&&(yn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),dm.setFromProjectionMatrix(yn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){yn.copy(this.matrixWorld).invert(),ta.setFromMatrixPosition(n.matrixWorld).applyMatrix4(yn),pm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(yn);for(let y=0,A=l.length;y<A;y++)if(l[y].visible&&l[y].active){let S=l[y].geometryIndex;this.getMatrixAt(y,yn),this.getBoundingSphereAt(S,Gs).applyMatrix4(yn);let T=!1;if(d&&(T=!g.intersectsSphere(Gs,n)),!T){let M=h[S],b=t1.subVectors(Gs.center,ta).dot(pm);xf.push(M.start,M.count,b,y)}}let _=xf.list,v=this.customSort;v===null?_.sort(s.transparent?$x:jx):v.call(this,_,n);for(let y=0,A=_.length;y<A;y++){let S=_[y];u[m]=S.start*a*c,f[m]=S.count*c,x[m]=S.index,m++}xf.reset()}else for(let _=0,v=l.length;_<v;_++)if(l[_].visible&&l[_].active){let y=l[_].geometryIndex,A=!1;if(d&&(this.getMatrixAt(_,yn),this.getBoundingSphereAt(y,Gs).applyMatrix4(yn),A=!g.intersectsSphere(Gs,n)),!A){let S=h[y];u[m]=S.start*a*c,f[m]=S.count*c,x[m]=_,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},kt=class extends It{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gh=new D,xh=new D,mm=new Ve,na=new Vi,zl=new Dt,_f=new D,gm=new D,Dn=class extends at{constructor(e=new Ye,t=new kt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gh.fromBufferAttribute(t,i-1),xh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gh.distanceTo(xh);e.setAttribute("lineDistance",new Le(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(i),zl.radius+=s,e.ray.intersectsSphere(zl)===!1)return;mm.copy(i).invert(),na.copy(e.ray).applyMatrix4(mm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=u.getX(x),_=u.getX(x+1),v=kl(this,e,na,c,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=kl(this,e,na,c,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=kl(this,e,na,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=kl(this,e,na,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function kl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(gh.fromBufferAttribute(a,i),xh.fromBufferAttribute(a,s),t.distanceSqToSegment(gh,xh,_f,gm)>n)return;_f.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(_f);if(!(l<e.near||l>e.far))return{distance:l,point:gm.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var xm=new D,_m=new D,pn=class extends Dn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)xm.fromBufferAttribute(t,i),_m.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xm.distanceTo(_m);e.setAttribute("lineDistance",new Le(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},or=class extends Dn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ts=class extends It{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new Ve,If=new Vi,Vl=new Dt,Gl=new D,ii=class extends at{constructor(e=new Ye,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=s,e.ray.intersectsSphere(Vl)===!1)return;vm.copy(i).invert(),If.copy(e.ray).applyMatrix4(vm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let g=l.getX(p);Gl.fromBufferAttribute(f,g),ym(Gl,g,c,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Gl.fromBufferAttribute(f,p),ym(Gl,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ym(r,e,t,n,i,s,o){let a=If.distanceSqToPoint(r);if(a<t){let c=new D;If.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ta=class extends Et{constructor(e,t,n,i,s=dt,o=dt,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},_h=class extends Ta{constructor(e,t,n,i,s,o,a,c){super({},e,t,n,i,s,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},vh=class extends Et{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=wt,this.minFilter=wt,this.generateMipmaps=!1,this.needsUpdate=!0}},ar=class extends Et{constructor(e,t,n,i,s,o,a,c,l,u,f,h){super(null,o,a,c,l,u,i,s,f,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},yh=class extends ar{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=$t,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mh=class extends ar{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ws=class extends Et{constructor(e=[],t=hi,n,i,s,o,a,c,l,u){super(e,t,n,i,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends Et{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends Et{constructor(e,t,n=Nn,i,s,o,a=wt,c=wt,l,u=ei,f=1){if(u!==ei&&u!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wa=class extends Hi{constructor(e,t=Nn,n=hi,i,s,o=wt,a=wt,c,l=ei){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class r extends Ye{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(f,2));function p(x,g,m,_,v,y,A,S,T,M,b){let E=y/T,C=A/M,U=y/2,O=A/2,V=S/2,z=T+1,k=M+1,H=0,Me=0,ge=new D;for(let Te=0;Te<k;Te++){let Ie=Te*C-O;for(let Ce=0;Ce<z;Ce++){let Be=Ce*E-U;ge[x]=Be*_,ge[g]=Ie*v,ge[m]=V,l.push(ge.x,ge.y,ge.z),ge[x]=0,ge[g]=0,ge[m]=S>0?1:-1,u.push(ge.x,ge.y,ge.z),f.push(Ce/T),f.push(1-Te/M),H+=1}}for(let Te=0;Te<M;Te++)for(let Ie=0;Ie<T;Ie++){let Ce=h+Ie+z*Te,Be=h+Ie+z*(Te+1),Z=h+(Ie+1)+z*(Te+1),we=h+(Ie+1)+z*Te;c.push(Ce,Be,we),c.push(Be,Z,we),Me+=6}a.addGroup(d,Me,b),d+=Me,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Aa=class r extends Ye{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+s,x=i+1,g=new D,m=new D;for(let _=0;_<=p;_++){let v=0,y=0,A=0,S=0;if(_<=n){let b=_/n,E=b*Math.PI/2;y=-u-e*Math.cos(E),A=e*Math.sin(E),S=-e*Math.cos(E),v=b*f}else if(_<=n+s){let b=(_-n)/s;y=-u+b*t,A=e,S=0,v=f+b*h}else{let b=(_-n-s)/n,E=b*Math.PI/2;y=u+e*Math.sin(E),A=e*Math.cos(E),S=e*Math.sin(E),v=f+h+b*f}let T=Math.max(0,Math.min(1,v/d)),M=0;_===0?M=.5/i:_===p&&(M=-.5/i);for(let b=0;b<=i;b++){let E=b/i,C=E*Math.PI*2,U=Math.sin(C),O=Math.cos(C);m.x=-A*O,m.y=y,m.z=A*U,a.push(m.x,m.y,m.z),g.set(-A*O,S,A*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(E+M,T)}if(_>0){let b=(_-1)*x;for(let E=0;E<i;E++){let C=b+E,U=b+E+1,O=_*x+E,V=_*x+E+1;o.push(C,U,O),o.push(U,V,O)}}}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wi=class r extends Ye{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new D,u=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class r extends Ye{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function _(){let y=new D,A=new D,S=0,T=(t-e)/n;for(let M=0;M<=s;M++){let b=[],E=M/s,C=E*(t-e)+e;for(let U=0;U<=i;U++){let O=U/i,V=O*c+a,z=Math.sin(V),k=Math.cos(V);A.x=C*z,A.y=-E*n+g,A.z=C*k,f.push(A.x,A.y,A.z),y.set(z,T,k).normalize(),h.push(y.x,y.y,y.z),d.push(O,1-E),b.push(p++)}x.push(b)}for(let M=0;M<i;M++)for(let b=0;b<s;b++){let E=x[b][M],C=x[b+1][M],U=x[b+1][M+1],O=x[b][M+1];(e>0||b!==0)&&(u.push(E,C,O),S+=3),(t>0||b!==s-1)&&(u.push(C,U,O),S+=3)}l.addGroup(m,S,0),m+=S}function v(y){let A=p,S=new _e,T=new D,M=0,b=y===!0?e:t,E=y===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*E,0),h.push(0,E,0),d.push(.5,.5),p++;let C=p;for(let U=0;U<=i;U++){let V=U/i*c+a,z=Math.cos(V),k=Math.sin(V);T.x=b*k,T.y=g*E,T.z=b*z,f.push(T.x,T.y,T.z),h.push(0,E,0),S.x=z*.5+.5,S.y=k*.5*E+.5,d.push(S.x,S.y),p++}for(let U=0;U<i;U++){let O=A+U,V=C+U;y===!0?u.push(V,V+1,O):u.push(V+1,V,O),M+=3}l.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class r extends _t{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class r extends Ye{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new D,y=new D,A=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],y),d(t[S+2],A),c(v,y,A,_)}function c(_,v,y,A){let S=A+1,T=[];for(let M=0;M<=S;M++){T[M]=[];let b=_.clone().lerp(y,M/S),E=v.clone().lerp(y,M/S),C=S-M;for(let U=0;U<=C;U++)U===0&&M===S?T[M][U]=b:T[M][U]=b.clone().lerp(E,U/C)}for(let M=0;M<S;M++)for(let b=0;b<2*(S-M)-1;b++){let E=Math.floor(b/2);b%2===0?(h(T[M][E+1]),h(T[M+1][E]),h(T[M][E])):(h(T[M][E+1]),h(T[M+1][E+1]),h(T[M+1][E]))}}function l(_){let v=new D;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(_),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function u(){let _=new D;for(let v=0;v<s.length;v+=3){_.x=s[v+0],_.y=s[v+1],_.z=s[v+2];let y=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(y,1-A)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],A=o[_+4],S=Math.max(v,y,A),T=Math.min(v,y,A);S>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let _=new D,v=new D,y=new D,A=new D,S=new _e,T=new _e,M=new _e;for(let b=0,E=0;b<s.length;b+=9,E+=6){_.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),A.copy(_).add(v).add(y).divideScalar(3);let C=g(A);x(S,E+0,_,C),x(T,E+2,v,C),x(M,E+4,y,C)}}function x(_,v,y,A){A<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},qi=class r extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Hl=new D,Wl=new D,vf=new D,Xl=new In,Ea=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(js*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),h={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:g,c:m}=Xl;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Xl.getNormal(vf),f[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=f[_],A=f[v],S=Xl[u[_]],T=Xl[u[v]],M=`${y}_${A}`,b=`${A}_${y}`;b in h&&h[b]?(vf.dot(h[b].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),h[b]=null):M in h||(h[M]={index0:l[_],index1:l[v],normal:vf.clone()})}}for(let p in h)if(h[p]){let{index0:x,index1:g}=h[p];Hl.fromBufferAttribute(a,x),Wl.fromBufferAttribute(a,g),d.push(Hl.x,Hl.y,Hl.z),d.push(Wl.x,Wl.y,Wl.z)}this.setAttribute("position",new Le(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new _e:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],o=[],a=new D,c=new Ve;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos($e(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos($e(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends Sn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends cr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var ql=new D,yf=new bd,Mf=new bd,bf=new bd,yi=class extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%s]:(ql.subVectors(i[0],i[1]).add(i[0]),l=ql);let f=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(ql.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ql),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),yf.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,x,g),Mf.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,x,g),bf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Mf.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),bf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(yf.calc(c),Mf.calc(c),bf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mm(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function i1(r,e){let t=1-r;return t*t*e}function s1(r,e){return 2*(1-r)*r*e}function r1(r,e){return r*r*e}function aa(r,e,t,n){return i1(r,e)+s1(r,t)+r1(r,n)}function o1(r,e){let t=1-r;return t*t*t*e}function a1(r,e){let t=1-r;return 3*t*t*r*e}function c1(r,e){return 3*(1-r)*r*r*e}function l1(r,e){return r*r*r*e}function ca(r,e,t,n,i){return o1(r,e)+a1(r,t)+c1(r,n)+l1(r,i)}var ho=class extends Sn{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,i.x,s.x,o.x,a.x),ca(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Sn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,i.x,s.x,o.x,a.x),ca(e,i.y,s.y,o.y,a.y),ca(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Sn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Sn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Sn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(aa(e,i.x,s.x,o.x),aa(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Sn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(aa(e,i.x,s.x,o.x),aa(e,i.y,s.y,o.y),aa(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Mm(a,c.x,l.x,u.x,f.x),Mm(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:yi,CubicBezierCurve:ho,CubicBezierCurve3:Ra,EllipseCurve:cr,LineCurve:uo,LineCurve3:Ia,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),Pa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new bh[i.type]().fromJSON(i))}return this}},Yi=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new fo(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new ho(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){let l=new cr(e,t,n,i,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends Yi{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yi().fromJSON(i))}return this}};function h1(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=H0(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=m1(r,e,s,t)),r.length>80*t){a=r[0],c=r[1];let u=a,f=c;for(let h=t;h<i;h+=t){let d=r[h],p=r[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return La(s,o,t,a,c,l,0),o}function H0(r,e,t,n,i){let s;if(i===A1(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=bm(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=bm(o/n|0,r[o],r[o+1],s);return s&&go(s,s.next)&&(Na(s),s=s.next),s}function lr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(go(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function La(r,e,t,n,i,s,o){if(!r)return;!o&&s&&y1(r,n,i,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?f1(r,n,i,s):u1(r)){e.push(c.i,r.i,l.i),Na(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=d1(lr(r),e),La(r,e,t,n,i,s,2)):o===2&&p1(r,e,t,n,i,s):La(lr(r),e,t,n,i,s,1);break}}}function u1(r){let e=r.prev,t=r,n=r.next;if(Ct(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,s,o),f=Math.min(a,c,l),h=Math.max(i,s,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&sa(i,a,s,c,o,l,p.x,p.y)&&Ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function f1(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Ct(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,u=i.y,f=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),x=Math.max(a,c,l),g=Math.max(u,f,h),m=Pf(d,p,e,t,n),_=Pf(x,g,e,t,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&sa(a,u,c,f,l,h,v.x,v.y)&&Ct(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&sa(a,u,c,f,l,h,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&sa(a,u,c,f,l,h,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&sa(a,u,c,f,l,h,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function d1(r,e){let t=r;do{let n=t.prev,i=t.next.next;!go(n,i)&&X0(n,t,t.next,i)&&Da(n,i)&&Da(i,n)&&(e.push(n.i,t.i,i.i),Na(t),Na(t.next),t=r=i),t=t.next}while(t!==r);return lr(t)}function p1(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S1(o,a)){let c=q0(o,a);o=lr(o,o.next),c=lr(c,c.next),La(o,e,t,n,i,s,0),La(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function m1(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=H0(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(b1(l))}i.sort(g1);for(let s=0;s<i.length;s++)t=x1(i[s],t);return t}function g1(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function x1(r,e){let t=_1(r,e);if(!t)return e;let n=q0(t,r);return lr(n,n.next),lr(t,t.next)}function _1(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(go(r,t))return t;do{if(go(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&W0(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Da(t,r)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&v1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function v1(r,e){return Ct(r.prev,r,e.prev)<0&&Ct(e.next,r,r.next)<0}function y1(r,e,t,n){let i=r;do i.z===0&&(i.z=Pf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,M1(i)}function M1(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Pf(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function b1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function W0(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function sa(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&W0(r,e,t,n,i,s,o,a)}function S1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!T1(r,e)&&(Da(r,e)&&Da(e,r)&&w1(r,e)&&(Ct(r.prev,r,e.prev)||Ct(r,e.prev,e))||go(r,e)&&Ct(r.prev,r,r.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function go(r,e){return r.x===e.x&&r.y===e.y}function X0(r,e,t,n){let i=Zl(Ct(r,e,t)),s=Zl(Ct(r,e,n)),o=Zl(Ct(t,n,r)),a=Zl(Ct(t,n,e));return!!(i!==s&&o!==a||i===0&&Yl(r,t,e)||s===0&&Yl(r,n,e)||o===0&&Yl(t,r,n)||a===0&&Yl(t,e,n))}function Yl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Zl(r){return r>0?1:r<0?-1:0}function T1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&X0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Da(r,e){return Ct(r.prev,r,r.next)<0?Ct(r,e,r.next)>=0&&Ct(r,r.prev,e)>=0:Ct(r,e,r.prev)<0||Ct(r,r.next,e)<0}function w1(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function q0(r,e){let t=Lf(r.i,r.x,r.y),n=Lf(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bm(r,e,t,n){let i=Lf(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Lf(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A1(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Df=class{static triangulate(e,t,n=2){return h1(e,t,n)}},kn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Sm(e),Tm(n,e);let o=e.length;t.forEach(Sm);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Tm(n,t[c]);let a=Df.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Sm(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tm(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Es=class r extends Ye{constructor(e=new Vn([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:E1,v,y=!1,A,S,T,M;if(m){v=m.getSpacedPoints(u),y=!0,h=!1;let le=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,le),S=new D,T=new D,M=new D}h||(g=0,d=0,p=0,x=0);let b=a.extractPoints(l),E=b.shape,C=b.holes;if(!kn.isClockWise(E)){E=E.reverse();for(let le=0,ve=C.length;le<ve;le++){let L=C[le];kn.isClockWise(L)&&(C[le]=L.reverse())}}function O(le){let L=10000000000000001e-36,B=le[0];for(let R=1;R<=le.length;R++){let K=R%le.length,q=le[K],xe=q.x-B.x,oe=q.y-B.y,I=xe*xe+oe*oe,w=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(B.x),Math.abs(B.y)),W=L*w*w;if(I<=W){le.splice(K,1),R--;continue}B=q}}O(E),C.forEach(O);let V=C.length,z=E;for(let le=0;le<V;le++){let ve=C[le];E=E.concat(ve)}function k(le,ve,L){return ve||qe("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ve,L)}let H=E.length;function Me(le,ve,L){let B,R,K,q=le.x-ve.x,xe=le.y-ve.y,oe=L.x-le.x,I=L.y-le.y,w=q*q+xe*xe,W=q*I-xe*oe;if(Math.abs(W)>Number.EPSILON){let se=Math.sqrt(w),ye=Math.sqrt(oe*oe+I*I),fe=ve.x-xe/se,N=ve.y+q/se,G=L.x-I/ye,$=L.y+oe/ye,pe=((G-fe)*I-($-N)*oe)/(q*I-xe*oe);B=fe+q*pe-le.x,R=N+xe*pe-le.y;let X=B*B+R*R;if(X<=2)return new _e(B,R);K=Math.sqrt(X/2)}else{let se=!1;q>Number.EPSILON?oe>Number.EPSILON&&(se=!0):q<-Number.EPSILON?oe<-Number.EPSILON&&(se=!0):Math.sign(xe)===Math.sign(I)&&(se=!0),se?(B=-xe,R=q,K=Math.sqrt(w)):(B=q,R=xe,K=Math.sqrt(w/2))}return new _e(B/K,R/K)}let ge=[];for(let le=0,ve=z.length,L=ve-1,B=le+1;le<ve;le++,L++,B++)L===ve&&(L=0),B===ve&&(B=0),ge[le]=Me(z[le],z[L],z[B]);let Te=[],Ie,Ce=ge.concat();for(let le=0,ve=V;le<ve;le++){let L=C[le];Ie=[];for(let B=0,R=L.length,K=R-1,q=B+1;B<R;B++,K++,q++)K===R&&(K=0),q===R&&(q=0),Ie[B]=Me(L[B],L[K],L[q]);Te.push(Ie),Ce=Ce.concat(Ie)}let Be;if(g===0)Be=kn.triangulateShape(z,C);else{let le=[],ve=[];for(let L=0;L<g;L++){let B=L/g,R=d*Math.cos(B*Math.PI/2),K=p*Math.sin(B*Math.PI/2)+x;for(let q=0,xe=z.length;q<xe;q++){let oe=k(z[q],ge[q],K);Ee(oe.x,oe.y,-R),B===0&&le.push(oe)}for(let q=0,xe=V;q<xe;q++){let oe=C[q];Ie=Te[q];let I=[];for(let w=0,W=oe.length;w<W;w++){let se=k(oe[w],Ie[w],K);Ee(se.x,se.y,-R),B===0&&I.push(se)}B===0&&ve.push(I)}}Be=kn.triangulateShape(le,ve)}let Z=Be.length,we=p+x;for(let le=0;le<H;le++){let ve=h?k(E[le],Ce[le],we):E[le];y?(T.copy(A.normals[0]).multiplyScalar(ve.x),S.copy(A.binormals[0]).multiplyScalar(ve.y),M.copy(v[0]).add(T).add(S),Ee(M.x,M.y,M.z)):Ee(ve.x,ve.y,0)}for(let le=1;le<=u;le++)for(let ve=0;ve<H;ve++){let L=h?k(E[ve],Ce[ve],we):E[ve];y?(T.copy(A.normals[le]).multiplyScalar(L.x),S.copy(A.binormals[le]).multiplyScalar(L.y),M.copy(v[le]).add(T).add(S),Ee(M.x,M.y,M.z)):Ee(L.x,L.y,f/u*le)}for(let le=g-1;le>=0;le--){let ve=le/g,L=d*Math.cos(ve*Math.PI/2),B=p*Math.sin(ve*Math.PI/2)+x;for(let R=0,K=z.length;R<K;R++){let q=k(z[R],ge[R],B);Ee(q.x,q.y,f+L)}for(let R=0,K=C.length;R<K;R++){let q=C[R];Ie=Te[R];for(let xe=0,oe=q.length;xe<oe;xe++){let I=k(q[xe],Ie[xe],B);y?Ee(I.x,I.y+v[u-1].y,v[u-1].x+L):Ee(I.x,I.y,f+L)}}}Y(),Q();function Y(){let le=i.length/3;if(h){let ve=0,L=H*ve;for(let B=0;B<Z;B++){let R=Be[B];Pe(R[2]+L,R[1]+L,R[0]+L)}ve=u+g*2,L=H*ve;for(let B=0;B<Z;B++){let R=Be[B];Pe(R[0]+L,R[1]+L,R[2]+L)}}else{for(let ve=0;ve<Z;ve++){let L=Be[ve];Pe(L[2],L[1],L[0])}for(let ve=0;ve<Z;ve++){let L=Be[ve];Pe(L[0]+H*u,L[1]+H*u,L[2]+H*u)}}n.addGroup(le,i.length/3-le,0)}function Q(){let le=i.length/3,ve=0;ee(z,ve),ve+=z.length;for(let L=0,B=C.length;L<B;L++){let R=C[L];ee(R,ve),ve+=R.length}n.addGroup(le,i.length/3-le,1)}function ee(le,ve){let L=le.length;for(;--L>=0;){let B=L,R=L-1;R<0&&(R=le.length-1);for(let K=0,q=u+g*2;K<q;K++){let xe=H*K,oe=H*(K+1),I=ve+B+xe,w=ve+R+xe,W=ve+R+oe,se=ve+B+oe;De(I,w,W,se)}}}function Ee(le,ve,L){c.push(le),c.push(ve),c.push(L)}function Pe(le,ve,L){We(le),We(ve),We(L);let B=i.length/3,R=_.generateTopUV(n,i,B-3,B-2,B-1);ke(R[0]),ke(R[1]),ke(R[2])}function De(le,ve,L,B){We(le),We(ve),We(B),We(ve),We(L),We(B);let R=i.length/3,K=_.generateSideWallUV(n,i,R-6,R-3,R-2,R-1);ke(K[0]),ke(K[1]),ke(K[3]),ke(K[1]),ke(K[2]),ke(K[3])}function We(le){i.push(c[le*3+0]),i.push(c[le*3+1]),i.push(c[le*3+2])}function ke(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return C1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bh[i.type]().fromJSON(i)),new r(n,e.options)}},E1={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new _e(s,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(h,1-p),new _e(x,1-m)]:[new _e(a,1-c),new _e(u,1-f),new _e(d,1-p),new _e(g,1-m)]}};function C1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zi=class r extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},hr=class r extends Ye{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$e(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,f=new D,h=new _e,d=new D,p=new D,x=new D,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){let v=n+_*u*i,y=Math.sin(v),A=Math.cos(v);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*A,o.push(f.x,f.y,f.z),h.x=_/t,h.y=S/(e.length-1),a.push(h.x,h.y);let T=c[3*S+0]*y,M=c[3*S+1],b=c[3*S+0]*A;l.push(T,M,b)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let y=v+_*e.length,A=y,S=y+e.length,T=y+e.length+1,M=y+1;s.push(A,S,M),s.push(T,M,S)}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Cs=class r extends Xi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},mn=class r extends Ye{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*h-o;for(let v=0;v<l;v++){let y=v*f-s;p.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let v=_+l*m,y=_+l*(m+1),A=_+1+l*(m+1),S=_+1+l*m;d.push(v,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ki=class r extends Ye{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],f=e,h=(t-e)/i,d=new D,p=new _e;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,y=_+n+1,A=_+n+2,S=_+1;a.push(v,y,S),a.push(y,A,S)}}this.setIndex(a),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ua=class r extends Ye{constructor(e=new Vn([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Le(i,3)),this.setAttribute("normal",new Le(s,3)),this.setAttribute("uv",new Le(o,2));function l(u){let f=i.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];kn.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=kn.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];i.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],v=_[0]+f,y=_[1]+f,A=_[2]+f;n.push(v,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return R1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function R1(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Ot=class r extends Ye{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new D,h=new D,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;f.x=-e*Math.cos(i+S*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+S*s)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(S+y,1-v),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=u[m][_+1],y=u[m][_],A=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&d.push(v,y,S),(m!==n-1||c<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fa=class r extends Xi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Kt=class r extends Ye{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],f=[],h=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let _=m/i*s;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,v=(i+1)*(x-1)+g,y=(i+1)*x+g;c.push(m,_,y),c.push(_,v,y)}this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Oa=class r extends Ye{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],u=[],f=new D,h=new D,d=new D,p=new D,x=new D,g=new D,m=new D;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;_(y,s,o,e,d),_(y+.01,s,o,e,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let A=0;A<=i;++A){let S=A/i*Math.PI*2,T=-t*Math.cos(S),M=t*Math.sin(S);f.x=d.x+(T*m.x+M*x.x),f.y=d.y+(T*m.y+M*x.y),f.z=d.z+(T*m.z+M*x.z),c.push(f.x,f.y,f.z),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),u.push(v/n),u.push(A/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let A=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),T=(i+1)*v+y,M=(i+1)*(v-1)+y;a.push(A,S,M),a.push(S,T,M)}this.setIndex(a),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(u,2));function _(v,y,A,S,T){let M=Math.cos(v),b=Math.sin(v),E=A/y*v,C=Math.cos(E);T.x=S*(2+C)*.5*M,T.y=S*(2+C)*b*.5,T.z=S*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Mi=class r extends Ye{constructor(e=new po(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new _e,u=new D,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function x(){for(let v=0;v<t;v++)g(v);g(s===!1?t:0),_(),m()}function g(v){u=e.getPointAt(v/t,u);let y=o.normals[v],A=o.binormals[v];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,M=Math.sin(T),b=-Math.cos(T);c.x=b*y.x+M*A.x,c.y=b*y.y+M*A.y,c.z=b*y.z+M*A.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){let A=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),T=(i+1)*v+y,M=(i+1)*(v-1)+y;p.push(A,S,M),p.push(S,T,M)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)l.x=v/t,l.y=y/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ba=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,s=new D;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let f=c[l],h=f.start,d=f.count;for(let p=h,x=h+d;p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),_=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),s.fromBufferAttribute(o,_),wm(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,f=3*a+(l+1)%3;i.fromBufferAttribute(o,u),s.fromBufferAttribute(o,f),wm(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wm(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Am=Object.freeze({__proto__:null,BoxGeometry:bt,CapsuleGeometry:Aa,CircleGeometry:Wi,ConeGeometry:vi,CylinderGeometry:_t,DodecahedronGeometry:qi,EdgesGeometry:Ea,ExtrudeGeometry:Es,IcosahedronGeometry:Zi,LatheGeometry:hr,OctahedronGeometry:Cs,PlaneGeometry:mn,PolyhedronGeometry:Xi,RingGeometry:Ki,ShapeGeometry:Ua,SphereGeometry:Ot,TetrahedronGeometry:Fa,TorusGeometry:Kt,TorusKnotGeometry:Oa,TubeGeometry:Mi,WireframeGeometry:Ba}),za=class extends It{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Mr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(r){let e={};for(let t=0;t<r.length;t++){let n=Mr(r[t]);for(let i in n)e[i]=n[i]}return e}function I1(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Sd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var jc={clone:Mr,merge:un},P1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends It{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=I1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends It{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ka=class extends It{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Va=class extends It{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ga=class extends It{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ji=class extends It{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends It{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends It{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ha=class extends It{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Se(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends kt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Js(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Y0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Td(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}function D1(r,e,t,n,i=30){let s=r.clone();s.name=e;let o=[];for(let c=0;c<s.tracks.length;++c){let l=s.tracks[c],u=l.getValueSize(),f=[],h=[];for(let d=0;d<l.times.length;++d){let p=l.times[d]*i;if(!(p<t||p>=n)){f.push(l.times[d]);for(let x=0;x<u;++x)h.push(l.values[d*u+x])}}f.length!==0&&(l.times=Js(f,l.times.constructor),l.values=Js(h,l.values.constructor),o.push(l))}s.tracks=o;let a=1/0;for(let c=0;c<s.tracks.length;++c)a>s.tracks[c].times[0]&&(a=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*a);return s.resetDuration(),s}function N1(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=r.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===c});if(l===void 0)continue;let u=0,f=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let h=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let p=a.times.length-1,x;if(s<=a.times[0]){let m=u,_=f-u;x=a.values.slice(m,_)}else if(s>=a.times[p]){let m=p*f+u,_=m+f-u;x=a.values.slice(m,_)}else{let m=a.createInterpolant(),_=u,v=f-u;m.evaluate(s),x=m.resultBuffer.slice(_,v)}c==="quaternion"&&new xt().fromArray(x).normalize().conjugate().toArray(x);let g=l.times.length;for(let m=0;m<g;++m){let _=m*d+h;if(c==="quaternion")xt.multiplyQuaternionsFlat(l.values,_,x,0,l.values,_);else{let v=d-h*2;for(let y=0;y<v;++y)l.values[_+y]-=x[y]}}}return r.blendMode=Au,r}var Sh=class{static convertArray(e,t){return Js(e,t)}static isTypedArray(e){return U0(e)}static getKeyframeOrder(e){return Y0(e)}static sortedArray(e,t,n){return Nf(e,t,n)}static flattenJSON(e,t,n,i){Td(e,t,n,i)}static subclip(e,t,n,i,s=30){return D1(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return N1(e,t,n,i)}},si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:s=e,a=2*t-n;break;case Qr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:o=e,c=2*n-t;break;case Qr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let A=0;A!==a;++A)s[A]=m*o[u+A]+_*o[l+A]+v*o[c+A]+y*o[f+A];return s}},yo=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*f+o[c+h]*u;return s}},qa=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ya=class extends si{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.settings||this.DefaultSettings_,f=u.inTangents,h=u.outTangents;if(!f||!h){let x=(n-t)/(i-t),g=1-x;for(let m=0;m!==a;++m)s[m]=o[l+m]*g+o[c+m]*x;return s}let d=a*2,p=e-1;for(let x=0;x!==a;++x){let g=o[l+x],m=o[c+x],_=p*d+x*2,v=h[_],y=h[_+1],A=e*d+x*2,S=f[A],T=f[A+1],M=(n-t)/(i-t),b,E,C,U,O;for(let V=0;V<8;V++){b=M*M,E=b*M,C=1-M,U=C*C,O=U*C;let k=O*t+3*U*M*v+3*C*b*S+E*i-n;if(Math.abs(k)<1e-10)break;let H=3*U*(v-t)+6*C*M*(S-v)+3*b*(i-S);if(Math.abs(H)<1e-10)break;M=M-k/H,M=Math.max(0,Math.min(1,M))}s[x]=O*g+3*U*M*y+3*C*b*T+E*m}return s}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break;case rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&U0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ys;var bi=class extends gn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=vs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};Mo.prototype.ValueTypeName="color";var ri=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};ri.prototype.ValueTypeName="number";var Za=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)xt.slerpFlat(s,0,o,l-a,o,l,c);return s}},oi=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends gn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=vs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};ai.prototype.ValueTypeName="vector";var Ti=class{constructor(e="",t=-1,n=[],i=Zc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(F1(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(gn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=Y0(c);c=Nf(c,1,u),l=Nf(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Ne("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return qe("AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,p,x){if(d.length!==0){let g=[],m=[];Td(d,g,m,p),g.length!==0&&x.push(new f(h,g,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let x=0;x<h[p].morphTargets.length;x++)d[h[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==h[p].morphTargets.length;++_){let v=h[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}i.push(new ri(".morphTargetInfluence["+x+"]",g,m))}c=d.length*o}else{let d=".bones["+t[f].name+"]";n(ai,d+".position",h,"pos",i),n(oi,d+".quaternion",h,"rot",i),n(ai,d+".scale",h,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function U1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Mo;case"quaternion":return oi;case"bool":case"boolean":return bi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function F1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U1(r.type);if(r.times===void 0){let t=[],n=[];Td(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Qn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Em(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Em(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Em(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new bo,Vt=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},Uf=class extends Error{constructor(e,t){super(e),this.response=t}},xn=class extends Vt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Qn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:i});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){f.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,T=u.length;S<T;S++){let M=u[S];M.onProgress&&M.onProgress(A)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Uf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Qn.add(`file:${e}`,l);let u=Fi[e];delete Fi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Th=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new xn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):qe(c),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Ti.parse(e[n]);t.push(i)}return t}},wh=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=[],a=new ar,c=new xn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(s.withCredentials);let l=0;function u(f){c.load(e[f],function(h){let d=s.parse(h,!0);o[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=dt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let f=0,h=e.length;f<h;++f)u(f);else c.load(e,function(f){let h=s.parse(f,!0);if(h.isCubemap){let d=h.mipmaps.length/h.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<h.mipmapCount;x++)o[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+x]),o[p].format=h.format,o[p].width=h.width,o[p].height=h.height}a.image=o}else a.image.width=h.width,a.image.height=h.height,a.mipmaps=h.mipmaps;h.mipmapCount===1&&(a.minFilter=dt),a.format=h.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},qr=new WeakMap,Rs=class extends Vt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=qr.get(o);f===void 0&&(f=[],qr.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=no("img");function c(){u(),t&&t(this);let f=qr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}qr.delete(this),s.manager.itemEnd(e)}function l(f){u(),i&&i(f),Qn.remove(`image:${e}`);let h=qr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}qr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},Ah=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=new ws;s.colorSpace=Tt;let o=new Rs(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(u){s.images[l]=u,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return s}},Eh=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new on,a=new xn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(i!==void 0)i(u);else{u(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:$t,o.wrapT=l.wrapT!==void 0?l.wrapT:$t,o.magFilter=l.magFilter!==void 0?l.magFilter:dt,o.minFilter=l.minFilter!==void 0?l.minFilter:dt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=hn),l.mipmapCount===1&&(o.minFilter=dt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},Is=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=new Et,o=new Rs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ci=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ka=class extends ci{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sf=new Ve,Cm=new D,Rm=new D,Ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cm),Rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rm),t.updateMatrixWorld(),Sf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ms||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=new D,Jl=new xt,gi=new D,ur=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Jl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Kl,Jl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new D,Im=new _e,Pm=new _e,At=class extends ur{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Pm),t.subVectors(Pm,Im)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ff=class extends Ja{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fr=class extends ci{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Of=class extends Ja{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends ci{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends ur{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bf=class extends Ja{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ci{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ja=class extends ci{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},$a=class extends ci{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},So=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Qa=class extends ci{constructor(e=new So,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ec=class r extends Vt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,o=new xn(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):qe(c),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&Ne("MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(i.allowOverride=e.allowOverride),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(i.uniforms[s]={},o.type){case"t":i.uniforms[s].value=n(o.value);break;case"c":i.uniforms[s].value=new Se().setHex(o.value);break;case"v2":i.uniforms[s].value=new _e().fromArray(o.value);break;case"v3":i.uniforms[s].value=new D().fromArray(o.value);break;case"v4":i.uniforms[s].value=new mt().fromArray(o.value);break;case"m3":i.uniforms[s].value=new et().fromArray(o.value);break;case"m4":i.uniforms[s].value=new Ve().fromArray(o.value);break;default:i.uniforms[s].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new _e().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:za,SpriteMaterial:co,RawShaderMaterial:xo,ShaderMaterial:St,PointsMaterial:Ts,MeshPhysicalMaterial:ln,MeshStandardMaterial:gt,MeshPhongMaterial:ka,MeshToonMaterial:Va,MeshNormalMaterial:Ga,MeshLambertMaterial:Ji,MeshDepthMaterial:_o,MeshDistanceMaterial:vo,MeshBasicMaterial:lt,MeshMatcapMaterial:Ha,LineDashedMaterial:Wa,LineBasicMaterial:kt,Material:It};return new t[e]}},Wn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tc=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},nc=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new xn(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(c){i?i(c):qe(c),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let g=d.interleavedBuffers[p],m=s(d,g.buffer),_=jr(g.type,m),v=new _i(_,g.stride);return v.uuid=g.uuid,t[p]=v,v}function s(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=e.isInstancedBufferGeometry?new tc:new Ye,a=e.data.index;if(a!==void 0){let d=jr(a.type,a.array);o.setIndex(new Qe(d,1))}let c=e.data.attributes;for(let d in c){let p=c[d],x;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);x=new ti(g,p.itemSize,p.offset,p.normalized)}else{let g=jr(p.type,p.array),m=p.isInstancedBufferAttribute?Hn:Qe;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}let l=e.data.morphAttributes;if(l)for(let d in l){let p=l[d],x=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],v;if(_.isInterleavedBufferAttribute){let y=i(e.data,_.data);v=new ti(y,_.itemSize,_.offset,_.normalized)}else{let y=jr(_.type,_.array);v=new Qe(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d];o.addGroup(x.start,x.count,x.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(o.boundingSphere=new Dt().fromJSON(h)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Ch=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=this.path===""?Wn.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new xn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(f){i!==void 0&&i(f),f("ObjectLoader: Can't parse "+e+".",f.message);return}let u=l.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),qe("ObjectLoader: Can't load "+e);return}s.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Wn.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new xn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let o=await s.loadAsync(e,t),a;try{a=JSON.parse(o)}catch(l){throw new Error("ObjectLoader: Can't parse "+e+". "+l.message)}let c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,c,a,n),u=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,u),this.bindLightTargets(l),t!==void 0){let f=!1;for(let h in o)if(o[h].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,s),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Vn().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=new rr().fromJSON(e[s],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new nc;for(let s=0,o=e.length;s<o;s++){let a,c=e[s];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Am?a=Am[c.type].fromJSON(c,t):Ne(`ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new ec;s.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=s.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=Ti.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function o(c){return n.manager.itemStart(c),s.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(u)}else return c.data?{data:jr(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new bo(t);s=new Rs(c),s.setCrossOrigin(this.crossOrigin);for(let l=0,u=e.length;l<u;l++){let f=e[l],h=f.url;if(Array.isArray(h)){let d=[];for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new on(m.data,m.width,m.height)))}i[f.uuid]=new $n(d)}else{let d=a(f.url);i[f.uuid]=new $n(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:jr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Rs(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f],p=await s(d);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new on(p.data,p.width,p.height)))}n[c.uuid]=new $n(u)}else{let u=await s(c.url);n[c.uuid]=new $n(u)}}}return n}parseTextures(e,t){function n(s,o){return typeof s=="number"?s:(Ne("ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}let i={};if(e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=e[s];a.image===void 0&&Ne('ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&Ne("ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,u;Array.isArray(l)?(u=new ws,l.length===6&&(u.needsUpdate=!0)):(l&&l.data?u=new on:u=new Et,l&&(u.needsUpdate=!0)),u.source=c,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,O1)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],Lm),u.wrapT=n(a.wrap[1],Lm)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Dm)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Dm)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(e,t,n,i,s){let o;function a(h){return t[h]===void 0&&Ne("ObjectLoader: Undefined geometry",h),t[h]}function c(h){if(h!==void 0){if(Array.isArray(h)){let d=[];for(let p=0,x=h.length;p<x;p++){let g=h[p];n[g]===void 0&&Ne("ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[h]===void 0&&Ne("ObjectLoader: Undefined material",h),n[h]}}function l(h){return i[h]===void 0&&Ne("ObjectLoader: Undefined texture",h),i[h]}let u,f;switch(e.type){case"Scene":o=new ir,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Se(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new va(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new _a(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new At(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new wi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new ja(e.color,e.intensity);break;case"DirectionalLight":o=new dr(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new ji(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new $a(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new fr(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ka(e.color,e.groundColor,e.intensity);break;case"LightProbe":let h=new So().fromArray(e.sh);o=new Qa(h,e.intensity);break;case"SkinnedMesh":u=a(e.geometry),f=c(e.material),o=new sr(u,f),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),f=c(e.material),o=new Ze(u,f);break;case"InstancedMesh":u=a(e.geometry),f=c(e.material);let d=e.count,p=e.instanceMatrix,x=e.instanceColor;o=new ni(u,f,d),o.instanceMatrix=new Hn(new Float32Array(p.array),16),x!==void 0&&(o.instanceColor=new Hn(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":u=a(e.geometry),f=c(e.material),o=new Sa(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),o.geometry=u,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new Rt().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new Dt().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Dt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Rt().fromJSON(e.boundingBox));break;case"LOD":o=new Ma;break;case"Line":o=new Dn(a(e.geometry),c(e.material));break;case"LineLoop":o=new or(a(e.geometry),c(e.material));break;case"LineSegments":o=new pn(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new ii(a(e.geometry),c(e.material));break;case"Sprite":o=new ya(c(e.material));break;case"Group":o=new ft;break;case"Bone":o=new Ss;break;default:o=new at}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.pivot!==void 0&&(o.pivot=new D().fromArray(e.pivot)),e.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.static!==void 0&&(o.static=e.static),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let d=0;d<h.length;d++)o.add(this.parseObject(h[d],t,n,i,s))}if(e.animations!==void 0){let h=e.animations;for(let d=0;d<h.length;d++){let p=h[d];o.animations.push(s[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let h=e.levels;for(let d=0;d<h.length;d++){let p=h[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Ne("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new at}})}},O1={UVMapping:lc,CubeReflectionMapping:hi,CubeRefractionMapping:Qi,EquirectangularReflectionMapping:Ro,EquirectangularRefractionMapping:Io,CubeUVReflectionMapping:xr},Lm={RepeatWrapping:xi,ClampToEdgeWrapping:$t,MirroredRepeatWrapping:_s},Dm={NearestFilter:wt,NearestMipmapNearestFilter:Po,NearestMipmapLinearFilter:es,LinearFilter:dt,LinearMipmapNearestFilter:Ps,LinearMipmapLinearFilter:hn},Tf=new WeakMap,To=class extends Vt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qn.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(Tf.has(o)===!0)i&&i(Tf.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Tf.set(c,l),Qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jl,wo=class{static getContext(){return jl===void 0&&(jl=new(window.AudioContext||window.webkitAudioContext)),jl}static setContext(e){jl=e}},Rh=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new xn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);wo.getContext().decodeAudioData(l,function(f){t(f)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):qe(c),s.manager.itemError(e)}}},Nm=new Ve,Um=new Ve,Ws=new Ve,Ih=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new At,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new At,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Ws.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,o=t.near*Math.tan(js*t.fov*.5)/t.zoom,a,c;Um.elements[12]=-i,Nm.elements[12]=i,a=-o*t.aspect+s,c=o*t.aspect+s,Ws.elements[0]=2*t.near/(c-a),Ws.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(Ws),a=-o*t.aspect-s,c=o*t.aspect-s,Ws.elements[0]=2*t.near/(c-a),Ws.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(Ws)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Um),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Nm)}},Yr=-90,Zr=1,ic=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(Yr,Zr,e,t);i.layers=this.layers,this.add(i);let s=new At(Yr,Zr,e,t);s.layers=this.layers,this.add(s);let o=new At(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new At(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let c=new At(Yr,Zr,e,t);c.layers=this.layers,this.add(c);let l=new At(Yr,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sc=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=B1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function B1(){this._document.hidden===!1&&this.reset()}var Xs=new D,wf=new xt,z1=new D,qs=new D,Ys=new D,Ph=class extends at{constructor(){super(),this.type="AudioListener",this.context=wo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new rc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Xs,wf,z1),qs.set(0,0,-1).applyQuaternion(wf),Ys.set(0,1,0).applyQuaternion(wf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Xs.x,n),t.positionY.linearRampToValueAtTime(Xs.y,n),t.positionZ.linearRampToValueAtTime(Xs.z,n),t.forwardX.linearRampToValueAtTime(qs.x,n),t.forwardY.linearRampToValueAtTime(qs.y,n),t.forwardZ.linearRampToValueAtTime(qs.z,n),t.upX.linearRampToValueAtTime(Ys.x,n),t.upY.linearRampToValueAtTime(Ys.y,n),t.upZ.linearRampToValueAtTime(Ys.z,n)}else t.setPosition(Xs.x,Xs.y,Xs.z),t.setOrientation(qs.x,qs.y,qs.z,Ys.x,Ys.y,Ys.z)}},oc=class extends at{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ne("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ne("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ne("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ne("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ne("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ne("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ne("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ne("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Zs=new D,Fm=new xt,k1=new D,Ks=new D,Lh=class extends oc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Zs,Fm,k1),Ks.set(0,0,1).applyQuaternion(Fm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Zs.x,n),t.positionY.linearRampToValueAtTime(Zs.y,n),t.positionZ.linearRampToValueAtTime(Zs.z,n),t.orientationX.linearRampToValueAtTime(Ks.x,n),t.orientationY.linearRampToValueAtTime(Ks.y,n),t.orientationZ.linearRampToValueAtTime(Ks.z,n)}else t.setPosition(Zs.x,Zs.y,Zs.z),t.setOrientation(Ks.x,Ks.y,Ks.z)}},Dh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},ac=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;xt.multiplyQuaternionsFlat(e,o,e,t,e,n),xt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ad="\\[\\]\\.:\\/",V1=new RegExp("["+Ad+"]","g"),Ed="[^"+Ad+"]",G1="[^"+Ad.replace("\\.","")+"]",H1=/((?:WC+[\/:])*)/.source.replace("WC",Ed),W1=/(WCOD+)?/.source.replace("WCOD",G1),X1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),Y1=new RegExp("^"+H1+W1+X1+q1+"$"),Z1=["material","materials","bones","map"],zf=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(e){let t=Y1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Z1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=zf;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Pn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,c=e.length,l=this.nCachedObjects_;for(let u=0,f=arguments.length;u!==f;++u){let h=arguments[u],d=h.uuid,p=t[d];if(p===void 0){p=c++,t[d]=p,e.push(h);for(let x=0,g=o;x!==g;++x)s[x].push(new ut(h,n[x],i[x]))}else if(p<l){a=e[p];let x=--l,g=e[x];t[g.uuid]=p,e[p]=g,t[d]=x,e[x]=h;for(let m=0,_=o;m!==_;++m){let v=s[m],y=v[x],A=v[p];v[p]=y,A===void 0&&(A=new ut(h,n[m],i[m])),v[x]=A}}else e[p]!==a&&qe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,u=t[l];if(u!==void 0&&u>=s){let f=s++,h=e[f];t[h.uuid]=u,e[u]=h,t[l]=f,e[f]=c;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[f],m=x[u];x[u]=g,x[f]=m}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],u=l.uuid,f=t[u];if(f!==void 0)if(delete t[u],f<s){let h=--s,d=e[h],p=--o,x=e[p];t[d.uuid]=f,e[f]=d,t[x.uuid]=h,e[h]=x,e.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],v=_[h],y=_[p];_[f]=v,_[h]=y,_.pop()}}else{let h=--o,d=e[h];h>0&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[f]=g[h],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,u=this.nCachedObjects_,f=new Array(l);i=s.length,n[e]=i,o.push(e),a.push(t),s.push(f);for(let h=u,d=c.length;h!==d;++h){let p=c[h];f[h]=new ut(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}},cc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:ps,endingEnd:ps};for(let l=0;l!==o;++l){let u=s[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Au:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Zc:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===ud;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===ld){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ms,i.endingEnd=ms):(e?i.endingStart=this.zeroSlopeAtStart?ms:ps:i.endingStart=Qr,t?i.endingEnd=this.zeroSlopeAtEnd?ms:ps:i.endingEnd=Qr)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},K1=new Float32Array(1),Uh=class extends Ln{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let f=0;f!==s;++f){let h=i[f],d=h.name,p=u[d];if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new ac(ut.create(n,d,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yo(new Float32Array(2),new Float32Array(2),1,K1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?Ti.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Zc),c!==void 0){let f=c.actionByRoot[s];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new cc(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ti.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Fh=class extends ro{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new er(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Oh=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},J1=0,Bh=class extends Ln{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.usage=to,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<s.length;o++)this.uniforms.push(s[o].clone())}return this}clone(){return new this.constructor().copy(this)}},zh=class extends _i{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},kh=class{constructor(e,t,n,i,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Om=new Ve,Ao=class{constructor(e,t,n=0,i=1/0){this.ray=new Vi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Om),this}intersectObject(e,t=!0,n=[]){return kf(e,this,n,t),n.sort(Bm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)kf(e[i],this,n,t);return n.sort(Bm),n}};function Bm(r,e){return r.distance-e.distance}function kf(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)kf(s[o],e,t,!0)}}var Vh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Gh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Wh=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},zm=new _e,Xh=class{constructor(e=new _e(1/0,1/0),t=new _e(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},km=new D,$l=new D,Kr=new D,Jr=new D,Af=new D,j1=new D,$1=new D,qh=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){km.subVectors(e,this.start),$l.subVectors(this.end,this.start);let n=$l.dot($l),s=$l.dot(km)/n;return t&&(s=$e(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=j1,n=$1){let i=10000000000000001e-32,s,o,a=this.start,c=e.start,l=this.end,u=e.end;Kr.subVectors(l,a),Jr.subVectors(u,c),Af.subVectors(a,c);let f=Kr.dot(Kr),h=Jr.dot(Jr),d=Jr.dot(Af);if(f<=i&&h<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(f<=i)s=0,o=d/h,o=$e(o,0,1);else{let p=Kr.dot(Af);if(h<=i)o=0,s=$e(-p/f,0,1);else{let x=Kr.dot(Jr),g=f*h-x*x;g!==0?s=$e((x*d-p*h)/g,0,1):s=0,o=(x*s+d)/h,o<0?(o=0,s=$e(-p/f,0,1)):o>1&&(o=1,s=$e((x-p)/f,0,1))}}return t.copy(a).addScaledVector(Kr,s),n.copy(c).addScaledVector(Jr,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Vm=new D,Yh=class extends at{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ye,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,u=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Le(i,3));let s=new kt({fog:!1,toneMapped:!1});this.cone=new pn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Vm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Vm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},fs=new D,Ql=new Ve,Ef=new Ve,Zh=class extends pn{constructor(e){let t=Z0(e),n=new Ye,i=[],s=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new Le(i,3)),n.setAttribute("color",new Le(s,3));let o=new kt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Se(255),c=new Se(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Ef.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(Ql.multiplyMatrices(Ef,a.matrixWorld),fs.setFromMatrixPosition(Ql),i.setXYZ(o,fs.x,fs.y,fs.z),Ql.multiplyMatrices(Ef,a.parent.matrixWorld),fs.setFromMatrixPosition(Ql),i.setXYZ(o+1,fs.x,fs.y,fs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Z0(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...Z0(r.children[t]));return e}var Kh=class extends Ze{constructor(e,t,n){let i=new Ot(t,4,2),s=new lt({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Q1=new D,Gm=new Se,Hm=new Se,Jh=class extends at{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Cs(t);i.rotateY(Math.PI*.5),this.material=new lt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),o=new Float32Array(s.count*3);i.setAttribute("color",new Qe(o,3)),this.add(new Ze(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Gm.copy(this.light.color),Hm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Gm:Hm;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Q1.setFromMatrixPosition(this.light.matrixWorld).negate())}},jh=class extends pn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Se(n),i=new Se(i);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,d=0,p=-a;h<=t;h++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);let x=h===s?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let u=new Ye;u.setAttribute("position",new Le(c,3)),u.setAttribute("color",new Le(l,3));let f=new kt({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},$h=class extends pn{constructor(e=10,t=16,n=8,i=64,s=4473924,o=8947848){s=new Se(s),o=new Se(o);let a=[],c=[];if(t>1)for(let f=0;f<t;f++){let h=f/t*(Math.PI*2),d=Math.sin(h)*e,p=Math.cos(h)*e;a.push(0,0,0),a.push(d,0,p);let x=f&1?s:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let h=f&1?s:o,d=e-e/n*f;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;a.push(g,0,m),c.push(h.r,h.g,h.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,a.push(g,0,m),c.push(h.r,h.g,h.b)}}let l=new Ye;l.setAttribute("position",new Le(a,3)),l.setAttribute("color",new Le(c,3));let u=new kt({vertexColors:!0,toneMapped:!1});super(l,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Wm=new D,eh=new D,Xm=new D,Qh=class extends at{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ye;i.setAttribute("position",new Le([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new kt({fog:!1,toneMapped:!1});this.lightPlane=new Dn(i,s),this.add(this.lightPlane),i=new Ye,i.setAttribute("position",new Le([0,0,0,0,0,1],3)),this.targetLine=new Dn(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Wm.setFromMatrixPosition(this.light.matrixWorld),eh.setFromMatrixPosition(this.light.target.matrixWorld),Xm.subVectors(eh,Wm),this.lightPlane.lookAt(eh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(eh),this.targetLine.scale.z=Xm.length()}},th=new D,Lt=new ur,eu=class extends pn{constructor(e){let t=new Ye,n=new kt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){c(p),c(x)}function c(p){i.push(0,0,0),s.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Le(i,3)),t.setAttribute("color",new Le(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new Se(16755200),u=new Se(16711680),f=new Se(43775),h=new Se(16777215),d=new Se(3355443);this.setColors(l,u,f,h,d)}setColors(e,t,n,i,s){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,o;if(Lt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,o=0;else if(this.camera.coordinateSystem===bn)s=-1,o=1;else if(this.camera.coordinateSystem===Ms)s=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ft("c",t,e,Lt,0,0,s),Ft("t",t,e,Lt,0,0,o),Ft("n1",t,e,Lt,-n,-i,s),Ft("n2",t,e,Lt,n,-i,s),Ft("n3",t,e,Lt,-n,i,s),Ft("n4",t,e,Lt,n,i,s),Ft("f1",t,e,Lt,-n,-i,o),Ft("f2",t,e,Lt,n,-i,o),Ft("f3",t,e,Lt,-n,i,o),Ft("f4",t,e,Lt,n,i,o),Ft("u1",t,e,Lt,n*.7,i*1.1,s),Ft("u2",t,e,Lt,-n*.7,i*1.1,s),Ft("u3",t,e,Lt,0,i*2,s),Ft("cf1",t,e,Lt,-n,0,o),Ft("cf2",t,e,Lt,n,0,o),Ft("cf3",t,e,Lt,0,-i,o),Ft("cf4",t,e,Lt,0,i,o),Ft("cn1",t,e,Lt,-n,0,s),Ft("cn2",t,e,Lt,n,0,s),Ft("cn3",t,e,Lt,0,-i,s),Ft("cn4",t,e,Lt,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ft(r,e,t,n,i,s,o){th.set(i,s,o).unproject(n);let a=e[r];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,u=a.length;l<u;l++)c.setXYZ(a[l],th.x,th.y,th.z)}}var nh=new Rt,tu=class extends pn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new Ye;s.setIndex(new Qe(n,1)),s.setAttribute("position",new Qe(i,3)),super(s,new kt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&nh.setFromObject(this.object),nh.isEmpty())return;let e=nh.min,t=nh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},nu=class extends pn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Ye;s.setIndex(new Qe(n,1)),s.setAttribute("position",new Le(i,3)),super(s,new kt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},iu=class extends Dn{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ye;o.setAttribute("position",new Le(s,3)),o.computeBoundingSphere(),super(o,new kt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Ye;c.setAttribute("position",new Le(a,3)),c.computeBoundingSphere(),this.add(new Ze(c,new lt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},qm=new D,ih,Cf,su=class extends at{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",ih===void 0&&(ih=new Ye,ih.setAttribute("position",new Le([0,0,0,0,1,0],3)),Cf=new vi(.5,1,5,1),Cf.translate(0,-.5,0)),this.position.copy(t),this.line=new Dn(ih,new kt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ze(Cf,new lt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{qm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(qm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},ru=class extends pn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ye;i.setAttribute("position",new Le(t,3)),i.setAttribute("color",new Le(n,3));let s=new kt({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new Se,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},ou=class{constructor(){this.type="ShapePath",this.color=new Se,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Yi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let _=[];for(let v=0,y=m.length;v<y;v++){let A=m[v],S=new Vn;S.curves=A.curves,_.push(S)}return _}function n(m,_){let v=_.length,y=!1;for(let A=v-1,S=0;S<v;A=S++){let T=_[A],M=_[S],b=M.x-T.x,E=M.y-T.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(T=_[S],b=-b,M=_[A],E=-E),m.y<T.y||m.y>M.y)continue;if(m.y===T.y){if(m.x===T.x)return!0}else{let C=E*(m.x-T.x)-b*(m.y-T.y);if(C===0)return!0;if(C<0)continue;y=!y}}else{if(m.y!==T.y)continue;if(M.x<=m.x&&m.x<=T.x||T.x<=m.x&&m.x<=M.x)return!0}}return y}let i=kn.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,c,l=[];if(s.length===1)return a=s[0],c=new Vn,c.curves=a.curves,l.push(c),l;let u=!i(s[0].getPoints());u=e?!u:u;let f=[],h=[],d=[],p=0,x;h[p]=void 0,d[p]=[];for(let m=0,_=s.length;m<_;m++)a=s[m],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!u&&h[p]&&p++,h[p]={s:new Vn,p:x},h[p].s.curves=a.curves,u&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!h[0])return t(s);if(h.length>1){let m=!1,_=0;for(let v=0,y=h.length;v<y;v++)f[v]=[];for(let v=0,y=h.length;v<y;v++){let A=d[v];for(let S=0;S<A.length;S++){let T=A[S],M=!0;for(let b=0;b<h.length;b++)n(T.p,h[b].p)&&(v!==b&&_++,M?(M=!1,f[b].push(T)):m=!0);M&&f[v].push(T)}}_>0&&m===!1&&(d=f)}let g;for(let m=0,_=h.length;m<_;m++){c=h[m].s,l.push(c),g=d[m];for(let v=0,y=g.length;v<y;v++)c.holes.push(g[v].h)}return l}},au=class extends Ln{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ne("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function e_(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function t_(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function n_(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function Iu(r,e,t,n){let i=i_(n);switch(t){case Tu:return r*e;case dc:return r*e/i.components*i.byteLength;case Lo:return r*e/i.components*i.byteLength;case Ls:return r*e*2/i.components*i.byteLength;case pc:return r*e*2/i.components*i.byteLength;case wu:return r*e*3/i.components*i.byteLength;case cn:return r*e*4/i.components*i.byteLength;case mc:return r*e*4/i.components*i.byteLength;case Do:case No:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:case vc:return Math.max(r,16)*Math.max(e,8)/4;case gc:case _c:return Math.max(r,8)*Math.max(e,8)/2;case yc:case Mc:case Sc:case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case bc:case wc:case Ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Gc:case Hc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i_(r){switch(r){case vn:case yu:return{byteLength:1,components:1};case _r:case Mu:case Un:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case Nn:case hc:case an:return{byteLength:4,components:1};case bu:case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var cu=class{static contain(e,t){return e_(e,t)}static cover(e,t){return t_(e,t)}static fill(e){return n_(e)}static getByteLength(e,t,n,i){return Iu(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function xg(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function s_(r){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(r.bindBuffer(l,a),f.length===0)r.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];r.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,__=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,v_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,R_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,I_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,j_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,iv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,My=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ay=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ey=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ry=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ny=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:c_,alphatest_fragment:l_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:f_,batching_pars_vertex:d_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:v_,clipping_planes_fragment:y_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:S_,color_fragment:T_,color_pars_fragment:w_,color_pars_vertex:A_,color_vertex:E_,common:C_,cube_uv_reflection_fragment:R_,defaultnormal_vertex:I_,displacementmap_pars_vertex:P_,displacementmap_vertex:L_,emissivemap_fragment:D_,emissivemap_pars_fragment:N_,colorspace_fragment:U_,colorspace_pars_fragment:F_,envmap_fragment:O_,envmap_common_pars_fragment:B_,envmap_pars_fragment:z_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:j_,envmap_vertex:V_,fog_vertex:G_,fog_pars_vertex:H_,fog_fragment:W_,fog_pars_fragment:X_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:Y_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:K_,lights_pars_begin:J_,lights_toon_fragment:$_,lights_toon_pars_fragment:Q_,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:hv,map_fragment:uv,map_pars_fragment:fv,map_particle_fragment:dv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:xv,morphcolor_vertex:_v,morphnormal_vertex:vv,morphtarget_pars_vertex:yv,morphtarget_vertex:Mv,normal_fragment_begin:bv,normal_fragment_maps:Sv,normal_pars_fragment:Tv,normal_pars_vertex:wv,normal_vertex:Av,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Pv,opaque_fragment:Lv,packing:Dv,premultiplied_alpha_fragment:Nv,project_vertex:Uv,dithering_fragment:Fv,dithering_pars_fragment:Ov,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Hv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:qv,skinnormal_vertex:Yv,specularmap_fragment:Zv,specularmap_pars_fragment:Kv,tonemapping_fragment:Jv,tonemapping_pars_fragment:jv,transmission_fragment:$v,transmission_pars_fragment:Qv,uv_pars_fragment:ey,uv_pars_vertex:ty,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:cy,cube_frag:ly,depth_vert:hy,depth_frag:uy,distance_vert:fy,distance_frag:dy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:xy,meshbasic_vert:_y,meshbasic_frag:vy,meshlambert_vert:yy,meshlambert_frag:My,meshmatcap_vert:by,meshmatcap_frag:Sy,meshnormal_vert:Ty,meshnormal_frag:wy,meshphong_vert:Ay,meshphong_frag:Ey,meshphysical_vert:Cy,meshphysical_frag:Ry,meshtoon_vert:Iy,meshtoon_frag:Py,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:Oy},Ue={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ui={basic:{uniforms:un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:un([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:un([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Se(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:un([Ue.points,Ue.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:un([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:un([Ue.common,Ue.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:un([Ue.sprite,Ue.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:un([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:un([Ue.lights,Ue.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ui.physical={uniforms:un([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Pu={r:0,b:0,g:0},br=new Zt,By=new Ve;function zy(r,e,t,n,i,s){let o=new Se(0),a=i===!0?0:1,c,l,u=null,f=0,h=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=e.get(v,y)}return v}function p(_){let v=!1,y=d(_);y===null?g(o,a):y&&y.isColor&&(g(y,1),v=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(_,v){let y=d(v);y&&(y.isCubeTexture||y.mapping===xr)?(l===void 0&&(l=new Ze(new bt(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Mr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),br.copy(v.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(br)),l.material.toneMapped=ot.getTransfer(y.colorSpace)!==pt,(u!==y||f!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new mn(2,2),new St({name:"BackgroundMaterial",uniforms:Mr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,v){_.getRGB(Pu,Sd(r)),t.buffers.color.setClear(Pu.r,Pu.g,Pu.b,v,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:x,dispose:m}}function ky(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(C,U,O,V,z){let k=!1,H=f(C,V,O,U);s!==H&&(s=H,l(s.object)),k=d(C,V,O,z),k&&p(C,V,O,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(C,U,O,V),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function u(C){return r.deleteVertexArray(C)}function f(C,U,O,V){let z=V.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let H=C.isInstancedMesh===!0?C.id:0,Me=k[H];Me===void 0&&(Me={},k[H]=Me);let ge=Me[O.id];ge===void 0&&(ge={},Me[O.id]=ge);let Te=ge[z];return Te===void 0&&(Te=h(c()),ge[z]=Te),Te}function h(C){let U=[],O=[],V=[];for(let z=0;z<t;z++)U[z]=0,O[z]=0,V[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:V,object:C,attributes:{},index:null}}function d(C,U,O,V){let z=s.attributes,k=U.attributes,H=0,Me=O.getAttributes();for(let ge in Me)if(Me[ge].location>=0){let Ie=z[ge],Ce=k[ge];if(Ce===void 0&&(ge==="instanceMatrix"&&C.instanceMatrix&&(Ce=C.instanceMatrix),ge==="instanceColor"&&C.instanceColor&&(Ce=C.instanceColor)),Ie===void 0||Ie.attribute!==Ce||Ce&&Ie.data!==Ce.data)return!0;H++}return s.attributesNum!==H||s.index!==V}function p(C,U,O,V){let z={},k=U.attributes,H=0,Me=O.getAttributes();for(let ge in Me)if(Me[ge].location>=0){let Ie=k[ge];Ie===void 0&&(ge==="instanceMatrix"&&C.instanceMatrix&&(Ie=C.instanceMatrix),ge==="instanceColor"&&C.instanceColor&&(Ie=C.instanceColor));let Ce={};Ce.attribute=Ie,Ie&&Ie.data&&(Ce.data=Ie.data),z[ge]=Ce,H++}s.attributes=z,s.attributesNum=H,s.index=V}function x(){let C=s.newAttributes;for(let U=0,O=C.length;U<O;U++)C[U]=0}function g(C){m(C,0)}function m(C,U){let O=s.newAttributes,V=s.enabledAttributes,z=s.attributeDivisors;O[C]=1,V[C]===0&&(r.enableVertexAttribArray(C),V[C]=1),z[C]!==U&&(r.vertexAttribDivisor(C,U),z[C]=U)}function _(){let C=s.newAttributes,U=s.enabledAttributes;for(let O=0,V=U.length;O<V;O++)U[O]!==C[O]&&(r.disableVertexAttribArray(O),U[O]=0)}function v(C,U,O,V,z,k,H){H===!0?r.vertexAttribIPointer(C,U,O,z,k):r.vertexAttribPointer(C,U,O,V,z,k)}function y(C,U,O,V){x();let z=V.attributes,k=O.getAttributes(),H=U.defaultAttributeValues;for(let Me in k){let ge=k[Me];if(ge.location>=0){let Te=z[Me];if(Te===void 0&&(Me==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),Me==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor)),Te!==void 0){let Ie=Te.normalized,Ce=Te.itemSize,Be=e.get(Te);if(Be===void 0)continue;let Z=Be.buffer,we=Be.type,Y=Be.bytesPerElement,Q=we===r.INT||we===r.UNSIGNED_INT||Te.gpuType===hc;if(Te.isInterleavedBufferAttribute){let ee=Te.data,Ee=ee.stride,Pe=Te.offset;if(ee.isInstancedInterleavedBuffer){for(let De=0;De<ge.locationSize;De++)m(ge.location+De,ee.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let De=0;De<ge.locationSize;De++)g(ge.location+De);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let De=0;De<ge.locationSize;De++)v(ge.location+De,Ce/ge.locationSize,we,Ie,Ee*Y,(Pe+Ce/ge.locationSize*De)*Y,Q)}else{if(Te.isInstancedBufferAttribute){for(let ee=0;ee<ge.locationSize;ee++)m(ge.location+ee,Te.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ee=0;ee<ge.locationSize;ee++)g(ge.location+ee);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ee=0;ee<ge.locationSize;ee++)v(ge.location+ee,Ce/ge.locationSize,we,Ie,Ce*Y,Ce/ge.locationSize*ee*Y,Q)}}else if(H!==void 0){let Ie=H[Me];if(Ie!==void 0)switch(Ie.length){case 2:r.vertexAttrib2fv(ge.location,Ie);break;case 3:r.vertexAttrib3fv(ge.location,Ie);break;case 4:r.vertexAttrib4fv(ge.location,Ie);break;default:r.vertexAttrib1fv(ge.location,Ie)}}}}_()}function A(){b();for(let C in n){let U=n[C];for(let O in U){let V=U[O];for(let z in V){let k=V[z];for(let H in k)u(k[H].object),delete k[H];delete V[z]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let O in U){let V=U[O];for(let z in V){let k=V[z];for(let H in k)u(k[H].object),delete k[H];delete V[z]}}delete n[C.id]}function T(C){for(let U in n){let O=n[U];for(let V in O){let z=O[V];if(z[C.id]===void 0)continue;let k=z[C.id];for(let H in k)u(k[H].object),delete k[H];delete z[C.id]}}}function M(C){for(let U in n){let O=n[U],V=C.isInstancedMesh===!0?C.id:0,z=O[V];if(z!==void 0){for(let k in z){let H=z[k];for(let Me in H)u(H[Me].object),delete H[Me];delete z[k]}delete O[V],Object.keys(O).length===0&&delete n[U]}}}function b(){E(),o=!0,s!==i&&(s=i,l(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Vy(r,e,t){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(r.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*h[x];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==cn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let M=T===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==vn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==an&&!M)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ne("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:A,samples:S}}function Hy(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Rn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=r.get(f);if(!i||p===null||p.length===0||s&&!g)s?u(null):l();else{let _=s?0:n,v=_*4,y=m.clippingState||null;c.value=y,y=u(p,h,v,d);for(let A=0;A!==v;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ds=4,K0=[.125,.215,.35,.446,.526,.582],Tr=20,Wy=256,$c=new wi,J0=new Se,Cd=null,Rd=0,Id=0,Pd=!1,Xy=new D,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Xy}=s;Cd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cd,Rd,Id),this._renderer.xr.enabled=Pd,e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hi||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:Un,format:cn,colorSpace:qt,depthBuffer:!1},i=j0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j0(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=qy(s)),this._blurMaterial=Zy(s,e,t),this._ggxMaterial=Yy(s,e,t)}return i}_compileMaterial(e){let t=new Ze(new Ye,e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,n,i,s){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(J0),f.toneMapping=Xn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new bt,new lt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(J0),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let A=this._cubeSize;zo(i,y*A,v>2?A:0,A,A),f.setRenderTarget(i),m&&f.render(x,c),f.render(e,c)}f.toneMapping=d,f.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===hi||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;zo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,$c)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),h=0+l*1.25,d=f*h,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-Ds?n-p+Ds:0),m=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=p-t,zo(s,g,m,3*x,2*x),i.setRenderTarget(s),i.render(a,$c),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,zo(e,g,m,3*x,2*x),i.setRenderTarget(e),i.render(a,$c)}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[i];f.material=l;let h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Tr-1),x=s/p,g=isFinite(s)?1+Math.floor(u*x):Tr;g>Tr&&Ne(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tr}`);let m=[],_=0;for(let T=0;T<Tr;++T){let M=T/x,b=Math.exp(-M*M/2);m.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let y=this._sizeLods[i],A=3*y*(i>v-Ds?i-v+Ds:0),S=4*(this._cubeSize-y);zo(t,A,S,3*y,2*y),c.setRenderTarget(t),c.render(f,$c)}};function qy(r){let e=[],t=[],n=[],i=r,s=r-Ds+1+K0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Ds?c=K0[o-r+Ds-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,M=S>2?0:-1,b=[T,M,0,T+2/3,M,0,T+2/3,M+1,0,T,M,0,T+2/3,M+1,0,T,M+1,0];_.set(b,x*p*S),v.set(h,g*p*S);let E=[S,S,S,S,S,S];y.set(E,m*p*S)}let A=new Ye;A.setAttribute("position",new Qe(_,x)),A.setAttribute("uv",new Qe(v,g)),A.setAttribute("faceIndex",new Qe(y,m)),n.push(new Ze(A,null)),i>Ds&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function j0(r,e,t){let n=new Yt(r,e,t);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Yy(r,e,t){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Du(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Zy(r,e,t){let n=new Float32Array(Tr),i=new D(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function $0(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Q0(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Du(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var nl=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ws(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bt(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:li});s.uniforms.tEquirect.value=t;let o=new Ze(i,s),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=dt),new ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}};function Ky(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ro||d===Io)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new nl(p.height);return x.fromEquirectangularTexture(r,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let d=h.mapping,p=d===Ro||d===Io,x=d===hi||d===Qi;if(p||x){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new tl(r)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new tl(r)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===Ro?h.mapping=hi:d===Io&&(h.mapping=Qi),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Jy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&so("WebGLRenderer: "+n+" extension not supported."),i}}}function jy(r,e,t,n){let i={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)e.update(h[d],r.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,p=f.attributes.position,x=0;if(p===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let A=_[v+0],S=_[v+1],T=_[v+2];h.push(A,S,S,T,T,A)}}else{let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let A=v+0,S=v+1,T=v+2;h.push(A,S,S,T,T,A)}}let g=new(p.count>=65535?ao:oo)(h,1);g.version=x;let m=s.get(f);m&&e.remove(m),s.set(f,g)}function u(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function $y(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){r.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(h,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Qy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function eM(r,e,t){let n=new WeakMap,i=new mt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*f),T=new Qs(S,y,A,f);T.type=an,T.needsUpdate=!0;let M=v*4;for(let E=0;E<f;E++){let C=g[E],U=m[E],O=_[E],V=y*A*4*E;for(let z=0;z<C.count;z++){let k=z*M;d===!0&&(i.fromBufferAttribute(C,z),S[V+k+0]=i.x,S[V+k+1]=i.y,S[V+k+2]=i.z,S[V+k+3]=0),p===!0&&(i.fromBufferAttribute(U,z),S[V+k+4]=i.x,S[V+k+5]=i.y,S[V+k+6]=i.z,S[V+k+7]=0),x===!0&&(i.fromBufferAttribute(O,z),S[V+k+8]=i.x,S[V+k+9]=i.y,S[V+k+10]=i.z,S[V+k+11]=O.itemSize===4?i.w:1)}}h={count:f,texture:T,size:new _e(y,A)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function tM(r,e,t,n,i){let s=new WeakMap;function o(l){let u=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var nM={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function iM(r,e,t,n,i){let s=new Yt(e,t,{type:r,depthBuffer:n,stencilBuffer:i}),o=new Yt(e,t,{type:Un,depthBuffer:!1,stencilBuffer:!1}),a=new Ye;a.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Le([0,2,0,0,2,0],2));let c=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Ze(a,c),u=new wi(-1,1,1,-1,0,1),f=null,h=null,d=!1,p,x=null,g=[],m=!1;this.setSize=function(_,v){s.setSize(_,v),o.setSize(_,v);for(let y=0;y<g.length;y++){let A=g[y];A.setSize&&A.setSize(_,v)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let v=s.width,y=s.height;for(let A=0;A<g.length;A++){let S=g[A];S.setSize&&S.setSize(v,y)}},this.begin=function(_,v){if(d||_.toneMapping===Xn&&g.length===0)return!1;if(x=v,v!==null){let y=v.width,A=v.height;(s.width!==y||s.height!==A)&&this.setSize(y,A)}return m===!1&&_.setRenderTarget(s),p=_.toneMapping,_.toneMapping=Xn,!0},this.hasRenderPass=function(){return m},this.end=function(_,v){_.toneMapping=p,d=!0;let y=s,A=o;for(let S=0;S<g.length;S++){let T=g[S];if(T.enabled!==!1&&(T.render(_,A,y,v),T.needsSwap!==!1)){let M=y;y=A,A=M}}if(f!==_.outputColorSpace||h!==_.toneMapping){f=_.outputColorSpace,h=_.toneMapping,c.defines={},ot.getTransfer(f)===pt&&(c.defines.SRGB_TRANSFER="");let S=nM[h];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(x),_.render(l,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var _g=new Et,Nd=new Hi(1,1),vg=new Qs,yg=new er,Mg=new ws,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),sg=new Float32Array(4);function Vo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=eg[i];if(s===void 0&&(s=new Float32Array(i),eg[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Gt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ht(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Nu(r,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function sM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function rM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2fv(this.addr,e),Ht(t,e)}}function oM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;r.uniform3fv(this.addr,e),Ht(t,e)}}function aM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4fv(this.addr,e),Ht(t,e)}}function cM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;sg.set(n),r.uniformMatrix2fv(this.addr,!1,sg),Ht(t,n)}}function lM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;ig.set(n),r.uniformMatrix3fv(this.addr,!1,ig),Ht(t,n)}}function hM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;ng.set(n),r.uniformMatrix4fv(this.addr,!1,ng),Ht(t,n)}}function uM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function fM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2iv(this.addr,e),Ht(t,e)}}function dM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3iv(this.addr,e),Ht(t,e)}}function pM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4iv(this.addr,e),Ht(t,e)}}function mM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function gM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2uiv(this.addr,e),Ht(t,e)}}function xM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3uiv(this.addr,e),Ht(t,e)}}function _M(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4uiv(this.addr,e),Ht(t,e)}}function vM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Nd.compareFunction=t.isReversedDepthBuffer()?Jc:Kc,s=Nd):s=_g,t.setTexture2D(e||s,i)}function yM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yg,i)}function MM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mg,i)}function bM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vg,i)}function SM(r){switch(r){case 5126:return sM;case 35664:return rM;case 35665:return oM;case 35666:return aM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return bM}}function TM(r,e){r.uniform1fv(this.addr,e)}function wM(r,e){let t=Vo(e,this.size,2);r.uniform2fv(this.addr,t)}function AM(r,e){let t=Vo(e,this.size,3);r.uniform3fv(this.addr,t)}function EM(r,e){let t=Vo(e,this.size,4);r.uniform4fv(this.addr,t)}function CM(r,e){let t=Vo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function RM(r,e){let t=Vo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function IM(r,e){let t=Vo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function PM(r,e){r.uniform1iv(this.addr,e)}function LM(r,e){r.uniform2iv(this.addr,e)}function DM(r,e){r.uniform3iv(this.addr,e)}function NM(r,e){r.uniform4iv(this.addr,e)}function UM(r,e){r.uniform1uiv(this.addr,e)}function FM(r,e){r.uniform2uiv(this.addr,e)}function OM(r,e){r.uniform3uiv(this.addr,e)}function BM(r,e){r.uniform4uiv(this.addr,e)}function zM(r,e,t){let n=this.cache,i=e.length,s=Nu(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Nd:o=_g;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function kM(r,e,t){let n=this.cache,i=e.length,s=Nu(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yg,s[o])}function VM(r,e,t){let n=this.cache,i=e.length,s=Nu(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mg,s[o])}function GM(r,e,t){let n=this.cache,i=e.length,s=Nu(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vg,s[o])}function HM(r){switch(r){case 5126:return TM;case 35664:return wM;case 35665:return AM;case 35666:return EM;case 35674:return CM;case 35675:return RM;case 35676:return IM;case 5124:case 35670:return PM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return UM;case 36294:return FM;case 36295:return OM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}var Ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=SM(t.type)}},Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HM(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function rg(r,e){r.seq.push(e),r.map[e.id]=e}function WM(r,e,t){let n=r.name,i=n.length;for(Ld.lastIndex=0;;){let s=Ld.exec(n),o=Ld.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){rg(t,l===void 0?new Ud(a,r,e):new Fd(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new Od(a),rg(t,f)),t=f}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);WM(a,c,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function og(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var XM=37297,qM=0;function YM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ag=new et;function ZM(r){ot._getMatrix(ag,ot.workingColorSpace,r);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case eo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function cg(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+YM(r.getShaderSource(e),a)}else return s}function KM(r,e){let t=ZM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var JM={[du]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[_u]:"AgX",[vu]:"Neutral",[xu]:"Custom"};function jM(r,e){let t=JM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lu=new D;function $M(){ot.getLuminanceCoefficients(Lu);let r=Lu.x.toFixed(4),e=Lu.y.toFixed(4),t=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function eb(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tb(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function el(r){return r!==""}function lg(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(r){return r.replace(nb,sb)}var ib=new Map;function sb(r,e){let t=it[e];if(t===void 0){let n=ib.get(e);if(n!==void 0)t=it[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bd(t)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(r){return r.replace(rb,ob)}function ob(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ab={[Eo]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function cb(r){return ab[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lb={[hi]:"ENVMAP_TYPE_CUBE",[Qi]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE_UV"};function hb(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":lb[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var ub={[Qi]:"ENVMAP_MODE_REFRACTION"};function fb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ub[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var db={[Co]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function pb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":db[r.combine]||"ENVMAP_BLENDING_NONE"}function mb(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gb(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=cb(t),l=hb(t),u=fb(t),f=pb(t),h=mb(t),d=QM(t),p=eb(s),x=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),m.length>0&&(m+=`
`)):(g=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),m=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?it.tonemapping_pars_fragment:"",t.toneMapping!==Xn?jM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,KM("linearToOutputTexel",t.outputColorSpace),$M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=Bd(o),o=lg(o,t),o=hg(o,t),a=Bd(a),a=lg(a,t),a=hg(a,t),o=ug(o),a=ug(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,y=_+m+a,A=og(i,i.VERTEX_SHADER,v),S=og(i,i.FRAGMENT_SHADER,y);i.attachShader(x,A),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(C){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(A)||"",V=i.getShaderInfoLog(S)||"",z=U.trim(),k=O.trim(),H=V.trim(),Me=!0,ge=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Me=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,A,S);else{let Te=cg(i,A,"vertex"),Ie=cg(i,S,"fragment");qe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+Te+`
`+Ie)}else z!==""?Ne("WebGLProgram: Program Info Log:",z):(k===""||H==="")&&(ge=!1);ge&&(C.diagnostics={runnable:Me,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:m}})}i.deleteShader(A),i.deleteShader(S),M=new ko(i,x),b=tb(i,x)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,XM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var xb=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kd(e),t.set(e,n)),n}},kd=class{constructor(e){this.id=xb++,this.code=e,this.usedTimes=0}};function _b(r,e,t,n,i,s){let o=new tr,a=new zd,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,b,E,C,U){let O=C.fog,V=U.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=e.get(M.envMap||z,k),Me=H&&H.mapping===xr?H.image.height:null,ge=d[M.type];M.precision!==null&&(h=n.getMaxPrecision(M.precision),h!==M.precision&&Ne("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let Te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ie=Te!==void 0?Te.length:0,Ce=0;V.morphAttributes.position!==void 0&&(Ce=1),V.morphAttributes.normal!==void 0&&(Ce=2),V.morphAttributes.color!==void 0&&(Ce=3);let Be,Z,we,Y;if(ge){let je=ui[ge];Be=je.vertexShader,Z=je.fragmentShader}else Be=M.vertexShader,Z=M.fragmentShader,a.update(M),we=a.getVertexShaderID(M),Y=a.getFragmentShaderID(M);let Q=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,De=!!M.map,We=!!M.matcap,ke=!!H,le=!!M.aoMap,ve=!!M.lightMap,L=!!M.bumpMap,B=!!M.normalMap,R=!!M.displacementMap,K=!!M.emissiveMap,q=!!M.metalnessMap,xe=!!M.roughnessMap,oe=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,W=M.iridescence>0,se=M.sheen>0,ye=M.transmission>0,fe=oe&&!!M.anisotropyMap,N=I&&!!M.clearcoatMap,G=I&&!!M.clearcoatNormalMap,$=I&&!!M.clearcoatRoughnessMap,pe=W&&!!M.iridescenceMap,X=W&&!!M.iridescenceThicknessMap,ne=se&&!!M.sheenColorMap,me=se&&!!M.sheenRoughnessMap,be=!!M.specularMap,Ae=!!M.specularColorMap,ue=!!M.specularIntensityMap,F=ye&&!!M.transmissionMap,j=ye&&!!M.thicknessMap,ie=!!M.gradientMap,de=!!M.alphaMap,ae=M.alphaTest>0,te=!!M.alphaHash,Re=!!M.extensions,Ge=Xn;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=r.toneMapping);let st={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:Z,defines:M.defines,customVertexShaderID:we,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qt,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:We,envMap:ke,envMapMode:ke&&H.mapping,envMapCubeUVHeight:Me,aoMap:le,lightMap:ve,bumpMap:L,normalMap:B,displacementMap:R,emissiveMap:K,normalMapObjectSpace:B&&M.normalMapType===dd,normalMapTangentSpace:B&&M.normalMapType===ns,metalnessMap:q,roughnessMap:xe,anisotropy:oe,anisotropyMap:fe,clearcoat:I,clearcoatMap:N,clearcoatNormalMap:G,clearcoatRoughnessMap:$,dispersion:w,iridescence:W,iridescenceMap:pe,iridescenceThicknessMap:X,sheen:se,sheenColorMap:ne,sheenRoughnessMap:me,specularMap:be,specularColorMap:Ae,specularIntensityMap:ue,transmission:ye,transmissionMap:F,thicknessMap:j,gradientMap:ie,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:ae,alphaHash:te,combine:M.combine,mapUv:De&&p(M.map.channel),aoMapUv:le&&p(M.aoMap.channel),lightMapUv:ve&&p(M.lightMap.channel),bumpMapUv:L&&p(M.bumpMap.channel),normalMapUv:B&&p(M.normalMap.channel),displacementMapUv:R&&p(M.displacementMap.channel),emissiveMapUv:K&&p(M.emissiveMap.channel),metalnessMapUv:q&&p(M.metalnessMap.channel),roughnessMapUv:xe&&p(M.roughnessMap.channel),anisotropyMapUv:fe&&p(M.anisotropyMap.channel),clearcoatMapUv:N&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:X&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(M.sheenRoughnessMap.channel),specularMapUv:be&&p(M.specularMap.channel),specularColorMapUv:Ae&&p(M.specularColorMap.channel),specularIntensityMapUv:ue&&p(M.specularIntensityMap.channel),transmissionMapUv:F&&p(M.transmissionMap.channel),thicknessMapUv:j&&p(M.thicknessMap.channel),alphaMapUv:de&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(B||oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(De||de),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&B===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ge,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:K&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function g(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(m(b,M),_(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let b=d[M.type],E;if(b){let C=ui[b];E=jc.clone(C.uniforms)}else E=M.uniforms;return E}function y(M,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new gb(r,b,M,i),l.push(E),u.set(b,E)),E}function A(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:A,releaseShaderCache:S,programs:l,dispose:T}}function vb(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function yb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function dg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function pg(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,g,m){let _=r[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},r[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=m),e++,_}function c(h,d,p,x,g,m){let _=a(h,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function l(h,d,p,x,g,m){let _=a(h,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||yb),n.length>1&&n.sort(d||dg),i.length>1&&i.sort(d||dg)}function f(){for(let h=e,d=r.length;h<d;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:f,sort:u}}function Mb(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new pg,r.set(n,[o])):i>=s.length?(o=new pg,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function bb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Se};break;case"SpotLight":t={position:new D,direction:new D,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function Sb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Tb=0;function wb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ab(r){let e=new bb,t=Sb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,s=new Ve,o=new Ve;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,A=0,S=0,T=0;l.sort(wb);for(let b=0,E=l.length;b<E;b++){let C=l[b],U=C.color,O=C.intensity,V=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ls?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*O,f+=U.g*O,h+=U.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],O);T++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Me=t.get(C);Me.shadowIntensity=H.intensity,Me.shadowBias=H.bias,Me.shadowNormalBias=H.normalBias,Me.shadowRadius=H.radius,Me.shadowMapSize=H.mapSize,n.directionalShadow[d]=Me,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=V,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let H=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,H.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let Me=t.get(C);Me.shadowIntensity=H.intensity,Me.shadowBias=H.bias,Me.shadowNormalBias=H.normalBias,Me.shadowRadius=H.radius,Me.shadowMapSize=H.mapSize,n.spotShadow[x]=Me,n.spotShadowMap[x]=z,y++}x++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let H=C.shadow,Me=t.get(C);Me.shadowIntensity=H.intensity,Me.shadowBias=H.bias,Me.shadowNormalBias=H.normalBias,Me.shadowRadius=H.radius,Me.shadowMapSize=H.mapSize,Me.shadowCameraNear=H.camera.near,Me.shadowCameraFar=H.camera.far,n.pointShadow[p]=Me,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,v++}n.point[p]=k,p++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==_||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==A||M.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,M.directionalLength=d,M.pointLength=p,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=_,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=A,M.numLightProbes=T,n.version=Tb++)}function c(l,u){let f=0,h=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function mg(r){let e=new Ab(r),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Eb(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new mg(r),e.set(i,[a])):s>=o.length?(a=new mg(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ib=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Pb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],gg=new Ve,Qc=new D,Dd=new D;function Lb(r,e,t){let n=new Gi,i=new _e,s=new _e,o=new mt,a=new _o,c=new vo,l={},u=t.maxTextureSize,f={[Gn]:Jt,[Jt]:Gn,[_n]:_n},h=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Cb,fragmentShader:Rb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let m=this.type;this.render=function(S,T,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Wf&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Eo);let b=r.getRenderTarget(),E=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),U=r.state;U.setBlending(li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&T.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(z=>z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,z=S.length;V<z;V++){let k=S[V],H=k.shadow;if(H===void 0){Ne("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Me=H.getFrameExtents();i.multiply(Me),s.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Me.x),i.x=s.x*Me.x,H.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Me.y),i.y=s.y*Me.y,H.mapSize.y=s.y));let ge=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ge,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===pr){if(k.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yt(i.x,i.y,{format:Ls,type:Un,minFilter:dt,magFilter:dt,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Hi(i.x,i.y,an),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=ei,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt}else k.isPointLight?(H.map=new nl(i.x),H.map.depthTexture=new wa(i.x,Nn)):(H.map=new Yt(i.x,i.y),H.map.depthTexture=new Hi(i.x,i.y,Nn)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=ei,this.type===Eo?(H.map.depthTexture.compareFunction=ge?Jc:Kc,H.map.depthTexture.minFilter=dt,H.map.depthTexture.magFilter=dt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt);H.camera.updateProjectionMatrix()}let Te=H.map.isWebGLCubeRenderTarget?6:1;for(let Ie=0;Ie<Te;Ie++){if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,Ie),r.clear();else{Ie===0&&(r.setRenderTarget(H.map),r.clear());let Ce=H.getViewport(Ie);o.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),U.viewport(o)}if(k.isPointLight){let Ce=H.camera,Be=H.matrix,Z=k.distance||Ce.far;Z!==Ce.far&&(Ce.far=Z,Ce.updateProjectionMatrix()),Qc.setFromMatrixPosition(k.matrixWorld),Ce.position.copy(Qc),Dd.copy(Ce.position),Dd.add(Ib[Ie]),Ce.up.copy(Pb[Ie]),Ce.lookAt(Dd),Ce.updateMatrixWorld(),Be.makeTranslation(-Qc.x,-Qc.y,-Qc.z),gg.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gg,Ce.coordinateSystem,Ce.reversedDepth)}else H.updateMatrices(k);n=H.getFrustum(),y(T,M,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===pr&&_(H,M),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(b,E,C)};function _(S,T){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Yt(i.x,i.y,{format:Ls,type:Un})),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,M,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,M,d,x,null)}function v(S,T,M,b){let E=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=M.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=E.uuid,O=T.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let z=V[O];z===void 0&&(z=E.clone(),V[O]=z,T.addEventListener("dispose",A)),E=z}if(E.visible=T.visible,E.wireframe=T.wireframe,b===pr?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=r.properties.get(E);U.light=M}return E}function y(S,T,M,b,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===pr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let z=O.groups;for(let k=0,H=z.length;k<H;k++){let Me=z[k],ge=V[Me.materialIndex];if(ge&&ge.visible){let Te=v(S,ge,b,E);S.onBeforeShadow(r,S,T,M,O,Te,Me),r.renderBufferDirect(M,null,O,Te,S,Me),S.onAfterShadow(r,S,T,M,O,Te,Me)}}}else if(V.visible){let z=v(S,V,b,E);S.onBeforeShadow(r,S,T,M,O,z,null),r.renderBufferDirect(M,null,O,z,S,null),S.onAfterShadow(r,S,T,M,O,z,null)}}let U=S.children;for(let O=0,V=U.length;O<V;O++)y(U[O],T,M,b,E)}function A(S){S.target.removeEventListener("dispose",A);for(let M in l){let b=l[M],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function Db(r,e){function t(){let F=!1,j=new mt,ie=null,de=new mt(0,0,0,0);return{setMask:function(ae){ie!==ae&&!F&&(r.colorMask(ae,ae,ae,ae),ie=ae)},setLocked:function(ae){F=ae},setClear:function(ae,te,Re,Ge,st){st===!0&&(ae*=Ge,te*=Ge,Re*=Ge),j.set(ae,te,Re,Ge),de.equals(j)===!1&&(r.clearColor(ae,te,Re,Ge),de.copy(j))},reset:function(){F=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let F=!1,j=!1,ie=null,de=null,ae=null;return{setReversed:function(te){if(j!==te){let Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),j=te;let Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return j},setTest:function(te){te?Q(r.DEPTH_TEST):ee(r.DEPTH_TEST)},setMask:function(te){ie!==te&&!F&&(r.depthMask(te),ie=te)},setFunc:function(te){if(j&&(te=k0[te]),de!==te){switch(te){case ha:r.depthFunc(r.NEVER);break;case ua:r.depthFunc(r.ALWAYS);break;case fa:r.depthFunc(r.LESS);break;case xs:r.depthFunc(r.LEQUAL);break;case da:r.depthFunc(r.EQUAL);break;case pa:r.depthFunc(r.GEQUAL);break;case ma:r.depthFunc(r.GREATER);break;case ga:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=te}},setLocked:function(te){F=te},setClear:function(te){ae!==te&&(ae=te,j&&(te=1-te),r.clearDepth(te))},reset:function(){F=!1,ie=null,de=null,ae=null,j=!1}}}function i(){let F=!1,j=null,ie=null,de=null,ae=null,te=null,Re=null,Ge=null,st=null;return{setTest:function(je){F||(je?Q(r.STENCIL_TEST):ee(r.STENCIL_TEST))},setMask:function(je){j!==je&&!F&&(r.stencilMask(je),j=je)},setFunc:function(je,Nt,en){(ie!==je||de!==Nt||ae!==en)&&(r.stencilFunc(je,Nt,en),ie=je,de=Nt,ae=en)},setOp:function(je,Nt,en){(te!==je||Re!==Nt||Ge!==en)&&(r.stencilOp(je,Nt,en),te=je,Re=Nt,Ge=en)},setLocked:function(je){F=je},setClear:function(je){st!==je&&(r.clearStencil(je),st=je)},reset:function(){F=!1,j=null,ie=null,de=null,ae=null,te=null,Re=null,Ge=null,st=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,A=null,S=null,T=new Se(0,0,0),M=0,b=!1,E=null,C=null,U=null,O=null,V=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,Me=r.getParameter(r.VERSION);Me.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Me)[1]),k=H>=1):Me.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),k=H>=2);let ge=null,Te={},Ie=r.getParameter(r.SCISSOR_BOX),Ce=r.getParameter(r.VIEWPORT),Be=new mt().fromArray(Ie),Z=new mt().fromArray(Ce);function we(F,j,ie,de){let ae=new Uint8Array(4),te=r.createTexture();r.bindTexture(F,te),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<ie;Re++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(j+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return te}let Y={};Y[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),o.setFunc(xs),L(!1),B(lu),Q(r.CULL_FACE),le(li);function Q(F){u[F]!==!0&&(r.enable(F),u[F]=!0)}function ee(F){u[F]!==!1&&(r.disable(F),u[F]=!1)}function Ee(F,j){return f[F]!==j?(r.bindFramebuffer(F,j),f[F]=j,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=j),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Pe(F,j){let ie=d,de=!1;if(F){ie=h.get(j),ie===void 0&&(ie=[],h.set(j,ie));let ae=F.textures;if(ie.length!==ae.length||ie[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=ae.length;te<Re;te++)ie[te]=r.COLOR_ATTACHMENT0+te;ie.length=ae.length,de=!0}}else ie[0]!==r.BACK&&(ie[0]=r.BACK,de=!0);de&&r.drawBuffers(ie)}function De(F){return p!==F?(r.useProgram(F),p=F,!0):!1}let We={[zi]:r.FUNC_ADD,[Xf]:r.FUNC_SUBTRACT,[qf]:r.FUNC_REVERSE_SUBTRACT};We[Yf]=r.MIN,We[Zf]=r.MAX;let ke={[Kf]:r.ZERO,[$i]:r.ONE,[Jf]:r.SRC_COLOR,[la]:r.SRC_ALPHA,[td]:r.SRC_ALPHA_SATURATE,[ed]:r.DST_COLOR,[$f]:r.DST_ALPHA,[jf]:r.ONE_MINUS_SRC_COLOR,[ki]:r.ONE_MINUS_SRC_ALPHA,[gr]:r.ONE_MINUS_DST_COLOR,[Qf]:r.ONE_MINUS_DST_ALPHA,[nd]:r.CONSTANT_COLOR,[id]:r.ONE_MINUS_CONSTANT_COLOR,[sd]:r.CONSTANT_ALPHA,[rd]:r.ONE_MINUS_CONSTANT_ALPHA};function le(F,j,ie,de,ae,te,Re,Ge,st,je){if(F===li){x===!0&&(ee(r.BLEND),x=!1);return}if(x===!1&&(Q(r.BLEND),x=!0),F!==mr){if(F!==g||je!==b){if((m!==zi||y!==zi)&&(r.blendEquation(r.FUNC_ADD),m=zi,y=zi),je)switch(F){case gs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hu:r.blendFunc(r.ONE,r.ONE);break;case uu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",F);break}else switch(F){case gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case uu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",F);break}_=null,v=null,A=null,S=null,T.set(0,0,0),M=0,g=F,b=je}return}ae=ae||j,te=te||ie,Re=Re||de,(j!==m||ae!==y)&&(r.blendEquationSeparate(We[j],We[ae]),m=j,y=ae),(ie!==_||de!==v||te!==A||Re!==S)&&(r.blendFuncSeparate(ke[ie],ke[de],ke[te],ke[Re]),_=ie,v=de,A=te,S=Re),(Ge.equals(T)===!1||st!==M)&&(r.blendColor(Ge.r,Ge.g,Ge.b,st),T.copy(Ge),M=st),g=F,b=!1}function ve(F,j){F.side===_n?ee(r.CULL_FACE):Q(r.CULL_FACE);let ie=F.side===Jt;j&&(ie=!ie),L(ie),F.blending===gs&&F.transparent===!1?le(li):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let de=F.stencilWrite;a.setTest(de),de&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),K(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function L(F){E!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),E=F)}function B(F){F!==Gf?(Q(r.CULL_FACE),F!==C&&(F===lu?r.cullFace(r.BACK):F===Hf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ee(r.CULL_FACE),C=F}function R(F){F!==U&&(k&&r.lineWidth(F),U=F)}function K(F,j,ie){F?(Q(r.POLYGON_OFFSET_FILL),(O!==j||V!==ie)&&(O=j,V=ie,o.getReversed()&&(j=-j),r.polygonOffset(j,ie))):ee(r.POLYGON_OFFSET_FILL)}function q(F){F?Q(r.SCISSOR_TEST):ee(r.SCISSOR_TEST)}function xe(F){F===void 0&&(F=r.TEXTURE0+z-1),ge!==F&&(r.activeTexture(F),ge=F)}function oe(F,j,ie){ie===void 0&&(ge===null?ie=r.TEXTURE0+z-1:ie=ge);let de=Te[ie];de===void 0&&(de={type:void 0,texture:void 0},Te[ie]=de),(de.type!==F||de.texture!==j)&&(ge!==ie&&(r.activeTexture(ie),ge=ie),r.bindTexture(F,j||Y[F]),de.type=F,de.texture=j)}function I(){let F=Te[ge];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function W(){try{r.compressedTexImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function se(){try{r.texSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function ye(){try{r.texSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function fe(){try{r.compressedTexSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function N(){try{r.compressedTexSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function G(){try{r.texStorage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function $(){try{r.texStorage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function pe(){try{r.texImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function X(){try{r.texImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function ne(F){Be.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function me(F){Z.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function be(F,j){let ie=l.get(j);ie===void 0&&(ie=new WeakMap,l.set(j,ie));let de=ie.get(F);de===void 0&&(de=r.getUniformBlockIndex(j,F.name),ie.set(F,de))}function Ae(F,j){let de=l.get(j).get(F);c.get(j)!==de&&(r.uniformBlockBinding(j,de,F.__bindingPointIndex),c.set(j,de))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ge=null,Te={},f={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,A=null,S=null,T=new Se(0,0,0),M=0,b=!1,E=null,C=null,U=null,O=null,V=null,Be.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:ee,bindFramebuffer:Ee,drawBuffers:Pe,useProgram:De,setBlending:le,setMaterial:ve,setFlipSided:L,setCullFace:B,setLineWidth:R,setPolygonOffset:K,setScissorTest:q,activeTexture:xe,bindTexture:oe,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:pe,texImage3D:X,updateUBOMapping:be,uniformBlockBinding:Ae,texStorage2D:G,texStorage3D:$,texSubImage2D:se,texSubImage3D:ye,compressedTexSubImage2D:fe,compressedTexSubImage3D:N,scissor:ne,viewport:me,reset:ue}}function Nb(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return d?new OffscreenCanvas(I,w):no("canvas")}function x(I,w,W){let se=1,ye=oe(I);if((ye.width>W||ye.height>W)&&(se=W/Math.max(ye.width,ye.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let fe=Math.floor(se*ye.width),N=Math.floor(se*ye.height);f===void 0&&(f=p(fe,N));let G=w?p(fe,N):f;return G.width=fe,G.height=N,G.getContext("2d").drawImage(I,0,0,fe,N),Ne("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+fe+"x"+N+")."),G}else return"data"in I&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,w,W,se,ye=!1){if(I!==null){if(r[I]!==void 0)return r[I];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe=w;if(w===r.RED&&(W===r.FLOAT&&(fe=r.R32F),W===r.HALF_FLOAT&&(fe=r.R16F),W===r.UNSIGNED_BYTE&&(fe=r.R8)),w===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.R8UI),W===r.UNSIGNED_SHORT&&(fe=r.R16UI),W===r.UNSIGNED_INT&&(fe=r.R32UI),W===r.BYTE&&(fe=r.R8I),W===r.SHORT&&(fe=r.R16I),W===r.INT&&(fe=r.R32I)),w===r.RG&&(W===r.FLOAT&&(fe=r.RG32F),W===r.HALF_FLOAT&&(fe=r.RG16F),W===r.UNSIGNED_BYTE&&(fe=r.RG8)),w===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RG8UI),W===r.UNSIGNED_SHORT&&(fe=r.RG16UI),W===r.UNSIGNED_INT&&(fe=r.RG32UI),W===r.BYTE&&(fe=r.RG8I),W===r.SHORT&&(fe=r.RG16I),W===r.INT&&(fe=r.RG32I)),w===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGB8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGB16UI),W===r.UNSIGNED_INT&&(fe=r.RGB32UI),W===r.BYTE&&(fe=r.RGB8I),W===r.SHORT&&(fe=r.RGB16I),W===r.INT&&(fe=r.RGB32I)),w===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(fe=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(fe=r.RGBA16UI),W===r.UNSIGNED_INT&&(fe=r.RGBA32UI),W===r.BYTE&&(fe=r.RGBA8I),W===r.SHORT&&(fe=r.RGBA16I),W===r.INT&&(fe=r.RGBA32I)),w===r.RGB&&(W===r.UNSIGNED_INT_5_9_9_9_REV&&(fe=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(fe=r.R11F_G11F_B10F)),w===r.RGBA){let N=ye?eo:ot.getTransfer(se);W===r.FLOAT&&(fe=r.RGBA32F),W===r.HALF_FLOAT&&(fe=r.RGBA16F),W===r.UNSIGNED_BYTE&&(fe=N===pt?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(fe=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(fe=r.RGB5_A1)}return(fe===r.R16F||fe===r.R32F||fe===r.RG16F||fe===r.RG32F||fe===r.RGBA16F||fe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(I,w){let W;return I?w===null||w===Nn||w===vr?W=r.DEPTH24_STENCIL8:w===an?W=r.DEPTH32F_STENCIL8:w===_r&&(W=r.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Nn||w===vr?W=r.DEPTH_COMPONENT24:w===an?W=r.DEPTH_COMPONENT32F:w===_r&&(W=r.DEPTH_COMPONENT16),W}function A(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==wt&&I.minFilter!==dt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),M(w),w.isVideoTexture&&u.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),E(w)}function M(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,se=h.get(W);if(se){let ye=se[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&b(I),Object.keys(se).length===0&&h.delete(W)}n.remove(I)}function b(I){let w=n.get(I);r.deleteTexture(w.__webglTexture);let W=I.source,se=h.get(W);delete se[w.__cacheKey],o.memory.textures--}function E(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ye=0;ye<w.__webglFramebuffer[se].length;ye++)r.deleteFramebuffer(w.__webglFramebuffer[se][ye]);else r.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)r.deleteFramebuffer(w.__webglFramebuffer[se]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let se=0,ye=W.length;se<ye;se++){let fe=n.get(W[se]);fe.__webglTexture&&(r.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(W[se])}n.remove(I)}let C=0;function U(){C=0}function O(){let I=C;return I>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function z(I,w){let W=n.get(I);if(I.isVideoTexture&&q(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let se=I.image;if(se===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+w)}function k(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,w);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+w)}function H(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,w);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+w)}function Me(I,w){let W=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&W.__version!==I.version){Q(W,I,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+w)}let ge={[xi]:r.REPEAT,[$t]:r.CLAMP_TO_EDGE,[_s]:r.MIRRORED_REPEAT},Te={[wt]:r.NEAREST,[Po]:r.NEAREST_MIPMAP_NEAREST,[es]:r.NEAREST_MIPMAP_LINEAR,[dt]:r.LINEAR,[Ps]:r.LINEAR_MIPMAP_NEAREST,[hn]:r.LINEAR_MIPMAP_LINEAR},Ie={[pd]:r.NEVER,[vd]:r.ALWAYS,[md]:r.LESS,[Kc]:r.LEQUAL,[gd]:r.EQUAL,[Jc]:r.GEQUAL,[xd]:r.GREATER,[_d]:r.NOTEQUAL};function Ce(I,w){if(w.type===an&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===dt||w.magFilter===Ps||w.magFilter===es||w.magFilter===hn||w.minFilter===dt||w.minFilter===Ps||w.minFilter===es||w.minFilter===hn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,ge[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,ge[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,ge[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,Te[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,Te[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wt||w.minFilter!==es&&w.minFilter!==hn||w.type===an&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Be(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let se=w.source,ye=h.get(se);ye===void 0&&(ye={},h.set(se,ye));let fe=V(w);if(fe!==I.__cacheKey){ye[fe]===void 0&&(ye[fe]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ye[fe].usedTimes++;let N=ye[I.__cacheKey];N!==void 0&&(ye[I.__cacheKey].usedTimes--,N.usedTimes===0&&b(w)),I.__cacheKey=fe,I.__webglTexture=ye[fe].texture}return W}function Z(I,w,W){return Math.floor(Math.floor(I/W)/w)}function we(I,w,W,se){let fe=I.updateRanges;if(fe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,W,se,w.data);else{fe.sort((X,ne)=>X.start-ne.start);let N=0;for(let X=1;X<fe.length;X++){let ne=fe[N],me=fe[X],be=ne.start+ne.count,Ae=Z(me.start,w.width,4),ue=Z(ne.start,w.width,4);me.start<=be+1&&Ae===ue&&Z(me.start+me.count-1,w.width,4)===Ae?ne.count=Math.max(ne.count,me.start+me.count-ne.start):(++N,fe[N]=me)}fe.length=N+1;let G=r.getParameter(r.UNPACK_ROW_LENGTH),$=r.getParameter(r.UNPACK_SKIP_PIXELS),pe=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let X=0,ne=fe.length;X<ne;X++){let me=fe[X],be=Math.floor(me.start/4),Ae=Math.ceil(me.count/4),ue=be%w.width,F=Math.floor(be/w.width),j=Ae,ie=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),t.texSubImage2D(r.TEXTURE_2D,0,ue,F,j,ie,W,se,w.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,G),r.pixelStorei(r.UNPACK_SKIP_PIXELS,$),r.pixelStorei(r.UNPACK_SKIP_ROWS,pe)}}function Y(I,w,W){let se=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=r.TEXTURE_3D);let ye=Be(I,w),fe=w.source;t.bindTexture(se,I.__webglTexture,r.TEXTURE0+W);let N=n.get(fe);if(fe.version!==N.__version||ye===!0){t.activeTexture(r.TEXTURE0+W);let G=ot.getPrimaries(ot.workingColorSpace),$=w.colorSpace===Ai?null:ot.getPrimaries(w.colorSpace),pe=w.colorSpace===Ai||G===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let X=x(w.image,!1,i.maxTextureSize);X=xe(w,X);let ne=s.convert(w.format,w.colorSpace),me=s.convert(w.type),be=v(w.internalFormat,ne,me,w.colorSpace,w.isVideoTexture);Ce(se,w);let Ae,ue=w.mipmaps,F=w.isVideoTexture!==!0,j=N.__version===void 0||ye===!0,ie=fe.dataReady,de=A(w,X);if(w.isDepthTexture)be=y(w.format===ts,w.type),j&&(F?t.texStorage2D(r.TEXTURE_2D,1,be,X.width,X.height):t.texImage2D(r.TEXTURE_2D,0,be,X.width,X.height,0,ne,me,null));else if(w.isDataTexture)if(ue.length>0){F&&j&&t.texStorage2D(r.TEXTURE_2D,de,be,ue[0].width,ue[0].height);for(let ae=0,te=ue.length;ae<te;ae++)Ae=ue[ae],F?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ne,me,Ae.data):t.texImage2D(r.TEXTURE_2D,ae,be,Ae.width,Ae.height,0,ne,me,Ae.data);w.generateMipmaps=!1}else F?(j&&t.texStorage2D(r.TEXTURE_2D,de,be,X.width,X.height),ie&&we(w,X,ne,me)):t.texImage2D(r.TEXTURE_2D,0,be,X.width,X.height,0,ne,me,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&j&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,be,ue[0].width,ue[0].height,X.depth);for(let ae=0,te=ue.length;ae<te;ae++)if(Ae=ue[ae],w.format!==cn)if(ne!==null)if(F){if(ie)if(w.layerUpdates.size>0){let Re=Iu(Ae.width,Ae.height,w.format,w.type);for(let Ge of w.layerUpdates){let st=Ae.data.subarray(Ge*Re/Ae.data.BYTES_PER_ELEMENT,(Ge+1)*Re/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Ge,Ae.width,Ae.height,1,ne,st)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,Ae.width,Ae.height,X.depth,ne,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,be,Ae.width,Ae.height,X.depth,0,Ae.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,Ae.width,Ae.height,X.depth,ne,me,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,be,Ae.width,Ae.height,X.depth,0,ne,me,Ae.data)}else{F&&j&&t.texStorage2D(r.TEXTURE_2D,de,be,ue[0].width,ue[0].height);for(let ae=0,te=ue.length;ae<te;ae++)Ae=ue[ae],w.format!==cn?ne!==null?F?ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ne,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,be,Ae.width,Ae.height,0,Ae.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,Ae.width,Ae.height,ne,me,Ae.data):t.texImage2D(r.TEXTURE_2D,ae,be,Ae.width,Ae.height,0,ne,me,Ae.data)}else if(w.isDataArrayTexture)if(F){if(j&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,be,X.width,X.height,X.depth),ie)if(w.layerUpdates.size>0){let ae=Iu(X.width,X.height,w.format,w.type);for(let te of w.layerUpdates){let Re=X.data.subarray(te*ae/X.data.BYTES_PER_ELEMENT,(te+1)*ae/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,X.width,X.height,1,ne,me,Re)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ne,me,X.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,be,X.width,X.height,X.depth,0,ne,me,X.data);else if(w.isData3DTexture)F?(j&&t.texStorage3D(r.TEXTURE_3D,de,be,X.width,X.height,X.depth),ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ne,me,X.data)):t.texImage3D(r.TEXTURE_3D,0,be,X.width,X.height,X.depth,0,ne,me,X.data);else if(w.isFramebufferTexture){if(j)if(F)t.texStorage2D(r.TEXTURE_2D,de,be,X.width,X.height);else{let ae=X.width,te=X.height;for(let Re=0;Re<de;Re++)t.texImage2D(r.TEXTURE_2D,Re,be,ae,te,0,ne,me,null),ae>>=1,te>>=1}}else if(ue.length>0){if(F&&j){let ae=oe(ue[0]);t.texStorage2D(r.TEXTURE_2D,de,be,ae.width,ae.height)}for(let ae=0,te=ue.length;ae<te;ae++)Ae=ue[ae],F?ie&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ne,me,Ae):t.texImage2D(r.TEXTURE_2D,ae,be,ne,me,Ae);w.generateMipmaps=!1}else if(F){if(j){let ae=oe(X);t.texStorage2D(r.TEXTURE_2D,de,be,ae.width,ae.height)}ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,me,X)}else t.texImage2D(r.TEXTURE_2D,0,be,ne,me,X);g(w)&&m(se),N.__version=fe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Q(I,w,W){if(w.image.length!==6)return;let se=Be(I,w),ye=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+W);let fe=n.get(ye);if(ye.version!==fe.__version||se===!0){t.activeTexture(r.TEXTURE0+W);let N=ot.getPrimaries(ot.workingColorSpace),G=w.colorSpace===Ai?null:ot.getPrimaries(w.colorSpace),$=w.colorSpace===Ai||N===G?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=w.isCompressedTexture||w.image[0].isCompressedTexture,X=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let te=0;te<6;te++)!pe&&!X?ne[te]=x(w.image[te],!0,i.maxCubemapSize):ne[te]=X?w.image[te].image:w.image[te],ne[te]=xe(w,ne[te]);let me=ne[0],be=s.convert(w.format,w.colorSpace),Ae=s.convert(w.type),ue=v(w.internalFormat,be,Ae,w.colorSpace),F=w.isVideoTexture!==!0,j=fe.__version===void 0||se===!0,ie=ye.dataReady,de=A(w,me);Ce(r.TEXTURE_CUBE_MAP,w);let ae;if(pe){F&&j&&t.texStorage2D(r.TEXTURE_CUBE_MAP,de,ue,me.width,me.height);for(let te=0;te<6;te++){ae=ne[te].mipmaps;for(let Re=0;Re<ae.length;Re++){let Ge=ae[Re];w.format!==cn?be!==null?F?ie&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Ge.width,Ge.height,be,Ge.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,ue,Ge.width,Ge.height,0,Ge.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,Ge.width,Ge.height,be,Ae,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,ue,Ge.width,Ge.height,0,be,Ae,Ge.data)}}}else{if(ae=w.mipmaps,F&&j){ae.length>0&&de++;let te=oe(ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,de,ue,te.width,te.height)}for(let te=0;te<6;te++)if(X){F?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ne[te].width,ne[te].height,be,Ae,ne[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ue,ne[te].width,ne[te].height,0,be,Ae,ne[te].data);for(let Re=0;Re<ae.length;Re++){let st=ae[Re].image[te].image;F?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,st.width,st.height,be,Ae,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,ue,st.width,st.height,0,be,Ae,st.data)}}else{F?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,be,Ae,ne[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ue,be,Ae,ne[te]);for(let Re=0;Re<ae.length;Re++){let Ge=ae[Re];F?ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,be,Ae,Ge.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,ue,be,Ae,Ge.image[te])}}}g(w)&&m(r.TEXTURE_CUBE_MAP),fe.__version=ye.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ee(I,w,W,se,ye,fe){let N=s.convert(W.format,W.colorSpace),G=s.convert(W.type),$=v(W.internalFormat,N,G,W.colorSpace),pe=n.get(w),X=n.get(W);if(X.__renderTarget=w,!pe.__hasExternalTextures){let ne=Math.max(1,w.width>>fe),me=Math.max(1,w.height>>fe);ye===r.TEXTURE_3D||ye===r.TEXTURE_2D_ARRAY?t.texImage3D(ye,fe,$,ne,me,w.depth,0,N,G,null):t.texImage2D(ye,fe,$,ne,me,0,N,G,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),K(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ye,X.__webglTexture,0,R(w)):(ye===r.TEXTURE_2D||ye>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ye,X.__webglTexture,fe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ee(I,w,W){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){let se=w.depthTexture,ye=se&&se.isDepthTexture?se.type:null,fe=y(w.stencilBuffer,ye),N=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;K(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R(w),fe,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,R(w),fe,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,fe,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,I)}else{let se=w.textures;for(let ye=0;ye<se.length;ye++){let fe=se[ye],N=s.convert(fe.format,fe.colorSpace),G=s.convert(fe.type),$=v(fe.internalFormat,N,G,fe.colorSpace);K(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R(w),$,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,R(w),$,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,$,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pe(I,w,W){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=n.get(w.depthTexture);if(ye.__renderTarget=w,(!ye.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),se){if(ye.__webglInit===void 0&&(ye.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),ye.__webglTexture===void 0){ye.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,ye.__webglTexture),Ce(r.TEXTURE_CUBE_MAP,w.depthTexture);let pe=s.convert(w.depthTexture.format),X=s.convert(w.depthTexture.type),ne;w.depthTexture.format===ei?ne=r.DEPTH_COMPONENT24:w.depthTexture.format===ts&&(ne=r.DEPTH24_STENCIL8);for(let me=0;me<6;me++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ne,w.width,w.height,0,pe,X,null)}}else z(w.depthTexture,0);let fe=ye.__webglTexture,N=R(w),G=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,$=w.depthTexture.format===ts?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===ei)K(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,G,fe,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,$,G,fe,0);else if(w.depthTexture.format===ts)K(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,G,fe,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,$,G,fe,0);else throw new Error("Unknown depthTexture format")}function De(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ye)};se.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=se}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)Pe(w.__webglFramebuffer[se],I,se);else{let se=I.texture.mipmaps;se&&se.length>0?Pe(w.__webglFramebuffer[0],I,0):Pe(w.__webglFramebuffer,I,0)}else if(W){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=r.createRenderbuffer(),Ee(w.__webglDepthbuffer[se],I,!1);else{let ye=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,fe)}}else{let se=I.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Ee(w.__webglDepthbuffer,I,!1);else{let ye=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,fe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function We(I,w,W){let se=n.get(I);w!==void 0&&ee(se.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&De(I)}function ke(I){let w=I.texture,W=n.get(I),se=n.get(w);I.addEventListener("dispose",T);let ye=I.textures,fe=I.isWebGLCubeRenderTarget===!0,N=ye.length>1;if(N||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=w.version,o.memory.textures++),fe){W.__webglFramebuffer=[];for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[G]=[];for(let $=0;$<w.mipmaps.length;$++)W.__webglFramebuffer[G][$]=r.createFramebuffer()}else W.__webglFramebuffer[G]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let G=0;G<w.mipmaps.length;G++)W.__webglFramebuffer[G]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(N)for(let G=0,$=ye.length;G<$;G++){let pe=n.get(ye[G]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&K(I)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let G=0;G<ye.length;G++){let $=ye[G];W.__webglColorRenderbuffer[G]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let pe=s.convert($.format,$.colorSpace),X=s.convert($.type),ne=v($.internalFormat,pe,X,$.colorSpace,I.isXRRenderTarget===!0),me=R(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,me,ne,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.RENDERBUFFER,W.__webglColorRenderbuffer[G])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(fe){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),Ce(r.TEXTURE_CUBE_MAP,w);for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ee(W.__webglFramebuffer[G][$],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+G,$);else ee(W.__webglFramebuffer[G],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);g(w)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){for(let G=0,$=ye.length;G<$;G++){let pe=ye[G],X=n.get(pe),ne=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ne,X.__webglTexture),Ce(ne,pe),ee(W.__webglFramebuffer,I,pe,r.COLOR_ATTACHMENT0+G,ne,0),g(pe)&&m(ne)}t.unbindTexture()}else{let G=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(G=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(G,se.__webglTexture),Ce(G,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ee(W.__webglFramebuffer[$],I,w,r.COLOR_ATTACHMENT0,G,$);else ee(W.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,G,0);g(w)&&m(G),t.unbindTexture()}I.depthBuffer&&De(I)}function le(I){let w=I.textures;for(let W=0,se=w.length;W<se;W++){let ye=w[W];if(g(ye)){let fe=_(I),N=n.get(ye).__webglTexture;t.bindTexture(fe,N),m(fe),t.unbindTexture()}}}let ve=[],L=[];function B(I){if(I.samples>0){if(K(I)===!1){let w=I.textures,W=I.width,se=I.height,ye=r.COLOR_BUFFER_BIT,fe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=n.get(I),G=w.length>1;if(G)for(let pe=0;pe<w.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer);let $=I.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let pe=0;pe<w.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=r.STENCIL_BUFFER_BIT)),G){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,N.__webglColorRenderbuffer[pe]);let X=n.get(w[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,X,0)}r.blitFramebuffer(0,0,W,se,0,0,W,se,ye,r.NEAREST),c===!0&&(ve.length=0,L.length=0,ve.push(r.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ve.push(fe),L.push(fe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),G)for(let pe=0;pe<w.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,N.__webglColorRenderbuffer[pe]);let X=n.get(w[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,X,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function R(I){return Math.min(i.maxSamples,I.samples)}function K(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function q(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function xe(I,w){let W=I.colorSpace,se=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==qt&&W!==Ai&&(ot.getTransfer(W)===pt?(se!==cn||ye!==vn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",W)),w}function oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=Me,this.rebindTextures=We,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=K,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bg(r,e){function t(n,i=Ai){let s,o=ot.getTransfer(i);if(n===vn)return r.UNSIGNED_BYTE;if(n===uc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return r.BYTE;if(n===Mu)return r.SHORT;if(n===_r)return r.UNSIGNED_SHORT;if(n===hc)return r.INT;if(n===Nn)return r.UNSIGNED_INT;if(n===an)return r.FLOAT;if(n===Un)return r.HALF_FLOAT;if(n===Tu)return r.ALPHA;if(n===wu)return r.RGB;if(n===cn)return r.RGBA;if(n===ei)return r.DEPTH_COMPONENT;if(n===ts)return r.DEPTH_STENCIL;if(n===dc)return r.RED;if(n===Lo)return r.RED_INTEGER;if(n===Ls)return r.RG;if(n===pc)return r.RG_INTEGER;if(n===mc)return r.RGBA_INTEGER;if(n===Do||n===No||n===Uo||n===Fo)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Do)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Do)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===_c||n===vc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===bc||n===Sc||n===Tc||n===wc||n===Ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yc||n===Mc)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return s.COMPRESSED_R11_EAC;if(n===Tc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return s.COMPRESSED_RG11_EAC;if(n===Ac)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ec)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Gc||n===Hc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vc)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends Ln{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Vd,m={},_=t.getContextAttributes(),v=null,y=null,A=[],S=[],T=new _e,M=null,b=new At;b.viewport=new mt;let E=new At;E.viewport=new mt;let C=[b,E],U=new sc,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=A[Y];return Q===void 0&&(Q=new nr,A[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=A[Y];return Q===void 0&&(Q=new nr,A[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=A[Y];return Q===void 0&&(Q=new nr,A[Y]=Q),Q.getHandSpace()};function z(Y){let Q=S.indexOf(Y.inputSource);if(Q===-1)return;let ee=A[Q];ee!==void 0&&(ee.update(Y.inputSource,Y.frame,l||o),ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<A.length;Y++){let Q=S[Y];Q!==null&&(S[Y]=null,A[Y].disconnect(Q))}O=null,V=null,g.reset();for(let Y in m)delete m[Y];e.setRenderTarget(v),d=null,h=null,f=null,i=null,y=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Ee=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?ts:ei,Ee=_.stencil?vr:Nn);let De={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(De),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Yt(h.textureWidth,h.textureHeight,{format:cn,type:vn,depthTexture:new Hi(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yt(d.framebufferWidth,d.framebufferHeight,{format:cn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Y){for(let Q=0;Q<Y.removed.length;Q++){let ee=Y.removed[Q],Ee=S.indexOf(ee);Ee>=0&&(S[Ee]=null,A[Ee].disconnect(ee))}for(let Q=0;Q<Y.added.length;Q++){let ee=Y.added[Q],Ee=S.indexOf(ee);if(Ee===-1){for(let De=0;De<A.length;De++)if(De>=S.length){S.push(ee),Ee=De;break}else if(S[De]===null){S[De]=ee,Ee=De;break}if(Ee===-1)break}let Pe=A[Ee];Pe&&Pe.connect(ee)}}let Me=new D,ge=new D;function Te(Y,Q,ee){Me.setFromMatrixPosition(Q.matrixWorld),ge.setFromMatrixPosition(ee.matrixWorld);let Ee=Me.distanceTo(ge),Pe=Q.projectionMatrix.elements,De=ee.projectionMatrix.elements,We=Pe[14]/(Pe[10]-1),ke=Pe[14]/(Pe[10]+1),le=(Pe[9]+1)/Pe[5],ve=(Pe[9]-1)/Pe[5],L=(Pe[8]-1)/Pe[0],B=(De[8]+1)/De[0],R=We*L,K=We*B,q=Ee/(-L+B),xe=q*-L;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xe),Y.translateZ(q),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let oe=We+q,I=ke+q,w=R-xe,W=K+(Ee-xe),se=le*ke/I*oe,ye=ve*ke/I*oe;Y.projectionMatrix.makePerspective(w,W,se,ye,oe,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ie(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Q=Y.near,ee=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),U.near=E.near=b.near=Q,U.far=E.far=b.far=ee,(O!==U.near||V!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=Y.layers.mask|6,b.layers.mask=U.layers.mask&-5,E.layers.mask=U.layers.mask&-3;let Ee=Y.parent,Pe=U.cameras;Ie(U,Ee);for(let De=0;De<Pe.length;De++)Ie(Pe[De],Ee);Pe.length===2?Te(U,b,E):U.projectionMatrix.copy(b.projectionMatrix),Ce(Y,U,Ee)};function Ce(Y,Q,ee){ee===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let Be=null;function Z(Y,Q){if(u=Q.getViewerPose(l||o),p=Q,u!==null){let ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ee=!1;ee.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let ke=0;ke<ee.length;ke++){let le=ee[ke],ve=null;if(d!==null)ve=d.getViewport(le);else{let B=f.getViewSubImage(h,le);ve=B.viewport,ke===0&&(e.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(y))}let L=C[ke];L===void 0&&(L=new At,L.layers.enable(ke),L.viewport=new mt,C[ke]=L),L.matrix.fromArray(le.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(le.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(ve.x,ve.y,ve.width,ve.height),ke===0&&(U.matrix.copy(L.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(L)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ke=f.getDepthInformation(ee[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,i.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ke=0;ke<ee.length;ke++){let le=ee[ke].camera;if(le){let ve=m[le];ve||(ve=new lo,m[le]=ve);let L=f.getCameraImage(le);ve.sourceTexture=L}}}}for(let ee=0;ee<A.length;ee++){let Ee=S[ee],Pe=A[ee];Ee!==null&&Pe!==void 0&&Pe.update(Ee,Q,l||o)}Be&&Be(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let we=new xg;we.setAnimationLoop(Z),this.setAnimationLoop=function(Y){Be=Y},this.dispose=function(){}}},Sr=new Zt,Ob=new Ve;function Bb(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sd(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,v,y){m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Sr.copy(y),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),g.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(Sr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zb(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(p(_),y=u(_),i[_.id]=y,_.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(_,A);let S=e.render.frame;s[_.id]!==S&&(h(_),s[_.id]=S)}function u(_){let v=f();_.__bindingPointIndex=v;let y=r.createBuffer(),A=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,A,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=i[_.id],y=_.uniforms,A=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=M.length;b<E;b++){let C=M[b];if(d(C,S,b,A)===!0){let U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],V=0;for(let z=0;z<O.length;z++){let k=O[z],H=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,U+V,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,V),V+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,v,y,A){let S=_.value,T=v+"_"+y;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let M=A[T];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return A[T]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function p(_){let v=_.uniforms,y=0,A=16;for(let T=0,M=v.length;T<M;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,C=b.length;E<C;E++){let U=b[E],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,z=O.length;V<z;V++){let k=O[V],H=x(k),Me=y%A,ge=Me%H.boundary,Te=Me+ge;y+=ge,Te!==0&&A-Te<H.storage&&(y+=A-Te),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=H.storage}}}let S=y%A;return S>0&&(y+=A-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}var kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Vb(){return Ei===null&&(Ei=new on(kb,16,16,Ls,Un),Ei.name="DFG_LUT",Ei.minFilter=dt,Ei.magFilter=dt,Ei.wrapS=$t,Ei.wrapT=$t,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Hd=class{constructor(e={}){let{canvas:t=yd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([mc,pc,Lo]),m=new Set([vn,Nn,_r,vr,uc,fc]),_=new Uint32Array(4),v=new Int32Array(4),y=null,A=null,S=[],T=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,E=!1;this._outputColorSpace=Tt;let C=0,U=0,O=null,V=-1,z=null,k=new mt,H=new mt,Me=null,ge=new Se(0),Te=0,Ie=t.width,Ce=t.height,Be=1,Z=null,we=null,Y=new mt(0,0,Ie,Ce),Q=new mt(0,0,Ie,Ce),ee=!1,Ee=new Gi,Pe=!1,De=!1,We=new Ve,ke=new D,le=new mt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function B(){return O===null?Be:1}let R=n;function K(P,J){return t.getContext(P,J)}try{let P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",st,!1),R===null){let J="webgl2";if(R=K(J,P),R===null)throw K(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw qe("WebGLRenderer: "+P.message),P}let q,xe,oe,I,w,W,se,ye,fe,N,G,$,pe,X,ne,me,be,Ae,ue,F,j,ie,de;function ae(){q=new Jy(R),q.init(),j=new bg(R,q),xe=new Gy(R,q,e,j),oe=new Db(R,q),xe.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),I=new Qy(R),w=new vb,W=new Nb(R,q,oe,w,xe,j,I),se=new Ky(b),ye=new s_(R),ie=new ky(R,ye),fe=new jy(R,ye,I,ie),N=new tM(R,fe,ye,ie,I),Ae=new eM(R,xe,W),ne=new Hy(w),G=new _b(b,se,q,xe,ie,ne),$=new Bb(b,w),pe=new Mb,X=new Eb(q),be=new zy(b,se,oe,N,p,c),me=new Lb(b,N,xe),de=new zb(R,I,xe,oe),ue=new Vy(R,q,I),F=new $y(R,q,I),I.programs=G.programs,b.capabilities=xe,b.extensions=q,b.properties=w,b.renderLists=pe,b.shadowMap=me,b.state=oe,b.info=I}ae(),x!==vn&&(M=new iM(x,t.width,t.height,i,s));let te=new Gd(b,R);this.xr=te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(P){P!==void 0&&(Be=P,this.setSize(Ie,Ce,!1))},this.getSize=function(P){return P.set(Ie,Ce)},this.setSize=function(P,J,he=!0){if(te.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=P,Ce=J,t.width=Math.floor(P*Be),t.height=Math.floor(J*Be),he===!0&&(t.style.width=P+"px",t.style.height=J+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(Ie*Be,Ce*Be).floor()},this.setDrawingBufferSize=function(P,J,he){Ie=P,Ce=J,Be=he,t.width=Math.floor(P*he),t.height=Math.floor(J*he),this.setViewport(0,0,P,J)},this.setEffects=function(P){if(x===vn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let J=0;J<P.length;J++)if(P[J].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(Y)},this.setViewport=function(P,J,he,ce){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,J,he,ce),oe.viewport(k.copy(Y).multiplyScalar(Be).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,J,he,ce){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,J,he,ce),oe.scissor(H.copy(Q).multiplyScalar(Be).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){oe.setScissorTest(ee=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){we=P},this.getClearColor=function(P){return P.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(P=!0,J=!0,he=!0){let ce=0;if(P){let re=!1;if(O!==null){let Fe=O.texture.format;re=g.has(Fe)}if(re){let Fe=O.texture.type,ze=m.has(Fe),Oe=be.getClearColor(),He=be.getClearAlpha(),Ke=Oe.r,tt=Oe.g,rt=Oe.b;ze?(_[0]=Ke,_[1]=tt,_[2]=rt,_[3]=He,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=Ke,v[1]=tt,v[2]=rt,v[3]=He,R.clearBufferiv(R.COLOR,0,v))}else ce|=R.COLOR_BUFFER_BIT}J&&(ce|=R.DEPTH_BUFFER_BIT),he&&(ce|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&R.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",st,!1),be.dispose(),pe.dispose(),X.dispose(),w.dispose(),se.dispose(),N.dispose(),ie.dispose(),de.dispose(),G.dispose(),te.dispose(),te.removeEventListener("sessionstart",Lp),te.removeEventListener("sessionend",Dp),Fs.stop()};function Re(P){P.preventDefault(),io("WebGLRenderer: Context Lost."),E=!0}function Ge(){io("WebGLRenderer: Context Restored."),E=!1;let P=I.autoReset,J=me.enabled,he=me.autoUpdate,ce=me.needsUpdate,re=me.type;ae(),I.autoReset=P,me.enabled=J,me.autoUpdate=he,me.needsUpdate=ce,me.type=re}function st(P){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function je(P){let J=P.target;J.removeEventListener("dispose",je),Nt(J)}function Nt(P){en(P),w.remove(P)}function en(P){let J=w.get(P).programs;J!==void 0&&(J.forEach(function(he){G.releaseProgram(he)}),P.isShaderMaterial&&G.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,he,ce,re,Fe){J===null&&(J=ve);let ze=re.isMesh&&re.matrixWorld.determinant()<0,Oe=ix(P,J,he,ce,re);oe.setMaterial(ce,ze);let He=he.index,Ke=1;if(ce.wireframe===!0){if(He=fe.getWireframeAttribute(he),He===void 0)return;Ke=2}let tt=he.drawRange,rt=he.attributes.position,Je=tt.start*Ke,vt=(tt.start+tt.count)*Ke;Fe!==null&&(Je=Math.max(Je,Fe.start*Ke),vt=Math.min(vt,(Fe.start+Fe.count)*Ke)),He!==null?(Je=Math.max(Je,0),vt=Math.min(vt,He.count)):rt!=null&&(Je=Math.max(Je,0),vt=Math.min(vt,rt.count));let Ut=vt-Je;if(Ut<0||Ut===1/0)return;ie.setup(re,ce,Oe,he,He);let Pt,yt=ue;if(He!==null&&(Pt=ye.get(He),yt=F,yt.setIndex(Pt)),re.isMesh)ce.wireframe===!0?(oe.setLineWidth(ce.wireframeLinewidth*B()),yt.setMode(R.LINES)):yt.setMode(R.TRIANGLES);else if(re.isLine){let tn=ce.linewidth;tn===void 0&&(tn=1),oe.setLineWidth(tn*B()),re.isLineSegments?yt.setMode(R.LINES):re.isLineLoop?yt.setMode(R.LINE_LOOP):yt.setMode(R.LINE_STRIP)}else re.isPoints?yt.setMode(R.POINTS):re.isSprite&&yt.setMode(R.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)so("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let tn=re._multiDrawStarts,Xe=re._multiDrawCounts,An=re._multiDrawCount,ht=He?ye.get(He).bytesPerElement:1,Zn=w.get(ce).currentProgram.getUniforms();for(let di=0;di<An;di++)Zn.setValue(R,"_gl_DrawID",di),yt.render(tn[di]/ht,Xe[di])}else if(re.isInstancedMesh)yt.renderInstances(Je,Ut,re.count);else if(he.isInstancedBufferGeometry){let tn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Xe=Math.min(he.instanceCount,tn);yt.renderInstances(Je,Ut,Xe)}else yt.render(Je,Ut)};function ul(P,J,he){P.transparent===!0&&P.side===_n&&P.forceSinglePass===!1?(P.side=Jt,P.needsUpdate=!0,dl(P,J,he),P.side=Gn,P.needsUpdate=!0,dl(P,J,he),P.side=_n):dl(P,J,he)}this.compile=function(P,J,he=null){he===null&&(he=P),A=X.get(he),A.init(J),T.push(A),he.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(A.pushLight(re),re.castShadow&&A.pushShadow(re))}),P!==he&&P.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(A.pushLight(re),re.castShadow&&A.pushShadow(re))}),A.setupLights();let ce=new Set;return P.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let ze=0;ze<Fe.length;ze++){let Oe=Fe[ze];ul(Oe,he,re),ce.add(Oe)}else ul(Fe,he,re),ce.add(Fe)}),A=T.pop(),ce},this.compileAsync=function(P,J,he=null){let ce=this.compile(P,J,he);return new Promise(re=>{function Fe(){if(ce.forEach(function(ze){w.get(ze).currentProgram.isReady()&&ce.delete(ze)}),ce.size===0){re(P);return}setTimeout(Fe,10)}q.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Hu=null;function nx(P){Hu&&Hu(P)}function Lp(){Fs.stop()}function Dp(){Fs.start()}let Fs=new xg;Fs.setAnimationLoop(nx),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(P){Hu=P,te.setAnimationLoop(P),P===null?Fs.stop():Fs.start()},te.addEventListener("sessionstart",Lp),te.addEventListener("sessionend",Dp),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;let he=te.enabled===!0&&te.isPresenting===!0,ce=M!==null&&(O===null||he)&&M.begin(b,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(J),J=te.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,J,O),A=X.get(P,T.length),A.init(J),T.push(A),We.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Ee.setFromProjectionMatrix(We,bn,J.reversedDepth),De=this.localClippingEnabled,Pe=ne.init(this.clippingPlanes,De),y=pe.get(P,S.length),y.init(),S.push(y),te.enabled===!0&&te.isPresenting===!0){let ze=b.xr.getDepthSensingMesh();ze!==null&&Wu(ze,J,-1/0,b.sortObjects)}Wu(P,J,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(Z,we),L=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,L&&be.addToRenderList(y,P),this.info.render.frame++,Pe===!0&&ne.beginShadows();let re=A.state.shadowsArray;if(me.render(re,P,J),Pe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ce&&M.hasRenderPass())===!1){let ze=y.opaque,Oe=y.transmissive;if(A.setupLights(),J.isArrayCamera){let He=J.cameras;if(Oe.length>0)for(let Ke=0,tt=He.length;Ke<tt;Ke++){let rt=He[Ke];Up(ze,Oe,P,rt)}L&&be.render(P);for(let Ke=0,tt=He.length;Ke<tt;Ke++){let rt=He[Ke];Np(y,P,rt,rt.viewport)}}else Oe.length>0&&Up(ze,Oe,P,J),L&&be.render(P),Np(y,P,J)}O!==null&&U===0&&(W.updateMultisampleRenderTarget(O),W.updateRenderTargetMipmap(O)),ce&&M.end(b),P.isScene===!0&&P.onAfterRender(b,P,J),ie.resetDefaultState(),V=-1,z=null,T.pop(),T.length>0?(A=T[T.length-1],Pe===!0&&ne.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Wu(P,J,he,ce){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)he=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ee.intersectsSprite(P)){ce&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(We);let ze=N.update(P),Oe=P.material;Oe.visible&&y.push(P,ze,Oe,he,le.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ee.intersectsObject(P))){let ze=N.update(P),Oe=P.material;if(ce&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),le.copy(ze.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(We)),Array.isArray(Oe)){let He=ze.groups;for(let Ke=0,tt=He.length;Ke<tt;Ke++){let rt=He[Ke],Je=Oe[rt.materialIndex];Je&&Je.visible&&y.push(P,ze,Je,he,le.z,rt)}}else Oe.visible&&y.push(P,ze,Oe,he,le.z,null)}}let Fe=P.children;for(let ze=0,Oe=Fe.length;ze<Oe;ze++)Wu(Fe[ze],J,he,ce)}function Np(P,J,he,ce){let{opaque:re,transmissive:Fe,transparent:ze}=P;A.setupLightsView(he),Pe===!0&&ne.setGlobalState(b.clippingPlanes,he),ce&&oe.viewport(k.copy(ce)),re.length>0&&fl(re,J,he),Fe.length>0&&fl(Fe,J,he),ze.length>0&&fl(ze,J,he),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Up(P,J,he,ce){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ce.id]===void 0){let Je=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ce.id]=new Yt(1,1,{generateMipmaps:!0,type:Je?Un:vn,minFilter:hn,samples:Math.max(4,xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Fe=A.state.transmissionRenderTarget[ce.id],ze=ce.viewport||k;Fe.setSize(ze.z*b.transmissionResolutionScale,ze.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget(),He=b.getActiveCubeFace(),Ke=b.getActiveMipmapLevel();b.setRenderTarget(Fe),b.getClearColor(ge),Te=b.getClearAlpha(),Te<1&&b.setClearColor(16777215,.5),b.clear(),L&&be.render(he);let tt=b.toneMapping;b.toneMapping=Xn;let rt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),A.setupLightsView(ce),Pe===!0&&ne.setGlobalState(b.clippingPlanes,ce),fl(P,he,ce),W.updateMultisampleRenderTarget(Fe),W.updateRenderTargetMipmap(Fe),q.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let vt=0,Ut=J.length;vt<Ut;vt++){let Pt=J[vt],{object:yt,geometry:tn,material:Xe,group:An}=Pt;if(Xe.side===_n&&yt.layers.test(ce.layers)){let ht=Xe.side;Xe.side=Jt,Xe.needsUpdate=!0,Fp(yt,he,ce,tn,Xe,An),Xe.side=ht,Xe.needsUpdate=!0,Je=!0}}Je===!0&&(W.updateMultisampleRenderTarget(Fe),W.updateRenderTargetMipmap(Fe))}b.setRenderTarget(Oe,He,Ke),b.setClearColor(ge,Te),rt!==void 0&&(ce.viewport=rt),b.toneMapping=tt}function fl(P,J,he){let ce=J.isScene===!0?J.overrideMaterial:null;for(let re=0,Fe=P.length;re<Fe;re++){let ze=P[re],{object:Oe,geometry:He,group:Ke}=ze,tt=ze.material;tt.allowOverride===!0&&ce!==null&&(tt=ce),Oe.layers.test(he.layers)&&Fp(Oe,J,he,He,tt,Ke)}}function Fp(P,J,he,ce,re,Fe){P.onBeforeRender(b,J,he,ce,re,Fe),P.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),re.onBeforeRender(b,J,he,ce,P,Fe),re.transparent===!0&&re.side===_n&&re.forceSinglePass===!1?(re.side=Jt,re.needsUpdate=!0,b.renderBufferDirect(he,J,ce,re,P,Fe),re.side=Gn,re.needsUpdate=!0,b.renderBufferDirect(he,J,ce,re,P,Fe),re.side=_n):b.renderBufferDirect(he,J,ce,re,P,Fe),P.onAfterRender(b,J,he,ce,re,Fe)}function dl(P,J,he){J.isScene!==!0&&(J=ve);let ce=w.get(P),re=A.state.lights,Fe=A.state.shadowsArray,ze=re.state.version,Oe=G.getParameters(P,re.state,Fe,J,he),He=G.getProgramCacheKey(Oe),Ke=ce.programs;ce.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?J.environment:null,ce.fog=J.fog;let tt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ce.envMap=se.get(P.envMap||ce.environment,tt),ce.envMapRotation=ce.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",je),Ke=new Map,ce.programs=Ke);let rt=Ke.get(He);if(rt!==void 0){if(ce.currentProgram===rt&&ce.lightsStateVersion===ze)return Bp(P,Oe),rt}else Oe.uniforms=G.getUniforms(P),P.onBeforeCompile(Oe,b),rt=G.acquireProgram(Oe,He),Ke.set(He,rt),ce.uniforms=Oe.uniforms;let Je=ce.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=ne.uniform),Bp(P,Oe),ce.needsLights=rx(P),ce.lightsStateVersion=ze,ce.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.lightProbe.value=re.state.probe,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ce.currentProgram=rt,ce.uniformsList=null,rt}function Op(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=ko.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function Bp(P,J){let he=w.get(P);he.outputColorSpace=J.outputColorSpace,he.batching=J.batching,he.batchingColor=J.batchingColor,he.instancing=J.instancing,he.instancingColor=J.instancingColor,he.instancingMorph=J.instancingMorph,he.skinning=J.skinning,he.morphTargets=J.morphTargets,he.morphNormals=J.morphNormals,he.morphColors=J.morphColors,he.morphTargetsCount=J.morphTargetsCount,he.numClippingPlanes=J.numClippingPlanes,he.numIntersection=J.numClipIntersection,he.vertexAlphas=J.vertexAlphas,he.vertexTangents=J.vertexTangents,he.toneMapping=J.toneMapping}function ix(P,J,he,ce,re){J.isScene!==!0&&(J=ve),W.resetTextureUnits();let Fe=J.fog,ze=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?J.environment:null,Oe=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:qt,He=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Ke=se.get(ce.envMap||ze,He),tt=ce.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,rt=!!he.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Je=!!he.morphAttributes.position,vt=!!he.morphAttributes.normal,Ut=!!he.morphAttributes.color,Pt=Xn;ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Pt=b.toneMapping);let yt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,tn=yt!==void 0?yt.length:0,Xe=w.get(ce),An=A.state.lights;if(Pe===!0&&(De===!0||P!==z)){let Wt=P===z&&ce.id===V;ne.setState(ce,P,Wt)}let ht=!1;ce.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==An.state.version||Xe.outputColorSpace!==Oe||re.isBatchedMesh&&Xe.batching===!1||!re.isBatchedMesh&&Xe.batching===!0||re.isBatchedMesh&&Xe.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Xe.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Xe.instancing===!1||!re.isInstancedMesh&&Xe.instancing===!0||re.isSkinnedMesh&&Xe.skinning===!1||!re.isSkinnedMesh&&Xe.skinning===!0||re.isInstancedMesh&&Xe.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Xe.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Xe.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Xe.instancingMorph===!1&&re.morphTexture!==null||Xe.envMap!==Ke||ce.fog===!0&&Xe.fog!==Fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ne.numPlanes||Xe.numIntersection!==ne.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==rt||Xe.morphTargets!==Je||Xe.morphNormals!==vt||Xe.morphColors!==Ut||Xe.toneMapping!==Pt||Xe.morphTargetsCount!==tn)&&(ht=!0):(ht=!0,Xe.__version=ce.version);let Zn=Xe.currentProgram;ht===!0&&(Zn=dl(ce,J,re));let di=!1,Os=!1,Rr=!1,Mt=Zn.getUniforms(),jt=Xe.uniforms;if(oe.useProgram(Zn.program)&&(di=!0,Os=!0,Rr=!0),ce.id!==V&&(V=ce.id,Os=!0),di||z!==P){oe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Mt.setValue(R,"projectionMatrix",P.projectionMatrix),Mt.setValue(R,"viewMatrix",P.matrixWorldInverse);let rs=Mt.map.cameraPosition;rs!==void 0&&rs.setValue(R,ke.setFromMatrixPosition(P.matrixWorld)),xe.logarithmicDepthBuffer&&Mt.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Mt.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),z!==P&&(z=P,Os=!0,Rr=!0)}if(Xe.needsLights&&(An.state.directionalShadowMap.length>0&&Mt.setValue(R,"directionalShadowMap",An.state.directionalShadowMap,W),An.state.spotShadowMap.length>0&&Mt.setValue(R,"spotShadowMap",An.state.spotShadowMap,W),An.state.pointShadowMap.length>0&&Mt.setValue(R,"pointShadowMap",An.state.pointShadowMap,W)),re.isSkinnedMesh){Mt.setOptional(R,re,"bindMatrix"),Mt.setOptional(R,re,"bindMatrixInverse");let Wt=re.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Mt.setValue(R,"boneTexture",Wt.boneTexture,W))}re.isBatchedMesh&&(Mt.setOptional(R,re,"batchingTexture"),Mt.setValue(R,"batchingTexture",re._matricesTexture,W),Mt.setOptional(R,re,"batchingIdTexture"),Mt.setValue(R,"batchingIdTexture",re._indirectTexture,W),Mt.setOptional(R,re,"batchingColorTexture"),re._colorsTexture!==null&&Mt.setValue(R,"batchingColorTexture",re._colorsTexture,W));let ss=he.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&Ae.update(re,he,Zn),(Os||Xe.receiveShadow!==re.receiveShadow)&&(Xe.receiveShadow=re.receiveShadow,Mt.setValue(R,"receiveShadow",re.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&J.environment!==null&&(jt.envMapIntensity.value=J.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Vb()),Os&&(Mt.setValue(R,"toneMappingExposure",b.toneMappingExposure),Xe.needsLights&&sx(jt,Rr),Fe&&ce.fog===!0&&$.refreshFogUniforms(jt,Fe),$.refreshMaterialUniforms(jt,ce,Be,Ce,A.state.transmissionRenderTarget[P.id]),ko.upload(R,Op(Xe),jt,W)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ko.upload(R,Op(Xe),jt,W),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Mt.setValue(R,"center",re.center),Mt.setValue(R,"modelViewMatrix",re.modelViewMatrix),Mt.setValue(R,"normalMatrix",re.normalMatrix),Mt.setValue(R,"modelMatrix",re.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Wt=ce.uniformsGroups;for(let rs=0,Ir=Wt.length;rs<Ir;rs++){let zp=Wt[rs];de.update(zp,Zn),de.bind(zp,Zn)}}return Zn}function sx(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function rx(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,J,he){let ce=w.get(P);ce.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),w.get(P.texture).__webglTexture=J,w.get(P.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:he,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,J){let he=w.get(P);he.__webglFramebuffer=J,he.__useDefaultFramebuffer=J===void 0};let ox=R.createFramebuffer();this.setRenderTarget=function(P,J=0,he=0){O=P,C=J,U=he;let ce=null,re=!1,Fe=!1;if(P){let Oe=w.get(P);if(Oe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(R.FRAMEBUFFER,Oe.__webglFramebuffer),k.copy(P.viewport),H.copy(P.scissor),Me=P.scissorTest,oe.viewport(k),oe.scissor(H),oe.setScissorTest(Me),V=-1;return}else if(Oe.__webglFramebuffer===void 0)W.setupRenderTarget(P);else if(Oe.__hasExternalTextures)W.rebindTextures(P,w.get(P.texture).__webglTexture,w.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let tt=P.depthTexture;if(Oe.__boundDepthTexture!==tt){if(tt!==null&&w.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(P)}}let He=P.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let Ke=w.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?ce=Ke[J][he]:ce=Ke[J],re=!0):P.samples>0&&W.useMultisampledRTT(P)===!1?ce=w.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?ce=Ke[he]:ce=Ke,k.copy(P.viewport),H.copy(P.scissor),Me=P.scissorTest}else k.copy(Y).multiplyScalar(Be).floor(),H.copy(Q).multiplyScalar(Be).floor(),Me=ee;if(he!==0&&(ce=ox),oe.bindFramebuffer(R.FRAMEBUFFER,ce)&&oe.drawBuffers(P,ce),oe.viewport(k),oe.scissor(H),oe.setScissorTest(Me),re){let Oe=w.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,Oe.__webglTexture,he)}else if(Fe){let Oe=J;for(let He=0;He<P.textures.length;He++){let Ke=w.get(P.textures[He]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+He,Ke.__webglTexture,he,Oe)}}else if(P!==null&&he!==0){let Oe=w.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,he)}V=-1},this.readRenderTargetPixels=function(P,J,he,ce,re,Fe,ze,Oe=0){if(!(P&&P.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He){oe.bindFramebuffer(R.FRAMEBUFFER,He);try{let Ke=P.textures[Oe],tt=Ke.format,rt=Ke.type;if(P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),!xe.textureFormatReadable(tt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(rt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-ce&&he>=0&&he<=P.height-re&&R.readPixels(J,he,ce,re,j.convert(tt),j.convert(rt),Fe)}finally{let Ke=O!==null?w.get(O).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,J,he,ce,re,Fe,ze,Oe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He)if(J>=0&&J<=P.width-ce&&he>=0&&he<=P.height-re){oe.bindFramebuffer(R.FRAMEBUFFER,He);let Ke=P.textures[Oe],tt=Ke.format,rt=Ke.type;if(P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),!xe.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.bufferData(R.PIXEL_PACK_BUFFER,Fe.byteLength,R.STREAM_READ),R.readPixels(J,he,ce,re,j.convert(tt),j.convert(rt),0);let vt=O!==null?w.get(O).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,vt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await z0(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Fe),R.deleteBuffer(Je),R.deleteSync(Ut),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,J=null,he=0){let ce=Math.pow(2,-he),re=Math.floor(P.image.width*ce),Fe=Math.floor(P.image.height*ce),ze=J!==null?J.x:0,Oe=J!==null?J.y:0;W.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,he,0,0,ze,Oe,re,Fe),oe.unbindTexture()};let ax=R.createFramebuffer(),cx=R.createFramebuffer();this.copyTextureToTexture=function(P,J,he=null,ce=null,re=0,Fe=0){let ze,Oe,He,Ke,tt,rt,Je,vt,Ut,Pt=P.isCompressedTexture?P.mipmaps[Fe]:P.image;if(he!==null)ze=he.max.x-he.min.x,Oe=he.max.y-he.min.y,He=he.isBox3?he.max.z-he.min.z:1,Ke=he.min.x,tt=he.min.y,rt=he.isBox3?he.min.z:0;else{let jt=Math.pow(2,-re);ze=Math.floor(Pt.width*jt),Oe=Math.floor(Pt.height*jt),P.isDataArrayTexture?He=Pt.depth:P.isData3DTexture?He=Math.floor(Pt.depth*jt):He=1,Ke=0,tt=0,rt=0}ce!==null?(Je=ce.x,vt=ce.y,Ut=ce.z):(Je=0,vt=0,Ut=0);let yt=j.convert(J.format),tn=j.convert(J.type),Xe;J.isData3DTexture?(W.setTexture3D(J,0),Xe=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(W.setTexture2DArray(J,0),Xe=R.TEXTURE_2D_ARRAY):(W.setTexture2D(J,0),Xe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);let An=R.getParameter(R.UNPACK_ROW_LENGTH),ht=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Zn=R.getParameter(R.UNPACK_SKIP_PIXELS),di=R.getParameter(R.UNPACK_SKIP_ROWS),Os=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Pt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,tt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rt);let Rr=P.isDataArrayTexture||P.isData3DTexture,Mt=J.isDataArrayTexture||J.isData3DTexture;if(P.isDepthTexture){let jt=w.get(P),ss=w.get(J),Wt=w.get(jt.__renderTarget),rs=w.get(ss.__renderTarget);oe.bindFramebuffer(R.READ_FRAMEBUFFER,Wt.__webglFramebuffer),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let Ir=0;Ir<He;Ir++)Rr&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,w.get(P).__webglTexture,re,rt+Ir),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,w.get(J).__webglTexture,Fe,Ut+Ir)),R.blitFramebuffer(Ke,tt,ze,Oe,Je,vt,ze,Oe,R.DEPTH_BUFFER_BIT,R.NEAREST);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(re!==0||P.isRenderTargetTexture||w.has(P)){let jt=w.get(P),ss=w.get(J);oe.bindFramebuffer(R.READ_FRAMEBUFFER,ax),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,cx);for(let Wt=0;Wt<He;Wt++)Rr?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,jt.__webglTexture,re,rt+Wt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,jt.__webglTexture,re),Mt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ss.__webglTexture,Fe,Ut+Wt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ss.__webglTexture,Fe),re!==0?R.blitFramebuffer(Ke,tt,ze,Oe,Je,vt,ze,Oe,R.COLOR_BUFFER_BIT,R.NEAREST):Mt?R.copyTexSubImage3D(Xe,Fe,Je,vt,Ut+Wt,Ke,tt,ze,Oe):R.copyTexSubImage2D(Xe,Fe,Je,vt,Ke,tt,ze,Oe);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Mt?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(Xe,Fe,Je,vt,Ut,ze,Oe,He,yt,tn,Pt.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(Xe,Fe,Je,vt,Ut,ze,Oe,He,yt,Pt.data):R.texSubImage3D(Xe,Fe,Je,vt,Ut,ze,Oe,He,yt,tn,Pt):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Fe,Je,vt,ze,Oe,yt,tn,Pt.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Fe,Je,vt,Pt.width,Pt.height,yt,Pt.data):R.texSubImage2D(R.TEXTURE_2D,Fe,Je,vt,ze,Oe,yt,tn,Pt);R.pixelStorei(R.UNPACK_ROW_LENGTH,An),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ht),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zn),R.pixelStorei(R.UNPACK_SKIP_ROWS,di),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Os),Fe===0&&J.generateMipmaps&&R.generateMipmap(Xe),oe.unbindTexture()},this.initRenderTarget=function(P){w.get(P).__webglFramebuffer===void 0&&W.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?W.setTextureCube(P,0):P.isData3DTexture?W.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?W.setTexture2DArray(P,0):W.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){C=0,U=0,O=null,oe.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function On(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new Ye,l=0;for(let u=0;u<r.length;++u){let f=r[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,f=[];for(let h=0;h<r.length;++h){let d=r[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=r[h].attributes.position.count}c.setIndex(f)}for(let u in s){let f=Sg(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let p=Sg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Sg(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let u=r[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Qe(o,t,n),c=0;for(let l=0;l<r.length;++l){let u=r[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let x=u.getComponent(h,p);a.setComponent(h+f,p,x)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Wd(r,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===yr||e===Oo){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===yr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Tg(){let r=new ft,e=Math.PI,t=16762717,n=16772038,i=15980462,s=7092517,o=1189683,a=484448,c=11694386,l=11739440,u=[],f=[],h=[],d=[],p=new Map,x=new Ve;function g(b,E,C,U,O,V=u){b.index&&(b=b.toNonIndexed()),b.translate(C,U,O).applyMatrix4(x),p.has(E)||p.set(E,new Se(E));let z=p.get(E),k=new Float32Array(b.attributes.position.count*3);for(let H=0;H<k.length;H+=3)z.toArray(k,H);b.setAttribute("color",new Qe(k,3)),b.deleteAttribute("uv"),V.push(b)}function m(b,E,C,U,O,V,z,k,H=0){g(new bt(O,V,z).rotateY(H),b,E,C,U,k)}function _(b,E,C,U,O,V,z,k=O,H=24,Me=1){g(new _t(k,O,V,H).scale(1,1,Me),b,E,C,U,z)}function v(b,E,C,U,O,V,z,k,H=0){g(new Ot(1,10,6).scale(O,V,z).rotateZ(H),b,E,C,U,k)}function y(b,E,C,U,O,V,z,k=e*2){g(new Kt(O,V,5,k===e?20:32,k),b,E,C,U,z)}function A(b,E,C,U,O){_(i,b,C+U/2,E,O,U,u,O*.88,12);for(let[V,z,k]of[[0,1.42,s],[.045,1.42,n],[.09,1.18,t],[U-.095,1.04,t],[U-.045,1.29,n],[U,1.48,c]])_(k,b,C+V,E,O*z,.047,k===t?f:u,O*z,12)}_(o,0,.049,0,1.87,.098,u,1.92,72),_(t,0,.092,0,1.915,.026,f,1.925,72),_(2009526,0,.113,0,1.903,.025,d,1.903,72),_(a,0,.206,-.215,1.71,.18,u,1.76,64,.635),_(t,0,.283,-.215,1.762,.034,f,1.782,64,.635),_(i,0,.328,-.215,1.777,.064,u,1.768,64,.635);for(let b=0;b<5;b++){let E=.874+.16*b,C=.36-b*.047;m(n,0,(C+.12)/2,E,1.19,C-.12,.18),m(c,0,C-.009,E+.095,1.196,.017,.018,f),m(l,0,C-.01,E,.747,.036,.183);for(let U of[-1,1])m(t,U*.35,C+.01,E,.017,.005,.174)}m(l,0,.364,.31,.747,.012,1.01),m(t,0,.373,-.173,.715,.008,.019);for(let b of[-1,1]){m(t,.35*b,.373,.31,.018,.008,1.01);for(let E=0;E<17;E++){let C=.47+E*.058,U=1.58+Math.cos(E*5)*.21,O=b*U*Math.sin(C),V=U*Math.cos(C);(O/1.8)**2+((V+.215)/1.14)**2<1.08||m(E%4?8708310:n,O,.131,V,.079+.052*Math.sin(E*4),.007,.02,h,b*(C-.8))}for(let[E,C]of[[1.13,1.09],[1.38,.8],[.97,1.3]]){_(4229732,b*E,.137,C,.106,.018,u,.108,10,.88);for(let U of[-1,1])v(16757401,b*E+U*.029,.171,C,.032,.039,.043,h,U*-.75);v(16763735,b*E,.181,C,.022,.024,.016,h)}}function S(b,E,C){m(C,0,.36+E/2,0,b,E,.19),m(s,0,.434,.11,b,.11,.12),m(t,0,.499,.124,b,.024,.11,f);for(let[U,O,V,z]of[[.006,.072,.41,s],[.057,.028,.44,t],[.105,.075,.5,a],[.149,.026,.53,t]])m(z,0,.36+E+U,0,b+.07,O,V,z===t?f:u);m(16768135,0,.36+E-.046,.153,b-.095,.029,.056,h),m(a,0,.36+E+.171,0,b-.019,.019,.439,f);for(let U of[-2,-1,0,1,2])m(t,U*b/5,.36+E+.185,0,.018,.015,.44,f);for(let U of[-1,1])m(t,U*(b/2-.1),.36+E/2,.098,.015,E-.145,.016,f)}function T(b,E,C){m(C,0,(E+.55)*.5,.12,b*2,E-.55,.04),g(new Wi(b,24,0,e),C,0,E,.12+.021);for(let[V,z,k,H]of[[b+.042,s,.044,u],[b+.066,t,.018,f],[b,16768146,.013,h]]){let Me=.12+(z===s?.039:.069);y(z,0,E,Me,V,k,H,e);for(let ge of[-1,1])_(z,ge*V,(E+.55)*.5,Me,k,E-.55,H,k,8)}m(n,0,.55,.216,2*b+.15,.059,.29),_(a,0,.55+.078,.251,b*.69,.102,u,b*.69,22,.64),_(t,0,.55+.139,.251,b*.72,.033,f,b*.72,22,.64)}x.makeTranslation(0,0,-.735),S(1.57,1.31,1333839),T(.444,1.061,1522488),_(6789470,0,.909,.33,.028,.426,u,.026,10),v(9555827,-.084,.868,.33,.1,.041,.047,u,.4);for(let b=0;b<6;b++){let E=b*e/3;v(b%2?16757396:16773593,.177*Math.cos(E),1.175+.177*Math.sin(E),.345,.123,.083,.082,h,E)}v(16759365,0,1.175,.408,.115,.115,.06,h);for(let b of[-1,1])v(o,.044*b,1.192,.466,.013,.018,.01);for(let b of[-1,1]){A(.695*b,.178,.395,1.246,.081);for(let E=0;E<3;E++)m(t,b*(.534+E*.028),1.423,.106,.012,.132-E*.029,.016,f)}let M=[[.783,1.816],[.764,1.87],[.715,1.88],[.715,2.003],[.75,2.016],[.74,2.068],[.668,2.109],[.579,2.245],[.435,2.364],[.251,2.442],[.138,2.458],[0,2.46]];g(new hr(M.map(([b,E])=>new _e(b,E)),48),1474424,0,0,.066,f);for(let[b,E,C]of[[1.865,.764,.025],[2.009,.755,.027],[2.071,.741,.02],[2.453,.172,.04]])_(t,0,b,.066,E,C,f,E,48);for(let b=0;b<16;b++){let E=b*e/8,C=Math.sin(E),U=Math.cos(E);m(16767618,C*.716,1.944,.066+U*.716,.164,.09,.02,h,E);let O=new yi(M.slice(5,-1).map(([V,z])=>new D(V*C,z,U*V)));g(new Mi(O,8,.013,4,!1),t,0,.004,.066,f)}_(a,0,2.526,.066,.125,.14,u,.125,12),_(t,0,2.656,.066,.17,.141,f,.03,12),v(t,0,2.756,.066,.052,.052,.052,f);for(let b of[-1,1])if(x.makeRotationY(-b*.71).setPosition(b*1.174,0,-.391),S(1.08,1.086,b<0?13207638:2443622),A(b*.504,.135,.39,1.01,.069),b<0){T(.29,1.018,4206121),_(c,0,.757,.279,.089,.089,f,.062,12),m(n,0,.933,.282,.436,.284,.117),_(t,-.121,1.093,.282,.032,.032,f,.032,12),m(a,0,.913,.344,.431,.157,.012),m(n,.076,1.107,.287,.163,.073,.087);for(let[E,C,U]of[[.14,.377,t],[.112,.414,o],[.074,.451,5350068]])g(new _t(E,E,.056,24).rotateX(e/2),U,0,.931,C,U===t?f:u);v(n,-.022,.956,.481,.021,.021,.012,h)}else{m(t,0,.974,.157,.721,.671,.102,f),m(n,0,.974,.215,.665,.613,.034),m(7518151,0,.974,.236,.581,.535,.012,h),v(16768653,-.136,1.098,.254,.086,.086,.012,h);for(let E=-1;E<=1;E++)g(new vi(.137,.182+.076*E,5),3302247,.139*E,.951,.267);m(a,0,.827,.327,.581,.244,.02),m(16759894,0,.896,.358,.543,.111,.061,h);for(let E=-2;E<3;E++)m(o,E*.105,.914,.395,.068,.04,.01);m(n,0,.813,.36,.53,.017,.012,h)}x.identity();for(let b of[-1,1])for(let E=0;E<=8;E++){let C=.446+E*.11,U=1.713*Math.sin(C)*b,O=1.077*Math.cos(C)-.215;if(_(E%4?t:s,U,.465,O,E%4?.017:.038,.219,u,E%4?.017:.038,8),(E===0||E===8)&&(_(c,U,.574,O,.062,.051,f,.062,10),v(16771237,U,.671,O,.08,.097,.08,h),_(a,U,.771,O,.083,.068,f,.014,10),_(t,U,.736,O,.087,.016,f,.087,10),v(t,U,.813,O,.021,.024,.021,f)),E>0){let V=C-.055,z=1.713*Math.cos(V),k=1.077*Math.sin(V);m(t,b*1.713*Math.sin(V),.562,1.077*Math.cos(V)-.215,Math.hypot(z,k)*.113,.033,.037,f,b*Math.atan2(k,z))}}for(let[b,E]of[[u,new gt({roughness:.71,vertexColors:!0})],[f,new gt({metalness:.4,roughness:.32,vertexColors:!0})],[h,new lt({toneMapped:!1,vertexColors:!0})],[d,new gt({metalness:.31,roughness:.22,vertexColors:!0})]])r.add(new Ze(On(b),E));return r}function wg(r){let e=new Map,t=new Map,n=r.clone();return Ag(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Ag(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Ag(r.children[n],e.children[n],t)}var Uu=class extends Vt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Fu(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fu(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hp(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wn.extractUrlBase(e);o=Wn.resolveURL(l,this.path)}else o=Wn.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new xn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Pg){try{o[ct.KHR_BINARY_GLTF]=new up(e)}catch(f){i&&i(f);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _p(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let f=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(f){case ct.KHR_MATERIALS_UNLIT:o[f]=new Kd;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[f]=new fp(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[f]=new dp;break;case ct.KHR_MESH_QUANTIZATION:o[f]=new pp;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Gb(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Bt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zd=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Se(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],qt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new dr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ji(u),l.distance=f;break;case"spot":l=new fr(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Kd=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return lt}extendParams(e,t,n){let i=[];e.color=new Se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}},Jd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(i)}},$d=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},ep=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Tt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},tp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},np=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(s[0],s[1],s[2],qt),Promise.all(i)}},ip=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},sp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(s[0],s[1],s[2],qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Tt)),Promise.all(i)}},rp=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},op=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ap=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},cp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},lp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Fu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},hp=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let x=new Ve,g=new D,m=new xt,_=new D(1,1,1),v=new ni(p.geometry,p.material,h);for(let y=0;y<h;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(g,m,_));for(let y in c)if(y==="_COLOR_0"){let A=c[y];v.instanceColor=new Hn(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);at.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Pg="glTF",il=12,Eg={JSON:1313821514,BIN:5130562},up=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,il),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-il,s=new DataView(e,il),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Eg.JSON){let l=new Uint8Array(e,il+o,a);this.content=n.decode(l)}else if(c===Eg.BIN){let l=il+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=gp[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=gp[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Go[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}f(d)},a,l,qt,h)})})}},dp=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pp=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Ou=class extends si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,x=p-l,g=-2*d+3*h,m=d-h,_=1-g,v=m-h+f;for(let y=0;y!==a;y++){let A=o[x+y+a],S=o[x+y+c]*u,T=o[p+y+a],M=o[p+y]*u;s[y]=_*A+v*S+g*T+m*M}return s}},Hb=new xt,mp=class extends Ou{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Hb.fromArray(s).normalize().toArray(s),s}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cg={9728:wt,9729:dt,9984:Po,9985:Ps,9986:es,9987:hn},Rg={33071:$t,33648:_s,10497:xi},Xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wb={CUBICSPLINE:void 0,LINEAR:ys,STEP:vs},qd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xb(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),r.DefaultMaterial}function wr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qb(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):r.attributes.position;o.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function Yb(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zb(r){let e,t=r.extensions&&r.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yd(t.attributes):e=r.indices+":"+Yd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Yd(r.targets[n]);return e}function Yd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function xp(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kb(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Jb=new Ve,_p=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Is(this.options.manager):this.textureLoader=new To(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return wr(s,a,i),Ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Wn.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Xd[i.type],a=Go[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Qe(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Xd[i.type],l=Go[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,v=t.cache.get(_);v||(x=new l(a,m*d,i.count*d/u),v=new _i(x,d/u),t.cache.add(_,v)),g=new ti(v,c,h%d/u,p)}else a===null?x=new l(i.count*c):x=new l(a,h,i.count*c),g=new Qe(x,c,p);if(i.sparse!==void 0){let m=Xd.SCALAR,_=Go[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new _(o[1],v,i.sparse.count*m),S=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Qe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,M=A.length;T<M;T++){let b=A[T];if(g.setX(b,S[T*c]),c>=2&&g.setY(b,S[T*c+1]),c>=3&&g.setZ(b,S[T*c+2]),c>=4&&g.setW(b,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=Cg[h.magFilter]||dt,u.minFilter=Cg[h.minFilter]||hn,u.wrapS=Rg[h.wrapS]||xi,u.wrapT=Rg[h.wrapT]||xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wt&&u.minFilter!==dt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Et(x);g.needsUpdate=!0,h(g)}),t.load(Wn.resolveURL(f,s.path),p,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Ci(f,o),f.userData.mimeType=o.mimeType||Kb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ts,It.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new kt,It.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return gt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let f=i[ct.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,s,t))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],qt),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Tt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=_n);let u=s.alphaMode||qd.OPAQUE;if(u===qd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===qd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==lt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&o!==lt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==lt){let f=s.emissiveFactor;a.emissive=new Se().setRGB(f[0],f[1],f[2],qt)}return s.emissiveTexture!==void 0&&o!==lt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(l).then(function(){let f=new o(a);return s.name&&(f.name=s.name),Ci(f,s),t.associations.set(f,{materials:e}),s.extensions&&wr(i,f,s),f})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ig(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Zb(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Ig(new Ye,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Xb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],g=o[d],m,_=l[d];if(g.mode===qn.TRIANGLES||g.mode===qn.TRIANGLE_STRIP||g.mode===qn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new sr(x,_):new Ze(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===qn.TRIANGLE_STRIP?m.geometry=Wd(m.geometry,Oo):g.mode===qn.TRIANGLE_FAN&&(m.geometry=Wd(m.geometry,yr));else if(g.mode===qn.LINES)m=new pn(x,_);else if(g.mode===qn.LINE_STRIP)m=new Dn(x,_);else if(g.mode===qn.LINE_LOOP)m=new or(x,_);else if(g.mode===qn.POINTS)m=new ii(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Yb(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ci(m,s),g.extensions&&wr(i,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&wr(i,f[0],s),f[0];let h=new ft;s.extensions&&wr(i,h,s),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Bo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let h=new Ve;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new rr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],p=i.samplers[d.sampler],x=d.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let v=0,y=h.length;v<y;v++){let A=h[v],S=d[v],T=p[v],M=x[v],b=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let E=n._createAnimationTracks(A,S,T,M,b);if(E)for(let C=0;C<E.length;C++)m.push(E[C])}let _=new Ti(s,void 0,m);return Ci(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Jb)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ss:l.length>1?u=new ft:l.length===1?u=l[0]:u=new at,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=o),Ci(u,s),s.extensions&&wr(n,u,s),s.matrix!==void 0){let f=new Ve;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ft;n.name&&(s.name=i.createUniqueName(n.name)),Ci(s,n),n.extensions&&wr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?s.add(wg(h)):s.add(h)}let l=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof It||h instanceof Et)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];Ns[s.path]===Ns.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Ns[s.path]){case Ns.weights:l=ri;break;case Ns.rotation:l=oi;break;case Ns.translation:case Ns.scale:l=ai;break;default:switch(n.itemSize){case 1:l=ri;break;case 2:case 3:default:l=ai;break}break}let u=i.interpolation!==void 0?Wb[i.interpolation]:ys,f=this._getArrayFromAccessor(n);for(let h=0,d=c.length;h<d;h++){let p=new l(c[h]+"."+Ns[s.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xp(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof oi?mp:Ou;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jb(r,e,t){let n=e.attributes,i=new Rt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=xp(Go[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new D,c=new D;for(let l=0,u=s.length;l<u;l++){let f=s[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=xp(Go[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Dt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ig(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=gp[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ot.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ci(r,e),jb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?qb(r,e.targets,t):r})}var sl=class r extends Ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new At;let n=this,i=t.color!==void 0?new Se(t.color):new Se(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||r.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Rn,f=new D,h=new D,d=new D,p=new Ve,x=new D(0,0,-1),g=new mt,m=new D,_=new D,v=new mt,y=new Ve,A=this.camera,S=new Yt(s,o,{samples:l,type:Un}),T=new St({name:c.name!==void 0?c.name:"unspecified",uniforms:jc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(M,b,E){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(h,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(h),p.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),_.subVectors(h,x),_.reflect(f).negate(),_.add(h),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(f),A.lookAt(_),A.far=E.far,A.updateMatrixWorld(),A.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(A.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let U=A.projectionMatrix;v.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],v.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],v.z=-1,v.w=(1+U.elements[10])/U.elements[14],g.multiplyScalar(2/g.dot(v)),U.elements[2]=g.x,U.elements[6]=g.y,U.elements[10]=g.z+1-a,U.elements[14]=g.w,n.visible=!1;let O=M.getRenderTarget(),V=M.xr.enabled,z=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(S),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(b,A),M.xr.enabled=V,M.shadowMap.autoUpdate=z,M.setRenderTarget(O);let k=E.viewport;k!==void 0&&M.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};sl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Bu=class extends ir{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bt;e.deleteAttribute("uv");let t=new gt({side:Jt}),n=new gt,i=new ji(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Ze(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ni(e,n,6),a=new at;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ze(e,Ho(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ze(e,Ho(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ze(e,Ho(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ze(e,Ho(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ze(e,Ho(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ze(e,Ho(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ho(r){return new Ji({color:0,emissive:16777215,emissiveIntensity:r})}var rl=new D;function Yn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;rl.copy(e),rl[n]=0,rl.normalize();let l=.5*o/(o+a),u=1-rl.angleTo(r)/c;return Math.sign(rl[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Wo=class r extends bt{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,u=new D(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new D,g=.5/o;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=u.x*Math.sign(c.x)+l.x*s,f[m+1]=u.y*Math.sign(c.y)+l.y*s,f[m+2]=u.z*Math.sign(c.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=Yn(x,l,"z","y",s,n),d[_+1]=1-Yn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Yn(x,l,"z","y",s,n),d[_+1]=1-Yn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),d[_+0]=1-Yn(x,l,"x","z",s,e),d[_+1]=Yn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Yn(x,l,"x","z",s,e),d[_+1]=1-Yn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),d[_+0]=1-Yn(x,l,"x","y",s,e),d[_+1]=1-Yn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),d[_+0]=Yn(x,l,"x","y",s,e),d[_+1]=1-Yn(x,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Mp=(r,e)=>{let t=new St({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:e}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float opacity; varying vec2 v; void main(){gl_FragColor=vec4(.028,.051,.078,opacity*(1.-smoothstep(.08,.5,length(v-.5))));}"}),n=new Ze(new mn(r,r),t);return n.rotation.x=-Math.PI/2,n},vp=184;function Xo(){return vp=vp*16807%2147483647,vp/2147483647}var yp=Math.PI;function Lg(r,e,t){let n=e==="hawk",i=e==="tree";function s(u,f,h,d,p){let x=new Ze(new _t(u,f,d,n?96:48),new gt({color:p,roughness:.92,flatShading:!0}));x.position.y=h,x.receiveShadow=!0,r.add(x)}let o=Mp(4*t,.56);if(o.position.set(.12*t,-.145*t,.05*t),r.add(o),s(t*.965,t*.92,-.102*t,.063*t,n?2042680:i?6506551:5852481),s(t*.974,t*.965,-.065*t,.028*t,n?14525525:i?9985598:8615269),s(t,t*.975,-.028*t,.056*t,n?4478312:i?7772242:9603704),n){for(let[u,f,h]of[[.95,.965,14209437],[.83,.838,11187901],[.5,.507,11187901]]){let d=new Ze(new Ki(u*t,f*t,96),new lt({color:h}));d.rotation.x=-yp/2,d.position.y=.002,r.add(d)}return}let a=[],c=(u,f,h,d,p,x,g,m,_=0,v=0)=>{let y=u.index?u.toNonIndexed():u,A=new Se(f).multiplyScalar(.8+.35*Xo()),S=new Float32Array(y.attributes.position.count*3);for(let T=0;T<S.length;T+=3)A.toArray(S,T);y.setAttribute("color",new Qe(S,3)),y.deleteAttribute("uv"),y.scale(x,g,m).rotateZ(v).rotateY(_).translate(h,d,p),a.push(y)};if(!i)for(let u=0;u<31;u++){let f=u*2*yp/31;c(new bt,11774352,.878*t*Math.cos(f),0,.878*t*Math.sin(f),.2*t,.035*t,.16*t,-f)}for(let u=0;u<(i?50:18);u++){let f=Xo()*yp*2,h=(i?.19+.72*Xo():.7+.2*Xo())*t,d=Math.cos(f)*h,p=Math.sin(f)*h,x=(.04+Xo()*.09)*t;if(u%4===0)c(new qi(1),i?8950152:9668476,d,0,p,x*1.2,x*.69,x,f);else{for(let g=-2;g<=2;g++){let m=g%2===0?9019202:6062904;c(new vi(1,1,4),m,d-g*x*.17,x*.3,p,x*.13,x*(.7+Xo()*.6),x*.14,f,g*.34)}u%3===1&&c(new Zi(1),u%2?16767855:16775384,d,x*.9,p,x*.18,x*.15,x*.18)}}let l=new Ze(On(a),new gt({vertexColors:!0,roughness:.95,flatShading:!0}));l.castShadow=l.receiveShadow=!0,r.add(l)}var ol=class{constructor(){this.positions=[],this.normals=[],this.colors=[],this.indices=[]}add(e,t,n,i,s,o=1,a=1,c=1,l=0,u=0,f=0){let h=this.positions.length/3,d=new Se(t);e.scale(o,a,c),l&&e.rotateX(l),u&&e.rotateY(u),f&&e.rotateZ(f),e.translate(n,i,s),this.positions.push(...e.attributes.position.array),this.normals.push(...e.attributes.normal.array);for(let p=0;p<e.attributes.position.count;p++)this.colors.push(d.r,d.g,d.b);if(e.index)for(let p of e.index.array)this.indices.push(h+p);else for(let p=0;p<e.attributes.position.count;p++)this.indices.push(h+p);return e.dispose(),this}orb(e,t,n,i,s,o=s,a=s,c=0,l=10){return this.add(new Ot(1,l,Math.max(5,Math.round(l*.66))),e,t,n,i,s,o,a,0,0,c)}box(e,t,n,i,s,o,a,c=0,l=0,u=0){return this.add(new bt,e,t,n,i,s,o,a,u,l,c)}tube(e,t,n,i,s,o,a=s,c=12){return this.add(new _t(a,s,o,c),e,t,n,i)}band(e,t,n,i,s,o,a=!1,c=14){return this.add(new Kt(s,o,5,c),e,t,n,i,1,1,1,a?0:Math.PI/2)}append(e,t,n,i){let s=this.positions.length/3,o=e.positions;for(let a=0;a<o.length;a+=3)this.positions.push(o[a]+t,o[a+1]+n,o[a+2]+i);this.normals.push(...e.normals),this.colors.push(...e.colors);for(let a=0;a<e.indices.length;a++)this.indices.push(s+e.indices[a])}bake(e,t){let n=new Ye;n.setAttribute("position",new Le(this.positions,3)),n.setAttribute("normal",new Le(this.normals,3)),n.setAttribute("color",new Le(this.colors,3)),n.setIndex(this.indices);let i=new Ze(n,new Ji({vertexColors:!0,emissive:1444102,emissiveIntensity:.6}));return i.name=t,e.add(i),i}},Tn=16761171,Ar=16772506,Dg=15344696,bp=9835574,Ng=5368794,Ri=2106705;var Ug=Math.PI*2;function $b(){let t=new Uint8Array(131072);function n(s,o,a,...c){let l=new Yi;l.moveTo(o,a);for(let f=0;f<c.length;f+=6)l.bezierCurveTo(...c.slice(f,f+6));let u=l.getPoints(22);for(let f=1;f<u.length;f++){let h=u[f-1],d=u[f],p=Math.ceil(h.distanceTo(d));for(let x=0;x<p;x++){let g=h.x+(d.x-h.x)*x/p,m=h.y+(d.y-h.y)*x/p;for(let _=Math.floor(m)-3;_<=m+3;_++)for(let v=Math.floor(g)-3;v<=g+3;v++){let y=(_*256+v)*4,A=Math.min(1,s+.5-Math.hypot(g-v,m-_));A>0&&(t[y]=Math.max(t[y],Math.round(255*A)))}}}}n(1.95,99,70,88,54,115,49,112,69,108,91,74,84,76,59,78,23,121,24,130,46,143,12,188,22,190,57,219,42,243,72,218,87,207,94,192,85,199,75,206,67,216,78,209,81),n(1.55,151,78,165,83,166,57,149,57,127,57,121,85,147,95,174,106,220,85,245,105,200,92,165,130,111,103,78,87,50,107,11,84,39,93,53,75,76,77),n(1.15,67,51,44,43,34,69,12,59),n(1.1,180,59,177,38,151,31,140,49),n(1.05,83,104,108,103,124,122,155,116);let i=new on(t,256,128);return i.magFilter=dt,i.minFilter=hn,i.generateMipmaps=!0,i.needsUpdate=!0,i}var Qb=`
  varying vec2 p;
  void main(){
    p=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Fg=`
  varying vec2 p;
  float aa;
  float inside(float d){return 1.-smoothstep(-aa,aa,d);}
  float line(float d,float halfWidth){return inside(abs(d)-halfWidth);}
  const vec3 gold=vec3(1.,.812,.468);
  const vec3 silk=vec3(1.,.953,.763);
  const vec3 red=vec3(.675,.111,.191);
`,eS=Fg+`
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
  }`;function tS(r){let e=[[0,1.16],[.795,1.16],[.833,1.168],[1.07,1.168],[1.1,1.159],[1.13,1.15],[1.218,1.15],[1.25,1.137],[1.284,1.137]],t=[],n=[],i=[],s=[],o=96;for(let c=0;c<r.length;c++){let{x:l,z:u}=r[c],f=i.length;for(let h=0;h<e.length;h++){let[d,p]=e[h];for(let x=0;x<o;x++){let g=x*Math.PI*2/o,m=Math.cos(g)*d,_=Math.sin(g)*d;t.push(l+m,p,u+_),n.push(m,_),i.push(c);let v=f+h*o+x,y=f+h*o+(x+1)%o;h&&s.push(v-o,y,v),h>1&&s.push(v-o,y-o,y)}}}let a=new Ye;return a.setAttribute("position",new Le(t,3)),a.setAttribute("uv",new Le(n,2)),a.setAttribute("station",new Le(i,1)),a.setIndex(s),a}var nS=`
  attribute float station;
  varying float id;
  varying vec2 p;
  void main(){
    p=uv;id=station;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,iS=Fg+`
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
  }`;function Og(r,e){let t=Array.from({length:6},(c,l)=>e["Pad"+(l+1)]),n=$b(),i={cloud:{value:n},plaques:{value:t.map(c=>new _e(c.x+12,c.z+1.63))}},s=new Ze(new mn(25.32,15.44),new St({uniforms:i,vertexShader:Qb,fragmentShader:eS,toneMapped:!1}));s.name="\u9752\u7389\u821E\u53F0 \xB7 \u6D41\u4E91\u7EC7\u9526",s.geometry.rotateX(-Math.PI*.5);let o=s.geometry.attributes.uv;for(let c=0;c<o.count;c++)o.setY(c,1-o.getY(c));s.position.set(-12,1.128,-3.055);let a=new Ze(tS(t),new St({uniforms:i,vertexShader:nS,fragmentShader:iS,toneMapped:!1}));return a.name="\u516D\u798F\u82B1\u94BF \xB7 \u821E\u70B9",s.renderOrder=a.renderOrder=1,r.add(s,a),{dispose(){r.remove(s,a);for(let c of[s,a])c.geometry.dispose(),c.material.dispose();n.dispose()}}}var Ii=Math.PI,zu=2*Ii,{sin:wn,cos:is,sqrt:sS,pow:al}=Math,Ap=r=>Math.min(1,Math.max(0,r)),rS=(r,e,t)=>r+(e-r)*Ap(t),Us=(r,e,t)=>r.map((n,i)=>rS(n,e[i],t)),Bg=r=>r.map(e=>e/Math.hypot(...r)),Tp=(r,e)=>r.map((t,n)=>t-e[n]),oS=([r,e,t],[n,i,s])=>[e*s-t*i,t*n-r*s,r*i-e*n],ku=(r,e,t)=>[(r-835)/700,(435-e)/700,t/700],Er=[[29,245,249,4],[39,231,273,26],[64,221,301,50],[125,216,349,90],[210,220,410,127],[300,230,470,153],[415,254,533,176],[555,286,586,186],[735,339,626,178],[865,370,637,155],[994,399,628,132],[1108,411,601,105],[1210,403,565,84],[1320,373,501,65],[1387,344,440,51],[1434,299,374,41],[1464,250,308,33],[1479,232,266,26],[1488,231,240,10]];function wp(r){let e=0;for(;e<Er.length-2&&r>Er[e+1][0];)e++;let t=Er[Math.max(e-1,0)],n=Er[e],i=Er[e+1],s=Er[Math.min(Er.length-1,e+2)],o=i[0]-n[0],a=Ap((r-n[0])/o),c=a*a;return[1,2,3].map(l=>n[l]+(i[l]-n[l])*c*(3-2*a)+o*a*(1-a)*((1-a)*(i[l]-t[l])/(i[0]-t[0])-a*(s[l]-n[l])/(s[0]-n[0])))}function zg(r,e){let[t,n,i]=wp(r);return ku(r,(t+n)/2-(n-t)*.5*is(e),i*wn(e))}function kg(r,e,t,n){let i=Tp(r(e+.001,t),r(e-.001,t)),s=Tp(r(e,t+.001),r(e,t-.001)),o=Bg(oS(i,s));return o.reduce((a,c,l)=>a+c*n[l],0)<0?o.map(a=>-a):o}function aS(r,e){return kg(zg,r,e,[0,is(e),wn(e)])}var cl=[.036,.255,.99],Sp=[.04,.74,1],Cr=[.78,.945,1],ll=[.32,.67,1];function Vg(r){let e=491,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,n=[],i=(c,l,u,f=0,h=0)=>n.push({p:c,c:l,n:u,g:f,f:h}),s=(c,l,u)=>i(zg(c,l),u,aS(c,l)),o=[0];for(let c=30;c<1488;c++){let[l,u,f]=wp(c),[h,d]=wp(c+.5);o.push(o.at(-1)+Math.hypot((u-l)*.5,f)*Math.hypot(1,h+d-l-u))}for(let c of[-1,1]){for(let f=0;f<10;f++){let h=51-f;for(let d=0;d<h;d++){let p=(d+.06*t())/h,x=45+19*f+p*(864-22*f),g=1.295+.143*f+.695*al(p,.74)-.138*wn(Ii*p);g>3.12||x>470&&x<900&&g<1.96||s(x,c*g,Us(Cr,ll,.3*p+.24*t()))}}for(let f=0;f<68;f++){let h=f/68,d=37+h*417,p=1.102+.074*h;s(d,c*p,Us(ll,cl,h)),f<45&&s(d,c*(p+.22),Cr)}for(let f=0;f<12;f++){let h=f*zu/12;s(476+19*is(h),c*(1.32+.076*wn(h)),f===8?Cr:cl)}s(471,c*1.286,Cr);let l=(f,h)=>{let d=Math.max(.001,wn(Ii*(.07+.93*f))),p=(1-f)*42+46*al(d,.75);return ku(551+410*f+is(h)*p*.59,421+292*f+45*wn(Ii*f)-is(h)*p*.78,c*(168+203*al(Math.max(0,f),1.14)+wn(h)*(20-13*f)*sS(d)))},u=(f,h)=>{let d=61*(1-f)+69*al(Math.max(0,wn(Ii*f)),.83),p=344*f,x=d*is(h),g=wn(h)*(19-16*f),m=.83+.2*f;return ku(1464+94*f+21*wn(Ii*f)+x*wn(m)+g*is(m),261-116*f+28*wn(Ii*f)-x*is(m)+g*wn(m),c*p)};for(let[f,h,d]of[[l,c>0?2:3,332],[u,1,351]])for(let p=0;p<d;p++){let x=p<112,g=x?(Math.floor(p/2)+.33)/56:1-al(1-t(),.74),m=x?p%2*Ii:zu*t(),_=Us(f(g,0),f(g,Ii),.5),v=f(g,m),y=kg(f,g,m,Tp(v,_)),A=x?p%2?Cr:Sp:Us(cl,ll,t()*.78);i(v,A,y,h,g)}for(let f=0;f<38;f++){let h=t(),d=t();i(ku(1124+116*h,411-47*h*d,c*13*(1-d)),Us(cl,ll,d),Bg([-.24,.37,c]))}}for(let c=0;c<196;c++){let l=35+1447*c/196;s(l,.018*t(),Us(Sp,ll,t())),c%2===0&&s(l,Ii,Cr)}let a=0;for(;n.length<r;){let c=zu*((a++*.61803398875+t()*.016)%1),l=o.at(-1)*((a*.754877666+t()*.004)%1),u=0,f=o.length-1;for(;f-u>1;){let m=u+f>>1;o[m]<l?u=m:f=m}let h=29.02+u+t()*.95,d=Math.min(c,zu-c);if(h<480&&d>1.088&&d<1.332||Math.hypot(h-476,140*(d-1.32))<29||h<820&&d>1.49&&t()<.74)continue;let p=.5+.25*wn(.042*h+11*c)+.25*is(.078*h-14*c),x=Us(cl,Sp,.13+.54*p*p+.17*t()),g=Us(x,Cr,Ap((d-1.76)*.97)*(.56+.4*t()));s(h,c,g)}if(n.length!==r)throw Error("Formation over budget");return n}var cS=`
attribute vec3 ice;
attribute vec2 joint;
attribute vec3 seed;
uniform float time, level, pixels;
varying vec3 glow;
varying float flash;
const float tau=6.2831853;

vec2 spin(vec2 v,float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c)*v;
}
float caudal(float t){return .36*sin(t*2.19-2.2)-.095;}
float finAngle(float t,float g){return .29*cos(1.67*t+(g==2.?0.:.82))*(g==2.?1.:-1.);}
vec3 swim(vec3 p, float g, float f, float t) {
  float u=2.19*t;
  if(g==2. || g==3.) {
    float s=g==2.?1.:-1.;
    vec2 root=vec2(.02,s*.233);
    p.yz=root+spin(p.yz-root,finAngle(t,g));
    p.x+=f*.042*sin(u-1.07*s);
  }
  float x=g==1.?.916:min(.916,p.x);
  float flex=smoothstep(.18,.916,x);
  p.xy=vec2(.67,-.013)+spin(p.xy-vec2(.67,-.013),caudal(t)*flex);
  p.y+=.036*sin(u-x*1.88)+.097*flex*sin(u-1.71);
  p.z+=.057*cos(u*.53-x*2.1)+.087*flex*cos(u-2.09);
  p.yz=spin(p.yz,.102*cos(1.16*t-.88*x));
  return p;
}

void main(){
  float q=seed.x, a=seed.y, b=seed.z;
  float g=joint.x, t=time+5.35;
  float sway=.36+.195*sin(.656*t-.34);
  vec3 p=position, tint;
  float size=1.;
  if(g>=0.){
    p=swim(p,g,joint.y,t);
    vec3 N=normal;
    float x=g==1.?.916:min(.916,position.x);
    if(g==2.||g==3.)N.yz=spin(N.yz,finAngle(t,g));
    N.xy=spin(N.xy,caudal(t)*smoothstep(.18,.916,x));
    N.yz=spin(N.yz,.102*cos(1.16*t-.88*x));
    N.xz=spin(N.xz,-sway);
    p.xz=spin(p.xz,-sway);
    vec3 eye=normalize(-(modelViewMatrix*vec4(p,1.)).xyz);
    float d=dot(normalize(normalMatrix*N),eye);
    float rim=exp(-22.*d*d);
    float lit=.11+.84*smoothstep(-.24,.09,d)+.47*rim;
    tint=(ice+vec3(.094,.117,.11)*rim)*lit;
    if(g==2.||g==3.)tint+=.17*ice;
    size*=1.-.17*smoothstep(.0,.4,-d);
  }else if(g==-1.){
    // Pressure is sampled at emission to keep every droplet on its arc.
    float speed=.712+.083*b;
    float u=fract(q+t*speed);
    float born=t-u/speed;
    float pulse=.5+.5*cos(2.3*(born-4.84));
    float pressure=mix(.35+.63*pulse*pulse,1.27+.09*pulse,level);
    p=swim(vec3(-.622,.267,0.),0.,0.,t);
    float jet=.021*u+(.119+.253*b)*pressure*u*u;
    p+=vec3(cos(tau*a)*jet+.13*u*u,
      (1.51*u-1.54*u*u)*pressure*(.75+.38*b),sin(tau*a)*jet);
    p.xz=spin(p.xz,-sway);
    float drop=smoothstep(.002,.082,u)*(1.-smoothstep(.58,.987,u));
    tint=vec3(.42+.4*b,.85,1.)*drop*min(1.,pressure*1.17);
    size=.84;
  }else if(g==-2.){
    // Three ripples of lights stay close to the circular display base.
    float ring=floor(3.*b), angle=tau*q;
    float wave=sin(8.*angle-2.*t+ring)+.45*sin(17.*angle+t);
    float r=.53+.225*ring+.024*wave+.053*a;
    p=vec3(r*cos(angle),-.876+.026*wave+.044*a,r*sin(angle));
    tint=mix(vec3(.05,.21,.9),vec3(.28,.94,1.),.5+.33*wave)*(.34+.46*a);
    size=.84;
  }else{
    // Two small golden shells behind the whale. Each ray leaves a short trail.
    float u=fract(.245*time+(g==-3.?.31:.82));
    float age=max(0.,u-.115*joint.y);
    p+=ice*(1.-exp(-5.*age))-.21*vec3(0.,age*age,0.);
    tint=vec3(1.,.55+.32*a,.25+.31*a)*(1.-.79*joint.y);
    tint*=smoothstep(.0,.04,age)*(1.-smoothstep(.29,.74+.19*b,u));
    size=1.34-.56*joint.y;
  }
  if(g>=-1.)p+=vec3(.048*cos((t-.7)*.31),.035*sin(t*1.42),.063*sin(t*.85));
  float twinkle=.91+.067*sin(2.7*t+q*tau)+.055*sin(4.4*t+a*tau);
  flash=step(.956,b)*pow(max(0.,cos(tau*a+t*2.35)),12.);
  glow=pow(max(tint,vec3(0.)),vec3(1.28))*twinkle;
  vec4 view=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*view;
  float width=pixels*length(modelViewMatrix[0].xyz)/max(.1,-view.z);
  gl_PointSize=clamp(.057*width*size*(1.+flash*.67),1.8,42.);
}
`,lS=`
varying vec3 glow;
varying float flash;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float r=dot(uv,uv);
  if(r>1.)discard;
  vec3 light=glow*(1.35*exp(-41.*r)+.204*exp(-7.4*r)+.083*exp(-2.96*r));
  light+=flash*glow*pow(max(0.,1.-min(abs(uv.x),abs(uv.y))),26.)*(1.-r);
  gl_FragColor=vec4(min(light,vec3(.988)),min(1.,max(light.r,max(light.g,light.b))));
}
`;function Gg(){let r=Vg(7168),e=352,t=840,n=32,i=9,s=r.length+e+t+2*n*i,o=new Ye,a=(_,v=3)=>{let y=new Qe(new Float32Array(s*v),v);return o.setAttribute(_,y),y},c=a("position"),l=a("normal"),u=a("ice"),f=a("joint",2),h=a("seed");for(let _=0;_<s;_++)if(h.setXYZ(_,(_*.61803398875+.37)%1,(_*.754877666+.77)%1,(_*.329317+.14)%1),_<r.length){let{p:v,n:y,c:A,g:S,f:T}=r[_];c.setXYZ(_,...v),l.setXYZ(_,...y),u.setXYZ(_,...A),f.setXY(_,S,T)}else if(_<r.length+e+t){let v=_<r.length+e;c.setXYZ(_,v?-.622:0,v?.87:-.94,0),f.setXY(_,v?-1:-2,0)}else{let v=_-r.length-e-t,y=Math.floor(v/i),A=y<n,S=2*(y%n+.5)/n-1,T=A?.18:.255,M=y*2.399963,b=T*Math.sqrt(1-S*S);c.setXYZ(_,A?-.93:.46,A?.47:.56,-.53),u.setXYZ(_,b*Math.cos(M),T*S,b*Math.sin(M)),f.setXY(_,A?-3:-4,v%i/(i-1))}let d={time:{value:0},level:{value:0},pixels:{value:1}},p=new St({uniforms:d,vertexShader:cS,fragmentShader:lS,transparent:!0,depthWrite:!1,toneMapped:!1,blending:mr,blendSrc:gr,blendDst:$i,blendSrcAlpha:$i,blendDstAlpha:ki}),x=new ii(o,p),g=new _e;x.position.y=1.5,x.scale.setScalar(1.59),x.onBeforeRender=(_,v,y)=>{d.pixels.value=_.getDrawingBufferSize(g).y*.5*y.projectionMatrix.elements[5]};let m=new ft;return m.add(x),m.userData.baseY=0,m.userData.tick=(_,v=0)=>{d.time.value=_,d.level.value=v},m}var Bn=9.5,Wg=52,{cos:fi,sin:Qt,PI:hl}=Math;function Xg(r,e,t,n,i,s,o,a=!1){let c=new Ze(new mn(i,s),o);return c.position.set(e,t,n),a&&(c.rotation.x=-hl/2),r.add(c),c}function Ep(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new As(n);return i.anisotropy=4,i.colorSpace=Tt,new lt({map:i,toneMapped:!1})}function Hg(r,e,t,n,i,s){let o=Ep(768,192,a=>{let c=a.createLinearGradient(0,0,0,192);c.addColorStop(0,"#e33837"),c.addColorStop(1,"#840d2d"),a.fillStyle=c,a.fillRect(0,0,768,192),a.strokeStyle="#ffd588",a.lineWidth=6,a.strokeRect(5,5,758,182),a.lineWidth=2,a.strokeRect(14,14,740,164);for(let l of[76,692]){a.save(),a.translate(l,96);for(let u=0;u<4;u++)a.rotate(hl/4),a.strokeRect(-33,-33,66,66);a.restore()}a.textBaseline="middle",a.textAlign="center",a.font='bold 124px KaiTi,STKaiti,"Noto Serif SC",serif',a.fillStyle="#fff1a6",a.fillText(e,384,104,500)});Xg(r,0,t,n,i,s,o)}function hS(r,e,t,n,i){let s=Ep(512,512,(l,u)=>{l.scale(u/55,u/53),l.translate(27.5,17),l.fillStyle="#161f3a",l.fillRect(-27.5,-17,55,53);for(let f=0;f<32;f++)for(let h=0;h<32;h++){let d=-27.5+f*55/32,p=-17+h*53/32;l.fillStyle="hsl(220 27% "+(27+i()*7)+"%)",l.fillRect(d,p,1.665,1.6)}for(let f of[-1,1]){for(let h of[2,11,20,30]){let d=(h===30?9:16.2)*f,p=l.createRadialGradient(d,h,0,d,h,4);p.addColorStop(0,"#071120e6"),p.addColorStop(1,"#09142c00"),l.fillStyle=p,l.fillRect(d-4,h-4,8,8)}for(let h=0;h<7;h++){let d=f*(h<2?13.4:6.4),p=4.75+h*4.65,x=l.createRadialGradient(d,p,0,d,p,3.2);x.addColorStop(0,"#fc845a69"),x.addColorStop(1,"#fb895200"),l.fillStyle=x,l.fillRect(d-3.2,p-3.2,6.4,6.4)}}l.fillStyle="#b61c39",l.fillRect(-2.67,5.5,5.34,29),l.fillStyle="#ffb14f";for(let f of[-2.56,2.4])l.fillRect(f,5.5,.14,29);l.fillStyle="#dc3843",l.strokeStyle="#ed8949",l.lineWidth=.12;for(let f=0;f<9;f++)l.save(),l.translate(0,8+f*3),l.rotate(hl/4),l.fillRect(-.91,-.91,1.82,1.82),l.strokeRect(-.78,-.78,1.56,1.56),l.restore()});e.box(2176085,0,-.85,Bn,55,1.64,53),Xg(r,0,0,Bn,55,53,s,!0);function o(l,u,f,h){e.tube(Tn,l,u+.51*h,f,.044*h,.55*h,void 0,6).tube(Tn,l,u-.63*h,f,.079*h,.43*h,.046*h,6),t.orb(16730657,l,u,f,.54*h,.45*h,.54*h,0,7).tube(Ar,l,u+.36*h,f,.31*h,.11*h,void 0,7).tube(Ar,l,u-.36*h,f,.31*h,.11*h,void 0,7),n(l,u,f,3.8*h,16731156)}for(let l of[-1,1]){for(let u of[2,11,20,30]){let f=(u===30?9:16.2)*l;e.tube(Ri,f,.35,u,1.1,.72,1.33,8).tube(Tn,f,.62,u,1.34,.12,void 0,8).tube(5583692,f,1.9,u,.4,2.8,.22,7);for(let h=0;h<7;h++){let d=h*2.4,p=fi(d)*1.68,x=Qt(d)*1.68,g=3.75+i()*1.8,m=new _t(.12,.2,Math.hypot(p,x,g-2.6),5);m.applyQuaternion(new xt().setFromUnitVectors(new D(0,1,0),new D(p,g-2.6,x).normalize())),e.add(m,6760771,f+p*.5,(g+2.6)*.5,u+x*.5);for(let _=0;_<5;_++){let v=.58+i()*.63,y=i()*1.5;e.add(new Zi,y<.39?11806037:y>.94?16751270:15877756,f+p+i()*1.9-.95,g+y-.83,u+x+i()*1.9-.95,v,.87*v,v)}h%3===0&&o(f+p,2.7,u+x,.68)}}for(let u=0;u<7;u++){let f=4.75+u*4.65,h=l*(u<2?13.4:6.4);e.tube(Ri,h,1.72,f,.14,3.46,.092,7).tube(Ri,h,.37,f,.45,.75,.25,7).tube(Tn,h,.75,f,.25,.11,void 0,7).box(Tn,h,3.49,f,2.2,.14,.13);for(let d of[-.85,.85])o(h+d,2.83,f,.96)}for(let u=0;u<=17;u++)for(let[f,h]of[[l*26.9,-15+u*2.94],[-26+u*3.04,l<0?-16:35]])e.tube(Ri,f,.64,h,.185,1.3,.135,6),t.orb(Ar,f,1.33,h,.19,.19,.19,0,5),n(f,1.38,h,1.5,16755801);e.box(14255952,l*26.9,1,Bn,.13,.14,51).box(14255952,0,1,l<0?-16:35,53.8,.14,.13),e.tube(Dg,l*4.85,3,15,.37,6,.33,10).tube(Ri,l*4.85,.56,15,.61,1.14,.48,8).tube(Tn,l*4.85,1.15,15,.49,.19,void 0,8);for(let u of[3.63,5.98])o(l*u,4.39,15,1.57);e.tube(bp,l*11.78,3.7,-5.44,.44,6.4,void 0,8).box(Ri,l*10.86,3.28,-6.12,1.29,4.38,1.56);for(let u=0;u<4;u++)t.band(Tn,l*10.86,1.83+u*.96,-5.31,.38,.067,!0,10)}e.box(bp,0,5.78,15,13.74,.73,.76).box(Tn,0,5.4,15,13.82,.16,.91).box(Ri,0,6.32,15,14.28,.39,1.35).box(Tn,0,6.56,15,14.42,.16,1.39),Hg(r,"\u8DE8\u5E74\u706F\u821E\u5E7F\u573A",5.96,15.74,7.92,1.85),e.box(2307413,0,.52,-3.055,25.4,1.06,15.44).box(Ri,0,4.08,-6.6,21,6.02,.51);for(let l=0;l<6;l++){let u=-8.5+3.4*l;e.box(8936277,u,4.08,-6.95,.18,5.86,.18);for(let f of[-1,1])e.box(9915705,u,4.07,-7,.18,6.4,.21,f*.5)}for(let l of[1.19,6.99])t.box(Tn,0,l,-7.12,20.7,.16,.18);Hg(r,"\u65B0\u6625\u5927\u5409",4.25,-6.32,20.21,5.26);for(let l=0;l<5;l++)e.box(4412021,0,.1+l*.19,6.45-l*.403,25.15,.2+l*.38,.424),t.box(Tn,0,.18+l*.19,6.68-l*.403,25.18,.071,.04);for(let l=0;l<=48;l++){let u=l*.5-12,f=9.3-.0168*u*u;if(e.box(Ri,u,f,-5.5,.65,.48,.54,-.0336*u),t.orb(l%6?Ar:Ng,u,f,-5.15,l%6?.094:.22,.13,.13,0,5),l%6===3){let h=[16721526,10567679,3261438,16752957][Math.floor(l/6)%4];t.orb(h,u,f-.53,-5.24,.36,.36,.36,0,6),n(u,f-.53,-5,4,h)}}let a=new ft;a.position.x=12,r.add(a),Og(a,Object.fromEntries([[-4.8,1],[-9.6,1],[-14.4,1],[-7.2,-3],[-16.8,-3],[-19.2,1]].map(([l,u],f)=>["Pad"+(f+1),{x:l,z:u}])))}function uS(r,e,t,n,i){e.tube(1057606,0,-2.34,Bn,50.5,3.8,52,96).tube(11893570,0,-3.63,Bn,51.4,.64,51.6,96).tube(16365915,0,-.61,Bn,52,.22,52.08,96);let s=[];for(let h=0;h<18;h++){let d=h*.071-.53+.02*Qt(h),p=41.7+3.58*Qt(h*1.8),x=Qt(d)*p,g=fi(d)*p;if(g<37.7)continue;s.push([x,g]);let m=.65+.19*fi(h*.91);t.tube(16739108,x,-.08,Bn+g,m,.68,m*.85,7).tube(Ar,x,.28,Bn+g,m*.86,.12,m*.81,7),n(x,.36,Bn+g,4.8,16747295)}let o=Ep(768,768,(h,d)=>{let p=h.createRadialGradient(d/2,d/2,d*.28,d/2,d/2,d*.5);p.addColorStop(0,"#1c7789"),p.addColorStop(.35,"#0d426b"),p.addColorStop(.78,"#113761"),p.addColorStop(1,"#2294a0"),h.fillStyle=p,h.fillRect(0,0,d,d),h.scale(d/104,d/104),h.translate(52,52);for(let x=0;x<6700;x++){let g=i()*104-52,m=i()*104-52,_=Math.max(Math.abs(g)-27.5,Math.abs(m)-26.5);h.globalAlpha=i()*.49,h.fillStyle=_<3&&x%3?"#ffb14a":x%3?"#0a2445":"#6ed7e1",h.fillRect(g,m,.16+i()*1.7,.035+i()*.14)}for(let[x,g]of s){let m=h.createRadialGradient(x,g,0,x,g,2.8);m.addColorStop(0,"#ffa44c"),m.addColorStop(1,"#ff761e00"),h.globalAlpha=.68,h.fillStyle=m,h.fillRect(x-3,g-3,6,6),h.strokeStyle="#f9b163",h.lineWidth=.095;for(let _=0;_<3;_++)h.globalAlpha=.74-.17*_,h.beginPath(),h.arc(x,g,1+.6*_,_,3.9+_),h.stroke()}for(let x=0;x<360;x++){let g=Qt(x*10.531),m=(x%3===1?-15:15)+g*5+(x%2?4:-4),_=36.3+6.8*(.5+.5*fi(x*2.7));h.globalAlpha=.42*(.5+.5*Qt(x*3.927)),h.fillStyle=x%3?"#fba394":"#f9c876",h.fillRect(m,_,.32+.71*fi(x),.066+.059*Math.abs(Qt(x)))}}),a=new Ze(new Wi(Wg,96),o);a.rotation.x=-hl/2,a.position.set(0,-.39,Bn),r.add(a);let c=[[-1.93,5],[-1.35,13],[-.89,19],[-.57,13],[-.19,9],[.14,11],[.59,18],[.88,14],[1.36,11],[1.92,5]],l=(h,d)=>{let p=Math.max(...c.map(([g,m])=>m*Math.exp(-33*(h-g)**2)));return-.52+Math.max(0,1-Math.abs((d-46-1.42*Qt(11*h))/8))*(1.5+p*(.93+.126*fi(23*h)+.081*Qt(56*h))+.77*Qt(16*h))-.24*(d-48>0?(d-48)**2:0)},u=(h,d)=>[d*Qt(h),Bn-d*fi(h)],f;for(let h=0;h<=108;h++){let d=[];for(let p=0;p<=9;p++){let x=-2.35+4.7*h/108+(i()-.5)*.035,g=36+15.6*p/9+(i()-.5)*.54,[m,_]=u(x,g),v=p===0||p===9||!h||h===108?-.48:l(x,g)+i()*1.3;if(d.push(new D(m,v,_)),!f||!p)continue;let y=(A,S,T)=>{let b=new In(A,S,T).getNormal(new D),E=(A.y+S.y+T.y)/3,U=E+b.y*4+i()*3>13?12114175:E<3?1660771:3757440,O=new Se(U).multiplyScalar(.58+i()*.63),V=e.positions.length/3;for(let z of[A,S,T])e.positions.push(...z),e.normals.push(...b),e.colors.push(...O);e.indices.push(V,V+1,V+2)};y(f[p-1],d[p-1],d[p]),y(f[p-1],d[p],f[p])}f=d}for(let h=0;h<158;h++){let d=i()*4.38-2.19,p=40+i()*5,[x,g]=u(d,p),m=l(d,p);if(m<.6||m>7.6)continue;let _=1.8+i()*3.1;for(let v=0;v<3;v++)e.tube(v===2&&h%3===0?11919359:v?1273969:734284,x,m+(.13+v*.22)*_,g,(.34-.066*v)*_,.66*_,.03,6)}for(let[h,d]of[[-1.6,1],[-1.45],[-1.28],[-.45],[-.3],[-.15],[.1,1],[.25],[1.38],[1.52],[1.67],[1.82],[1.98]]){let[x,g]=u(h,38.8),m=Math.max(1.45,l(h,38.8)+.95),_=d?4.15:4.46+i(),v=3.85,y=(A,S,T,M,b,E,C,U)=>A.box(S,x+T*fi(h)-b*Qt(h),m+M,g+T*Qt(h)+b*fi(h),E,C,U,0,-h);e.tube(3493993,x,m*.5-.6,g,4.05,m+1.2,3.5,9),y(e,13211498,0,0,0,_+.7,.43,v+.9);for(let A=0;A<(d?4:2);A++){let S=A*(d?2.8:2.1),T=_-A*.36,M=v-A*.31;y(e,d?11941433:12941387,0,S+1,0,T,2,M);for(let b of[-1,1])for(let E of[-1,0,1])y(t,E?Ar:16757067,E*T*.303,S+1.12,b*M*.51,T*.205,1,.094);y(t,Tn,0,S+1.98,0,T+1,.15,M+.98),e.add(new _t(.46,1,1.1,4).rotateY(hl/4),A%2?1198183:1590631,x,m+S+2.55,g,(T+1.25)*.707,1,(M+1.2)*.707,0,-h),n(x,m+S+1,g,8,16749885)}d&&e.tube(Tn,x,m+12,g,.28,2.4,.045,7)}}function fS(r,e){let t=[],n=[],i=[],s=[];function o(u,f,h,d,p,x=-1,g=0,m=0,_=0,v=0,y=0){t.push(u,f,h),n.push(...new Se(d).convertLinearToSRGB()),i.push(_,v,y),s.push(p,x,g,m)}let a=(u,f,h,d,p)=>o(u,f,h,p,d);for(let u=0;u<38;u++){let f=e()*Ug,h=23+20*e(),d=7+e()*19;o(h*Qt(f),d,Bn+h*fi(f),16749359,5.4+e()*4.3,-2,e(),e())}[[-27,25,-12,13,.27,16755526],[23,29,-12,14,.18,16733571],[37,19,6,9,.64,6418431],[-8,33,-20,9,.84,16751432],[-38,18,9,8,.42,16734082],[6,32,-9,14,.2,16755766]].forEach(([u,f,h,d,p,x],g)=>{for(let m=0;m<88;m++){let _=2.39996*m,v=(m+.5)/44-1,y=Math.sqrt(1-v*v),A=(m%4?.84:.56)*d*(1+e()*.24),S=m%6?x:16774606;for(let T=0;T<14;T++)o(u,f,h,S,1.77,p,T/14,g,fi(_)*y*A,v*A,Qt(_)*y*A)}});function l(){let u=new Ye;for(let[x,g,m]of[["position",t,3],["tint",n,3],["direction",i,3],["seed",s,4]])u.setAttribute(x,new Le(g,m));let f={time:{value:0},pixels:{value:1},level:{value:0}},h=new St({uniforms:f,transparent:!0,depthWrite:!1,toneMapped:!1,blending:mr,blendSrc:gr,blendDst:$i,blendSrcAlpha:$i,blendDstAlpha:ki,vertexShader:`
        attribute vec3 tint, direction;
        attribute vec4 seed;
        uniform float time, pixels, level;
        varying vec3 light;
        varying float type;
        void main(){
          vec3 p=position;
          float width=seed.x;
          type=seed.y;light=tint;
          if(type>=0.){
            float t=fract(.25*time+type);
            float h=max(0.,t-.162*seed.z);
            p+=direction*(1.-exp(-6.*h));
            p.y-=13.*h*h;
            float gain=seed.w>3.5?level:1.;
            light*=gain*smoothstep(.01,.08,h)*(1.-smoothstep(.43,.78,t))*(1.-.93*seed.z);
            width*=1.-.45*seed.z;
          }else if(type< -1.5){
            p.x+=1.42*sin(time*.68+seed.z*29.);
            p.y+=2.5*sin(time*.41+seed.w*31.)+level*5.;
          }else light*=.43;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(pixels*width*length(modelViewMatrix[0].xyz)/max(.1,-eye.z),1.55,76.);
        }`,fragmentShader:`
        varying vec3 light;
        varying float type;
        void main(){
          vec2 q=gl_PointCoord*2.-1.;
          float r=dot(q,q);
          vec3 c=light*(exp(-5.*r)*.26+exp(-32.*r)*1.45);
          if(type< -1.5){
            vec2 d=abs(q)*vec2(1.36+.8*q.y,1.);
            float body=1.-smoothstep(.16,.28,max(d.x,d.y));
            c=light*(.52*exp(-6.*r)+body*(1.28+.34*sin(q.y*13.)));
          }else if(type<0.)c=light*exp(-5.*r);
          c=clamp(c,0.,1.);
          gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));
        }`}),d=new ii(u,h),p=new _e;return d.frustumCulled=!1,d.onBeforeRender=(x,g,m)=>{f.pixels.value=x.getDrawingBufferSize(p).y*.5*m.projectionMatrix.elements[5]},r.add(d),(x,g)=>{f.time.value=x,f.level.value=g}}return{glow:a,build:l}}function qg(){let r=2027,e=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=new ft,n=new ft;t.add(n),n.position.set(0,4.25,-Bn),t.rotation.y=-.29,t.scale.setScalar(3.96/(2*Wg));let i=new ol,s=new ol,{glow:o,build:a}=fS(n,e);uS(n,i,s,o,e),hS(n,i,s,o,e);let c=a();i.bake(n,"\u96EA\u5CAD\u4E0E\u706F\u821E\u5E7F\u573A");let l=s.bake(n,"\u8857\u706F\u4E0E\u5C71\u6751\u7A97\u706B");l.material.dispose(),l.material=new lt({vertexColors:!0,toneMapped:!1});let u=Gg(),f=u.children[0],h=f.geometry,d=h.getAttribute("joint"),p=0;for(;p<d.count&&d.getX(p)>=-1;)p++;return h.setDrawRange(0,p),f.position.set(0,0,0),f.scale.setScalar(16.5),u.rotation.y=-.16,n.add(u),t.userData.baseY=0,t.userData.tick=(x,g=0)=>{u.position.set(2.6*Qt(.62*x),19.4+Qt(x),-5.6),u.userData.tick(x,g),c(x,g)},t.userData.tick(0),t}function Yg(){let r=new ft,e=Math.PI,t=e/2;r.name="My Favorite Room";let n=207,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=9589036,o=13470033,a=6631966,c=3481111,l=12946247,u=16770741,f=13188657,h=2171948,d=new Map,p=new gt({vertexColors:!0,roughness:.79}),x=new gt({vertexColors:!0,roughness:.4,metalness:.64}),g=new lt({vertexColors:!0,toneMapped:!1}),m=new lt({vertexColors:!0,transparent:!0,opacity:.19,depthWrite:!1});function _(N,G,$,pe=!1,X=!1){let ne=document.createElement("canvas");ne.width=N,ne.height=G,$(ne.getContext("2d"),N,G);let me=new As(ne);me.colorSpace=Tt,me.anisotropy=4;let be={map:me,vertexColors:!0,transparent:X,depthWrite:!X};return pe?new lt({...be,toneMapped:!1}):new gt({...be,roughness:.88})}function v(N,G,$,pe,X=0,ne=0,me=0){let be=new ft;return be.position.set(G,$,pe),be.rotation.set(me,X,ne,"YXZ"),N&&N.add(be),be.updateWorldMatrix(!0,!1),be}let y=v(null,0,.22,0);function A(N,G,$,pe,X,ne,me=[0,0,0],be=p){let Ae=new Ze(G,be);Ae.position.set(pe,X,ne),Ae.rotation.set(me[0],me[1],me[2],"YXZ"),N.add(Ae),Ae.updateWorldMatrix(!0,!1);let ue=G.index?G.toNonIndexed():G;ue.applyMatrix4(Ae.matrixWorld);let F=new Se($),j=ue.getAttribute("position"),ie=new Float32Array(j.count*3);for(let de=0;de<j.count;de++){let ae=j.getX(de)+1.94,te=j.getZ(de)+1.84,Re=j.getY(de)-2.77,Ge=be===p?2.8/(1+ae*ae+Re*Re+te*te):0,st=be===p?.65:1;ie[3*de]=F.r*(st+Ge),ie[3*de+1]=F.g*(st+.46*Ge),ie[3*de+2]=F.b*(st+.13*Ge)}ue.setAttribute("color",new Le(ie,3)),ue.clearGroups(),d.has(be)||d.set(be,[]),d.get(be).push(ue),N.remove(Ae)}function S(N,G,$,pe,X,ne,me,be,Ae=.012,ue,F){return A(N,Ae>0?new Wo(ne,me,be,1,Ae):new bt(ne,me,be),G,$,pe,X,ue,F)}function T(N,G,$,pe,X,ne,me=ne,be=ne,Ae,ue){A(N,new Ot(1,ne>.125?22:12,ne>.125?15:8).scale(ne,me,be),G,$,pe,X,Ae,ue)}function M(N,G,$,pe,X,ne,me,be,Ae,ue,F=20){A(N,new _t(ne,me,be,F),G,$,pe,X,Ae,ue)}function b(N,G,$,pe,X,ne,me,be=[t,0,0],Ae){A(N,new Kt(ne,me,7,30),G,$,pe,X,be,Ae)}function E(N,G,$,pe,X,ne){let me=new D(...$),be=new D(...pe),Ae=me.clone().lerp(be,.5),ue=new xt().setFromUnitVectors(new D(0,1,0),be.sub(me).normalize());A(N,new _t(X,X,me.distanceTo(Ae)*2,7).applyQuaternion(ue),G,Ae.x,Ae.y,Ae.z,void 0,ne)}function C(N,G,$,pe,X,ne,me,be){A(N,new mn(ne,me),16777215,$,pe,X,be,G)}function U(N,G,$,pe,X){N.fillStyle=X,N.beginPath(),N.arc(G,$,pe,0,e*2),N.fill()}function O(N,G,$,pe,X){let ne=N.createRadialGradient(G,$,0,G,$,pe);X.forEach((me,be)=>ne.addColorStop(be/(X.length-1),me)),N.fillStyle=ne,N.fillRect(0,0,N.canvas.width,N.canvas.height)}let V=_(128,128,N=>O(N,64,64,64,["#160806bc","#180c0875","#17080623","#00000000"]),!0,!0),z=(N,G,$,pe,X,ne=.012)=>C(N,V,G,ne,$,pe,X,[-t,0,0]),k=v(y,-2.4,0,0,t),H=v(y,0,0,-2.4);S(y,c,0,-.128,0,5.22,.18,5.22,.05),S(y,l,0,-.059,0,5.224,.022,5.224,.009,void 0,x);let Me=[11825220,12418379,10049839,12418370,11232823,12419667];for(let N=0;N<16;N++){let G=-2.6+(N+.5)*.325,$=-2.6;for(let pe=0;pe<3;pe++){let X=pe===2?2.6-$:pe===0?.34+i()*1.95:1.85+i()*.83;S(y,Me[i()*Me.length|0],G,-.026,$+X/2,.323,.055,X-.006,.004);for(let ne=0;ne<3;ne++)S(y,ne===1?13869419:7158303,G+.22*(i()-.5),.002,$+X*(.25+.5*i()),.004,.001,X*i()*.46,0,void 0,m);$+=X}}for(let N of[k,H]){let G=N===k?457:51,$=_(512,356,X=>{X.fillStyle="#976a4e",X.fillRect(0,0,512,356),O(X,G,96,366,["#ffe8a2","#fbb854","#e19e5c70","#73381d00"]);let ne=X.createLinearGradient(0,220,0,356);ne.addColorStop(0,"#4c261700"),ne.addColorStop(1,"#34161565"),X.fillStyle=ne,X.fillRect(0,0,512,356);function me(be,Ae,ue,F,j=0){X.save(),X.translate(be,Ae),X.rotate(j),X.scale(ue,F);let ie=X.createRadialGradient(0,0,0,0,0,1);ie.addColorStop(0,"#2d10057c"),ie.addColorStop(.64,"#2d100547"),ie.addColorStop(1,"#2d100500"),X.fillStyle=ie,X.fillRect(-1,-1,2,2),X.restore()}N===k?(me(194,141,44,57),me(193,86,17,67,.092),me(353,130,71,69),me(195,278,122,134),me(78,275,58,88),me(45,124,18,18)):(me(307,305,105,145),me(169,292,76,151),me(376,205,157,24),me(469,338,66,74));for(let be=0;be<9e3;be++)X.fillStyle=i()<.5?"#ffebcd11":"#421f1012",X.fillRect(i()*512,i()*356,1,1)});S(N,a,0,1.785,-.099,5.2,3.58,.2,.022),C(N,$,0,1.79,.003,5.18,3.56),S(N,s,0,.105,.045,5.18,.21,.09),S(N,o,0,.22,.05,5.18,.033,.12),S(N,11824698,0,3.57,-.102,5.23,.067,.234,.015),S(N,8602144,N===k?-2.58:2.58,1.79,-.087,.072,3.58,.24);for(let X=0;X<16;X++)S(N,[7815210,6960672,7485730][X%3],-2.4375+X*.325,1.8,-.211,.32,3.48,.036,.005);for(let X of[.15,3.4]){S(N,s,0,X,-.242,5.16,.19,.07);for(let ne=-2;ne<=2;ne++)M(N,l,ne*1.13,X,-.291,.033,.033,.025,[t,0,0],x)}for(let X of[-2.46,2.46])S(N,a,X,1.78,-.242,.15,3.47,.066)}S(y,11168574,-2.38,1.8,-2.38,.075,3.58,.075);let ge=_(512,512,N=>{function G(pe,X,ne,me,be){N.save(),N.translate((pe+2.6)*100,(X+2.6)*100),N.scale(ne*100,me*100),N.globalAlpha=be;let Ae=N.createRadialGradient(0,0,0,0,0,1);Ae.addColorStop(0,"#1b0f0a"),Ae.addColorStop(.6,"#261006bd"),Ae.addColorStop(1,"#33140800"),N.fillStyle=Ae,N.fillRect(-1,-1,2,2),N.restore()}G(-1.94,.86,1.17,2.23,.8),G(-1.25,.4,.77,1.16,.35),G(-.99,-1.93,.76,1.33,.71),G(.48,-1.77,.94,1.09,.74),G(1.99,-1.68,.52,.69,.64);let $=N.createRadialGradient(104,137,26,104,137,486);$.addColorStop(0,"#faac4419"),$.addColorStop(.3,"#642a0608"),$.addColorStop(1,"#37120885"),N.fillStyle=$,N.fillRect(0,0,512,512)},!0,!0);C(y,ge,0,.005,0,5.18,5.18,[-t,0,0]);let Te=v(y,-1.86,0,-1.89),Ie=g.clone();z(Te,0,0,1.22,1.14),M(Te,c,0,.056,0,.3,.34,.112,void 0,x),M(Te,l,0,.118,0,.25,.305,.044,void 0,x),M(Te,l,0,1.4,0,.034,.04,2.7,void 0,x);for(let N of[.17,.23,2.48])T(Te,10707500,0,N,0,.072,.062,.072,void 0,x);M(Te,16768136,0,2.765,0,.238,.429,.565,void 0,Ie,40);for(let N=0;N<36;N++){let G=2*e*N/36;E(Te,16773048,[.237*Math.cos(G),3.045,.237*Math.sin(G)],[.428*Math.cos(G),2.485,.428*Math.sin(G)],.007,Ie)}b(Te,s,0,3.05,0,.239,.014),b(Te,11364660,0,2.483,0,.43,.018),E(Te,l,[.25,2.5,.1],[.25,2.1,.1],.01,x),T(Te,l,.25,2.1,.1,.04);let Ce=_(256,256,N=>O(N,128,128,128,["#ffda8880","#ffbd521f","#f2871700"]),!0,!0);C(Te,Ce,.26,2.76,.26,2.3,2.3,[0,e/4,0]),C(Te,Ce,0,.009,0,2.2,2.2,[-t,0,0]);let Be=_(512,356,N=>{let G=N.createLinearGradient(0,0,0,356);G.addColorStop(0,"#0d1740"),G.addColorStop(1,"#2865c0"),N.fillStyle=G,N.fillRect(0,0,512,356);for(let $=0;$<160;$++)U(N,i()*512,i()*310,i()*1.5,"#ddeeffba");O(N,120,96,112,["#d8efff91","#4d8ad340","#959fea00"]),U(N,120,96,28,"#def5ff");for(let $=0;$<2;$++)for(let pe=-1;pe<23;pe++){let X=315+24*$-42*Math.cos(pe*.41+$*.7)+18*i();for(let ne=0;ne<6;ne++)U(N,pe*25+i()*34,X+i()*35,i()*26+15,$?"#0c1d37":"#172f5e")}},!0),Z=v(H,1.02,2.36,.008);C(Z,Be,0,0,0,2.23,1.76);for(let N of[-1.14,0,1.14])S(Z,a,N,0,.073,N?.115:.057,1.85,.15);for(let N of[-.896,.91])S(Z,s,0,N,.074,2.39,.115,.18);S(Z,o,0,-.97,.13,2.53,.09,.35);let we=v(H,.42,0,.52);function Y(N,G,$,pe,X,ne){z(N,0,0,G*1.34,$*1.63);for(let me of[-1,1])for(let be of[-1,1])M(N,s,me*(G*.5-.1),.11,be*($*.5-.09),.064,.056,.22);S(N,a,0,(pe+.17)/2,0,G,pe-.17,$,.027),S(N,X,0,pe-.013,0,G+.044,.064,$+.044,.015);for(let me=0;me<ne;me++){let be=(pe-.24)/ne,Ae=.198+(me+.5)*be;S(N,X,0,Ae,$*.5,G-.08,be-.019,.062,.014),M(N,l,0,Ae,$*.5+.063,.04,.043,.064,[t,0,0],x)}}Y(we,1.11,.85,1.17,10904890,3);let Q=v(we,0,1.18,0,.35),ee=13141581,Ee=16042136;z(Q,0,0,1.02,.8,.03),T(Q,ee,0,.334,0,.301,.332,.253),T(Q,Ee,0,.318,.119,.234,.254,.168);for(let N of[-1,1])T(Q,ee,N*.261,.945,-.043,.129,.133,.098),T(Q,15314555,N*.27,.95,.018,.082,.085,.051),T(Q,ee,N*.22,.166,.17,.135,.149,.217),T(Q,Ee,N*.22,.169,.354,.097,.104,.045),T(Q,ee,N*.26,.398,.129,.111,.133,.19,[0,-N*.58,.11]);T(Q,ee,0,.742,0,.36,.323,.306),T(Q,Ee,0,.677,.274,.166,.123,.071),T(Q,c,0,.716,.346,.054,.036,.025);for(let N of[-1,1])T(Q,h,N*.137,.788,.281,.033,.041,.024),T(Q,16775644,N*.137-.007,.798,.303,.008,.008,.008,void 0,g),T(Q,15240037,N*.188,.695,.259,.049,.028,.01,[0,N*.51,0]),T(Q,f,N*.061,.454,.29,.088,.103,.064,[0,0,N*-.44]);M(Q,f,0,.362,.288,.132,.012,.155,void 0,p,16);function Pe(N,G,$,pe,X){let ne=v(N,G,$,pe);M(ne,11822642,0,.23*X,0,.32*X,.239*X,.46*X);for(let me=0;me<6;me++)b(ne,13470033,0,(me*.067+.064)*X,0,(.25+me*.012)*X,.014*X);M(ne,c,0,.468*X,0,.309*X,.309*X,.032*X);for(let me=0;me<13;me++){let be=me*2.399,Ae=(.22+.32*i())*X,ue=[Ae*Math.cos(be),(.85+1.21*i())*X,Ae*Math.sin(be)];E(ne,5464361,[0,.42*X,0],ue,.014*X);let F=v(ne,...ue,be*.35,(i()-.5)*1.55,(i()-.5)*.92),j=[3363619,6717736,4023596,7506737][me%4];for(let ie of[-1,1])T(F,j,ie*.077*X,0,0,.112*X,.249*X,.05*X,[0,ie*.22,-ie*.26]);E(F,8623683,[0,-.18*X,.052*X],[0,.19*X,.049*X],.006*X)}}z(H,-.84,.6,1.15,1.03),Pe(H,-.849,0,.6,1.05),Pe(Z,.7,-.92,.181,.273),Pe(Z,.99,-.92,.181,.253);let De=v(k,-.85,0,.5);Y(De,2.98,.78,.664,10116147,0);for(let N of[-1,1])S(De,s,.995*N,.396,.394,.927,.38,.047),S(De,l,.995*N,.506,.43,.19,.027,.03,.007,void 0,x);S(De,c,0,.391,.4,.968,.355,.019,0),S(De,h,0,.342,.405,.72,.177,.088),S(De,11983040,.22,.357,.457,.12,.032,.019,.001,void 0,g);let We=v(De,.402,.698,.01);z(We,0,0,1.84,1,.01),S(We,a,0,.461,0,1.54,.92,.596,.069),S(We,c,0,.464,.282,1.47,.84,.115,.056),S(We,4339506,-.148,.467,.338,1.123,.78,.096,.04);let ke=_(480,310,N=>{N.fillStyle="#83b4c5",N.fillRect(0,0,480,310),U(N,309,141,69,"#ffe7a0");for(let[G,$]of[[87,83],[379,70],[214,110]])for(let pe=-2;pe<=2;pe++)U(N,G+13*pe,$+i()*13,15+i()*8,"#ffedcb");for(let G=0;G<4;G++){N.fillStyle=["#e3c29c","#e39767","#bb674a","#435f73"][G],N.beginPath(),N.moveTo(0,310);for(let $=0;$<=480;$+=5)N.lineTo($,175+G*37+34*Math.sin($*.0142+G*2));N.lineTo(480,310),N.fill()}for(let G=0;G<310;G+=5)N.fillStyle="#4a15141c",N.fillRect(0,G,480,2)},!0);C(We,ke,-.148,.469,.389,1.003,.65);for(let N of[.735,.514])M(We,9856580,.583,N,.368,.085,.097,.068,[t,0,0],x),S(We,h,.583,N,.409,.112,.023,.022,.007,[0,0,N*2]);for(let N=0;N<7;N++)S(We,9856580,.576,.152+N*.031,.353,.182,.011,.023,.003);T(We,h,.05,.917,0,.164,.067,.148);for(let N of[-1,1]){let G=[.083+N*.239,1.32,-.023];E(We,h,[.055,.9,0],G,.013),T(We,h,...G,.027)}for(let N=0;N<3;N++){let G=v(De,-.917,.71+.088*N,0,N*.115-.04);S(G,[6239265,4409943,2704718][N],0,0,0,.612,.087,.454,.006),S(G,u,-.023,0,.226,.52,.056,.014,.002)}T(De,u,-.889,1.088,0,.126,.161,.126),M(De,u,-.889,1.25,0,.069,.056,.202);for(let N=0;N<11;N++){let G=-.88+(i()-.5)*.46,$=1.61+i()*.24,pe=i()*.18-.09;E(De,9067047,[-.889,1.28,0],[G,$,pe],.006),T(De,[13868363,10306343,15055975][N%3],G,$,pe,.038,.061,.034)}let le=v(k,-.553,2.483,.099,.035,-.091),ve=new Vn;ve.moveTo(0,.303),ve.bezierCurveTo(.227,.308,.289,.187,.225,.081),ve.bezierCurveTo(.129,-.072,.322,-.12,.317,-.301),ve.bezierCurveTo(.31,-.518,.065,-.542,0,-.542),ve.bezierCurveTo(-.065,-.542,-.31,-.518,-.317,-.301),ve.bezierCurveTo(-.322,-.12,-.129,-.072,-.225,.081),ve.bezierCurveTo(-.289,.187,-.227,.308,0,.303);let L=new Es(ve,{depth:.111,bevelThickness:.008,bevelSize:.009,bevelSegments:2});A(le,L,7418134,0,0,0),A(le,new Es(ve,{depth:.012,bevelEnabled:!1}),12809256,0,0,.119),M(le,c,0,.019,.142,.094,.094,.019,[t,0,0],p,30),b(le,16435584,0,.019,.152,.102,.008,[0,0,0]),S(le,c,0,-.259,.152,.257,.053,.034),S(le,c,0,.476,.126,.084,.732,.061),S(le,a,0,.902,.116,.126,.241,.077,.022);for(let N=0;N<11;N++)S(le,l,0,.133+N*.062,.162,.093,.006,.009,0);for(let N=0;N<3;N++)for(let G of[-1,1])T(le,u,.081*G,.824+.067*N,.115,.025,.018,.026),E(le,16768668,[.011*(N+.5)*G,-.258,.171],[.009*(N+.5)*G,.918,.167],.002);let B=v(k,1.086,2.372,.066);S(B,a,0,0,0,1.042,1.105,.086,.032),S(B,10839602,0,0,.043,.935,1.01,.048);for(let N=0;N<4;N++){let G=v(B,N%2?.206:-.212,N<2?.231:-.201,.073,0,(i()-.5)*.26);S(G,[16766841,16091493,7911612,u][N],0,0,.012,.306,.318,.015,.004);for(let $=0;$<3;$++)S(G,7557693,-.043,-.016-.033*$,.021,.114+i()*.067,.009,.002,0,void 0,m);T(G,7221284,0,.11,.031,.025)}let R=v(k,-2.114,2.376,.072);M(R,u,0,0,0,.115,.119,.09,[t,0,0]),E(R,l,[0,.32,.061],[0,-.71,.061],.008),T(R,l,0,-.746,.061,.04,.08,.04);let K=v(y,.723,0,.819,t),q=_(704,428,N=>{N.fillStyle="#8e452e",N.fillRect(0,0,704,428),N.fillStyle="#e7ba83",N.fillRect(12,12,680,404),N.fillStyle="#a75139",N.fillRect(20,20,664,388),N.fillStyle="#ddb783",N.fillRect(36,36,632,356);function G($,pe,X,ne){N.beginPath(),N.moveTo($-X,pe),N.lineTo($,pe+X),N.lineTo($+X,pe),N.lineTo($,pe-X),N.closePath(),N.fillStyle=ne,N.fill()}for(let $=0;$<7;$++)for(let pe=0;pe<4;pe++){let X=82+$*90,ne=82+pe*88;G(X,ne,22,"#a25a3c"),G(X,ne,13,"#e0a86a"),G(X,ne,7,"#96422f"),pe<3&&$<6&&G(X+45,ne+44,8,"#905031")}for(let $=0;$<41;$++)for(let pe of[28,400])G(29+$*16,pe,5,"#efd194");for(let $=0;$<24;$++)for(let pe of[28,676])G(pe,28+$*16,5,"#efd194");for(let $=0;$<704;$+=3)N.fillStyle="#42160a1c",N.fillRect($,0,1,428),N.fillRect(0,$,704,1);O(N,350,214,258,["#2b1108ad","#2b110865","#2b110800"])});S(K,8994340,0,.014,0,3.29,.018,2.065,.006),C(K,q,0,.026,0,3.29,2.065,[-t,0,0]);for(let N=0;N<57;N++)for(let G of[-1,1])S(K,N%2===0?10381373:13735525,G*1.672,.013,(N-28)*.036,.083+i()*.064,.017,.026,0);z(K,0,0,2.87,1.702,.032);for(let N of[-.889,.889])for(let G of[-.454,.454])z(K,N,G,.46,.397,.036),M(K,a,N,.226,G,.095,.072,.38);S(K,a,0,.434,0,2.194,.178,1.212,.047),S(K,10114603,0,.534,0,2.216,.062,1.232,.024);let xe=v(K,-.397,.584,.048,-.113);z(xe,0,0,1.371,.959,0);for(let N of[-1,1]){let G=v(xe,N*.256,.046,0,0,.116*N);S(G,6762010,0,-.045,0,.542,.032,.766,.007),S(G,u,0,-.006,0,.492,.054,.722,.009);for(let $=0;$<11;$++)S(G,9334873,-.031,.024,($-5)*.051,.202+i()*.18,.003,.011,0)}let oe=v(K,.511,.581,.096,-.248);z(oe,0,0,.688,.645,0),S(oe,a,0,.014,0,.385,.044,.401),M(oe,16773587,0,.171,0,.14,.109,.269),M(oe,4464916,0,.307,0,.125,.125,.006),b(oe,u,0,.308,0,.135,.011),b(oe,u,.143,.187,0,.078,.021,[0,0,0]);let I=v(H,1.862,0,.645);z(I,0,0,1,.929),M(I,c,0,.04,0,.234,.224,.076);for(let N=0;N<12;N++){let G=N*2*e/12;for(let $ of[-1,1])E(I,h,[.226*Math.cos(G),0,.226*Math.sin(G)],[.318*Math.cos(G+$*.86),.672,.318*Math.sin(G+$*.86)],.01)}for(let N=0;N<7;N++)b(I,h,0,.015+N*.108,0,.221+N*.016,.01);for(let N=0;N<8;N++)T(I,14994860,.143*Math.cos(N*2.4),.218+N*.053,.136*Math.sin(N*2.4),.116,.099,.125);let w=v(y,0,1.82,-2.677,e);S(w,c,0,0,0,2.036,1.04,.05,.024);let W=_(468,228,N=>{N.fillStyle="#222932",N.fillRect(0,0,468,228),N.lineWidth=4,N.strokeStyle="#d2a56e",N.strokeRect(11,10,446,208),N.fillStyle="#edd8ae",N.textAlign="center",N.font="42px Georgia",N.fillText("My Favorite Room",234,116),N.font="20px serif",N.fillText("S U   C H A N G    \xB7    2 0 2 6",234,163)});C(w,W,0,0,.032,2.012,1.01),r.userData.lampPoint=new D(0,2.765,0).applyMatrix4(Te.matrixWorld);let se={value:1};r.userData.setLight=N=>{se.value=Ce.opacity=Math.min(1,Math.max(0,N))};function ye(N){N.uniforms.lampBrightness=se,N.vertexShader=`varying vec3 roomPos,roomNorm;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roomPos=position;roomNorm=normal;`),N.fragmentShader=`uniform float lampBrightness;
varying vec3 roomPos,roomNorm;
`+N.fragmentShader.replace("#include <opaque_fragment>",`
        if(lampBrightness<1.0) {
          vec3 n=normalize(roomNorm);
          vec3 pane=roomPos-vec3(1.02,2.58,-2.392);
          vec2 uv=pane.xy+vec2(.27,.82)*pane.z;
          float edge=.014+.019*max(pane.z,0.);
          float beam=(1.-smoothstep(1.04-edge,1.04+edge,abs(uv.x)))
                    *(1.-smoothstep(.83-edge,.83+edge,abs(uv.y)))
                    *smoothstep(.046-edge,.046+edge,abs(uv.x))
                    *smoothstep(0.,.25,pane.z);
          float incidence=max(0.,dot(n,normalize(vec3(.27,.82,-1.))));
          float rim=1./(1.+.62*dot(pane,pane));
          vec3 toLamp=roomPos-vec3(-1.86,2.985,-1.89);
          float falloff=1./(1.+.64*dot(toLamp,toLamp));
          vec3 toTV=roomPos-vec3(-1.5,1.39,.6);
          float television=1./(1.+4.*dot(toTV,toTV));
          float luma=dot(outgoingLight,vec3(.27,.63,.1));
          vec3 diffuse=mix(outgoingLight,vec3(luma),.55);
          vec3 cool=diffuse*vec3(.104,.22,.59)/(1.+6.*falloff*falloff);
          cool+=vec3(.14,.42,1.)*(.054+luma)*(.32*rim+.59*beam*incidence);
          cool+=vec3(.9,.31,.1)*(.045+luma)*television;
          outgoingLight=mix(cool,outgoingLight,lampBrightness);
        }
        #include <opaque_fragment>`)}let fe=On;for(let[N,G]of d){(N.isMeshStandardMaterial||N===Ie||N===m)&&(N.onBeforeCompile=ye);let $=new Ze(fe(G,!1),N);$.castShadow=!N.transparent,$.receiveShadow=!N.transparent,r.add($),G.forEach(pe=>pe.dispose())}return r.rotation.y=-e/4,r}function Zg(){let r=new ft,e=2*Math.PI;r.name="\u5C71\u6D77\u56FE\u9274";let t=(...Z)=>new D(...Z),n=new gt({vertexColors:!0,roughness:.38,metalness:.13}),i=new gt({vertexColors:!0,roughness:.32,metalness:.64}),s=new gt({vertexColors:!0,roughness:.86}),o=new lt({vertexColors:!0,toneMapped:!1}),a=16168774,c=16768136,l=16773075,u=1450806,f=1422750,h=418154,d=8383421,p=11744277,x=new Map,g=null;function m(Z,we,Y=n){g&&Z.applyMatrix4(g);let Q=Z.attributes.position.count,ee=new Float32Array(Q*3),Ee=typeof we=="function"?null:new Se(we);for(let Pe=0;Pe<Q;Pe++)(Ee||we(Pe,Z.attributes.position)).toArray(ee,Pe*3);Z.setAttribute("color",new Le(ee,3)),Z.clearGroups(),x.has(Y)||x.set(Y,[]),x.get(Y).push(Z.index&&Y===s?Z.toNonIndexed():Z)}function _(Z,we,Y,Q,ee,Ee=ee,Pe=ee,De=0,We=n,ke=10){m(new Ot(1,ke,Math.ceil(.61*ke)).scale(ee,Ee,Pe).rotateZ(De).translate(we,Y,Q),Z,We)}function v(Z,we,Y,Q=n,ee=7,Ee=6){let Pe=new yi(we.map(le=>le.isVector3?le:t(...le)));Pe.arcLengthDivisions=32;let De=new Mi(Pe,ee,1,Ee,!1),We=De.attributes.position,ke=t();for(let le=0;le<=ee;le++){let ve=Pe.getPointAt(le/ee),L=le/ee*(Y.length-1),B=Math.floor(L),R=Y[B]+((Y[B+1]??Y[B])-Y[B])*(L-B);for(let K=0;K<=Ee;K++){let q=le*(Ee+1)+K;ke.fromBufferAttribute(We,q).sub(ve).multiplyScalar(R).add(ve),We.setXYZ(q,ke.x,ke.y,ke.z)}}m(De,Z,Q)}for(let[Z,we,Y,Q]of[[1.46,.09,.045,u],[1.48,.026,.095,a],[1.45,.07,.14,h],[1.42,.01,.18,f]])m(new _t(Z,Z,we,64).translate(0,Y,0),Q,Q===a?i:n);for(let Z of[1.39,1.32,1.19,.98,.65])m(new Kt(Z,.008,4,52).rotateX(Math.PI/2).translate(0,.186,0),Z>1.35?a:d);let y=[-.68,1.95,-.73],A=o.clone();m(new _t(.545,.545,.064,64).rotateX(Math.PI/2).translate(...y),(Z,we)=>new Se(16728090).lerp(new Se(16755782),.55*(2.5-we.getY(Z))),A);for(let Z of[.544,.589])m(new Kt(Z,.011,5,64).translate(...y),c,i);let S=332,T=()=>(S=S*16807%2147483647)/2147483647;function M(Z,we,Y,Q){let ee=new _t(.09*Q,Q,Y,9,5,!1),Ee=ee.attributes.position;for(let le=0;le<Ee.count;le++){let ve=.5+Ee.getY(le)/Y,L=1+.14*Math.sin(21*ve+Z)+.084*Math.sin(6*Ee.getZ(le));Ee.setXYZ(le,Z+Ee.getX(le)*L+ve*ve*Q*.36,Ee.getY(le)+Y*.5+.179,we+Ee.getZ(le)*L)}let Pe=ee.toNonIndexed();Pe.computeVertexNormals();let De=new Se(1390414),We=new Se(4233367),ke=new Se(12702054);m(Pe,(le,ve)=>{let L=Math.max(0,(ve.getY(le)-.179)/Y);return De.clone().lerp(We,Math.pow(L,1.5)).lerp(ke,Math.max(0,(L-.8)*4))},s)}for(let[Z,we,Y,Q]of[[.16,-.58,1.49,.57],[.64,-.36,1.15,.44],[-.22,-.42,1.16,.41],[-.61,-.14,.76,.5],[.23,.07,.93,.57],[.92,.13,.58,.38],[-.18,.27,.61,.38]]){M(Z,we,Y,Q);for(let ee=0;ee<5;ee++){let Ee=e*ee/5;M(Z+.72*Q*Math.cos(Ee),we+.72*Q*Math.sin(Ee),Y*(.37+.52*T()),Q*.45)}}function b(Z,we,Y,Q){g=new Ve().makeScale(Q,Q,Q).setPosition(Z,we,Y),v(5320235,[[0,-.08,0],[.026,.1,0],[-.04,.17,0],[.037,.29,0]],[.036,.024,.016,.008],s);for(let[ee,Ee,Pe]of[[.155,.165,.14],[-.118,.225,.124],[.023,.305,.127]]){v(5516580,[[0,Ee-.07,0],[ee*.8,Ee-.047,0],[ee,Ee,0]],[.013,.01,.007],s,4,5),_(806984,ee,Ee,0,Pe,.045,Pe*.82,0,s,7),_(6396996,ee,Ee+.024,0,Pe*.94,.042,Pe*.72,0,s,7);for(let De=0;De<6;De++){let We=e*De/6,ke=Pe*(.26+.31*T());_(De%2?8762184:5737022,ee+Math.cos(We)*ke,Ee+.038+T()*.015,Math.sin(We)*ke,Pe*.46,.024,Pe*.34,0,s,5)}}g=null}b(.35,1.63,-.58,.9),b(-.91,.58,.05,1.4),b(.75,.74,.17,.87);let E=new yi([[.27,1.99,.46],[.68,2.06,.23],[1.16,1.88,.055],[1.37,1.45,.14],[1.19,1.06,.63],[.6,.88,1.06],[-.06,.8,1.16],[-.74,.58,.99],[-1.23,.64,.59],[-1.38,.97,.14],[-1.19,1.24,-.08],[-.85,1.29,-.16],[-.64,1.09,-.2],[-.68,.9,-.21],[-.85,.86,-.2]].map(Z=>t(...Z))),C=114,U=24,O=Z=>.21*Math.pow(1-Z,.64)+.032,V=new Mi(E,C,1,U,!1),z=V.attributes.position,k=(Z,we,Y)=>E.getPointAt(Z/C).addScaledVector(V.normals[Z],Math.cos(we)*Y).addScaledVector(V.binormals[Z],Math.sin(we)*Y),H=Math.atan2(V.binormals[0].y,V.normals[0].y);for(let Z=0;Z<=C;Z++){let we=O(Z/C);for(let Y=0;Y<=U;Y++){let Q=H+e*Y/U,ee=Z*(U+1)+Y,Ee=k(Z,Q,we);z.setXYZ(ee,Ee.x,Ee.y,Ee.z)}}V.computeVertexNormals(),m(V,Z=>{let we=Z%(U+1),Y=Math.abs(we-U/2);return new Se(Y<3?l:Y===3?a:Y===4?d:Y<9?f:h)});for(let Z=2;Z<C-3;Z+=3){let we=O(Z/C);v(a,[k(Z-1,H,we*.91),k(Z,H,we*1.5),k(Z+2,H,we*1.76)],[we*.32,we*.17,.001],i,4,5)}for(let Z=1;Z<C-4;Z+=3)for(let we of[-1,1]){let Y=[];for(let ee=0;ee<=24;ee++){let Ee=Z+Math.sin(Math.PI*(ee%6)/6)*1.09,Pe=O(Ee/C),De=H+we*(.395+ee*.074),We=Math.floor(Ee);Y.push(k(We,De,Pe*1.008).lerp(k(We+1,De,Pe*1.008),Ee-We))}let Q=O(Z/C)*.027;v(Z%6===1?d:c,Y,[.001,Q,Q,Q,.001],n,24,4)}g=new Ve().makeRotationFromEuler(new Zt(.18,-1.05,-.03,"YXZ")).setPosition(.27,1.99,.46),_(f,0,.01,.03,.281,.263,.31,0,n,18),_(h,0,-.086,.25,.212,.135,.268,0,n,14),_(f,0,.017,.309,.172,.135,.232,0,n,14),_(d,0,.022,.505,.194,.105,.126,0,n,14),_(p,0,-.139,.368,.18,.048,.231,0,s,12),_(l,0,-.195,.357,.157,.054,.24,0,n,14),_(1139803,0,.216,.148,.058,.048,.073),_(a,0,.238,.164,.04,.034,.048,0,i);for(let Z of[-1,1]){v(a,[[Z*.027,.238,.132],[Z*.089,.258,.066],[Z*.071,.281,-.047],[Z*.02,.298,-.211]],[.012,.019,.021,.001],i);for(let we=0;we<6;we++){let Y=we/5;v(we%2?a:p,[[Z*.18,.146-Y*.26,.03],[Z*.305,.175-.37*Y,-.09],[Z*(.31+.033*Y),.237-.53*Y,-.236],[Z*.255,.35-.58*Y,-.49+.089*Y]],[.079,.096,.048,.001],we%2?i:n,9,7)}v(a,[[Z*.15,.163,0],[Z*.21,.32,-.028],[Z*.218,.392,-.204],[Z*.298,.535,-.345]],[.082,.055,.034,.001],i,10,7),v(c,[[Z*.216,.36,-.105],[Z*.273,.436,-.074],[Z*.305,.554,-.106]],[.037,.024,.001],i),v(c,[[Z*.207,.41,-.219],[Z*.182,.516,-.194],[Z*.174,.555,-.198]],[.03,.019,.001],i),_(h,.176*Z,.059,.211,.101,.097,.094),_(a,.191*Z,.062,.231,.089,.078,.084),_(u,.222*Z,.062,.27,.055,.058,.047),_(l,.24*Z,.088,.292,.019,.019,.017,0,o,7),_(h,.101*Z,.088,.569,.048,.034,.04),v(c,[[.105*Z,.11,.29],[Z*.21,.15,.229],[Z*.305,.188,.139],[Z*.34,.259,.035]],[.053,.056,.035,.001],i),v(l,[[.133*Z,-.063,.468],[.147*Z,-.124,.46],[.143*Z,-.17,.426]],[.036,.023,0],n,5),v(c,[[Z*.129,.019,.528],[Z*.257,.006,.541],[Z*.37,-.084,.452],[Z*.531,-.18,.221],[Z*.697,-.106,.143],[Z*.779,.07,.154]],[.027,.021,.016,.012,.003],i,19),v(a,[[.078*Z,-.193,.452],[.126*Z,-.286,.38],[.136*Z,-.366,.256],[.123*Z,-.47,.311]],[.051,.056,.036,.001],i)}g=null,_(16745252,-.57,1.552,.92,.109,.109,.109,0,n,16),_(16772260,-.592,1.628,.988,.028,.022,.017,0,o,9),m(new Kt(.134,.011,6,32).translate(-.57,1.552,.92),a,i);for(let Z=0;Z<14;Z++){let we=T()*e,Y=.16+T()*.15;_(c,-.57+Y*Math.cos(we),1.552+Y*Math.sin(we),.92+T()*.2,.014,.021,.015,0,o,5)}function Me(Z,we,Y,Q,ee){g=new Ve().makeRotationY(ee).scale(t(Q,Q,Q)).setPosition(Z,we,Y),_(l,0,0,0,.55,.075,.136);for(let[Ee,Pe,De]of[[-.23,.045,.11],[-.07,.097,.16],[.11,.073,.12],[.21,.018,.084]])_(l,Ee,Pe,0,De,De*.87,.15);v(a,[[-.58,-.013,.13],[-.09,-.014,.149],[.048,.067,.148],[-.045,.189,.151],[-.149,.11,.154],[-.093,.045,.157],[-.065,.091,.16]],[.003,.014,.013,.001],i,17,5),g=null}Me(-.55,.295,1.193,.92,-.21),Me(.355,.346,1.23,1.14,.2),Me(1.077,.419,.654,.74,.67),Me(-1.038,1.728,-.46,.8,.06);for(let Z=0;Z<21;Z++){let we=-.35+Z*.138,Y=.629+Z%2*.043;v(c,[[y[0]+.61*Math.cos(we),y[1]+.61*Math.sin(we),y[2]],[y[0]+Y*Math.cos(we),y[1]+Y*Math.sin(we),y[2]]],[.009,.003],i,2,4)}for(let[Z,we]of x){let Y=On(we);we.forEach(Q=>Q.dispose()),r.add(new Ze(Y,Z))}let Te=r.children.find(Z=>Z.material===A).geometry.attributes.color,Ie=Te.array.slice(),Ce=new Se(11003135),Be=-1;return r.userData.sun=new D(...y),r.userData.setNight=Z=>{if(Z!==Be){Be=Z;for(let we=0;we<Te.count;we++)Te.setXYZ(we,Ie[we*3]*(1-Z)+Ce.r*Z,Ie[we*3+1]*(1-Z)+Ce.g*Z,Ie[we*3+2]*(1-Z)+Ce.b*Z);Te.needsUpdate=!0,n.emissive.setRGB(.004*Z,.035*Z,.077*Z),i.emissive.setRGB(.052*Z,.034*Z,.009*Z)}},r}function Kg(){let r=new ft,e=new ft,t=Math.PI,n=2*t;r.name="Pastoral Dreams";let i=31202,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=16772289,a=9979678,c=6763550,l=3153185,u=16362533,f=new Map,h=new Ve,d=new Ve,p=new D,x=new D,g=new Map,m=new gt({vertexColors:!0,roughness:.8}),_=r;function v(L,B,R,K=0,q=0,xe=0,oe=1,I=1,w=1){return d.compose(new D(L,B,R),new xt().setFromEuler(new Zt(K,q,xe,"YXZ")),new D(oe,I,w))}function y(L,B,R,K,q,xe=0,oe=1){let I=h.clone();h.multiply(v(L,B,R,0,K,xe,oe,oe,oe)),q(),h.copy(I)}function A(L,B){return g.has(L)||g.set(L,B()),g.get(L)}function S(L,B,R){let K=R.premultiply(h),q=K.clone().invert().transpose(),xe=new Se(B),{position:oe,normal:I}=L.attributes;f.has(_)||f.set(_,{points:[],normals:[],colors:[],indices:[]});let w=f.get(_),W=w.points.length/3;for(let se=0;se<(L.index?.count??oe.count);se++)w.indices.push(W+(L.index?L.index.getX(se):se));for(let se=0;se<oe.count;se++){p.fromBufferAttribute(oe,se).applyMatrix4(K),x.fromBufferAttribute(I,se).transformDirection(q),w.points.push(p.x,p.y,p.z),w.normals.push(x.x,x.y,x.z);let ye=_===r&&p.y>=.2?.66+Math.min(.34,(p.y-.2)*1.6):.96;L.attributes.color&&xe.fromBufferAttribute(L.attributes.color,se),w.colors.push(xe.r*ye,xe.g*ye,xe.b*ye)}}let T=(L,B,R,K,q,xe,oe,I=0,w=0,W=0)=>S(A("block",()=>new bt),L,v(B,R,K,w,W,I,q,xe,oe)),M=(L,B,R,K,q,xe,oe,I,w=0)=>S(A("leaf",()=>new Cs),L,v(B,R,K,0,w,I,q,xe,oe)),b=L=>L[Math.floor(s()*L.length)];function E(L,B,R,K,q,xe=q,oe=q,I=0,w=7){S(A("sphere"+w,()=>new Ot(1,w,Math.ceil(w*.65))),L,v(B,R,K,0,0,I,q,xe,oe))}function C(L,B,R,K,q,xe,oe=q,I=14,w=0){let W=oe/q;S(A("drum"+I+"/"+W,()=>new _t(W,1,1,I)),L,v(B,R,K,w,0,0,q,xe,q))}C(5846304,0,.032,0,1.66,.064,1.76,64),C(11101744,0,.096,0,1.76,.07,1.79,64),C(5014813,0,.145,0,1.79,.06,1.81,64),C(8236588,0,.19,0,1.81,.047,1.77,84);let U=new Ki(0,1.77,84,24).rotateX(-t/2),O=[],V=U.attributes.position,z=new Se(9551414);for(let L=0;L<V.count;L++){let B=V.getX(L),R=V.getZ(L),K=.5+.22*Math.sin(B*12+R*3)+.12*Math.cos(B*28-R*21)+.15*Math.sin(28*R),q=1;for(let[xe,oe,I,w]of[[-.38,-.4,.83,.84],[.91,-.58,.53,.39],[-.8,.78,.63,.54],[.68,.64,.34,.275],[1.21,.85,.26,.19],[-1.19,-.25,.55,.51]])q*=1-.8*Math.exp(-(((xe-B)/I)**2+((oe-R)/w)**2));O.push(z.r*(.76+1.15*K)*q,z.g*(.94+.53*K)*q,z.b*(.68+.78*K))}U.setAttribute("color",new Le(O,3)),S(U,16777215,v(0,.216,0));for(let L=0;L<53;L++)y(0,0,0,L*n/53,()=>{let B=.084+s()*.032;T(b([9201234,10119750,11897433,13740386]),0,.098,1.75,.196,B,.092,.08*(s()-.5)),E(b([7573272,6855449,8368167]),0,.174,1.758,.128,.037+.027*s(),.081,0,5)});let k=(L,B,R)=>y(L,.218,B,0,()=>{for(let K=0;K<8;K++){let q=K*t/4;E(K%2===0?15952652:16748817,.067*Math.sin(q),.098,.067*Math.cos(q),.073,.096,.073,0,6)}T(5337623,0,.207,0,.04,.09,.035,.31)},0,R),H=.2,Me=-.31,ge=-.46,Te=[10235937,11877406,13846568,14113057,16474668,16218162],Ie=[11967874,13743771,14925453,10848876];function Ce(L,B,R,K){T(c,L,B,R,K,.085,.108);for(let q=0;q<6;q++){let xe=L+(q-2.5)*K/6;T(q%2?a:11294255,xe,B,R+.055,K/6-.005,.079,.015),M(q%2?10010164:4486441,xe,B+.069,R+.016,.043,.067,.055,(q-2.5)*-.55),E([15223072,16759859,16777215][q%3],xe,B+.072+s()*.034,R+.063,.031,.032,.028,0,5)}for(let q of[-1,1])T(c,L+q*K*.37,B-.062,R,.022,.07,.056,0,.57)}function Be(L,B,R,K,q){T(4989725,L,B,R,K+.044,q+.045,.041),T(15106327,L,B,R+.022,K,q,.014),T(16763469,L,B+q*.13,R+.026,K*.9,q*.57,.011),T(c,L,B,R+.034,.014,q,.018),T(c,L,B,R+.034,K,.014,.018),T(o,L,B-q/2-.016,R+.02,K+.08,.031,.08),T(a,L,B+q/2+.015,R+.014,K+.066,.021,.064)}y(Me,0,ge,H,()=>{C(o,0,.968,0,.56,1.51,.39,24);for(let[L,B,R,K]of[[.292,.578,.148,c],[.384,.556,.046,a],[.935,.506,.048,c],[1.655,.431,.107,c]])C(K,0,L,0,B,R,B,24);for(let L=0;L<8;L++)y(0,0,0,(L+.5)*t/4,()=>{T(a,0,.98,.476,.037,1.32,.025,0,-.113),Be(0,1.223,.445,.115,.187),L>0&&L<7&&Be(0,.61,.514,.14,.212)});for(let L=0;L<8;L++)y(0,0,0,L*t/4,()=>{for(let B of[-1,1])T(c,B*.067,1.48,.423,.025,.218,.023,B*.69,-.1),T(a,B*.137,.78,.488,.024,.3,.024,B*.36,-.11);if(L!==6)for(let B=-1;B<=1;B++)y(0,0,0,B*t/12,()=>{T(a,0,.928,.556,.16,.039,.173),T(13533504,0,.941,.634,.171,.029,.046),T(c,.081,1.038,.606,.025,.197,.025),T(c,0,1.129,.608,.168,.028,.032),T(15246418,0,1.144,.608,.172,.009,.035),T(a,0,1.033,.608,.154,.017,.017),T(c,0,.846,.546,.039,.155,.044,0,.78)});for(let B=0;B<3;B++){let R=B+.5;y(0,0,0,R*t/12,()=>{for(let K of[.257,.339])(L!==7&&L!==0||B===(L===7?0:2))&&T(b(Ie),0,K,.569,.146,.071,.055);T(c,0,1.646,.465,.05,.119,.143,0,.53)})}});for(let[L,B,R]of[[.192,.557,c],[.154,.575,1603949]])T(R,0,.413,B,2*L,.37,.047),C(R,0,.595,B,L,.047,L,22,t/2);for(let L=-3;L<=3;L++)T(1656895,L*.043,.423,.601,.007,.343,.009);for(let L=0;L<13;L++)y(0,.596,.591,0,()=>{T(b(Ie),0,.187,0,.046,.052,.049)},(L-6)*t/13);for(let L of[-1,1]){for(let B=0;B<5;B++)T(b(Ie),L*.186,.261+.074*B,.591,.05,.067,.049);T(c,L*.149,.437,.615,.015,.264,.013);for(let B of[.314,.546])T(l,L*.102,B,.614,.089,.016,.014),E(u,L*.065,B,.625,.007,.009,.008,0,4)}T(4798509,0,.591,.605,.294,.018,.017);for(let L of[-.08,-.04,0,.04,.08])T(14652983,L,.636,.606,.018,.068-Math.abs(L)*.38,.013);T(8877156,0,.24,.656,.45,.061,.186),T(14663314,0,.273,.666,.449,.027,.179);for(let L of[-1,1])E(u,L*.034,.47,.617,.019);C(6038557,0,1.713,0,.545,.095,.54,32),C(16099149,0,1.693,0,.557,.021,.557,38);for(let L=0;L<6;L++){let B=.535-L*.084,R=34-L*5,K=1.776+L*.083;C(8399391,0,K,0,B+.044,.1,B-.052,R);let q=A("shingle"+L,()=>{let xe=new bt,oe=xe.attributes.position;for(let I=0;I<oe.count;I++)oe.setX(I,oe.getX(I)*(B+oe.getZ(I)*.109)*n/R*.95);return xe});for(let xe=0;xe<R;xe++)y(0,0,0,(xe+L*.5)*n/R,()=>{S(q,b(Te),v(0,K+.026,B+.006,.615,0,0,1,.043,.145))})}C(u,0,2.258,0,.108,.081,.056,16),E(u,0,2.305,0,.061,.064,.061),C(c,0,2.434,0,.014,.214,.012,7),E(u,0,2.55,0,.025);for(let L=0;L<10;L++){let B=.015+.029*L,R=2.457+.023*Math.sin(16*B),K=.128-.044*B-Math.max(0,L-6)*.027;for(let q of[-1,1])T(L===1?u:14886420,B,R+q*(.065-K*.25),.044*Math.sin(18*B),.037,K/2,.019,0,0,-.59*Math.cos(18*B))}C(c,0,1.62,.538,.076,.37,.068,14,t/2),y(-.795,0,-.005,-.09,()=>{T(16171900,0,.653,0,.8,.875,.74);for(let L=0;L<9;L++){let B=.753-.082*L;T(L%2===0?15644537:16369538,0,1.097+.027*L,0,B,.028,.74)}for(let L of[0,t])y(0,0,0,L,()=>{T(c,0,1.17,.369,.034,.24,.042);for(let B of[-1,1]){T(c,B*.371,.633,.369,.066,.847,.05),T(c,B*.224,1.155,.454,.66,.076,.065,-.6*B),T(o,B*.224,1.155,.494,.66,.027,.02,-.6*B),T(c,B*.298,.965,.381,.027,.223,.031,-B*.75);let R=B*.274;for(let K=0;K<3;K++)T(K%2?1338208:2262393,R+(K-1)*.037,.751,.393,.034,.34,.032);for(let K of[.62,.876])T(1395002,R,K,.414,.115,.028,.02);T(1534549,R,.751,.415,.027,.284,.018,.34*B)}T(c,0,1.05,.366,.797,.047,.054),Be(0,.744,.388,.336,.315),Ce(0,.529,.4,.446),C(c,0,1.174,.405,.085,.044,.078,16,t/2),C(15178550,0,1.174,.432,.065,.017,.065,16,t/2);for(let B of[0,1])T(c,0,1.174,.447,.015,.14,.021,t*B/2)});for(let L of[-1,1]){T(12132620,L*.229,1.177,0,.644,.082,.908,-.6*L);for(let B=0;B<6;B++)for(let R=-4;R<=4;R++)T(b(Te),L*(.04+B*.089),1.377-B*.061,R*.104,.141,.042,.1,-.51*L);T(c,L*.474,1.009,0,.065,.073,.935)}for(let L=-4;L<=4;L++)C(b(Te),0,1.4,.103*L,.047,.105,.044,9,t/2);T(7291953,0,.319,0,.816,.205,.751);for(let L=0;L<2;L++)for(let B=-2;B<=2;B++){for(let R of[-1,1])T(b(Ie),B*.155,.271+.098*L,R*.379,.146,.087,.059);T(b(Ie),-.4,.271+.098*L,B*.145,.051,.087,.135)}y(0,0,0,-t/2,()=>{Be(0,.739,.415,.329,.346),Ce(0,.505,.427,.358);for(let L of[-1,1])T(c,L*.291,.716,.405,.032,.609,.028,.199*L)}),T(9975840,-.17,1.385,-.171,.14,.287,.163),T(16304535,-.17,1.524,-.171,.19,.073,.209),C(7481881,-.17,1.608,-.171,.067,.112,.055,9),C(12408885,-.17,1.661,-.171,.076,.022,.076,9),C(l,-.17,1.674,-.171,.055,.009,.055,9)})}),_=e,e.position.set(Me+Math.sin(H)*.69,1.62,ge+Math.cos(H)*.69),e.rotation.order="YXZ",e.rotation.y=H;for(let L=0;L<4;L++)y(0,0,0,0,()=>{T(c,0,.428,0,.052,.855,.052);for(let B=0;B<7;B++){let R=.259+B*.085;T(B===6?13118230:B===5?15966503:16773062,-.114,R,-.006,.193,.077,.018,0,-.28);for(let K of[-1,1])T(11359777,-.103,R-.042,K*.024,.239,.013,.014)}for(let B of[-1,1]){T(a,-.113,.812,B*.024,.23,.018,.018);for(let R of[-.213,-.11])T(c,R,.517,B*.021,.015,.615,.026);T(11888680,-.103,.288,B*.034,.018,.226,.017,-1.007)}for(let B of[.176,.535,.808])C(u,0,B,.03,.013,.014,.013,6,t/2)},L*t/2);C(c,0,0,.017,.109,.094,.109,18,t/2),C(u,0,0,.078,.072,.046,.054,16,t/2);for(let L=0;L<8;L++)E(u,.087*Math.cos(L*t/4),.087*Math.sin(L*t/4),.066,.011,.011,.012,0,4);C(c,0,0,.108,.032,.024,.029,8,t/2),_=r,r.add(e),r.userData.hub=e.position.clone(),e.name="Mill sails";let Z=2.85,we=0,Y=null,Q=0,ee,Ee=new at;function Pe(){let L=new ni(new Ot(1,5,4),new lt({toneMapped:!1}),25);L.name="Windblown petals",L.frustumCulled=!1,L.instanceMatrix.setUsage(Cu);for(let B=0;B<L.count;B++)L.setColorAt(B,new Se([15719056,16762461,12245618,16771508][B%4]));return r.add(L),L}let De=L=>9*Z/t*(1-Math.cos(t*Math.min(1,Math.max(0,L/Z))));r.userData.blowWind=(L=we)=>{Y!==null&&(Q+=De(L-Y)),Y=L},r.userData.tick=L=>{we=L;let B=Y===null?0:Math.max(0,L-Y);if(e.rotation.z=.64+(L+Q+De(B))*.55,Y===null)return;if(B>=Z){Q+=De(Z),Y=null,ee&&(ee.visible=!1,ee.count=0,ee.boundingBox=null);return}ee||(ee=Pe());let R=Math.sin(t*B/Z);ee.visible=!0,ee.count=25;for(let K=0;K<ee.count;K++){let q=B/Z*4.4+K*2.42;Ee.position.set(Math.cos(q)*1.6,.32+B*.75+Math.sin(q*2+K)*.32,Math.sin(q)*1.6),Ee.scale.set(.064*R,.009*R,.024*R),Ee.rotation.set(q*2,q,q*.73),Ee.updateMatrix(),ee.setMatrixAt(K,Ee.matrix)}ee.instanceMatrix.needsUpdate=!0,ee.boundingBox=null},r.userData.tick(0);function We(L,B,R,K,q,xe){let oe=[2580266,3637300,6855719],I=[8829218,10275368,11652135];E(xe,L,B,R,K*.91,K*.95,K*.92,0,7);for(let w=0;w<q;w++){let W=2*(w+.5)/q-1,se=w*2.4+L*16,ye=Math.sqrt(1-W*W),fe=Math.cos(se)*ye,N=Math.sin(se)*ye,G=K*(.31+s()*.17),$=K*(.73+s()*.044),pe=L+$*fe,X=B+$*W,ne=R+$*N,me=W+s()*.67>.37?W>.65?I[2]:b(I):b(oe);if(S(A("bough",()=>new qi),me,v(pe,X,ne,0,se,fe*.44,G,G*(.9+s()*.24),G*.93)),w%2===0)for(let be of[-1,1])M(W>.2?12769587:8891933,pe+G*fe*.84,X+G*W*.89,ne+G*N*.86,G*.36,G*.54,G*.22,.7*be,-se)}}function ke(L,B,R){y(L,.215,B,0,()=>{C(c,0,.436,0,.107,.892,.064,9);for(let K=0;K<5;K++)y(0,0,0,n*K/5,()=>{T(a,.142,.602,0,.061,.475,.068,-.76),T(c,.085,.053,0,.193,.064,.073,-.44),M(5077535,.147,.07,0,.048,.17,.025,-.73)});for(let[K,q,xe,oe,I]of[[0,.98,-.16,.438,3498534],[.27,.94,0,.35,4490789],[-.25,1,.039,.35,6459418],[.125,1.24,.055,.286,7249447],[-.111,1.35,-.047,.327,7973926],[.008,1.045,.214,.259,6982693]])We(K,q,xe,oe,Math.round(10+12*R),I);for(let[K,q,xe]of[[-.37,.93,.392],[-.094,1.16,.463],[.235,.879,.369],[.44,1.027,.326],[.16,1.381,.322],[-.265,1.39,.264],[.42,.89,-.309],[-.54,.936,-.147],[-.14,.84,-.553],[.094,1.167,-.585],[-.202,1.406,-.357],[-.451,1.22,-.174]])E(15542289,K,q,xe,.076,.081,.075,0,6),T(c,K,q+.078,xe,.014,.058,.014,.147),M(2712084,K+.031,q+.088,xe,.066,.029,.038,.53)},0,R)}ke(1.035,-.55,1.02),ke(.416,-1.13,.66),ke(-1.4,.246,.5);for(let L=0;L<31;L++){let B=.99+L*.143,R=1.47+.076*s(),K=.127+s()*.136;if(L>9&&L<14)continue;let q=Math.sin(B)*R,xe=Math.cos(B)*R;We(q,.311,xe,K,6,[4554772,8039193,6658333][L%3]);for(let oe=0;oe<3;oe++){let I=K*.52+.035*oe;E(oe===1?16773090:16349759,q+Math.sin(B+.55*oe)*K*.82,.298+I,xe+Math.cos(B+.55*oe)*K*.82,.025,.026,.025,0,4)}}function le(L,B,R,K){y(L,.218,B,R,()=>{for(let q=0;q<K;q++)if(T(o,q*.24,.167,0,.067,.333,.063),C(15910019,q*.24,.358,0,.052,.058,0,4),q)for(let xe of[.099,.242])T(16768408,q*.24-.117,xe,0,.245,.049,.047),C(c,q*.24,xe,.033,.009,.012,.009,5,t/2)})}le(.555,.071,-.09,5),le(1.511,.156,-1.835,4),le(-1.49,.215,-1.183,4),y(.728,.216,-1.182,-.476,()=>{T(c,0,.14,0,.466,.035,.264);for(let L of[-1,1]){T(c,.364,.151,L*.096,.372,.034,.034,.045);for(let B of[-1,1])T(c,B*.227,.23,L*.132,.025,.225,.025);for(let B=0;B<3;B++)T(12943677,0,.18+B*.064,L*.132,.437,.049,.021),T(11892281,L*.222,.18+B*.064,0,.019,.049,.25);C(c,0,.128,L*.168,.136,.048,.136,15,t/2),C(5320732,0,.128,L*.196,.109,.014,.109,15,t/2);for(let B=0;B<5;B++)T(14059321,0,.128,L*.207,.216,.015,.019,B*t/5);C(u,0,.128,L*.219,.029,.027,.034,7,t/2)}for(let L=-2;L<=2;L++)for(let B=-1;B<=1;B++)E(b([14102289,15952906,16689165]),L*.081,.33+s()*.054,B*.085,.054,.054,.054,0,5)}),y(-.816,.217,.724,.208,()=>{for(let L=-2;L<=2;L++){T(9917473,0,.019,L*.148,1.012,.046,.115);for(let B=0;B<11;B++){let R=(B-5)*.091+s()*.027,K=L*.148+s()*.03,q=.174+s()*.129;T(13206792,R,q*.5,K,.014,q,.016,.083);let xe=b([16362768,16762396,16770132]);for(let oe=0;oe<4;oe++)for(let I of[-1,1])M(oe<2?xe:16768091,R-.015-oe*.009+.018*I,q-.015+oe*.034,K+I*.011,.023,.047,.025,-I*.51);M(16768603,R-.057,q+.117,K,.019,.055,.017,.278);for(let oe of[-1,1])M(oe<0?11898903:10201124,R+.03*oe,q*.497,K,.026,.121,.014,-oe*.483)}}});for(let L=0;L<10;L++){let B=-.119+Math.sin(L*.58)*.14,R=.232+.153*L;E(L%2?14859145:13015408,B,.222+L*.001,R,.18,.025,.117,0,9);for(let K=0;K<4;K++){let q=K%2?-1:1;E(b(Ie),B+(.176+.067*s())*q,.221,R+.086*s(),.022,.014,.021,0,5),L>2&&M(b([9022242,6522651,12831516]),B+(.22+.09*s())*q,.239,R+.132*s(),.014,.039,.015,.48*q)}}k(-.733,1.395,.958),k(-.537,1.439,.75),k(-.97,1.259,.72);function ve(L,B,R,K){y(L,.218,B,K,()=>{for(let q of[-.118,.118])for(let xe of[-.142,.142])C(l,q,.095,xe,.034,.183,.031,6);E(o,0,.292,0,.217,.217,.288,0,10);for(let q=-1;q<2;q++)for(let xe=0;xe<7;xe++){let oe=xe*n/7;E(16774606,Math.sin(oe)*.125,.296+Math.cos(oe)*.119,q*.155,.129,.127,.139,0,7)}E(4467493,0,.338,.304,.158,.178,.147,0,11);for(let q of[-1,1])E(c,q*.174,.398,.283,.097,.051,.061,q*.371),E(o,q*.061,.378,.439,.033,.042,.025),E(l,q*.061,.38,.456,.018,.023,.014),E(16767938,q*.031,.285,.442,.047,.032,.017);for(let q of[-1,0,1])E(o,q*.071,.494,.318,.071,.075,.084);E(l,0,.294,.457,.023,.018,.016),C(u,0,.173,.312,.047,.065,.026,7)},0,R)}ve(.678,.659,.968,-.39),ve(1.179,.85,.656,-.91);for(let[L,B]of[[.24,1.22],[.4,1.281],[.5,1.156],[.655,1.256],[.906,1.098],[.22,1.463],[.339,.343],[.483,.225],[1.22,.324],[1.36,.421],[-1.434,.663],[-1.268,.914],[-.381,1.331]]){let R=.29+s()*.123;T(5671695,L,R*.5+.103,B,.019,R-.206,.017);for(let q of[-1,1])E(6463007,L+q*.033,R-.05,B,.057,.024,.028,q*.61,5);let K=s()>.5?16729377:16775124;for(let q=0;q<5;q++){let xe=q*n/5;E(K,L+.035*Math.sin(xe),R+.027*Math.cos(xe),B-.021*Math.cos(xe),.028,.028,.024,0,5)}E(16759318,L,R+.007,B+.014,.029,.026,.021,0,5)}for(let L=0;L<75;L++){let B=s()*n,R=1.55+s()*.155,K=Math.sin(B)*R,q=Math.cos(B)*R;if(K>-.44&&K<.133&&q>1.3)continue;let xe=.046+.073*s();for(let oe=-1;oe<=1;oe++)M(oe===0?5474849:7117593,K+oe*.024,.216+xe*.43,q,.017,xe*.68,.014,-oe*.49);L%3===0&&E([16768416,16730412,16761120][L%7%3],K,.215+xe,q,.037,.035,.037,0,5)}for(let L=0;L<280;L++){let B=s()*3-1.5,R=s()*2.1-.48;if(B*B+R*R>2.89||Math.abs(B+.119-Math.sin((R-.232)*3.79)*.14)<.222)continue;let K=.016+.044*s();for(let q of[-1,1])M(b([9814824,11784997,5405464,11318554]),B+q*.015,.219+K*.38,R,.015,K,.009,-.55*q,L)}for(let[L,{points:B,normals:R,colors:K,indices:q}]of f){let xe=new Ye;xe.setIndex(q);for(let[I,w]of[["position",B],["normal",R],["color",K]])xe.setAttribute(I,new Le(w,3));let oe=new Ze(xe,m);oe.castShadow=oe.receiveShadow=!0,L.add(oe)}return r}function Jg(){let r=new ft,e=Math.PI*2,{cos:t,sin:n}=Math,i=1320777,s=4466e3,o=16768934,a=12351558,c=7405548,l=[16528987,16758566,1231826,8676586,16733833,1677700],u=(S,T,M)=>new D(S,T,M),f=new Map;function h(S,T,M,b,E,C="shell"){let U=new Se(T),O=S.index?S.toNonIndexed():S;O!==S&&S.dispose();let V=O.attributes.position.count,z=new Float32Array(V*3);for(let k=0;k<V;k++)U.toArray(z,k*3);O.setAttribute("color",new Qe(z,3)),O.deleteAttribute("uv"),O.translate(M,b,E),f.has(C)||f.set(C,[]),f.get(C).push(O)}let d=(S,T,M,b,E,C,U,O)=>h(new bt(E,C,U),S,T,M,b,O),p=(S,T,M,b,E,C,U,O=20,V)=>h(new _t(E,C,U,O),S,T,M,b,V),x=(S,T,M,b,E,C)=>h(new Ot(E,8,5),S,T,M,b,C);function g(S,T,M,b,E){let C=T.clone().sub(S),U=T.clone().lerp(S,.5),O=new _t(b,b,C.length(),5);O.applyQuaternion(new xt().setFromUnitVectors(u(0,1,0),C.normalize())),h(O,M,U.x,U.y,U.z,E)}function m(S,T,M,b,E,C,U){h(new Kt(E,C,5,64),S,T,M,b,U)}p(a,0,.05,0,1.93,1.86,.1,80),p(i,0,.12,0,1.91,1.91,.1,80),p(1139848,0,.184,0,1.88,1.91,.048,80),h(new Kt(1.879,.013,5,80).rotateX(Math.PI/2),c,0,.208,0,"lamps"),d(2303056,0,.25,.27,2.28,.105,2.3);for(let S=0;S<23;S++){let T=1.36-S*.1;d([3688322,4994681,2634343][S%3],0,.31,T,1.025,.018,.096);for(let M of[-1,1]){d(11634067,M*.62,.328,T,.215,.062,.094),d(S%3?16761953:c,M*.49,.324,T,.016,.006,.09,"lamps");let b=(S*47+(M+2)*21)%37;d(M<0?10173316:3247522,M*(.27+b/530),.323,T,.11+b/160,.004,.037)}}for(let S of[-1,1]){for(let T=0;T<3;T++){let M=[12533099,6246064,12141619,354683,14313809,1852805][T+(S>0?3:0)],b=S*.946,E=1.04-T*.72,C=.97+[.07,.24,0][T]+.08*S;d(M,b,(C+.3)*.5,E,.422,C-.3,.67),d(i,b,C,E,.5,.077,.71),d(o,b,C+.043,E,.52,.018,.72,"lamps"),d(M,b,C+.073,E,.43,.05,.67);for(let U of[S*.74,S*1.16])for(let O=-1;O<=1;O++)d(i,U,.533,E+O*.19,.022,.3,.17),d(O===0?9623039:16759641,U,.56,E+O*.19,.035,.195,.136,"lamps"),d(i,U,C-.153,E+O*.19,.021,.156,.12),d(o,U,C-.149,E+O*.19,.031,.11,.094,"lamps");for(let U=0;U<8;U++){let O=U%2?o:M;h(new bt(.18,.029,.084).rotateZ(.32*S),O,S*.654,.737,E+(U-3.5)*.084),d(O,S*.57,.685,E+(U-3.5)*.084,.028,.065,.084)}for(let U of[-1,1]){d(i,b,.525,E+U*.339,.345,.344,.016);for(let O=-1;O<=1;O++)d(16756044,b+O*.1,.557,E+U*.35,.077,.206,.014,"lamps");d(o,b,C-.15,E+U*.34,.32,.14,.018);for(let O=-1;O<=1;O++)d(M,b+O*.092,C-.15,E+U*.354,.054,.091,.016)}}for(let T of[1.33,.59,-.06,-.72])p(i,S*.548,.58,T,.017,.028,.57,8),p(a,S*.548,.887,T,.062,.044,.05,8),x(16772523,S*.548,.96,T,.07,"lamps"),p(i,S*.548,1.036,T,.009,.079,.07,8);for(let T=0;T<8;T++){let M=(.15+T*.094)*Math.PI;d(T%2?6478067:16756070,S*(1.28+.19*n(T*4)),.216,.77*t(M),.14,.01,.014,"lamps")}}for(let S=0;S<4;S++){let T=1.18-S*.547,M=1.48+.09*n(S*4.8),b="row"+S;for(let E of[-1,1])p(a,.975*E,(M+1)/2,T,.012,.016,M-1,6);g(u(-.99,M,T),u(.99,M,T),a,.008);for(let E=-1;E<=1;E++){let C=.512*E,U=M+.03+.05*t(S+E*2),O=.232,V=l[(S*3+E+1+S)%6];for(let z=0;z<12;z++){let k=z*e/12,H=new Ot(O,3,4,k,e/12,0,1.48).scale(1,.56,1);h(H,z%3?V:16772004,C,U-.115,T,b),g(u(C,U+.016,T),u(C-O*t(k),U-.105,T+O*n(k)),o,.004,"lamps")}p(a,C,U-.123,T,.009,.009,.295,6),x(o,C,U+.024,T,.018,"lamps"),x(16756808,C,U-.277,T,.021,"lamps")}}let _=u(-.08,1.43,-.99),v=1.025;d(a,0,.286,-1,2.41,.115,.38);for(let S of[-1,1]){for(let T of[-.13,.13])g(u(_.x+S*.52,.333,_.z+T),u(_.x,_.y,_.z+T),14045509,.038);m(16749151,0,0,S*.085,v,.022,"wheel"),m(16768392,0,0,S*.085,v*.88,.012,"wheel"),m(16145525,0,0,S*.085,.24,.014,"wheel")}let y=[];for(let S=0;S<18;S++){let T=S*e/18,M=v*t(T),b=v*n(T);g(u(0,0,0),u(M,b,0),S%2?7782890:16766869,.011,"wheel"),g(u(M,b,-.111),u(M,b,.111),o,.014,"wheel");for(let C=0;C<3;C++){let U=T+C*e/54;x(S%3?o:c,v*t(U),v*n(U),.089,.022,"wheel")}let E="car"+S;d(l[S%6],0,-.123,0,.137,.066,.126,E),d(o,0,-.07,0,.106,.05,.113,E),p(l[S%6],0,-.032,0,.03,.097,.053,8,E),y.push([T,E])}h(new _t(.149,.149,.255,32).rotateX(Math.PI/2),15489362,0,0,0,"wheel"),x(o,0,0,.124,.095,"wheel");for(let S=0;S<12;S++){let T=new Ot(.28,3,10,e*S/12,e/12,0,Math.PI*.9).scale(1,1.24,1);h(T,S%3===0?o:S%3===1?15753313:16554546,0,0,0,"balloon")}for(let S of[-1,1])g(u(S*.115,-.29,0),u(S*.052,-.448,0),o,.006,"balloon");p(a,0,-.489,0,.083,.06,.11,8,"balloon");let A={};for(let[S,T]of f){let b=S!=="shell"?new lt({vertexColors:!0,side:_n,toneMapped:!1}):new gt({vertexColors:!0,roughness:.52,metalness:.21}),E=new Ze(On(T),b);for(let C of T)C.dispose();E.name=S,A[S]=E,r.add(E)}return A.wheel.position.copy(_),r.userData.tick=(S,T=0)=>{let M=S*.124;A.wheel.rotation.z=M;for(let[b,E]of y)A[E].position.set(_.x+v*t(b+M),_.y+v*n(b+M),_.z);A.balloon.position.set(1.22+.04*n(.47*S),2.18+.083*t(S),-.55);for(let b=0;b<4;b++){let E=Math.pow(.5+.5*t(S*4-b*1.57),4);A["row"+b].material.color.setScalar(.88+.12*E+T*(.18+1.5*E)),A["row"+b].position.y=T*E*.115}A.lamps.material.color.setScalar(.87+.1*t(4*S)+T*.56)},r.userData.tick(0),r}function jg(r){switch(r){case"room":{let e=Yg();return e.scale.setScalar(.554),e}case"shanhai":{let e=Zg();return e.rotation.y=.21,e}case"fireworks":return qg();case"farm":return Kg();case"stringlight":return Jg();default:return null}}var{ACESFilmicToneMapping:dS,AdditiveBlending:pS,BoxGeometry:Rp,BufferGeometry:mS,CanvasTexture:gS,CircleGeometry:xS,Color:_S,CylinderGeometry:Ip,DirectionalLight:vS,DoubleSide:yS,Float32BufferAttribute:MS,FogExp2:bS,Group:Gu,HemisphereLight:SS,Mesh:TS,MeshBasicMaterial:$g,MeshStandardMaterial:Qg,NormalBlending:wS,PCFShadowMap:AS,PerspectiveCamera:ES,PlaneGeometry:ex,PMREMGenerator:CS,Points:RS,PointsMaterial:IS,RingGeometry:Pp,Scene:PS,ShaderMaterial:LS,Shape:DS,ShapeGeometry:NS,SphereGeometry:US,SRGBColorSpace:tx,TorusGeometry:FS,WebGLRenderer:OS}=Fn,BS={ACESFilmicToneMapping:dS,AdditiveBlending:pS,BoxGeometry:Rp,BufferGeometry:mS,CanvasTexture:gS,CircleGeometry:xS,Color:_S,CylinderGeometry:Ip,DirectionalLight:vS,DoubleSide:yS,Float32BufferAttribute:MS,FogExp2:bS,Group:Gu,HemisphereLight:SS,Mesh:TS,MeshBasicMaterial:$g,MeshStandardMaterial:Qg,NormalBlending:wS,PCFShadowMap:AS,PerspectiveCamera:ES,PlaneGeometry:ex,PMREMGenerator:CS,Points:RS,PointsMaterial:IS,RingGeometry:Pp,Scene:PS,ShaderMaterial:LS,Shape:DS,ShapeGeometry:NS,SphereGeometry:US,SRGBColorSpace:tx,TorusGeometry:FS,WebGLRenderer:OS,Reflector:sl,RoomEnvironment:Bu,RoundedBoxGeometry:Wo,mergeGeometries:On},Cp=Math.PI*2,Vu=-.6,zS=new Uu;function kS(r,e){let t=r.group(r.scene,0,0,Vu),n=new Qg({color:12425057,metalness:.8,roughness:.33}),i=r.emit(11437902);for(let[o,a,c,l]of[[e,.018,.019,n],[e+2.25,.018,.019,i],[e+2.29,.011,.02,n],[e+2.5,.036,.021,n]])r.mesh(t,new Pp(o-a,o,192),l,0,c,0).rotation.x=-Math.PI/2;let s=[];for(let o=0;o<180;o++){let a=o*Cp/180,c=e+2.37;s.push(new Rp(o%9?.012:.022,.01,o%9?.052:.143).rotateY(a).translate(Math.sin(a)*c,.024,Math.cos(a)*c))}r.mesh(t,On(s),i);for(let o of s)o.dispose();return t}async function VS(r,e,t){let n=jg(r.scene.split("#")[1]);if(n)return n;if(r.id==="earth")return Tg();let i=r.id,s=["well","tree","hawk","mazu","linmo","blender"].includes(i)?"./assets/scenes/mini/"+i+".glb":r.scene;if(!s.endsWith(".glb"))throw Error("No miniature");let{scene:o}=await zS.loadAsync(t(s)),a=new Rt().setFromObject(o,!0),c=a.getSize(new D),l=a.getCenter(new D),u={blender:3.65,well:3.22,hawk:4.02,tree:3.4,mazu:3.85,linmo:3.92}[i]||3.28,f=Math.min(u/Math.max(c.x,c.z),2.94/c.y),h=new Gu;h.add(o),h.scale.setScalar(f),o.position.sub(new D(l.x,a.min.y,l.z)),h.rotation.y={blender:1.04,well:-.58,tree:-.46,hawk:-.94,mazu:0,linmo:.41}[i]||0;let d=new Gu;if(d.add(h),i==="blender"&&(h.position.y=.22),["tree","well","hawk"].includes(i)){let p=i==="tree"?1.26:1.63;Lg(d,i,p);let x=Mp(p*1.75,.54);x.position.y=.006,d.add(x),d.position.y=p*.135,i==="hawk"&&(h.position.y=.08)}return h.traverse(p=>{if(p.isMesh)for(let x of[].concat(p.material))x.map&&(x.map.anisotropy=4),i==="blender"&&x.color.setScalar(1.78),i==="hawk"&&(x.metalness=Math.min(x.metalness,.43))}),d}async function GS(r,e,t){try{return await VS(r,e,t)}catch(n){console.warn("Using exhibit photo for "+r.id,n);let i=await new Is().loadAsync(t(r.sceneCover||r.cover));i.colorSpace=tx;let s=new Gu,o=3.25*i.image.height/i.image.width;return e.mesh(s,new Rp(3.36,o+.11,.085),e.emit(13084010),0,.38+o/2,0),e.mesh(s,new ex(3.25,o),e.emit(16777215,{map:i}),0,.38+o/2,.044),e.mesh(s,new Ip(.1,.1,.5,24),e.emit(13084010),0,.25,0),s}}window.sceneTurntable=async function(r,e,t){let n=window.createRotunda(BS,r,!0),{lens:i,scene:s,group:o,mesh:a,canvas:c}=n,l=e.length,u=Bo.clamp((l-5)*.04,0,.16),f=Math.max(3.62,2.04/Math.sin((1+u)*Math.PI/Math.max(l,2))),h=kS(n,f),d=n.plinth(0,0,1.98,.63,"SC").baseGroup;n.bake(d),d.removeFromParent();let p=new $g({visible:!1}),x=new Ip(1.55,1.94,3.1,20),g=new Pp(2.007,2.033,96),m=n.emit(15385731),v=(await Promise.all(e.map(z=>GS(z,n,t)))).map((z,k)=>{let H=o(s),Me=o(H,0,.64,0);H.add(d.clone()),window.litObject(z),Me.add(z);let ge=a(H,x,p,0,1.55,0);ge.userData.work=k;let Te=a(H,g,m,0,.027,0);Te.rotation.x=-Math.PI/2;let Ie=new Map;return z.traverse(Ce=>{if(Ce.isMesh)for(let Be of[].concat(Ce.material))Be.color&&Ie.set(Be,Be.color.clone())}),{pivot:H,body:Me,band:Te,hit:ge,finishes:Ie,model:z}}),y=new Ao,A=new _e,S=v.map(z=>z.hit);function T(z){let k=c.getBoundingClientRect();return A.set((z.clientX-k.left)*2/k.width-1,1-(z.clientY-k.top)*2/k.height),y.setFromCamera(A,i),y.intersectObjects(S,!1)[0]?.object.userData.work??-1}s.fog.density=.039;let M=s.children.find(z=>z.isReflector),b=M?.onBeforeRender,E=()=>{},C=null,U=0;function O(){C=null,n.resize();let{clientWidth:z,clientHeight:k}=r;if(!z||!k)return;let H=z<=640,Me=Math.max(5.42,(H?6.64:9.64)*k/z),ge=9.25,Te=.3,Ie=H?1.51:1.56;i.fov=2*Math.atan(Me/(2*ge))*180/Math.PI,i.position.set(0,Ie+ge*Math.sin(Te),Vu+f+ge*Math.cos(Te)),i.lookAt(0,Ie,Vu+f),i.updateProjectionMatrix()}function V(z,k,H,Me=!1){h.rotation.y=-z*Cp/l;for(let[Ie,Ce]of v.entries()){let Be=(Ie-z)*Cp/l,Z=Be+u*Math.sin(Be),we=Math.sin(Z),Y=Math.cos(Z),Q=(1+Y)*.5,ee=Math.pow(Q,Math.max(1,l/5));Ce.pivot.position.set(f*we,0,Vu+f*Y),Ce.pivot.scale.setScalar(.49+.51*Math.pow(ee,1.06));let Ee=.23+.84*Math.pow(ee,2.14)+(Ie===H?.18:0);for(let[Pe,De]of Ce.finishes)Pe.color.copy(De).multiplyScalar(Ee);Ce.band.visible=ee>.948||Ie===H,Ce.body.rotation.y=-we*.42+.15*Math.sin(k*.8)*Q,Ce.model.userData.tick?.(k)}let ge=Me&&M&&C!==null,Te=!ge||U===1;M&&(M.onBeforeRender=Te?b:E),n.renderer.shadowMap.autoUpdate=!ge||!Te||Math.abs(z-C)>.05,U=ge?(U+1)%3:0,C=z,n.draw(k*1e3)}return{canvas:c,resize:O,draw:V,pick:T}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
