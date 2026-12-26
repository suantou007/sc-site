// The three original Earth Online miniatures from create-life-souvenirs.mjs.
window.makeObjects = function(THREE) {
const { RoundedBoxGeometry } = THREE;
const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.42,metalness:.12,...extra});
const cream=mat('#f6ebd1'), mint=mat('#9cc5ad'), green=mat('#638d73'), pink=mat('#e9b5a5'), gold=mat('#c7a976',{metalness:.48}), blue=mat('#a5becb'), black=mat('#354752');
function mesh(group,geometry,material,x=0,y=0,z=0){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);group.add(m);return m;}
function box(g,w,h,d,material,x=0,y=0,z=0,r=.06){return mesh(g,new RoundedBoxGeometry(w,h,d,4,r),material,x,y,z);}
function cylinder(g,rt,rb,h,material,x=0,y=0,z=0){return mesh(g,new THREE.CylinderGeometry(rt,rb,h,48),material,x,y,z);}
function ball(g,r,material,x,y,z){return mesh(g,new THREE.SphereGeometry(r,24,16),material,x,y,z);}
function ring(g,r,t,material,x,y,z){return mesh(g,new THREE.TorusGeometry(r,t,12,48),material,x,y,z);}
function pedestal(g,r=.68){cylinder(g,r,r,.12,cream,0,.06);cylinder(g,r*.99,r*.99,.035,gold,0,.025);}
function flower(){const g=new THREE.Group();g.name='Pixel flower — local sculpture';pedestal(g,.62);box(g,.12,.76,.15,green,0,.52);const leaf=ball(g,.19,mint,-.2,.55,0);leaf.scale.set(1.35,.45,.4);leaf.rotation.z=.4;
 const colors=[mint,pink,cream,mint,pink,cream];for(let i=0;i<6;i++){const a=i*Math.PI/3;const petal=box(g,.32,.32,.18,colors[i],Math.cos(a)*.32,1.16+Math.sin(a)*.32,0,.08);petal.rotation.z=a;}
 cylinder(g,.17,.17,.22,gold,0,1.16,.025).rotation.x=Math.PI/2;ball(g,.025,black,-.06,1.18,.15);ball(g,.025,black,.06,1.18,.15);const smile=ring(g,.045,.009,pink,0,1.11,.153);smile.scale.y=.6;g.rotation.y=-.15;return g;}
function cocktail(){const g=new THREE.Group();g.name='After the Shower — local sculpture';pedestal(g,.62);cylinder(g,.27,.31,.05,mint,0,.155);cylinder(g,.05,.065,.45,gold,0,.39);
 const glass=mat('#afcdb9',{roughness:.22,metalness:.25,side:THREE.DoubleSide});mesh(g,new THREE.CylinderGeometry(.48,.12,.53,64,1,true),glass,0,.88);cylinder(g,.43,.25,.22,mint,0,.94);const lip=ring(g,.48,.027,gold,0,1.145,0);lip.rotation.x=Math.PI/2;
 for(const [x,z,a] of [[-.15,-.07,.2],[.12,.04,-.3],[-.05,.19,.5]]){const ice=box(g,.18,.18,.18,mat('#e8f2db',{roughness:.18}),x,1.095,z,.04);ice.rotation.set(a,a*.6,a);}
 const lemon=cylinder(g,.22,.22,.065,mat('#efd891'),.33,1.27,0);lemon.rotation.z=Math.PI/2;const lemonFace=cylinder(g,.175,.175,.067,cream,.33,1.27,0);lemonFace.rotation.z=Math.PI/2;
 const straw=cylinder(g,.022,.022,.63,pink,-.23,1.21,-.16);straw.rotation.z=.2;const bead=ball(g,.055,mint,-.35,1.22,.34);bead.scale.y=1.4;return g;}
function camera(){const g=new THREE.Group();g.name='A borrowed camera — local sculpture';pedestal(g,.8);box(g,.72,.145,.29,gold,0,.19,0,.032);box(g,1.22,.8,.47,blue,0,.66,0,.12);box(g,1.16,.17,.48,cream,0,.96,0,.06);box(g,.25,.48,.04,cream,.43,.66,.25,.025);
 const lens=cylinder(g,.32,.34,.16,gold,-.12,.66,.31);lens.rotation.x=Math.PI/2;const front=cylinder(g,.27,.29,.18,black,-.12,.66,.4);front.rotation.x=Math.PI/2;const glass=cylinder(g,.2,.2,.012,mat('#65909c',{metalness:.55,roughness:.15}),-.12,.66,.498);glass.rotation.x=Math.PI/2;ball(g,.055,cream,-.19,.74,.52);
 box(g,.22,.14,.07,black,.34,.96,.25,.03);box(g,.13,.07,.08,cream,.34,.96,.294,.02);cylinder(g,.08,.08,.05,pink,.39,1.095,0);cylinder(g,.095,.095,.07,gold,-.36,1.095,0);
 const loop=ring(g,.08,.024,gold,.65,.8,0);loop.rotation.y=Math.PI/2;g.rotation.y=-.22;return g;}

return {camera, beads:flower, cocktail};
};
