// Stringlight Studio · original GLSL sources, ES 3.0 grade pass
const programs = {
kaleido: `// Hinged mirror planes pass over the design instead of changing a polar repeat count.
mat2 klTwist(float a){
  float c=cos(a),s=sin(a);return mat2(c,s,-s,c);
}
float klInk(float d,float w){
  float x=abs(d);
  float h=x/(w*3.+.001);
  return 1.-smoothstep(max(0.,w-.00074),w+.00076,x)+.134/(1.+h*h);
}
float klFrame(vec2 p, vec2 h){
  vec2 q=abs(p)-h;return max(q.x,q.y);
}
float klCross(vec2 p,vec2 sides,float w){
  vec2 q=abs(p);
  return klInk(max(q.x-sides.x,q.y),w)+klInk(max(q.y-sides.y,q.x),w);
}
vec2 klMirror(vec2 p,vec2 normal,float offset){
  return p-2.*max(0.,dot(p,normal)-offset)*normal;
}
vec3 klLight(vec2 p,vec3 tint,float r){
  vec2 q=abs(p)/r;
  float l=dot(q,q);
  float star=1./(1.+q.x*q.x*9.+q.y*q.y*.076)+1./(1.+q.y*q.y*9.+q.x*q.x*.076);
  return tint*(.87/(.5+l)+.13/(1.+l*.028))+vec3(1.,.91,.76)*star*.83;
}
vec3 kaleido(vec2 p,float b,float kick,vec3 ice,vec3 fire){
  float pi=3.14159265;
  float turnStep=floor(b*.5)+smoothstep(.42,1.,fract(b*.5));
  float roll=.082*b+.27*sin(b*.82)+.392699*turnStep;
  float pulse=exp(-fract(b)*4.9), crash=exp(-mod(b,4.)*2.6);
  float bloom=smoothstep(.18,2.8,b);
  float fan=smoothstep(2.42,4.,b);
  float octave=smoothstep(6.50,8.,b);
  float lace=smoothstep(10.6,12.,b);
  float closeIn=smoothstep(14.25,16.,b);
  float z=1.-.073*kick-.047*crash+.13*cos(b*1.57)-.05*bass+.31*closeIn;
  float r=length(p), rr=r*z;
  vec2 v=klTwist(roll)*p*z;
  vec2 q=abs(v);
  // Two matched halves blossom into four mirrored sectors, then eight.
  q=klMirror(q,vec2(-.707107,.707107),.87*(1.-fan));
  q=klMirror(q,vec2(-.382683,.92388),.84*(1.-octave));
  q=klMirror(q,vec2(-.19509,.980785),.95*(1.-lace));
  float sw=.5-.5*cos(.785398*b);
  vec3 blue=mix(mix(ice,vec3(.024,.85,1.),.54),vec3(.46,.084,1.),sw);
  vec3 coral=mix(mix(fire,vec3(1.,.024,.13),.35),vec3(1.,.41,.058),sw);
  vec3 gold=mix(vec3(1.,.49,.084),vec3(.10,1.,.62),sw);
  vec3 snow=vec3(.66,.87,1.);
  vec3 c=vec3(.002,.003,.012)+(.014+.018*kick)*mix(blue,coral,.5+.47*cos(rr*22.-b))*exp(-r*2.);
  // Fine, angular meteor lanes. Their dashes travel radially in syncopation.
  vec2 sky=klTwist(-.43*roll)*p;
  float direction=atan(sky.y,sky.x);
  float ray=floor(direction*21.6451+.5);
  float hash=fract(sin(ray*12.981)*418.53);
  vec2 lane=klTwist(-ray*.04619989)*sky;
  float u=fract((lane.x-.18*b)*1.24+hash);
  float dust=klInk(lane.y,.00056)*smoothstep(.12,.52,r)*(1.-smoothstep(.002,.053+hash*.13,abs(u-.32)));
  c+=mix(blue,gold,hash)*dust*(.84+treble*2.);
  // The wide wings are descending ladders of independent, bounded strikes.
  vec2 wing=abs(p);
  float k=floor((wing.x+.011)*44.);
  float drift=.5+.5*cos(.5*k-b*3.14159);
  float span=.053+.18*drift*drift+.073*treble;
  float bar=klInk(max(abs(wing.x-k/44.),abs(wing.y-.36*drift)-span),.00081);
  c+=mix(blue,coral,drift)*bar*smoothstep(.49,.84,wing.x)*.58;
  // Satellite blades: a separate, counter-rotating layer of telescoping crosses.
  vec2 satellite=abs(klTwist(-roll*.76)*p)*z;
  satellite=vec2(max(satellite.x,satellite.y),min(satellite.x,satellite.y));
  for(int i=0;i<3;i++){
    float a=float(i);
    float delay=.4*a;
    float d=.318+.155*a+.059*sin(1.571*b-a*.8);
    vec2 center=vec2(d,d*(.115+.198*sin(b*.785+a*.7)));
    vec2 t=klTwist(b*.41-a*.31)*abs(satellite-center);
    float h=.04+.026*cos(b*1.571-a)+.017*a;
    vec3 ink=mix(blue,coral,mod(a,2.));
    c+=ink*(.19+.1*kick)*klCross(t,vec2(h*2.9),.00079);
    c+=ink*klInk(klFrame(t,vec2(h*.97)),.00068)*.44;
    c+=gold*klInk(klFrame(t,vec2(h*.27)),.001)*.84;
  }
  // One mirrored weaving arm, repeated by the moving mirror planes.
  float open=.50-.50*cos(1.570796*b);
  float reach=(.205+.17*bloom+.055*sin(1.571*b)+.056*pulse)*(1.-.36*closeIn);
  float spread=.4-.22*octave-.077*lace;
  float sweep=.65*sin(1.57*b+.2)+.785398*turnStep;
  float gate=1.-smoothstep(.56,.91,rr);
  vec3 petals=vec3(0.);
  for(int i=0;i<5;i++){
    float n=float(i);
    float f=n/4.;
    float wv=sin(1.571*b-.42*n);
    vec2 pivot=vec2(reach*(.6+.16*f)+.028*wv,reach*spread*(.3+.46*wv));
    vec2 a=klTwist(sweep+.13*n+.09*wv)*(q-pivot);
    vec2 ext=vec2(.175-.017*n+.052*open,.066+.070*bloom-.0172*n);
    ext.y*=.79+.35*cos(b*1.571+n*.21);
    ext=max(ext,vec2(.012));
    float d=klFrame(a,ext);
    float lim=abs(abs(a.x)/ext.x-abs(a.y)/ext.y);
    vec3 ink=mix(blue,coral,.5+.5*cos(f*4.7-b*1.571));
    float beam=(1.-smoothstep(.12,.52,lim))*(.8+1.42*pulse)+.47;
    float lit=exp(-abs(f-.5-.49*sin(b*3.14159))*9.);
    petals+=ink*klInk(d,.00083+.00134*lit)*(beam+lit*1.57);
    petals+=ink*(1.-smoothstep(-.002,.002,d))*.008;
    if(i==0 || i==3){
      petals+=mix(ink,snow,.32)*klInk(d-.006,.00064)*.51;
      petals+=klLight(abs(a)-ext,ink,.0036+lit*.002)*(.71+hit);
      petals+=ink*klCross(a,ext*vec2(1.49,1.07),.00091)*(.72+.61*kick);
    }
  }
  // Bright horizontal and vertical piston rails split apart, then race to the perimeter.
  float climb=.023+.115*sin(1.571*b)*sin(1.571*b)+.15*closeIn;
  vec2 rail=q-vec2(reach+.059+.092*cos(b*.7854),climb*(1.-.63*octave));
  petals+=klCross(rail,vec2(.278,.121),.00157)*mix(gold,coral,.34)*(1.+.73*kick);
  petals+=klLight(rail,gold,.008)*1.31;
  vec2 rack=abs(rail);
  float slot=mod(rack.x+.006,.012)-.006;
  float tooth=klInk(max(abs(slot),abs(rack.y-.014)-.005),.00088);
  petals+=gold*tooth*(1.-smoothstep(.11,.197,rack.x))*.66;
  c+=petals*gate*smoothstep(.042,.128,rr)*(1.-.15*lace);
  // Diamond wavefronts spread from the central strike.
  for(int i=0;i<2;i++){
    float age=mod(b+float(i)*2.,4.);
    float radius=.055+.19*age+.012*age*age;
    vec2 a=klTwist(float(i)*.785398-roll*.32)*p;
    float d=klFrame(a,vec2(radius));
    c+=mix(gold,blue,float(i))*(1.-smoothstep(.36,3.6,age))*(1.6*klInk(d,.0016)+.44*klInk(d+.012,.00071));
  }
  // Nested, counter-rotating square cage surrounding a sustained axial flare.
  float heart=.060+.024*open+.013*kick+.013*crash;
  vec2 hub=klTwist(.39*b+turnStep*.785398)*p;
  for(int j=0;j<4;j++){
    float n=float(j),signum=mod(n,2.)*2.-1.;
    vec2 a=klTwist(signum*roll*1.56+.277*n)*hub;
    float side=heart*(.66+.18*n);
    vec3 ink=mix(blue,gold,.5+.5*signum);
    c+=ink*klInk(klFrame(a,vec2(side)),.00162)*(1.7+.5*hit);
    c+=klLight(abs(a)-side,ink,.0047)*.79;
  }
  c+=klLight(hub,mix(blue,coral,.5),.014+.007*pulse)*1.44;
  c+=mix(snow,gold,.27)*klCross(hub,vec2(.082+.23*pulse,.103+.145*crash),.00135)*2.05;
  c+=blue*klCross(p,vec2(.91,.49),.00095)*(.31+.94*crash+.9*closeIn);
  c+=coral*klCross(v,vec2(.68),.00138)*(1.-smoothstep(.02,.74,rr))*(.46+1.36*kick);
  return c*(1.-.49*smoothstep(.5,1.02,r));
}
`,
grade: `#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform sampler2D image,letters;
uniform float beat,hit,kick,cut;
uniform int textOn;
uniform vec3 ice,fire;
vec3 look(vec2 p,float mip){
 vec2 d=exp2(mip-1.)/vec2(1920.,1080.);
 return .25*(textureLod(image,p+d,mip).rgb+textureLod(image,p-d,mip).rgb+textureLod(image,p+vec2(d.x,-d.y),mip).rgb+textureLod(image,p+vec2(-d.x,d.y),mip).rgb);
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec4 text(vec2 q){
 if(any(greaterThan(abs(q-.5),vec2(.5,.24))))return vec4(0.);
 return texture(letters,q+vec2(0.,beat<16.?-.312:.212));
}
void main(){
 vec2 p=uv,r=p-.5;
 float drop=exp(-cut*4.);
 vec2 shift=r*(.001+.002*kick+.012*drop);
 vec3 col=textureLod(image,p,0.).rgb;
 col.r=mix(col.r,textureLod(image,p+shift,0.).r,.66);
 col.b=mix(col.b,textureLod(image,p-shift,0.).b,.66);
 vec3 glow=.17*look(p,2.2)+.155*look(p,3.6)+.144*look(p,4.7)+.205*look(p,6.3);
 col+=glow*glow*.41+glow*vec3(.53,.61,.76);
 if(drop>.016){
   vec3 bl=vec3(0.);
   for(int i=0;i<9;i++)bl+=textureLod(image,p-r*float(i)*.014*drop,1.6).rgb;
   col=mix(col,bl/9.,.37*drop);
 }
 col*=1.17-.86*dot(r,r);
 col=pow(1.-exp(-max(col,vec3(0.))*1.04),vec3(.532));
 col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,1.16);
 if(textOn==1){
   bool first=beat<16.;
   float stage=first?beat-1.:beat-147.;
   float vis=smoothstep(0.,1.5,stage)*(1.-smoothstep(10.5,12.52,stage));
   if(vis>0.){
    vec2 q=vec2(uv.x,uv.y)-.5;
    float wave=exp(-stage*1.6)+.73*smoothstep(10.7,13.,stage);
    q.y-=first?.075:0.;
    q*=1.04-.008*stage+.16*wave;
    q.x+=.046*(hash(vec2(floor(q.y*94.),floor(beat*12.)))-.5)*wave;
    q+=.5;
    col*=1.-vis*(first?.39:.62);
    vec4 a=text(q);
    vec3 logo=a.rgb;
    logo+=.36*ice*text(q-vec2(.014*wave+.00085,.0008)).a;
    logo+=.32*fire*text(q+vec2(.014*wave+.00085,.0008)).a;
    float shade=text(q-vec2(.0025,.004)).a;
    col=mix(col,vec3(.017,.016,.06),vis*shade*.68);
    col+=vis*(logo-a.rgb)*.79;
    col=mix(col,a.rgb,a.a*vis);
   }
 }
 col+=vec3((hash(gl_FragCoord.xy+floor(beat*12.))-.5)*.014);
 col*=smoothstep(-.23,.9,beat)*(1.-smoothstep(156.,160.,beat));
 frag=vec4(col,1.);
}
`,
folding: `// A kinetic concert hall, built from independently hinged glass and light panels.
vec2 fdRot(vec2 a,float r){
    float c=cos(r),s=sin(r);
    return vec2(c*a.x-s*a.y,s*a.x+c*a.y);
}
float fdLine(float d,float w,float aa){
    return 1.-smoothstep(w-aa,w+aa,abs(d));
}
float fdRepeat(float d,float stride){
    return abs(fract(d/stride+.5)-.5)*stride;
}
float fdStep(float x){
    return smoothstep(.0,1.,x);
}
vec3 folding(vec2 p,float b,float kick,vec3 ice,vec3 fire){
    const float pi=3.141592654;
    float beat=clamp(b,0.,16.);
    float phase=mod(beat,4.);
    float phrase=sin(phase*.78539816);
    float close=1.-smoothstep(.02,.78,min(phase,4.-phase));
    float one=fdStep(b/.82)*(1.-fdStep((b-3.28)/.72));
    float two=fdStep((b-4.)/.6)*(1.-fdStep((b-7.41)/.59));
    float three=fdStep((b-8.)/.63)*(1.-fdStep((b-11.28)/.72));
    float four=fdStep((b-12.)/.65)*(1.-fdStep((b-15.38)/.62));
    float position=b*1.23-.26*sin(b*1.570796)+.16*max(b-12.,0.)*max(b-12.,0.);
    // Turning on the phrase rather than spinning at a constant rate.
    float bank=one*.19*sin(phase*1.8)+two*.23*sin(phase*2.2)
               +.5*pi*(fdStep((b-3.53)/1.06)+fdStep((b-7.49)/.99))
               +three*.36*sin(phase*1.54)+pi*fdStep((b-11.43)/1.51)
               +four*.18*sin(phase*3.141593);
    float slide=sin(b*1.570796);
    vec2 eye=vec2((one*.92+two*1.18+three*.63+four*.91)*slide,
                      (.58*one+.92*three+.55*four)*sin(b*2.14));
    vec2 aim=-eye*.109+vec2(.24*two*cos(b*1.74),.18*three*cos(b*2.3));
    vec2 ray=fdRot(p,-bank)/(.725-.095*phrase+.027*kick)+aim;
    float edge=max(abs(ray.x),abs(ray.y));
    float flash=exp(-phase*5.)+exp(-abs(4.-phase)*12.);
    vec3 white=vec3(1.,.96,.93);
    vec3 dust=mix(ice,fire,.5+.36*sin(b*1.57));
    vec3 col=vec3(.0025,.003,.016)+dust*.024*exp(-edge*3.4);
    // Exposed lattice beyond the opening partitions.
    vec2 outer=fdRot(ray,.21*phrase);
    float spanZ=10./max(.08,max(abs(outer.x),abs(outer.y)));
    float offset=(abs(outer.x)>abs(outer.y)?outer.y:outer.x)*spanZ;
    float gridZ=fdLine(fdRepeat(spanZ+position*2.78,4.),.022,.001*spanZ);
    float gridU=fdLine(fdRepeat(offset,2.),.014,.001*spanZ);
    col+=mix(ice,fire,.5+.46*sin(position*.47+offset*.24))*(.09*gridZ+.14*gridU)*phrase;
    // Four hinged leaves on each rib. Draw back to front to retain glass occlusion.
    const float len=2.78;
    for(int j=15;j>=-1;j--){
        float id=floor(position)+float(j);
        float z=(id-position+.5)*len;
        float phaseZ=b-.065*z;
        float wave=.5+.5*cos(phaseZ*3.141592+.28*sin(id));
        float atten=1.-smoothstep(26.,42.,z);
        float twist=(one*.11+two*.08+three*.17+four*.18)*sin(id*.56-b*1.84);
        vec2 local=fdRot(ray,-twist);
        vec2 offset=fdRot(eye,-twist);
        float beatPulse=exp(-abs(fract(b*.5-z*.019+.5)-.5)*23.);
        for(int i=0;i<4;i++){
            float side=float(i);
            bool wall=(i==0||i==2);
            float signSide=i<2?1.:-1.;
            float a=phaseZ*2.35+side*1.571;
            float cycle=sin(a),sweep=smoothstep(-.65,.64,cycle);
            float stagger=sin(id*1.72+side*1.57);
            float pitch=one*(.45+.44*cycle)+two*(wall?1.14*cycle:.20*cycle)
                       +three*(wall?.39*cycle:1.22*stagger)
                       +four*.61*sin(id*.93-b*3.14+side*1.57);
            float yaw=one*(wall?.15:.21)*cycle+two*(wall?.86:.19)*stagger
                     +three*(wall?.33:.32)*cycle+four*.37*stagger;
            float dist=3.35+one*(.55+1.63*cycle)+two*(wall?1.22*cycle:1.44)
                      +three*(wall?1.72:.10+1.16*cycle)
                      +four*(.51*stagger-.6*wave);
            float shift=one*(1.-sweep)*signSide*3.21+two*(wall?1.8*cycle:1.2*stagger)
                       +three*(wall?1.53*stagger:2.35*cycle)+four*.57*cycle;
            float width=3.34+three*(wall?.6:1.47)+two*(wall?1.:.24);
            float depth=1.38+one*.11+two*.27+three*.34;
            // Dot products in each leaf's outward-normal, horizontal, depth basis.
            vec2 d=(wall?local:vec2(local.y,-local.x))*signSide;
            vec2 o=(wall?offset:vec2(offset.y,-offset.x))*signSide;
            vec2 dr=fdRot(d,-yaw), orl=fdRot(o-vec2(dist,shift),-yaw);
            float cp=cos(pitch),sp=sin(pitch),den=cp*dr.x-sp;
            if(abs(den)<.0001)continue;
            float t=(-orl.x*cp-z*sp)/den;
            if(t<.34||abs(t-z)>depth+.10)continue;
            vec2 uv=vec2(orl.y+t*dr.y,(t-z)*cp+(orl.x+t*dr.x)*sp);
            vec2 e=vec2(width,depth)-abs(uv);
            float border=min(e.x,e.y);
            float aa=clamp(.0014*t/max(.18,abs(den)),.002,.17);
            if(border<-.07-aa)continue;
            float h=.5+.5*cos(side*1.571+id*.44-b*.93);
            vec3 neon=mix(ice,fire,smoothstep(.28,.72,h));
            neon=mix(neon,vec3(.68,.22,1.),.33*(1.-abs(2.*h-1.)));
            if(mod(id+.5*side,9.)<1.)neon=mix(neon,vec3(1.,.54,.12),.72);
            float u=uv.x+width,v=uv.y+depth;
            float rim=fdLine(border,.025,aa);
            float inside=fdLine(border-.104,.009,aa);
            float ribs=fdLine(fdRepeat(u,width*.5),.012,aa);
            float hatch=fdLine(fdRepeat(u,width*.125),.008,aa);
            float span=fdLine(fdRepeat(v,depth*.5),.008,aa);
            float center=fdLine(uv.y,.021,aa);
            float inlay=fdLine(e.x-.19,.015,aa)+fdLine(e.x-.30,.011,aa);
            float running=fdLine(uv.x-width*(2.*fract(b*.57-id*.047)-1.),.36,.23);
            float pulse=fdLine(uv.y-depth*cycle,.065,aa*1.4);
            float tread=smoothstep(.23,.34,fract(u*.95+.14))*(1.-smoothstep(.64,.77,fract(u*.95+.14)));
            float band=fdLine(e.y-.26,.066,aa)*tread;
            float hueBoost=.76+.38*kick+.81*beatPulse+.81*flash;
            float accent=(.27+.78*sweep)*hueBoost;
            float compact=1./(1.+.016*max(t-3.,0.));
            float body=smoothstep(-aa,aa,border);
            vec3 pane=vec3(.003,.004,.018)+neon*(.011+.039*sweep+.062*exp(-max(0.,border)*5.));
            pane+=neon*(.061*hatch+.086*span+.23*ribs+.40*inside+.25*inlay);
            pane+=neon*accent*(band*.63+center*(.09+.63*wave)+pulse*(.14+.84*beatPulse));
            pane+=mix(neon,white,.33)*running*(.047+1.17*rim+.54*band);
            pane+=neon*.16*exp(-abs(uv.y-depth*cycle)*4.)*beatPulse;
            vec3 strip=mix(neon,white,.15+flash*.34)*rim*accent*2.30;
            strip+=neon*.22*accent*exp(-abs(border)*14.);
            float fog=atten*compact*smoothstep(.34,1.45,t);
            col=mix(col,pane,.87*body*fog)+strip*fog;
        }
    }
    // The vanishing aperture flares at the downbeat, beyond all leaves.
    float portal=1.-smoothstep(.065,.098,edge);
    col+=dust*(.13+.26*kick+.74*flash)*exp(-edge*9.);
    col+=mix(dust,white,.74)*portal*(.08+1.8*flash+.13*kick);
    col+=white*fdLine(edge-.074,.0013,.0017)*(.49+.96*close);
    return col;
}
`,
loom: `// Warp, weft, staccato, aperture.  b is the local 16-beat phrase.
float lmHash(float x){return fract(52.982*fract(x*.103139+.48279));}
float lmBand(float x){return textureLod(bands,vec2(.018+.964*fract(x),.5),0.).r;}
float lmRect(vec2 p,vec2 r,float a){
    vec2 d=abs(p)-r;
    return 1.-smoothstep(-a,a,max(d.x,d.y));
}
float lmBar(float x,float w,float a){return 1.-smoothstep(-a,a,abs(x)-w);}
float lmStep(float x){return floor(x)+smoothstep(.10,.89,fract(x));}
vec3 lmTint(float x,vec3 c,vec3 f){
    return x<.36?c:x<.67?f:x<.88?vec3(.42,.12,1.):vec3(1.,.61,.25);
}
vec3 loom(vec2 p,float b,float kick,vec3 ice,vec3 fire){
    float a=max(.00065,.69*length(vec2(dFdx(p.x),dFdy(p.x))));
    vec3 c=mix(vec3(.037,.64,1.),ice,.23);
    vec3 f=mix(vec3(1.,.099,.225),fire,.24);
    vec3 g=vec3(1.,.68,.34),w=vec3(1.,.93,.82),v=vec3(.41,.101,1.);
    float t=mod(b,4.),drop=exp(-t*6.),pull=smoothstep(3.35,4.,t);
    float accent=exp(-fract(b)*7.)+.48*kick;
    float flick=exp(-fract(b*2.)*4.);
    vec2 q=p*(1.-.022*drop-.009*kick);
    vec3 col=vec3(.0019,.0032,.015)+vec3(.004,.006,.038)*exp(-3.*dot(q,q));
    col+=.031*mix(v,c,.5+.49*sin(b*.8))*exp(-6.*abs(q.y-.17*sin(b*.84)));
    // Perforations in a slowly travelling sheet of dark enamel.
    vec2 uv=q*vec2(38.,38.)+vec2(b*.75,0.);
    vec2 cell=floor(uv+.5);
    float rnd=lmHash(dot(cell,vec2(12.143,5.031)));
    col+=mix(c,v,rnd)*(.012+.11*treble*rnd+.48*step(.983,rnd))*
        lmRect(uv-cell,vec2(.024+.032*step(.946,rnd)),a*38.);
    if(b<4.){
        // Two banks of lacquered keys.  Note tails retract as the next voice strikes.
        float j=floor(q.x/.075+.5),x=q.x-.075*j;
        float order=mod(j+15.,7.),white=step(1.,mod(order,3.));
        float power=lmBand(.035*j+.47);
        float strobe=exp(-mod(2.*b-.37*j+20.,2.)*2.9);
        float span=abs(j)/12.;
        float hand=mod(j,2.)<1.?1.:-1.;
        float arc=.18*sin(j*.463-2.15*b)+.072*sin(j*.95+b*2.7);
        float strike=arc*(1.-pull)+hand*(span*.12-.085-strobe*.095-.047*power-.043*kick);
        float y=(q.y-strike)*hand;
        vec3 ink=mix(lmTint(lmHash(j*1.65),c,f),hand>0.?c:f,.58);
        float width=.005+.019*white+.005*power;
        float len=.17+.115*white+.225*power;
        float fade=clamp(1.-y/len,0.,1.);
        col+=ink*lmRect(vec2(x,y-len*.5),vec2(width,len*.5),a)*
            (.055+.5*power+.53*strobe)*fade;
        col+=ink*lmRect(vec2(x+width,y-.30),vec2(.00085+.001*white,.30),a)*(.23+1.75*fade+.65*hit);
        col+=ink*lmRect(vec2(x-width,y-.41),vec2(.00072,.41),a)*(.23+.4*power);
        col+=(ink+.53*w)*lmRect(vec2(x,y),vec2(width+.002,.002+.003*power),a)*(1.2+strobe);
        col+=ink*.44*exp(-56.*abs(y)-84.*abs(x));
        col+=mix(v,c,white)*lmRect(vec2(x,y+.12+.11*power),vec2(.001,.051),a)*.42;
        // Staggered snare strings stretch across the keys in alternating directions.
        for(int n=0;n<4;n++){
            float i=float(n),side=mod(i,2.)<1.?1.:-1.;
            float ph=fract(b*.5+.25*i),e=sin(3.14159*ph);
            vec2 d=vec2(q.x-side*(ph-.5)*2.7,q.y-side*(.14+.047*i-.11*e));
            vec3 tone=mix(g,i<2.?f:c,.6);
            col+=tone*lmRect(d,vec2(.42,.0012+.0023*hit),a)*1.62;
            col+=tone*lmRect(d-vec2(.34*side,.006),vec2(.08,.005),a)*.64;
            col+=w*lmRect(d-vec2(.42*side,.002),vec2(.003,.011),a)*2.6;
        }
    }else if(b<8.){
        // Offset warp/weft with alternating over-under occlusion and luminous stitches.
        vec2 pitch=vec2(.135,.105)*(1.+.092*cos(t*1.570796));
        vec2 shift=vec2(.15*lmStep(t*1.5),-.22*lmStep(t));
        vec2 z=q/pitch+shift;
        vec2 k=floor(z+.5),d=(z-k)*pitch;
        float weave=mod(k.x+k.y+floor(t),2.);
        float vh=lmHash(k.x*2.657+2.),hh=lmHash(k.y*3.037+2.);
        float vm=lmBand(.073*k.x+.5),hm=lmBand(.127*k.y+.47);
        float vx=.003+(.008+.013*vm)*step(.31,vh);
        float hy=.0018+(.004+.014*hm)*step(.42,hh);
        float va=mod(q.y*sign(vh-.5)-t*(.4+vh),.51);
        float ha=mod(q.x*sign(hh-.5)-t*(.64+hh),.83);
        float vl=1.-smoothstep(.384,.394,va),hl=1.-smoothstep(.63,.64,ha);
        vec3 vc=lmTint(vh,c,v),hc=lmTint(hh,f,g);
        float vertical=lmBar(d.x,vx,a)*vl,horizontal=lmBar(d.y,hy,a)*hl;
        col+=vc*vertical*(.16+.56*vm+.36*hit)*(.23+.77*va/.39)*(1.-.95*horizontal*weave);
        col+=hc*horizontal*(.21+.53*hm+.4*kick)*(.20+.80*ha/.64)*(1.-.95*vertical*(1.-weave));
        col+=vc*(lmBar(d.x+vx,.00125,a)*(.21+1.21*vl)+lmBar(d.x-vx-.006,.00068,a)*.45);
        col+=hc*(lmBar(d.y-hy,.0013,a)*(.19+1.47*hl)+lmBar(d.y+hy+.006,.00069,a)*.54);
        col+=w*(lmRect(vec2(d.x,va-.386),vec2(vx,.0013),a)+lmRect(vec2(ha-.637,d.y),vec2(.0013,hy),a));
        float knot=exp(-mod(2.*t-.34*k.x-.47*k.y,3.)*2.36);
        col+=mix(w,g,weave)*knot*(lmRect(d,vec2(.006+.007*hit),a)*2.+.42*exp(-78.*length(d)));
        vec2 stitches=mod(d+.006,.012)-.006;
        col+=w*lmRect(stitches,vec2(.0011),a)*lmRect(d,vec2(.044,.036),a)*knot*1.12;
        col+=g*lmRect(d-vec2(vx+.009,-hy-.009),vec2(.003),a)*(.34+.64*weave);
    }else if(b<12.){
        // A broken stair of left and right marching rods.  The gaps carry a second melody.
        float row=floor(q.y/.043+.5),dy=q.y-.043*row;
        float turn=lmStep(t*2.)*.51;
        float r=lmHash(row*2.143);
        float power=lmBand(.44+.038*row);
        float center=.31*sin(.37*row+turn)+.045*sin(t*4.-row*.51);
        float gap=.074+.13*r+.11*power-.042*kick;
        float x=q.x-center;
        float u=abs(x)-gap;
        float speed=.45+.23*r;
        float slide=mod(u+speed*t,.355);
        float on=step(.075,slide)*step(.0,u);
        float size=.0018+.0098*power;
        vec3 ink=x<0.?mix(c,v,.65*r):mix(f,g,.48*r);
        col+=ink*lmBar(dy,size,a)*on*(.08+.82*power)*(.28+.72*slide/.355);
        col+=ink*lmBar(dy+size,.00115,a)*(.13+1.22*on)*step(0.,u);
        col+=ink*lmBar(dy-size-.005,.0007,a)*.31*step(.0,u);
        col+=w*lmRect(vec2(u,dy),vec2(.0018,.015),a)*(1.+.57*hit);
        col+=ink*exp(-44.*abs(u)-70.*abs(dy))*(1.2+flick);
        col+=g*lmRect(vec2(x,dy),vec2(.012+.023*power,.0016),a)*1.25;
        col+=w*lmRect(vec2(x,dy),vec2(.0025,.004),a)*1.25;
        float j=floor(q.x/.058+.5),dx=q.x-.058*j;
        float h=lmHash(j*3.1991);
        float rise=fract(t*(.56+.38*h)+h);
        float y=(q.y*sign(h-.5))-(rise-.5)*1.58;
        vec3 gold=lmTint(h,c,f);
        col+=gold*lmRect(vec2(dx,y+.14),vec2(.0012+.001*h,.14),a)*1.15;
        col+=gold*lmRect(vec2(dx,y+.038),vec2(.007,.038),a)*.63;
        col+=w*lmRect(vec2(dx,y),vec2(.007,.002),a)*2.2;
    }else{
        // Nested contracting shutters break into travelling right angles.
        vec2 r=abs(q);
        float zoom=.12+.024*sin(t*1.57)+.01*kick;
        vec2 lens=vec2(1.32+.35*cos(1.57*t),1.);
        vec2 z=r/lens;
        float s=max(z.x,z.y)/zoom;
        float slide=.74*t+.61*lmStep(2.*t);
        float shell=floor(s+slide+.5);
        float d=(s+slide-shell)*zoom;
        float span=max(0.,(shell-slide)*zoom);
        float rnd2=lmHash(shell*.89);
        float pow2=lmBand(.09*shell+.23);
        float side=step(z.x,z.y);
        float phase=mod(t*.73+shell*.213,1.);
        float h=abs(z.x-z.y);
        float gap=mix(.08,.91,.5+.5*cos(6.2831853*phase));
        float edge=step(h,span*(.24+.76*gap));
        float trail=step(h,span*(.82-.66*gap));
        float rev=step(0.,q.x*q.y)*.5;
        vec3 ink=lmTint(fract(rnd2+side*.31+rev),c,f);
        col+=ink*lmBar(d,.001+.0018*pow2,a)*(.19+1.58*edge);
        col+=ink*lmBar(d+.015,.004+.008*rnd2,a)*trail*(.14+.61*pow2);
        col+=ink*lmBar(d+.029,.00075,a)*(.45+.41*hit);
        col+=ink*lmBar(d-.013,.0008,a)*.25;
        col+=g*lmRect(vec2(d,h-span*(.24+.76*gap)),vec2(.009,.002),a)*2.;
        col+=(w+ink)*lmRect(z-vec2(span),vec2(.0038+.004*pow2),a)*1.23;
        vec2 dots=mod(z+.006,.012)-.006;
        col+=ink*lmRect(dots,vec2(.0012),a)*step(.036,d)*step(h,span*.4)*(.27+1.24*treble);
        col+=v*exp(-10.*length(q))*(.22+bass);
    }
    // A chord lands, opens into several voices and dissipates before the next bar.
    float pulse=drop+.92*pull*pull;
    vec2 z=abs(q);
    float split=.29*(1.-pulse)*(1.-pulse);
    vec2 r=abs(z-vec2(split*1.48,split));
    col+=mix(c,f,step(0.,q.x))*pulse*lmRect(vec2(r.x,q.y),vec2(.0016,.45*pulse+.09),a)*2.3;
    col+=mix(f,g,step(0.,q.y))*pulse*lmRect(vec2(q.x,r.y),vec2(.75*pulse+.11,.0024),a)*2.3;
    col+=w*pulse*(.66*exp(-54.*r.y-5.*z.x)+.57*exp(-50.*r.x-6.*z.y)+4.*exp(-51.*length(r)));
    col+=mix(c,f,.5)*.087*accent*exp(-6.*length(p));
    return col;
}
`,
metro: `// Forward flight down a tidal ship canal. Distances are in city-space units.
float mtRand(vec2 v){
    vec3 s=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
    s+=dot(s,s.yzx+33.33);
    return fract((s.x+s.y)*s.z);
}
float mtBand(float a,float radius,float blur){
    return 1.-smoothstep(radius-blur,radius+blur,abs(a));
}
float mtNoise(vec2 p){
    vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mtRand(i),mtRand(i+vec2(1,0)),f.x),mix(mtRand(i+vec2(0,1)),mtRand(i+1.),f.x),f.y);
}
vec3 mtNight(vec2 ray,float t,vec3 cool,vec3 hot){
    vec3 sky=vec3(.003,.006,.027)+vec3(.032,.026,.097)*exp(-abs(ray.y)*3.9);
    sky+=vec3(.35,.063,.13)*exp(-abs(ray.y-.04)*13.-abs(ray.x)*5.0);
    vec2 v=ray-vec2(-.016,.205);float a=length(v);
    sky+=vec3(.16,.017,.072)*exp(-a*9.);
    float edge=smoothstep(-.001,.001,.102-a);
    float haze=mtNoise(ray*vec2(4.,44.)+t*.004)*mtNoise(ray*vec2(13.,63.)-t*.007);
    sky+=edge*mix(hot*1.05,vec3(2.25,1.21,.38),smoothstep(-.075,.1,v.y))*(.94-.35*haze);
    sky+=mtBand(a-.103,.0006,.0007)*vec3(.73,.26,.12);
    sky+=mtBand(a-.123,.00035,.0007)*vec3(.56,.12,.085);
    sky+=hot*haze*.075;
    vec2 g=ray*95.;float seed=mtRand(floor(g));
    sky+=step(.89,seed)*(1.-edge)*exp(-300.*dot(fract(g)-.5,fract(g)-.5))*.36;
    return sky;
}
vec3 mtWall(vec2 uv,vec2 size,vec2 id,float face,float z,float t,float kick,vec3 cool,vec3 hot){
    float k=mtRand(id+13.67), m=mtRand(id+66.1),n=mtRand(id+37.6);
    float aa=max(.009,.00093*z);
    vec3 neon=mix(cool,hot,smoothstep(.25,.66,n));
    vec3 tint=mix(vec3(.07,.17,.4),vec3(.24,.08,.32),k);
    vec2 ed=min(uv,size-uv);
    float top=ed.y;
    vec3 color=vec3(.001,.002,.012)+tint*(.057+.014*face+.023*sin(uv.x*2.));
    color*=.62+.48*smoothstep(0.,4.,uv.y);
    vec2 spacing=vec2(.38+.44*k,.58+.49*m);
    vec2 q=(uv-vec2(.32,.18))/spacing, cell=floor(q),win=abs(fract(q)-.5);
    float room=mtRand(id*134.+cell),floorLight=mtRand(id+cell.y*.143);
    float grid=mtBand(win.x,.32+.11*m,aa/spacing.x)*mtBand(win.y,.21+.11*k,aa/spacing.y);
    float lit=smoothstep(.37,.44,room*.66+floorLight*.34);
    vec3 lamps=mix(mix(vec3(.13,.31,.78),neon,.67),vec3(1.,.59,.29),step(.86,room)*step(.32,m));
    color+=lamps*lit*(.08+.48*floorLight*floorLight)*grid*smoothstep(.18,.55,ed.x)*smoothstep(.4,1.6,top);
    float corner=mtBand(ed.x-.12,.044,aa);
    float rim=mtBand(size.y-uv.y-.22,.042,aa);
    float lineLevel=.44+.94*k+.47*kick;
    color+=neon*lineLevel*(rim+corner*step(.48,k));
    color+=neon*.13*exp(-ed.x*2.)*step(.48,k);
    float deck=mtBand(abs(fract((uv.y+.34)/5.2)-.5)*5.2,.055,aa);
    color+=neon*deck*(m>.42?.49:.06);
    if(m>.56){
        float strip=abs(fract((uv.x-.5)*.7)-.5)/.7;
        float f=fract(.061*uv.y+.04*t+k);
        color+=neon*mtBand(strip,.045,aa)*(.12+.83*pow(f,5.));
    }
    // Illuminated panels use geometric motifs, without lettering.
    float bh=min(size.y*.62,5.+k*7.);
    vec2 rel=(uv-vec2(size.x*.51,2.75+bh*.5))/vec2(size.x*.28,bh*.5);
    float bound=max(abs(rel.x),abs(rel.y));
    if(k>.52 && bound<1.07 && size.y>8.){
        vec3 ink=mix(hot,cool,step(.43,n));
        vec2 d=rel*vec2(1.,bh/(.56*size.x));
        float orb=length(d),p=fract(uv.y*1.73-.1*t);
        float kind=mtRand(id+317.82+face*2.11),motif;
        if(kind<.26){
            vec2 diamond=abs(d);
            float a=diamond.x+diamond.y;
            motif=mtBand(a-.65,.033,aa*.46)+.72*mtBand(a-.43,.023,aa*.39)+.46*mtBand(a,.23,.025);
        }else if(kind<.52){
            float col=floor(rel.x*6.+.5),bar=.29+.53*pow(abs(cos(col*.61+.56*t)),2.)+.06*kick;
            motif=mtBand(rel.x*6.-col,.31,.08)*mtBand(rel.y,bar,.044)*mtBand(col,4.3,.22);
            motif*=.7+.45*step(.64,abs(rel.y));
        }else if(kind<.73){
            float d0=abs(rel.x)*.56-rel.y;
            motif=(mtBand(d0-.79,.064,.02)+mtBand(d0-.42,.064,.02)+mtBand(d0-.05,.064,.02)+mtBand(d0+.32,.064,.02))
                *mtBand(rel.x,.69,.037);
        }else{
            motif=mtBand(orb-.53,.046,aa*.48)+.6*mtBand(orb-.33,.025,aa*.55);
            motif+=.47*mtBand(abs(d.y-d.x*.49)-.035,.035,.04);
        }
        vec3 panel=ink*(.045+.24*(1.-bound)+motif*(1.26+.27*kick)+.042*p)+.012*cool;
        panel+=mtBand(bound-.93,.014,.012)*ink;
        color=mix(color,panel,1.-smoothstep(.975,1.03,bound));
    }
    return color;
}
vec3 metro(vec2 p,float beat,float kick,vec3 cyan,vec3 pink){
    vec2 q=(p-vec2(0.,.085))/.88;
    float t=beat,z0=beat*3.52+2.1,eye=3.18+.16*sin(t*.41);
    float posX=.82*sin(.175*t);
    float side=q.x<0.?-1.:1.;
    float dx=max(.00001,abs(q.x)),ox=side*posX;
    float qu=(6.9-ox)/dx;
    bool lake=q.y<0. && eye+q.y*qu<0.;
    float ripple=0.,dy=q.y,oy=eye;
    if(lake){
        float dep=min(320.,-eye/q.y);
        vec2 w=vec2(dep*q.x+posX,z0+dep);
        ripple=mtNoise(w*vec2(.81,3.2)+vec2(-t*.1,.12*t))-.5;
        float s=mtNoise(w*vec2(1.79,9.6)+vec2(.02*t,.18*t))-.5;
        float fade=1.-smoothstep(30.,130.,dep);
        dx+=.017*fade*ripple;
        dx=max(.00001,dx);
        qu=(6.9-ox)/dx;
        oy=-eye;
        dy=max(.001,-q.y+(.047*ripple+.052*s)*fade);
    }
    vec3 sky=mtNight(vec2(side*dx,dy),t,cyan,pink),col=sky;
    vec3 fog=vec3(.046,.044,.177)+vec3(.18,.034,.079)*exp(-abs(dy-.045)*9.);
    float best=210.;
    vec3 neon=side>0.?pink:cyan;
    // Retaining walls, guard rails, and moving light strips along the waterfront.
    float wallY=oy+qu*dy,wallZ=z0+qu;
    if(qu<184.&&wallY<2.25){
        float pole=abs(mod(wallZ+1.,2.)-1.);
        if(wallY<1.69||pole<.046||abs(wallY-2.18)<.034){
            col=vec3(.014,.021,.057);
            float lamp=mtBand(wallY-1.44,.075,qu*.0009)*(.65+.46*sin(wallZ*.43+t*.62));
            col+=neon*(lamp*1.68+.17*exp(-4.*abs(wallY-1.44))+.24*mtBand(wallY-2.18,.018,.015));
            col+=vec3(1.4,.63,.23)*mtBand(wallY-.69,.06,.017)*mtBand(pole,.053,.03);
            best=qu;
        }
    }
    // 2D DDA traverses projected blocks front to back. Only the nearest tower is shaded.
    const vec2 stride=vec2(8.,11.);
    vec2 ro=vec2(ox-7.7,z0),rd=vec2(dx,1.),inv=1./rd;
    float start=-ro.x/dx;
    vec2 tile=vec2(0.,floor((z0+start)/11.));
    vec2 next=((tile+1.)*stride-ro)*inv;
    float roof=0.,face=0.;vec2 mat=vec2(0.),uv=vec2(0.),size=vec2(0.);
    if(start<best && oy+dy*start<48.){
      for(int it=0;it<32;it++){
        vec2 id=tile+vec2(35.*side,17.*side);
        float lo=mtRand(id+1.84),m=mtRand(id+82.5),k=mtRand(id+4.9);
        float height=3.8+lo*lo*(tile.x<1.?25.:43.)+3.*m;
        vec2 gap=vec2(.47+2.48*m,.42+k*1.48), bmin=tile*stride+gap;
        vec2 wh=stride-gap-vec2(.5,.84);
        vec2 entry=(bmin-ro)*inv,leave=entry+wh*inv;
        float nearZ=max(entry.x,entry.y),farZ=min(leave.x,leave.y);
        float y=oy+dy*nearZ;
        if(nearZ<farZ&&nearZ<best&&y<=height&&y>=0.){
            best=nearZ;mat=id;
            vec2 inside=ro+rd*nearZ-bmin;
            face=step(entry.x,entry.y);
            uv=vec2(mix(inside.y,inside.x,face),y);
            size=vec2(mix(wh.y,wh.x,face),height);
            roof=height;break;
        }
        float d=min(next.x,next.y);
        if(d>=best||oy+dy*d>48.)break;
        if(next.x<next.y){tile.x+=1.;next.x+=8.*inv.x;}
        else{tile.y+=1.;next.y+=11.;}
      }
    }
    if(roof>0.)col=mtWall(uv,size,mat,face,best,t,kick,cyan,pink);
    // A succession of illuminated pedestrian bridges, thinning out in the mist.
    for(int j=0;j<2;j++){
       float z=93.-mod(z0+35.,93.)+93.*float(j);
       if(z>best)break;
       float x=posX+q.x*z,y=oy+dy*z,arc=8.4-.018*x*x;
       if(abs(x)>15.)continue;
       float sy=y-arc,post=abs(mod(x+.68,1.36)-.68),aa=max(.01,.0012*z);
       bool pier=abs(abs(x)-6.15)<.27 && y<arc && y>=0.;
       bool truss=sy>1.2&&sy<2.76&&(post<.046||abs(post*2.29-(sy-1.2))<.065);
       if((sy>=0.&&sy<1.2)||pier||truss||abs(sy-2.78)<.065){
          best=z;col=vec3(.013,.016,.042);
          vec3 lamp=mix(cyan,pink,.5+.45*sin(x*.51+t*.25));
          col+=lamp*(mtBand(sy-.15,.064,aa)+.54*mtBand(sy-1.11,.05,aa)+.81*mtBand(sy-2.78,.034,aa));
          col+=vec3(1.,.57,.25)*mtBand(sy-.7,.095,aa)*mtBand(post,.1,aa);
          if(pier)col+=lamp*.33*mtBand(abs(x)-6.15,.049,aa);
          break;
       }
    }
    if(best<209.)col=mix(col,fog,1.-exp(-.0085*best));
    if(lake){
       col=col*(.38+.21*ripple)*vec3(.84,.88,1.)+vec3(.003,.012,.03);
       col+=vec3(.22,.04,.026)*exp(-abs(q.x+ripple*.085)*10.)*(.3+.85*ripple);
    }
    return max(vec3(.0),col);
}
`
};
