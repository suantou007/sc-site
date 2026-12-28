const CoinAtmosphere = (() => {
  function create(Three, renderer, scene, floor) {
    const studio = new Three.Scene();
    studio.background = new Three.Color(0x545d58);
    const wall = new Three.Mesh(new Three.BoxGeometry(14, 10, 14), new Three.MeshBasicMaterial({ color: 0x869088, side: Three.BackSide }));
    studio.add(wall);
    const windowLight = new Three.Mesh(new Three.PlaneGeometry(5, 6), new Three.MeshBasicMaterial({ color: new Three.Color().setRGB(4.5, 4.3, 3.9) }));
    windowLight.position.set(-5, 3, 2);
    windowLight.lookAt(0, 0, 0);
    studio.add(windowLight);
    const fill = new Three.Mesh(new Three.PlaneGeometry(3, 4), new Three.MeshBasicMaterial({ color: new Three.Color().setRGB(1.2, 1.4, 1.5) }));
    fill.position.set(5, 1, -3);
    fill.lookAt(0, 0, 0);
    studio.add(fill);
    const pmrem = new Three.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(studio, 0.12);
    scene.environment = environment.texture;
    pmrem.dispose();
    [wall, windowLight, fill].forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose(); });

    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
    gradient.addColorStop(0, "rgba(0,0,0,0.7)");
    gradient.addColorStop(0.45, "rgba(0,0,0,0.4)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const shadowMap = new Three.CanvasTexture(canvas);
    const shadows = [0, 1, 2].map(() => {
      const shadow = new Three.Mesh(new Three.PlaneGeometry(2.6, 2.6), new Three.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, opacity: 0.35 }));
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = floor + 0.002;
      shadow.renderOrder = 1;
      scene.add(shadow);
      return shadow;
    });

    const count = 72;
    const locations = new Float32Array(count * 3);
    const opacity = new Float32Array(count);
    const sizes = new Float32Array(count);
    const geometry = new Three.BufferGeometry();
    geometry.setAttribute("position", new Three.BufferAttribute(locations, 3));
    geometry.setAttribute("alpha", new Three.BufferAttribute(opacity, 1));
    geometry.setAttribute("size", new Three.BufferAttribute(sizes, 1));
    const material = new Three.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { pixelRatio: { value: Math.min(devicePixelRatio || 1, 2) } },
      vertexShader: "attribute float alpha; attribute float size; varying float a; uniform float pixelRatio; void main(){a=alpha;vec4 p=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*p;gl_PointSize=size*pixelRatio*(180.0/-p.z);}",
      fragmentShader: "varying float a; void main(){float d=length(gl_PointCoord-0.5);gl_FragColor=vec4(0.74,0.77,0.7,a*(1.0-smoothstep(0.1,0.5,d)));}"
    });
    const dust = new Three.Points(geometry, material);
    dust.frustumCulled = false;
    scene.add(dust);
    const particles = Array.from({ length: count }, () => ({ life: 0 }));
    let cursor = 0;

    function impact(hit) {
      if (!hit.ground || hit.speed < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (let n = 0; n < Math.min(10, Math.ceil(hit.speed)); n++) {
        const index = cursor++ % count;
        const angle = Math.random() * Math.PI * 2;
        particles[index] = { life: 0.35 + Math.random() * 0.18, total: 0.53,
          x: hit.point.x, y: floor + 0.015, z: hit.point.z,
          vx: Math.cos(angle) * (0.15 + Math.random() * 0.18), vy: 0.18 + Math.random() * 0.16,
          vz: Math.sin(angle) * (0.15 + Math.random() * 0.18) };
        sizes[index] = 0.05 + Math.random() * 0.035;
      }
    }

    function update(delta, coins) {
      coins.forEach((coin, index) => {
        const height = Math.max(0, coin.position.y - floor - 0.1);
        shadows[index].position.x = coin.position.x;
        shadows[index].position.z = coin.position.z;
        shadows[index].scale.setScalar(1 + height * 0.4);
        shadows[index].material.opacity = 0.42 * Math.exp(-height * 2.2);
      });
      let active = false;
      particles.forEach((p, index) => {
        p.life = Math.max(0, p.life - delta);
        opacity[index] = 0;
        if (!p.life) return;
        active = true;
        p.vy -= delta * 0.9;
        p.x += p.vx * delta; p.y = Math.max(floor + 0.004, p.y + p.vy * delta); p.z += p.vz * delta;
        locations.set([p.x, p.y, p.z], index * 3);
        opacity[index] = 0.24 * p.life / p.total;
      });
      dust.visible = active;
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.alpha.needsUpdate = true;
      geometry.attributes.size.needsUpdate = true;
    }

    function reset() {
      particles.forEach(p => { p.life = 0; });
      dust.visible = false;
    }
    return { impact, update, reset, dispose: () => environment.dispose() };
  }
  return { create };
})();
