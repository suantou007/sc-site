import * as THREE from 'three';
const V = THREE.Vector3;
export const DURATION=80;

export function plan(aspect) {
 const portrait=aspect<1;
 const cues=[];
 function cue(kind,from,to,scale,options){
   cues.push({kind,from,to,scale,options,at:options.delay});
 }
 const spread=portrait?Math.min(.57,aspect*1.06):Math.min(1,aspect/1.56);
 const scale=portrait?.75:Math.min(1,aspect*.88);
 const stage=(x,y,z)=>new V(x*spread,y,z);
 // Times are the opening beats, not the launch times. The shells travel different distances.
 function burst(t,kind,x,y,z,s=1,palette,travel=1.13) {
   const lift=kind==='text'?1:s;
   const origin=new V(x*.46*spread,.88,-15.3+Math.min(0,(z+34)*.23));
   const dest=stage(x,y,z);
   cue(kind,origin,dest,lift*scale,{travel,delay:t-travel,palette});
 }
 function wings(t,k,x,y,z,s,dt=.12,hue){
   burst(t,k,-x,y,z,s,hue);burst(t+dt,k,x,y,z,s,hue);
 }
 function low(t,n=5,dir=1,s=.78,step=.105,hue){
   for(let i=0;i<n;i++){
     const j=i-(n-1)/2,at=t+i*step;
     cue('silverFan',stage(j*dir*10.2,1,-19),new V(),s*(portrait?.76:1),{delay:at,palette:hue});
   }
 }
 function sweep(t,s=1) {
   for(const side of [-1,1]){
     cue('cascade',stage(side*2.9,3,-20),new V(),s,
       {delay:t+.067*side,side,tall:portrait});
   }
 }
 function bridge(t,kind,n,high,r,dir=1,hue,step=.15) {
   for(let i=0;i<n;i++){
     const u=i/(n-1)*2-1;
     burst(t+step*i,kind,u*dir*38,high-9*u*u,-46+7*u*u,r*(1-.24*Math.abs(u)),hue);
   }
 }
 // Separate shooting lanes for these high pairs: pass either side of the
 // choreography. A taller second arc uses the headroom on narrow phones.
 function canopy(t,kind,palette,s=1,distance=1,rise=0) {
   for(const side of [-1,1]){
     const x=side*(portrait?33:20)*distance;
     const origin=stage(side*(portrait?34:22),.88,-19);
     const height=portrait?(kind==='palm'?56:kind==='brooch'?64:69):(kind==='brooch'?48:50);
     const top=stage(x,height+rise+(side<0?1.8:-1.8),-45);
     cue(kind,origin,top,s*(portrait?.94:1),{travel:1.58,delay:t-1.58+side*.12,palette});
   }
 }
 function greeting(t,word,hue){
   const finale=word==='新年快乐';
   if(finale)sweep(t+.72,.94);
   canopy(t+.45,finale?'brooch':'peony',word==='跨年了'?'lilac':finale?'orchid':'lotus',1.04,1,portrait?0:5);
   canopy(t+2.79,'senrin',word==='新年快乐'?'mint':'lilac',1.04,.73,portrait?0:5);
   cue('text',new V(0,.88,-16),new V(0,portrait?38:25,-37),portrait?Math.min(1.24,aspect*2.47):1.12,{text:word,duration:5.5,travel:1.16,delay:t-1.16});
   wings(t+.23,finale?'brooch':'dahlia',portrait?32:52,portrait?16:23,-48,1.08,.18,finale?'sapphire':hue);
   wings(t+.86,'kamuro',portrait?41:55,portrait?20:39,-54,1.14,.23);
   low(t+1.38,5,1,.85,.125,hue);
   wings(t+2.14,'ring',22,12,-30,.67,.12);
   wings(t+3.75,'senrin',portrait?35:50,portrait?14:22,-43,1.05,.14,hue);
 }
 // First pulse, then a broad fan of white comet trails over the shore.
 low(.1,7,1,1.13,.10);
 canopy(2.24,'peony','lilac',1.26);
 wings(1.37,'senrin',24,22,-42,1.1,.08,'ocean');
 burst(1.84,'dahlia',0,27,-47,1.58,'amber');
 wings(2.48,'palm',39,32,-52,1.22,.14);
 greeting(5.17,'2027','ocean');
 bridge(10.07,'ring',7,21,.72,-1,'ocean',.113);
 low(11.23,5,-1,.86,.18,'ocean');
 // The tide rolls in. Keep launches below the swimming body.
 wings(13.88,'jelly',34,21,-45,1.04,.29);
 wings(16.4,'dahlia',40,portrait?13:25,-45,portrait?.73:1.13,.18,'ocean');
 low(17.2,3,-1,.63,.32,'ocean');
 wings(18.86,'senrin',40,portrait?14:20,-40,portrait?.78:.99,.37,'ocean');
 canopy(15.89,'senrin','lilac',.94,1.19);
 canopy(19.57,'peony','mint',.92,1.18);
 if(!portrait)wings(21.3,'palm',46,36,-50,1.09,.35);
 else wings(21.3,'palm',22,12,-30,.72,.35);
 low(22.4,7,1,.77,.12,'ocean');
 wings(24.95,'senrin',40,portrait?17:34,-48,1.09,.38,'ocean');
 canopy(24.57,'dahlia','lilac',.95);
 wings(26.84,'dahlia',34,portrait?15:19,-39,.88,.06,'ocean');
 low(27.48,5,1,.75,.13,'ocean');
 greeting(29.65,'跨年了','amber');
 low(34.34,7,-1,1.04,.08);
 wings(35.97,'kamuro',41,portrait?19:32,-51,1.16,.14);
 wings(37.12,'ring',28,13,-34,.71,.22,'amber');
 // The greeting pose opens into the stage mural. Keep the wings clear.
 low(39.04,5,1,.6,.15,'amber');
 wings(40.37,'crackle',35,16,-38,.8,.24);
 canopy(40.64,'senrin','lotus',.86,portrait?1.2:1.78,portrait?0:3);
 canopy(43.72,'peony','lilac',.94,portrait?1.15:1.83,portrait?0:3);
 canopy(47.28,'senrin','amber',1,1.17);
 if(!portrait)wings(41.7,'kamuro',51,34,-52,.97,.44);
 wings(44.46,'brooch',portrait?36:47,portrait?13:20,-41,1.04,.16,'orchid');
 sweep(47.71,.97);
 low(46.08,5,-1,.82,.08,'amber');
 wings(47.85,'senrin',portrait?37:49,portrait?15:22,-48,1.04,.15,'amber');
 bridge(51.21,'peony',7,27,1.18,-1,'lotus',.11);
 canopy(52.08,'brooch','emerald',1.12);
 burst(52.33,'senrin',0,32,-41,1.3,'ocean');
 greeting(55.0,'新年快乐','ocean');
 low(59.02,7,-1,.84,.09);
 // Cascading finale, wings first. A high row and a low row meet at the centre.
 low(61.24,7,1,1.07,.115);
 canopy(62.47,'brooch','orchid',1.11);
 canopy(65.32,'brooch','sapphire',1.18);
 canopy(68.96,'senrin','mint',1.24);
 canopy(71.94,'brooch','orchid',1.26,1.18);
 if(portrait){
   burst(63.47,'peony',0,46,-43,1.45,'mint');
   burst(68.28,'brooch',0,46,-43,1.37,'orchid');
 }
 sweep(62.12);
 sweep(65.98,1.17);
 sweep(69.49,1.12);
 bridge(62.24,'dahlia',7,30,1.06,1,'ocean',.18);
 wings(63.64,'palm',21,16,-32,1.06,.12);
 bridge(64.32,'senrin',6,29,1.19,-1,'orchid',.22);
 wings(66.04,'kamuro',32,36,-53,1.45,.12);
 burst(66.95,'brooch',0,31,-48,1.7,'emerald');
 low(67.18,7,-1,1.22,.09);
 bridge(68.4,'senrin',7,26,1.0,1,'ocean',.18);
 bridge(70.37,'brooch',5,32,1.22,-1,'sapphire',.15);
 low(70.53,7,1,1.06,.12);
 for(let i=-3;i<=3;i++)
   burst(72.3+Math.abs(i)*.16,'kamuro',14*i,40-3*Math.abs(i),-54+2*Math.abs(i),1.68-.19*Math.abs(i));
 bridge(73.64,'senrin',5,20,.94,1,'amber',.08);
 if(portrait)canopy(73.66,'palm','amber',1.13,.84);
 sweep(74.13,1.14);
 low(74.09,7,-1,1.26,.065);
 return cues.sort((a,b)=>a.at-b.at);
}
