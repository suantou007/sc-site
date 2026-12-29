import * as T from 'three'

const TAU = Math.PI * 2

// Coordinates in metres. The open mouth is at y=0. The four paper gores
// start at the circular bamboo hoop, inflate, then fold over a single crown.
export function paperLantern() {
  const positions = [], folds = [], faces = [], seams = []
  const count = () => positions.length / 3
  const vertex = (v, part, u) => {
    positions.push(v.x, v.y, v.z)
    folds.push(part, u, v.y)
  }
  function strip(row, n) {
    for (let i = row; i < row + n; ++i) {
      const j = i + n + 1
      faces.push(i, i + 1, j, j, i + 1, j + 1)
    }
  }

  // Exponent varies along the profile so the crown has softly squared
  // corners but the wire opening remains round.
  const profile = [
    [0,.244,2], [.036,.249,2.08], [.095,.271,2.26], [.19,.298,2.62],
    [.335,.332,3.05], [.51,.373,3.42], [.68,.404,3.69], [.82,.422,3.88],
    [.91,.424,3.91], [.965,.418,3.84], [1.011,.400,3.66],
    [1.05,.362,3.49], [1.078,.299,3.27], [1.096,.21,2.96], [1.104,.11,2.6]
  ]
  function paperPoint([y, r, exponent], a) {
    const x = Math.sin(a), z = Math.cos(a)
    const k = Math.pow(Math.abs(x)**exponent + Math.abs(z)**exponent, -1/exponent)
    const crease = .006 * Math.sin(12*a + 1.2*y) + .004 * Math.sin(7*a - 3*y)
    const slack = Math.sin(y * Math.PI / 1.107)
    const radius = r * k * (1 + slack * crease)
    return new T.Vector3(x*radius + .01*y*y, y + slack*.005*Math.cos(5*a + 2*y), z*radius)
  }
  // Lathe profiles can end in a pole. Only one vertex there to avoid
  // zero-area tip triangles and invalid normals.
  function shell(rows, n, part, shape = ([y,r,x=0],a) => new T.Vector3(r*Math.sin(a)+x,y,r*Math.cos(a))) {
    for (const row of rows) {
      const start = count()
      if (!row[1]) {
        vertex(shape(row, 0), part, 0)
        for (let i = start - n - 1; i < start - 1; ++i) faces.push(i, i + 1, start)
        return
      }
      for (let i = 0; i <= n; i++) vertex(shape(row, TAU*(i/n - .125)), part, 4*i/n)
      seams.push([start, start+n])
      if (row !== rows[0]) strip(start-n-1, n)
    }
  }
  // The procession can fill several depths. Keep the full paper profile,
  // spending fewer vertices on the narrow ribs, foot ring and inner wick.
  shell([...profile, [1.107,0,2]], 24, 0, paperPoint)

  // The slender splints curve with the inflated paper. Each strand is a
  // tube, so the undercarriage also has a silhouette when viewed edge-on.
  function strand(points, radius, part, axis, sides = 5) {
    for (let i = 0; i < points.length; ++i) {
      const tangent = points[Math.min(points.length-1,i+1)].clone()
        .sub(points[Math.max(i-1,0)]).normalize()
      const u = tangent.clone().cross(axis).normalize()
      const v = tangent.clone().cross(u)
      const start = count()
      for (let k = 0; k <= sides; k++) {
        const a = TAU*k/sides
        vertex(points[i].clone().addScaledVector(u, radius*Math.cos(a))
          .addScaledVector(v, radius*Math.sin(a)), part, k/sides)
      }
      seams.push([start,start+sides])
      if (i) strip(start-sides-1, sides)
    }
  }
  for (let j = 0; j < 4; ++j) {
    const a = TAU*(j/4 - .125)
    strand([0,2,4,6,8,10,12].map(i => paperPoint(profile[i],a)), .0042, 1,
      new T.Vector3(Math.cos(a),0,-Math.sin(a)),4)
  }
  shell([[-.013,.235],[-.012,.251],[.021,.252],[.021,.233],[-.013,.235]],24,2)
  for (let j = 0; j < 2; j++) {
    const a = TAU*(j/4 - .125)
    const wire = [-.246,-.066,.066,.246].map(x =>
      new T.Vector3(Math.sin(a)*x, .088*x*x-.008+.004*j, Math.cos(a)*x))
    strand(wire, .0038, 3, new T.Vector3(0,1,0), 4)
  }
  shell([[-.025,.036],[-.023,.057],[-.016,.069],[.005,.073],[.013,.076],
    [.019,.072],[.018,.047],[.012,0]],8,3)
  shell([[-.025,.036],[-.029,0]],8,2)
  shell([[.011,.028],[.036,.035],[.051,.023],[.054,0]],8,4)
  shell([[.043,.018],[.072,.044],[.098,.05,.004],[.138,.035,.011],
    [.175,.019,.01],[.208,.01,0],[.237,0,-.013]],8,5)

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('fold', new T.Float32BufferAttribute(folds,3))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const n = geo.getAttribute('normal')
  for (const [a,b] of seams) {
    const normal = new T.Vector3().fromBufferAttribute(n,a)
      .add(new T.Vector3().fromBufferAttribute(n,b)).normalize()
    for (const k of [a,b]) n.setXYZ(k,normal.x,normal.y,normal.z)
  }
  return geo
}

// Display-space colours match the rest of the emissive effects. Instance
// colour channels encode paper warmth, flame flicker and flight opacity.
export function paperMaterial() {
  const material = new T.ShaderMaterial({
    side:T.DoubleSide, transparent:true, depthWrite:true, toneMapped:false,
    vertexShader:`
      attribute vec3 fold;
      varying vec3 surface, illumination, detail;
      void main(){
        vec3 p = position;
        if(fold.x>4.5){
          float tip = max(0.,p.y-.046);
          p.x += tip*tip*(instanceColor.y-1.)*12.;
          p.y += tip*(instanceColor.y-1.)*1.6;
        }
        mat4 lamp = modelViewMatrix*instanceMatrix;
        vec4 view = lamp*vec4(p,1.);
        vec3 n = normalize(normalMatrix*mat3(instanceMatrix)*normal);
        surface = fold;
        illumination = instanceColor;
        // Fade the whole group together as the free camera walks through it.
        illumination.z *= smoothstep(1.5,4.2,-lamp[3].z);
        detail = vec3(dot(n,normalize(-view.xyz)),n.x,n.y);
        gl_Position = projectionMatrix*view;
      }`,
    fragmentShader:`
      varying vec3 surface, illumination, detail;
      float ink(float d, float w, float aa){
        return 1.-smoothstep(w-aa,w+aa,abs(d));
      }
      // A fine five-petal gold stamp on each panel. Suppress the fine
      // decoration at distance instead of letting it alias as the lamp rises.
      float blossom(vec2 p, float aa){
        float r = length(p);
        float theta = atan(p.y,p.x+.00001);
        float petal = cos(5.*theta-1.57);
        float edge = .087+.022*petal-.006*cos(10.*theta-3.14);
        float bloom = ink(r-edge,.003,aa) + .45*ink(r-edge*.87,.0019,aa);
        float core = ink(r-.019,.0025,aa)+1.-smoothstep(.003,.009+aa,r);
        float filament = ink(r-.045,.004,aa)*smoothstep(.84,.99,petal);
        return max(core,max(bloom,filament));
      }
      float grain(vec2 p){
        vec3 q = fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q += dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z)-.5;
      }
      void main(){
        if(illumination.z<.008) discard;
        float part = surface.x, h = surface.z;
        float warmth = illumination.x, pulse = illumination.y;
        float face = abs(detail.x);
        float aa = max(.0008,.55*fwidth(h));
        vec3 lit;
        if(part<.5){
          float u = fract(surface.y);
          float edge = min(u,1.-u);
          float nearDetail = 1.-smoothstep(.01,.04,aa);
          float fold = .5+.5*cos(6.28318*(3.*u+.055*sin(6.*h+surface.y)));
          float soft = .75+.25*face+.06*detail.y-.035*detail.z;
          float heat = exp(-2.63*abs(h-.087))*(.68+.32*face)*pulse;
          vec3 top = mix(vec3(.99,.242,.043),vec3(1.,.419,.064),warmth);
          vec3 orange = mix(top,vec3(1.,.51+.13*warmth,.093),1.-smoothstep(.09,.94,h));
          lit = mix(orange,vec3(1.11,.936,.454),heat);
          lit *= soft*(1.-.075*smoothstep(.945,1.105,h));
          if(!gl_FrontFacing) lit = mix(lit,vec3(1.,.70,.212),.35);
          if(nearDetail>0.){
            float rib = 1.-smoothstep(.002,.018+aa,edge);
            float joint = ink(h-.046,.004,aa)+ink(h-.953,.003,aa);
            float wrinkle = .013*sin(63.*u+4.*sin(3.*h)) + .009*sin(45.*h+1.2*sin(24.*u));
            float fibre = grain(floor(vec2(surface.y*340.,h*460.)))*.066;
            float textureMask = 1.-smoothstep(.002,.014,aa);
            float shade = .023*(fold-.5)+wrinkle+textureMask*fibre-.122*rib-.082*joint;
            lit *= 1.+shade*nearDetail;
            float border = ink(h-.067,.003,aa)+ink(h-.923,.0025,aa);
            vec2 p = vec2((u-.5)*.62,h-.56);
            float gold = border;
            if(abs(p.x)<.145 && abs(p.y)<.145) gold += blossom(p,aa);
            lit = mix(lit,vec3(1.,.855,.44),.46*nearDetail*min(1.,gold));
          }
        }else if(part<1.5){
          lit = mix(vec3(.89,.35,.054),vec3(.71,.201,.028),h)
            + vec3(.16,.142,.048)*face;
        }else if(part<2.5){
          lit = mix(vec3(.45,.152,.03),vec3(.92,.487,.123),face);
          lit += vec3(.195,.153,.048)*ink(h-.013,.002,aa);
        }else if(part<3.5){
          lit = vec3(.31,.099,.023)+vec3(.57,.31,.085)*face*face;
        }else if(part<4.5){
          lit = mix(vec3(.46,.07,.018),vec3(1.,.55,.056),smoothstep(.019,.047,h));
        }else{
          lit = mix(vec3(1.,1.,.92),vec3(1.,.405,.035),smoothstep(.086,.23,h));
        }
        gl_FragColor = vec4(lit*(.64+.36*pulse),illumination.z);
      }`
  })
  material.forceSinglePass = true
  return material
}

// A soft, depth-tested aureole and a separate warm pool at the open
// mouth share the same instanced plane. No per-lamp lights or extra passes.
export function glowMaterial() {
  return new T.ShaderMaterial({
    transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false,
    vertexShader:`
      varying vec2 radius, mouth;
      varying vec3 tint;
      void main(){
        mat4 lamp = modelViewMatrix*instanceMatrix;
        float unit = length(instanceMatrix[0].xyz);
        vec4 centre = lamp*vec4(0.,.406,0.,1.);
        radius = position.xy*2.;
        mouth = radius + lamp[1].xy*.344/(1.72*unit);
        centre.xy += radius*1.72*unit;
        centre.z += .46*unit;
        tint = vec3(1.,.408+.165*instanceColor.x,.068)*instanceColor.y*instanceColor.z*smoothstep(1.5,4.2,-lamp[3].z);
        gl_Position = projectionMatrix*centre;
      }`,
    fragmentShader:`
      varying vec2 radius, mouth;
      varying vec3 tint;
      void main(){
        float r = dot(radius,radius);
        float m = dot(mouth,mouth);
        float aura = .123*exp(-5.6*r)+.066*exp(-16.*r);
        float flame = .13*exp(-39.*m)+.32*exp(-212.*m);
        gl_FragColor = vec4(tint,aura+flame);
      }`
  })
}
