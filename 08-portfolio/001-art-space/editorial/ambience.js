/*
  ART SPACE · Sonido de sala (síntesis procedural con Web Audio API)

  Cada obra tiene un ambiente propio, generado en tiempo real a partir de
  ruido y osciladores: no hay archivos de audio ni derechos de terceros.

  Piezas básicas:
    - Ruido blanco en bucle → filtrado da mar, lluvia, viento o "tono de sala".
    - LFO (oscilador muy lento) → hace "respirar" el volumen (olas, viento).
    - Eventos programados → gotas, pájaros, grillos, el tictac de un reloj.

  Uso desde app.js:
    Ambience.setEnabled(true | false)   // solo tras un clic del usuario
    Ambience.play("sea" | null)          // fundido cruzado al nuevo ambiente
*/
window.Ambience = (function () {
  "use strict";

  const FADE = 2.5;        // segundos de fundido entre ambientes
  const MASTER = 0.35;     // volumen general: muy suave

  let ctx = null;
  let master = null;
  let noise = null;        // búfer de ruido blanco compartido
  let reverb = null;       // eco de la sala (ConvolverNode)
  let lastStep = 0;
  let foot = 1;            // pie izquierdo (−1) o derecho (1)
  let enabled = false;
  let currentName = null;
  let currentScene = null;

  /* ---------- Bloques básicos ---------- */

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    // Un filtro final quita los agudos más ásperos: todo suena "de lejos"
    const soften = ctx.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 7000;
    master.connect(soften).connect(ctx.destination);

    const length = ctx.sampleRate * 4;
    noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

    // Eco de la sala: una reverberación "inventada". Su respuesta es ruido
    // que se apaga en ~2,4 s, distinto en cada oído; suena a sala grande.
    reverb = ctx.createConvolver();
    reverb.buffer = impulse(2.4, 3);
    const wet = gain(0.5);
    reverb.connect(wet).connect(master);
  }

  function impulse(seconds, decay) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const d = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
    return buffer;
  }

  function noiseSource() {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.loopStart = Math.random() * 3; // que dos capas no suenen idénticas
    return src;
  }

  function filter(type, frequency, q) {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = frequency;
    if (q) f.Q.value = q;
    return f;
  }

  function gain(value) {
    const g = ctx.createGain();
    g.gain.value = value;
    return g;
  }

  // LFO: un oscilador lento que suma y resta a un parámetro (p. ej. volumen)
  function lfo(param, rate, depth, scene) {
    const osc = ctx.createOscillator();
    osc.frequency.value = rate;
    const amount = gain(depth);
    osc.connect(amount).connect(param);
    osc.start();
    scene.sources.push(osc);
  }

  // Capa de ruido filtrado → salida de la escena
  function noiseLayer(scene, type, frequency, level, q) {
    const src = noiseSource();
    const g = gain(level);
    src.connect(filter(type, frequency, q)).connect(g).connect(scene.out);
    src.start();
    scene.sources.push(src);
    return g;
  }

  // Repite una función a intervalos aleatorios entre min y max segundos
  function every(scene, min, max, fn) {
    let timer;
    const tick = () => {
      fn();
      timer = setTimeout(tick, (min + Math.random() * (max - min)) * 1000);
    };
    timer = setTimeout(tick, Math.random() * max * 1000);
    scene.timers.push(() => clearTimeout(timer));
  }

  // Un tono corto con envolvente (pájaro, gota, campanilla)
  function blip(scene, from, to, duration, level, pan) {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + duration);
    const env = gain(0);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(level, t + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    const panner = ctx.createStereoPanner();
    panner.pan.value = pan || 0;
    osc.connect(env).connect(panner).connect(scene.out);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  // Un golpe breve de ruido (gota de lluvia, tictac)
  function tick(scene, frequency, duration, level, pan) {
    const t = ctx.currentTime;
    const src = noiseSource();
    const env = gain(0);
    env.gain.setValueAtTime(level, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    const panner = ctx.createStereoPanner();
    panner.pan.value = pan || 0;
    src.connect(filter("bandpass", frequency, 4)).connect(env).connect(panner).connect(scene.out);
    src.start(t);
    src.stop(t + duration + 0.05);
  }

  const rand = (min, max) => min + Math.random() * (max - min);

  /* ---------- Recetas: un ambiente por obra ---------- */

  const RECIPES = {
    // Hokusai: mar de fondo que respira lento
    sea(s) {
      const body = noiseLayer(s, "lowpass", 380, 0.5);
      lfo(body.gain, 0.07, 0.35, s);
      noiseLayer(s, "lowpass", 110, 0.4);
    },
    // Monet, Sainte-Adresse: olas pequeñas sobre la arena
    surf(s) {
      const waves = noiseLayer(s, "bandpass", 900, 0.32, 0.6);
      lfo(waves.gain, 0.13, 0.26, s);
      noiseLayer(s, "highpass", 4000, 0.04);
    },
    // Caillebotte: lluvia fina en la calle, con gotas cercanas
    rain(s) {
      noiseLayer(s, "highpass", 1400, 0.16);
      noiseLayer(s, "lowpass", 500, 0.08);
      every(s, 0.05, 0.35, () => tick(s, rand(2500, 5000), 0.03, rand(0.05, 0.12), rand(-0.8, 0.8)));
    },
    // Seurat: brisa de domingo y pájaros a lo lejos
    park(s) {
      const wind = noiseLayer(s, "lowpass", 500, 0.14);
      lfo(wind.gain, 0.05, 0.08, s);
      every(s, 2.5, 7, () => {
        const pan = rand(-0.9, 0.9);
        const base = rand(2600, 3400);
        const notes = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < notes; i++) {
          setTimeout(() => blip(s, base, base * 1.35, 0.11, 0.035, pan), i * 140);
        }
      });
    },
    // Van Gogh, autorretrato: dos tonos casi iguales que "vibran", como sus complementarios
    vibrato(s) {
      [196, 198.4].forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = f;
        osc.connect(filter("lowpass", 600)).connect(gain(0.05)).connect(s.out);
        osc.start();
        s.sources.push(osc);
      });
      noiseLayer(s, "lowpass", 250, 0.06);
    },
    // El dormitorio: silencio de habitación y un reloj lejano
    room(s) {
      noiseLayer(s, "lowpass", 220, 0.12);
      let on = false;
      const id = setInterval(() => {
        on = !on;
        tick(s, on ? 2200 : 1800, 0.02, 0.05, 0.35);
      }, 1000);
      s.timers.push(() => clearInterval(id));
    },
    // Almiares: viento en el campo y grillos al caer la tarde
    field(s) {
      const wind = noiseLayer(s, "bandpass", 420, 0.2, 0.5);
      lfo(wind.gain, 0.04, 0.12, s);
      every(s, 0.6, 1.4, () => {
        const pan = rand(-0.7, 0.7);
        for (let i = 0; i < 3; i++) {
          setTimeout(() => blip(s, 4300, 4200, 0.035, 0.018, pan), i * 55);
        }
      });
    },
    // Nenúfares: agua quieta y alguna gota
    pond(s) {
      noiseLayer(s, "lowpass", 700, 0.07);
      every(s, 1.5, 4.5, () => {
        const f = rand(700, 1100);
        blip(s, f, f * 1.6, 0.18, 0.05, rand(-0.6, 0.6));
      });
    },
  };

  /* ---------- Escenas y fundidos ---------- */

  function createScene(name) {
    const scene = { out: gain(0), sources: [], timers: [] };
    scene.out.connect(master);
    scene.out.connect(gain(0.15)).connect(reverb); // un poco de eco: da tamaño a la sala
    RECIPES[name](scene);
    return scene;
  }

  function fade(param, to, seconds) {
    const t = ctx.currentTime;
    param.cancelScheduledValues(t);
    param.setValueAtTime(param.value, t);
    param.linearRampToValueAtTime(to, t + seconds);
  }

  function retire(scene) {
    if (!scene) return;
    fade(scene.out.gain, 0, FADE);
    setTimeout(() => {
      scene.timers.forEach((stop) => stop());
      scene.sources.forEach((src) => {
        try { src.stop(); } catch (e) { /* ya parada */ }
      });
      scene.out.disconnect();
    }, FADE * 1000 + 100);
  }

  function apply() {
    if (!ctx || !enabled) return;
    retire(currentScene);
    currentScene = null;
    if (currentName && RECIPES[currentName]) {
      currentScene = createScene(currentName);
      fade(currentScene.out.gain, 1, FADE);
    }
  }

  function play(name) {
    if (name === currentName) return;
    currentName = name;
    apply();
  }

  function setEnabled(on) {
    enabled = on;
    if (on) {
      if (!ctx) init();
      ctx.resume();
      fade(master.gain, MASTER, 1.5);
      if (!currentScene) apply();
    } else if (ctx) {
      fade(master.gain, 0, 0.8);
      retire(currentScene);
      currentScene = null;
    }
  }

  /*
    Un paso sobre parquet: un golpe grave (talón), un roce agudo muy corto
    (madera) y su eco en la sala. Alterna pie izquierdo y derecho y nunca
    suena más de un paso cada 0,32 s, aunque el scroll sea muy rápido.
  */
  function step() {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    if (now - lastStep < 0.32) return;
    lastStep = now;
    foot = -foot;
    const pan = ctx.createStereoPanner();
    pan.pan.value = foot * 0.18;
    const send = gain(0.6);
    pan.connect(master);
    pan.connect(send).connect(reverb);

    const layer = (type, frequency, q, level, decay) => {
      const src = noiseSource();
      const env = gain(0);
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(level, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      src.connect(filter(type, frequency, q)).connect(env).connect(pan);
      src.start(now);
      src.stop(now + decay + 0.05);
    };
    const variation = 0.85 + Math.random() * 0.3;
    layer("lowpass", 160 * variation, 1, 0.55, 0.12);   // talón
    layer("bandpass", 1900 * variation, 3, 0.07, 0.03); // madera
    setTimeout(() => { pan.disconnect(); send.disconnect(); }, 2600);
  }

  // Si la pestaña queda oculta, el sonido se pausa
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !enabled) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });

  return {
    play,
    step,
    setEnabled,
    isEnabled: () => enabled,
    supported: !!(window.AudioContext || window.webkitAudioContext),
  };
})();
