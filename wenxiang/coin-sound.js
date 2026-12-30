const CoinSound = (() => {
  const buffers = new WeakMap();
  const active = new Set();

  function createImpactBuffer(ctx, coinIndex) {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.36), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const pitch = 1 + coinIndex * 0.065;
    let seed = 317 + coinIndex * 101;
    let lowNoise = 0;
    for (let i = 0; i < data.length; i++) {
      const time = i / ctx.sampleRate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      lowNoise += (noise - lowNoise) * 0.16;
      // Inharmonic bronze resonance over a short, dry stone contact.
      const metal = Math.sin(2 * Math.PI * 1870 * pitch * time) * Math.exp(-time * 25) * 0.13
        + Math.sin(2 * Math.PI * 3127 * pitch * time) * Math.exp(-time * 37) * 0.085
        + Math.sin(2 * Math.PI * 4861 * pitch * time) * Math.exp(-time * 52) * 0.045;
      const contact = (noise - lowNoise) * Math.exp(-time * 260) * 0.23;
      const stone = (lowNoise * 0.28 + Math.sin(2 * Math.PI * 640 * time) * 0.07) * Math.exp(-time * 110);
      const attack = Math.min(1, time / 0.0008);
      data[i] = (metal + contact + stone) * attack * Math.min(1, (0.36 - time) / 0.015);
    }
    return buffer;
  }

  function play(ctx, coinIndex, strength = 1, position = null, output = null) {
    if (!ctx || ctx.state !== "running") return;
    if (!buffers.has(ctx)) buffers.set(ctx, [0, 1, 2].map(index => createImpactBuffer(ctx, index)));
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    source.buffer = buffers.get(ctx)[coinIndex];
    gain.gain.value = Math.max(0, Math.min(1, strength)) * 0.72;
    source.connect(gain);
    if (pan) {
      pan.pan.value = position == null ? [-0.5, 0, 0.5][coinIndex] : Math.max(-0.85, Math.min(0.85, position / 5));
      gain.connect(pan);
      pan.connect(output || ctx.destination);
    } else gain.connect(output || ctx.destination);
    active.add(source);
    source.onended = () => {
      active.delete(source);
      source.disconnect();
      gain.disconnect();
      if (pan) pan.disconnect();
    };
    source.start();
  }

  function stopAll() {
    for (const source of active) {
      try { source.stop(); } catch (_) { /* A source may already have ended. */ }
    }
    active.clear();
  }

  return { play, stopAll, createImpactBuffer };
})();
