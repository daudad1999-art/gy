/*
  HABITAT · demo "Casa Albar"

  1. Construye la maqueta en CSS 3D a partir de window.HOUSE (house.js).
  2. Calcula la posición aproximada del sol (estación + hora).
  3. Con el sol: ilumina caras, proyecta sombras y calcula el sol de cada estancia.
  4. Cámara: vistas, giro con arrastre, botones y teclado.

  Ejes del plano: x = este, y = sur (en metros). En CSS, el plano de la maqueta
  es el plano XY del div ".world" y la altura es +Z.
*/
(() => {
  "use strict";

  const H = window.HOUSE;
  const U = 20; // píxeles por metro dentro de la maqueta
  // ?shot = modo captura para el dossier (sin intro ni transiciones)
  if (new URLSearchParams(location.search).has("shot")) document.documentElement.classList.add("is-shot");
  const reduceMotion = document.documentElement.classList.contains("is-shot") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rad = (d) => (d * Math.PI) / 180;

  const view = $("#view");
  const world = $("#world");

  // Puente con la capa WebGL (scene3d.js, módulo que se carga después): avisos de cambio
  const listeners = [];
  const emit = (what) => listeners.forEach((fn) => fn(what));
  let webgl = false;

  /* ------------------------------------------------------------------ */
  /* 1. Estado                                                          */
  /* ------------------------------------------------------------------ */
  const LOC = H.location;
  const YEAR = new Date().getFullYear();
  const state = {
    view: "maqueta", // maqueta | exterior | planta
    floor: 0,
    rot: -28,
    tilt: 58,
    date: `${YEAR}-03-21`, // AAAA-MM-DD en la zona horaria del proyecto
    hour: 11,
    selected: null,
    note: null, // nota "Por qué así" activa
  };

  /* ------------------------------------------------------------------ */
  /* 2. Sol: cálculo astronómico (sun.js, algoritmo NOAA)               */
  /* ------------------------------------------------------------------ */
  // Caché del día elegido (salida, puesta, mediodía): se recalcula al cambiar la fecha
  let today = null;
  const dayInfo = () => (today && today.date === state.date ? today : (today = { date: state.date, ...Sun.day(LOC, state.date) }));

  // az = acimut RELATIVO AL PLANO (para iluminar la maqueta); azTrue = acimut geográfico (para los textos)
  function sunAt(dateStr, t) {
    const p = Sun.at(LOC, dateStr, t);
    return { az: p.azimuth - (H.northOffset || 0), azTrue: p.azimuth, el: p.elevation, night: p.elevation < -0.833 };
  }

  // Vector horizontal unitario HACIA el sol, en ejes del plano (x este, y sur)
  const sunDirH = (az) => ({ x: Math.sin(rad(az)), y: -Math.cos(rad(az)) });

  // Nombre de una orientación a partir de una normal del plano (corrigiendo el norte del dibujo)
  const normalName = (n) => compassName(mod360((Math.atan2(n.x, -n.y) * 180) / Math.PI + (H.northOffset || 0)));
  const mod360 = (a) => ((a % 360) + 360) % 360;

  // ¿Entra sol directo en la estancia? Geometría de cada hueco (ver D-022):
  // 1. Ángulo horizontal γ entre el sol y la normal del hueco: si cos γ ≤ 0,26 (γ > 75°),
  //    la jamba y el grosor del muro lo tapan.
  // 2. Ángulo de sombra vertical (VSA): tan VSA = tan(altura) / cos γ.
  //    Un alero de vuelo D a altura z sombrea el hueco hasta  z − D · tan VSA.
  //    La parte iluminada es la que queda entre el antepecho y esa línea (o el dintel).
  // 3. Una pérgola deja pasar la fracción "transmit" del sol en la parte sombreada.
  // Devuelve { k: intensidad 0–1 (0 = sin sol), shaded: true si sin protecciones entraría sol }
  function roomSunInfo(room, sun) {
    if (sun.night || sun.el < 2) return { k: 0, shaded: false };
    if (room.outdoor) return { k: clamp(sun.el / 20, 0.4, 1), shaded: false };
    const d = sunDirH(sun.az);
    const tanEl = Math.tan(rad(sun.el));
    let best = 0, bestFree = 0;
    for (const w of room.win || []) {
      const cosG = w.n.x * d.x + w.n.y * d.y;
      if (cosG <= 0.26) continue;
      const tanVSA = tanEl / cosG;
      let frac = 1;
      for (const o of w.overhangs) {
        const line = o.z - o.depth * tanVSA;                       // altura de la línea de sombra
        const lit = clamp((Math.min(w.head, line) - w.sill) / (w.head - w.sill), 0, 1);
        frac = Math.min(frac, lit + (1 - lit) * (o.transmit || 0));
      }
      best = Math.max(best, frac * cosG);
      bestFree = Math.max(bestFree, cosG);
    }
    const k = best > 0.3 ? clamp(best, 0.35, 1) : 0;
    return { k, shaded: k === 0 && bestFree > 0.3 };
  }
  const roomSun = (room, sun) => roomSunInfo(room, sun).k;

  /* ------------------------------------------------------------------ */
  /* 3. Construcción de la maqueta                                      */
  /* ------------------------------------------------------------------ */
  const faces = []; // { el, type: "h" | "wall", n?, int? }

  function face(parent, cls, w, h, transform) {
    const el = document.createElement("div");
    el.className = "f " + cls;
    el.style.width = w + "px";
    el.style.height = h + "px";
    el.style.transform = transform;
    parent.appendChild(el);
    return el;
  }
  const flat = (parent, cls, r, z, extra = "") => {
    const el = face(parent, cls, r.w * U, r.d * U, `translate3d(${r.x * U}px, ${r.y * U}px, ${z}px) ${extra}`);
    faces.push({ el, type: "h" });
    return el;
  };

  // Centro de la vista: entre la casa y la piscina
  const CX = 9, CY = 9.5;
  world.style.setProperty("--cx", -CX * U + "px");
  world.style.setProperty("--cy", -CY * U + "px");

  // Plano vertical que sube desde (x, y, z) a lo largo del ángulo "ang" (grados)
  const vplane = (parent, cls, x, y, z, ang, w, h, extra = "") =>
    face(parent, cls, w, h, `translate3d(${x * U}px, ${y * U}px, ${z}px) rotateZ(${ang}deg) rotateX(90deg) ${extra}`);
  const dirN = (a) => ({ x: Math.sin(rad(a)), y: -Math.cos(rad(a)) }); // normal de un plano girado "a" grados

  // Suelo, accesos, terraza y piscina
  const site = document.createElement("div");
  site.className = "grp";
  world.appendChild(site);

  // Zócalo: el terreno es una pieza de maqueta con canto, sombra de apoyo y sus cuatro caras
  const P = H.plot, T = H.plinth ?? 1.2;
  // (con face y no flat: no depende de la luz, así su sombra difuminada no se repinta)
  face(site, "f--base-shadow", P.w * U, P.d * U, `translate3d(${P.x * U}px, ${P.y * U}px, ${-T * U}px)`);
  const pc = { x: P.x + P.w / 2, y: P.y + P.d / 2 };
  [[P.x, P.y, P.x + P.w, P.y], [P.x + P.w, P.y, P.x + P.w, P.y + P.d],
   [P.x + P.w, P.y + P.d, P.x, P.y + P.d], [P.x, P.y + P.d, P.x, P.y]].forEach(([x1, y1, x2, y2]) => {
    const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    const mx = (x1 + x2) / 2 - pc.x, my = (y1 + y2) / 2 - pc.y, l = Math.hypot(mx, my);
    const el = vplane(site, "f--plinth", x1, y1, -T * U, ang, Math.hypot(x2 - x1, y2 - y1) * U, T * U);
    faces.push({ el, type: "wall", n: { x: mx / l, y: my / l } });
  });

  flat(site, "f--ground", H.plot, 0);
  flat(site, "f--path", H.site.path, 1);
  flat(site, "f--deck", H.site.deck, 1);
  flat(site, "f--water", H.site.pool, 1.5);
  // Oclusión de contacto alrededor de la casa (la planta baja apoya en el terreno)
  const fp = H.shadowCasters[0];
  face(site, "f--ao", fp.w * U, fp.d * U, `translate3d(${fp.x * U}px, ${fp.y * U}px, 1.2px)`);

  // Capa de sombras (un polígono por bloque, recortado con clip-path)
  const shadowEls = H.shadowCasters.map((c) => {
    const el = face(site, "f--shadow" + (c.soft ? " is-soft" : ""), H.plot.w * U, H.plot.d * U,
      `translate3d(${H.plot.x * U}px, ${H.plot.y * U}px, 2px)`);
    return { el, c };
  });
  // Sombras de árboles: elipse que se alarga en la dirección contraria al sol
  const treeShadowEls = H.site.trees.map(([x, y, h, kind = "olive"]) => {
    const el = face(site, "f--shadow f--tree-shadow", U, U, "");
    el.style.transformOrigin = "0 50%";
    return { el, x, y, h, w: kind === "cypress" ? 1.2 : 3.8 };
  });

  // Vegetación mediterránea estilizada
  //  · olivo: tronco corto y copa irregular de discos gris verdoso
  //  · ciprés: tres planos verticales cruzados con silueta de llama
  //  · arbusto: dos discos bajos
  const BLOBS = [[0, 0, -1.3, 2.0], [-0.9, 0.6, -0.7, 1.4], [0.9, -0.5, -0.5, 1.5], [0.3, 0.9, -0.1, 1.1], [-0.5, -0.8, 0, 1.0]];
  const RADII = ["48% 52% 45% 55% / 55% 45% 55% 45%", "60% 40% 55% 45% / 45% 55% 45% 55%", "45% 55% 60% 40% / 50% 60% 40% 50%"];
  for (const [x, y, h, kind = "olive"] of H.site.trees) {
    if (kind === "cypress") {
      for (const a of [0, 60, 120]) {
        const el = vplane(site, "f--cypress", x, y, 0, a, 1.3 * U, h * U, "translateX(-50%)");
        faces.push({ el, type: "wall", n: dirN(a), int: true });
      }
      continue;
    }
    for (const a of [0, 90]) {
      const t = vplane(site, "f--trunk", x, y, 0, a, 0.35 * U, (h - 1.3) * U, "translateX(-50%)");
      faces.push({ el: t, type: "wall", n: dirN(a), int: true });
    }
    BLOBS.forEach(([dx, dy, dz, r], i) => {
      const el = flat(site, "f--olive", { x: x + dx - r, y: y + dy - r, w: 2 * r, d: 2 * r }, (h + dz) * U);
      el.style.borderRadius = RADII[i % RADII.length];
    });
  }
  for (const [x, y, r] of H.site.shrubs || []) {
    flat(site, "f--shrub", { x: x - r, y: y - r, w: 2 * r, d: 2 * r }, 0.35 * U);
    flat(site, "f--shrub is-top", { x: x - r * 0.65, y: y - r * 0.7, w: r * 1.3, d: r * 1.3 }, 0.7 * U);
  }

  // Plantas
  const floorGroups = H.floors.map((floor, fi) => {
    const g = document.createElement("div");
    g.className = "grp";
    g.dataset.floor = fi;
    world.appendChild(g);

    const z0 = floor.z * U;
    // Centro de la planta, para saber qué lado de cada fachada es "fuera"
    const xs = floor.rooms.flatMap((r) => [r.x, r.x + r.w]);
    const ys = floor.rooms.flatMap((r) => [r.y, r.y + r.d]);
    const c = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };

    for (const room of floor.rooms) {
      const el = flat(g, "f--room", room, z0 + (fi === 0 ? 4 : 1));
      el.dataset.room = room.id;
      el.dataset.kind = room.kind;
      el.innerHTML = `<span>${room.name}</span>`;
      room.el = el;
      room.floor = fi;
      room.m2 = room.w * room.d;
    }

    // Muros: cada tramo se dibuja en piezas con altura natural (--h) y base (--z0).
    // La vista "Maqueta" las recorta a 1,1 m con --wh (ver styles.css).
    // floor.wallPieces guarda base y altura de cada pieza opaca: applyCamera decide si se ve
    // su canto superior (el "poché" del corte, como en un plano de sección).
    floor.wallPieces = [];
    const wallPiece = (cls, x1, y1, ang, len, zb, h) => {
      const el = face(g, `f--wall ${cls}`, len * U, 0,
        `translate3d(${x1 * U}px, ${y1 * U}px, ${z0}px) rotateZ(${ang}deg) rotateX(90deg) translateY(${zb * U}px)`);
      el.style.height = "";
      el.style.setProperty("--z0", zb * U + "px");
      el.style.setProperty("--h", h * U + "px");
      if (cls !== "f--glass" && cls !== "f--rail") floor.wallPieces.push({ el, zb, top: zb + h });
      return el;
    };
    const outward = (x1, y1, x2, y2) => {
      const len = Math.hypot(x2 - x1, y2 - y1);
      let n = { x: (y2 - y1) / len, y: -(x2 - x1) / len };
      const mx = (x1 + x2) / 2 - c.x, my = (y1 + y2) / 2 - c.y;
      if (n.x * mx + n.y * my < 0) n = { x: -n.x, y: -n.y };
      return n;
    };
    const onLine = (a, b) => Math.abs(a - b) < 1e-6;
    floor.windowList = [];

    for (const [x1, y1, x2, y2, type, opt = {}] of floor.walls) {
      const len = Math.hypot(x2 - x1, y2 - y1);
      const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
      const n = outward(x1, y1, x2, y2);
      if (type === "rail") { wallPiece("f--rail", x1, y1, ang, len, 0, 1); continue; }
      if (type !== "glass") {
        const el = wallPiece(`f--${type}`, x1, y1, ang, len, 0, floor.height);
        faces.push({ el, type: "wall", n, int: type === "int" });
        continue;
      }
      // Hueco: antepecho opaco + vidrio + dintel opaco
      const sill = opt.sill ?? 0, head = opt.head ?? floor.windowHead ?? 2.5;
      if (sill > 0) faces.push({ el: wallPiece("f--ext", x1, y1, ang, len, 0, sill), type: "wall", n });
      wallPiece("f--glass", x1, y1, ang, len, sill, head - sill);
      faces.push({ el: wallPiece("f--ext", x1, y1, ang, len, head, floor.height - head), type: "wall", n });

      // ¿De qué estancia es este hueco? La que tiene ese tramo en su perímetro
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const room = floor.rooms.find((r) => !r.outdoor && (
        ((onLine(my, r.y) || onLine(my, r.y + r.d)) && mx >= r.x && mx <= r.x + r.w && onLine(y1, y2)) ||
        ((onLine(mx, r.x) || onLine(mx, r.x + r.w)) && my >= r.y && my <= r.y + r.d && onLine(x1, x2))));
      // Aleros sobre el mismo tramo de fachada
      const overhangs = (floor.overhangs || []).filter((o) => {
        const [a1, b1, a2, b2] = o.edge;
        if (onLine(y1, y2) && onLine(b1, b2) && onLine(b1, y1)) return mx >= Math.min(a1, a2) && mx <= Math.max(a1, a2);
        if (onLine(x1, x2) && onLine(a1, a2) && onLine(a1, x1)) return my >= Math.min(b1, b2) && my <= Math.max(b1, b2);
        return false;
      });
      const w = { n, len, sill, head, overhangs, room };
      floor.windowList.push(w);
      if (room) (room.win = room.win || []).push(w);
    }

    // Aleros, voladizos y pérgolas: losa horizontal que vuela hacia fuera del tramo
    floor.overhangEls = (floor.overhangs || []).map((o) => {
      const [a1, b1, a2, b2] = o.edge;
      const n = outward(a1, b1, a2, b2);
      const xs2 = [a1, a2, a1 + n.x * o.depth, a2 + n.x * o.depth];
      const ys2 = [b1, b2, b1 + n.y * o.depth, b2 + n.y * o.depth];
      const r = { x: Math.min(...xs2), y: Math.min(...ys2), w: Math.max(...xs2) - Math.min(...xs2), d: Math.max(...ys2) - Math.min(...ys2) };
      const els = [flat(g, o.transmit ? "f--pergola" : "f--roof f--slab", r, (floor.z + o.z) * U)];
      // Pérgola: postes de madera en el borde exterior, uno cada ~4,5 m
      if (o.transmit) {
        const len = Math.hypot(a2 - a1, b2 - b1), nPosts = Math.max(2, Math.round(len / 4.5) + 1);
        for (let i = 0; i < nPosts; i++) {
          const t = i / (nPosts - 1);
          const px = a1 + (a2 - a1) * t + n.x * (o.depth - 0.15), py = b1 + (b2 - b1) * t + n.y * (o.depth - 0.15);
          for (const a of [0, 90]) {
            const el = vplane(g, "f--post", px, py, z0, a, 0.18 * U, o.z * U, "translateX(-50%)");
            faces.push({ el, type: "wall", n: dirN(a), int: true });
            els.push(el);
          }
        }
      }
      return els;
    }).flat();

    if (floor.roof) {
      floor.roofEl = flat(g, "f--roof", floor.roof, (floor.z + floor.height) * U);
    }
    return { g, floor };
  });


  const allRooms = H.floors.flatMap((f) => f.rooms);
  const roomById = Object.fromEntries(allRooms.map((r) => [r.id, r]));

  // Despiece: cada planta se separa LIFT metros de la de abajo y la cubierta otros ROOF_LIFT.
  // Guías discontinuas en las esquinas de la planta alta muestran cómo encajan.
  const LIFT = 4.5, ROOF_LIFT = 3;
  const top = H.floors.at(-1);
  const guides = document.createElement("div");
  guides.className = "grp guides";
  world.appendChild(guides);
  if (top.roof) {
    const R = top.roof, z1 = 1.1, z2 = top.z + top.height + LIFT * (H.floors.length - 1) + ROOF_LIFT;
    for (const [x, y] of [[R.x, R.y], [R.x + R.w, R.y], [R.x + R.w, R.y + R.d], [R.x, R.y + R.d]]) {
      for (const a of [0, 90]) vplane(guides, "f--guide", x, y, z1 * U, a, 1, (z2 - z1) * U, "translateX(-50%)");
    }
  }

  // Rótulos de estancia: capa 2D sobre la escena. Cada rótulo se coloca proyectando el centro
  // de su estancia con la matriz real del mundo (DOMMatrix), así sigue a la cámara incluso
  // durante las transiciones y el texto se ve nítido (no se deforma en 3D).
  const tagLayer = document.createElement("div");
  tagLayer.className = "tags";
  tagLayer.setAttribute("aria-hidden", "true");
  view.appendChild(tagLayer);
  for (const r of allRooms) {
    const t = document.createElement("div");
    t.className = "tag";
    t.dataset.room = r.id;
    t.innerHTML = `<span class="tag__pin"></span><span class="tag__txt">${r.name}<span class="tag__m2"> · ${r.m2} m²</span></span>`;
    tagLayer.appendChild(t);
    r.tag = t;
  }

  const PERSP = 2600; // igual que .scene { perspective } en styles.css
  function placeTags() {
    const show = state.view === "maqueta" || state.view === "despiece";
    tagLayer.hidden = !show;
    if (!show) return;
    const W = view.clientWidth, Hh = view.clientHeight;
    // Compacto (solo puntos; nombre al pasar o seleccionar): pantallas estrechas y Despiece
    tagLayer.classList.toggle("is-compact", W < 560 || state.view === "despiece");
    const ox = 0.5 * W, oy = 0.35 * Hh; // perspective-origin: 50% 35%
    const wm = new DOMMatrix(getComputedStyle(world).transform);
    floorGroups.forEach(({ g, floor }, fi) => {
      const on = state.view === "despiece" || fi === state.floor;
      const gt = getComputedStyle(g).transform;
      const m = gt === "none" ? wm : wm.multiply(new DOMMatrix(gt));
      for (const r of floor.rooms) {
        r.tag.hidden = !on;
        if (!on) continue;
        const p = m.transformPoint(new DOMPoint((r.x + r.w / 2) * U, (r.y + r.d / 2) * U, floor.z * U + 4));
        const X = world.offsetLeft + p.x, Y = world.offsetTop + p.y, f = PERSP / (PERSP - p.z);
        r.tag.style.transform = `translate(${(ox + (X - ox) * f).toFixed(1)}px, ${(oy + (Y - oy) * f).toFixed(1)}px)`;
      }
    });
  }
  // Mientras dura una transición de cámara (0,7 s) se recolocan en cada fotograma
  let tagRaf = 0, tagUntil = 0;
  function followTags(ms = 800) {
    tagUntil = performance.now() + ms;
    if (tagRaf) return;
    const step = () => {
      placeTags();
      tagRaf = performance.now() < tagUntil ? requestAnimationFrame(step) : 0;
    };
    step();
  }

  /* ------------------------------------------------------------------ */
  /* 4. Luz: cielo, caras, sombras y estancias                          */
  /* ------------------------------------------------------------------ */
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => {
    const A = hex(a), B = hex(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
  };

  function convexHull(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [], upper = [];
    for (const q of p) { while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), q) <= 0) lower.pop(); lower.push(q); }
    for (const q of p.reverse()) { while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), q) <= 0) upper.pop(); upper.push(q); }
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  }

  function applySun() {
    const sun = sunAt(state.date, state.hour);
    const night = sun.night || sun.el < 0;
    const k = clamp(sun.el / 35, 0, 1);              // 0 = sol bajo, 1 = sol alto
    const dusk = clamp((sun.el + 6) / 8, 0, 1);      // 0 = noche cerrada, 1 = de día
    const root = document.documentElement.style;

    // Cielo y color de la luz
    const top = mix("#1c2233", mix("#a9b9c9", "#bcd3de", k), dusk);
    const bottom = mix("#3b3a4a", mix("#efc79f", "#f2ede3", k), dusk);
    view.style.setProperty("--sky-top", top);
    view.style.setProperty("--sky-bottom", bottom);
    root.setProperty("--sun-rgb", hex(mix("#ffa65c", "#ffe2ad", k)).join(" "));
    world.style.setProperty("--shade", night ? "#2b3042" : "#5f6878");
    world.style.setProperty("--shadow-a", (0.32 * clamp(sun.el / 6, 0, 1)).toFixed(3));
    view.classList.toggle("is-night", night);

    // Caras: horizontales según la altura; muros según su orientación
    const d = night ? { x: 0, y: 0 } : sunDirH(sun.az);
    const ce = Math.cos(rad(Math.max(sun.el, 0)));
    const se = Math.sin(rad(Math.max(sun.el, 0)));
    const ramp = clamp(sun.el / 8, 0, 1);
    // Con la capa WebGL activa (scene3d.js) la luz y las sombras CSS no se ven: no se calculan
    if (!webgl) {
    for (const f of faces) {
      let lit;
      if (night) lit = 0.5;
      else if (f.type === "h") lit = 0.72 + 0.28 * se;
      else {
        let dot = f.n.x * d.x + f.n.y * d.y;
        if (f.int) dot = Math.abs(dot);
        lit = 0.6 + 0.4 * Math.max(0, dot * ce) * ramp;
      }
      // Escalones de 0,02 (invisibles) y solo si cambia: así no se repintan todas las caras
      // en cada fotograma al reproducir el día (medido: de ~38 a ~60 fps, ver lessons.md)
      const q = (Math.round(lit * 50) / 50).toFixed(2);
      if (f.q !== q) { f.q = q; f.el.style.setProperty("--lit", q); }
    }

    // Sombras proyectadas: envolvente de la huella y la huella desplazada
    const len = night || sun.el < 1 ? 0 : 1 / Math.tan(rad(Math.max(sun.el, 4)));
    const off = { x: -d.x * len, y: -d.y * len }; // metros de sombra por metro de altura
    const px = (x, y) => `${((x - H.plot.x) * U).toFixed(1)}px ${((y - H.plot.y) * U).toFixed(1)}px`;
    for (const { el, c } of shadowEls) {
      if (!len) { el.style.clipPath = "polygon(0 0, 0 0, 0 0)"; continue; }
      const dx = off.x * c.h, dy = off.y * c.h;
      const corners = [[c.x, c.y], [c.x + c.w, c.y], [c.x + c.w, c.y + c.d], [c.x, c.y + c.d]];
      const pts = corners.concat(corners.map(([x, y]) => [x + dx, y + dy]));
      el.style.clipPath = `polygon(${convexHull(pts).map(([x, y]) => px(x, y)).join(", ")})`;
    }
    // Árboles: elipse desde el pie del árbol hasta la sombra de la copa
    const offLen = Math.hypot(off.x, off.y), offAng = (Math.atan2(off.y, off.x) * 180) / Math.PI;
    for (const t of treeShadowEls) {
      if (!len) { t.el.style.opacity = 0; continue; }
      const L = Math.max(t.w, offLen * t.h + t.w * 0.5);
      t.el.style.width = L * U + "px";
      t.el.style.height = t.w * U + "px";
      t.el.style.transform = `translate3d(${(t.x - (t.w / 4) * Math.cos(rad(offAng))) * U}px, ${(t.y - (t.w / 4) * Math.sin(rad(offAng))) * U - (t.w * U) / 2}px, 2px) rotateZ(${offAng}deg)`;
      t.el.style.opacity = 1;
    }
    } // fin de la luz CSS

    // Estancias con sol ahora
    const lit = [], shaded = [];
    for (const r of allRooms) {
      const info = roomSunInfo(r, sun), s = info.k;
      r.shadedNow = info.shaded;
      if (info.shaded) shaded.push(r.name);
      r.el.classList.toggle("is-sunlit", s > 0);
      r.tag.classList.toggle("is-sunlit", s > 0 && !r.outdoor);
      if (s > 0) {
        r.el.style.setProperty("--sun-k", (0.45 + 0.5 * s).toFixed(2));
        r.el.style.setProperty("--sun-at", `${50 + 48 * d.x}% ${50 + 48 * d.y}%`);
        if (!r.outdoor) lit.push(r.name);
      }
    }

    // Brújula
    const sunDot = $("#compass-sun");
    sunDot.setAttribute("cx", (36 * d.x).toFixed(1));
    sunDot.setAttribute("cy", (36 * d.y).toFixed(1));
    sunDot.style.opacity = night ? 0 : 1;

    // Textos
    const hh = fmt(state.hour);
    $("#hour-out").value = hh;
    $("#hour").setAttribute("aria-valuetext", hh);
    $("#hour-stage-out").value = hh;
    if (Number($("#hour").value) !== state.hour) $("#hour").value = state.hour;
    const hs = $("#hour-stage");
    if (Number(hs.value) !== state.hour) hs.value = state.hour;
    hs.setAttribute("aria-valuetext", hh);
    $("#stage-date").textContent = dateLabel(state.date);
    const D = dayInfo();
    let txt;
    if (night) {
      txt = state.hour < D.noon
        ? `<strong>${hh}</strong> — aún no ha salido el sol (sale a las ${fmt(D.sunrise)}).`
        : `<strong>${hh}</strong> — ya es de noche (el sol se pone a las ${fmt(D.sunset)}).`;
    } else {
      txt = `<strong>${hh}</strong> — sol al ${compassName(sun.azTrue)} (${Math.round(sun.azTrue)}°), a ${Math.round(sun.el)}° sobre el horizonte. ` +
        (lit.length ? `Sol directo ahora en: ${lit.join(", ")}.` : "Ninguna estancia interior recibe sol directo ahora.") +
        (shaded.length ? ` Protegidas por aleros o pérgola: ${shaded.join(", ")}.` : "");
    }
    $("#sun-readout").innerHTML = txt;
    emit("sun");
    $$(".room-btn").forEach((b) => {
      const r = roomById[b.dataset.room];
      b.querySelector(".sun-now").textContent = r.el.classList.contains("is-sunlit") ? " · sol ahora"
        : r.shadedNow ? " · a la sombra del alero" : "";
    });
    updateLabel();
  }

  function compassName(az) {
    const names = ["norte", "noreste", "este", "sureste", "sur", "suroeste", "oeste", "noroeste"];
    return names[Math.round(az / 45) % 8];
  }
  function fmt(t) {
    const h = Math.floor(t), m = Math.round((t - h) * 60);
    return m === 60 ? `${h + 1}:00` : `${h}:${String(m).padStart(2, "0")}`;
  }

  // Tramos de sol directo de una estancia durante el día elegido
  // Muestreo cada 15 min; las posiciones del día se calculan una vez y se reutilizan para todas las estancias
  let samples = null;
  function daySamples() {
    if (samples && samples.date === state.date) return samples.list;
    const D = dayInfo(), list = [];
    if (D.sunrise !== null && D.sunset !== null) {
      for (let t = Math.ceil(D.sunrise * 4) / 4; t <= D.sunset; t += 0.25) list.push([t, sunAt(state.date, t)]);
    }
    samples = { date: state.date, list };
    return list;
  }
  function sunRanges(room) {
    const ranges = [];
    let start = null, last = null;
    for (const [t, sun] of daySamples()) {
      const on = roomSun(room, sun) > 0;
      if (on && start === null) start = t;
      if (!on && start !== null) { ranges.push([start, t]); start = null; }
      last = t;
    }
    if (start !== null) ranges.push([start, last]);
    return ranges;
  }
  const dateLabel = (s) => new Date(s + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
  const rangesText = (rs) => rs.length ? rs.map(([a, b]) => `${fmt(a)}–${fmt(b)}`).join(" y ") : "sin sol directo";

  /* ------------------------------------------------------------------ */
  /* 5. Lista de estancias (equivalente textual de la maqueta)          */
  /* ------------------------------------------------------------------ */
  function renderRooms() {
    const wrap = $("#rooms");
    wrap.innerHTML = "";
    H.floors.forEach((floor, fi) => {
      const h3 = document.createElement("h3");
      h3.className = "rooms__floor";
      h3.textContent = floor.name;
      const ul = document.createElement("ul");
      ul.className = "rooms__list";
      for (const r of floor.rooms) {
        const names = [...new Set((r.win || []).map((w) => normalName(w.n)))];
        const orient = r.outdoor ? "exterior" : names.length ? "huecos al " + listJoin(names) : "sin huecos al exterior";
        r.ranges = rangesText(sunRanges(r));
        const li = document.createElement("li");
        li.innerHTML = `
          <button type="button" class="room-btn" data-room="${r.id}" aria-pressed="${state.selected === r.id}">
            <span class="room-btn__name">${r.name}</span>
            <span class="room-btn__m2">${r.m2} m²</span>
            <span class="room-btn__meta">${cap(orient)} · Sol directo: ${r.ranges}<span class="sun-badge sun-now"></span></span>
            <span class="room-btn__note">${r.note}</span>
          </button>`;
        ul.appendChild(li);
      }
      wrap.append(h3, ul);
    });
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const listJoin = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a.at(-1);

  function select(id, { fromStage = false } = {}) {
    state.selected = state.selected === id && fromStage ? null : id;
    const r = roomById[state.selected];
    allRooms.forEach((x) => {
      x.el.classList.toggle("is-selected", x.id === state.selected);
      x.tag.classList.toggle("is-selected", x.id === state.selected);
    });
    $$(".room-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.room === state.selected)));
    if (r) {
      if (state.view === "exterior") state.view = "maqueta";
      state.floor = r.floor;
      applyCamera();
    }
    updateLabel();
    emit("select");
  }

  function updateLabel() {
    const r = roomById[state.selected];
    const n = noteById[state.note];
    const roomTxt = r ? `${r.name} · ${r.m2} m² · sol ${r.ranges} (${dateLabel(state.date)})` : "";
    $("#stage-label").textContent = n ? `Por qué así: ${n.title} — ${fmt(state.hour)}, ${dateLabel(state.date)}` : roomTxt;
  }

  /* ------------------------------------------------------------------ */
  /* 5b. "Por qué así": notas del proyecto, comprobadas con el cálculo   */
  /* ------------------------------------------------------------------ */
  const NOTES = H.notes || [];
  const noteById = Object.fromEntries(NOTES.map((n) => [n.id, n]));

  // ¿Dice la verdad la nota? Compara "expect" con el cálculo del sol en ese momento
  function checkNote(n) {
    const room = roomById[n.room];
    if (!n.expect || !room) return null;
    const k = roomSun(room, sunAt(`${YEAR}-${n.date}`, n.hour));
    return (k > 0) === n.expect.sun;
  }

  function renderNotes() {
    const ol = $("#notes");
    if (!ol) return;
    ol.innerHTML = "";
    for (const n of NOTES) {
      const room = roomById[n.room];
      const ok = checkNote(n);
      if (ok === false) console.warn(`[HABITAT] La nota "${n.id}" no coincide con el cálculo del sol.`);
      const li = document.createElement("li");
      li.className = "note";
      li.dataset.note = n.id;
      li.innerHTML = `
        <h3>${n.title}</h3>
        <p>${n.text}</p>
        <p class="note__meta">${dateLabel(`${YEAR}-${n.date}`)} · ${fmt(n.hour)}${room ? " · " + room.name : ""}</p>
        ${ok === null ? "" : `<p class="note__check ${ok ? "is-ok" : "is-ko"}">${ok
          ? "✓ El cálculo del sol lo confirma."
          : "⚠ El cálculo del sol no lo confirma: revisar la nota o el proyecto."}</p>`}
        <button type="button" class="btn-ghost" data-go-note="${n.id}" aria-pressed="false">Verlo en la maqueta</button>`;
      ol.appendChild(li);
    }
  }

  function goToNote(id) {
    const n = noteById[id];
    if (!n) return;
    stop();
    setDate(`${YEAR}-${n.date}`, { keepNote: true });
    state.hour = n.hour;
    hour.value = n.hour;
    if (n.room) select(n.room);
    setView(n.view || "maqueta");
    state.note = id;
    markNote();
    applySun();
    if (innerWidth < 1024) view.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function markNote() {
    $$(".note").forEach((li) => {
      const on = li.dataset.note === state.note;
      li.classList.toggle("is-active", on);
      li.querySelector("[data-go-note]").setAttribute("aria-pressed", String(on));
    });
  }
  const clearNote = () => { if (state.note) { state.note = null; markNote(); updateLabel(); } };

  /* ------------------------------------------------------------------ */
  /* 5c. "Un día en la casa": el scroll mueve el sol                     */
  /* ------------------------------------------------------------------ */
  // Cada momento (house.js → story) tiene una hora relativa a la salida, el mediodía o
  // la puesta de la fecha elegida. Al desplazarse, la hora se interpola entre momentos
  // y la cámara gira despacio; al llegar a un momento cambian la vista y la planta.
  // La línea "Sol directo en…" la escribe el cálculo, no el texto.
  const STORY = H.story || [];
  const storyList = $("#story");
  const stageMoment = $("#stage-moment");
  const lerp = (a, b, t) => a + (b - a) * t;

  function storyHour(m) {
    const D = dayInfo();
    const base = m.at === "sunrise" ? D.sunrise : m.at === "sunset" ? D.sunset : m.at === "noon" ? D.noon : Number(m.at);
    return Math.round(clamp((base ?? 12) + (m.offset || 0), 6, 23) * 12) / 12; // a 5 min
  }

  function renderStory() {
    if (!storyList) return;
    $("#story-date").textContent = dateLabel(state.date);
    storyList.innerHTML = "";
    STORY.forEach((m, i) => {
      m.hour = storyHour(m);
      const sun = sunAt(state.date, m.hour);
      const lit = allRooms.filter((r) => !r.outdoor && roomSun(r, sun) > 0).map((r) => r.name);
      const fact = sun.night || sun.el < 0
        ? `Noche · el sol se puso a las ${fmt(dayInfo().sunset)}`
        : `Sol al ${compassName(sun.azTrue)}, a ${Math.round(sun.el)}° · ` +
          (lit.length ? `sol directo en ${listJoin(lit).toLowerCase()}` : "ninguna estancia interior recibe sol directo");
      const li = document.createElement("li");
      li.className = "moment reveal";
      li.dataset.i = i;
      li.innerHTML = `
        <p class="moment__time"><time>${fmt(m.hour)}</time><span class="moment__n">${String(i + 1).padStart(2, "0")} / ${String(STORY.length).padStart(2, "0")}</span></p>
        <h3>${m.title}</h3>
        <p>${m.text}</p>
        <p class="moment__fact${sun.night || sun.el < 0 ? " is-night" : ""}">${fact}</p>`;
      storyList.appendChild(li);
    });
    observeReveal();
    storyIdx = -1;
    if (storyOn) driveStory();
  }

  let storyOn = false, storyIdx = -1, storyRaf = 0;
  const mobileStory = () => innerWidth < 1024;
  // Punto de lectura: centro de la pantalla en escritorio; en móvil, el centro de la parte
  // que no tapa la maqueta (que queda fija arriba)
  const focusY = () => innerHeight * (mobileStory() ? 0.72 : 0.5);

  function driveStory() {
    const items = $$(".moment", storyList);
    if (!items.length) return;
    const fy = focusY();
    // Ancla: el centro del texto de cada momento (con el bloque centrado, la hora es exacta)
    const ys = items.map((li) => {
      const a = li.querySelector(".moment__time").getBoundingClientRect(), b = li.querySelector(".moment__fact").getBoundingClientRect();
      return (a.top + b.bottom) / 2;
    });
    let i = 0;
    while (i < items.length - 1 && ys[i + 1] <= fy + 1) i++;
    const t = ys[i] >= fy || i === items.length - 1 ? 0 : clamp((fy - ys[i]) / (ys[i + 1] - ys[i]), 0, 1);
    const a = STORY[i], b = STORY[Math.min(i + 1, STORY.length - 1)];

    // Momento activo = el más cercano al punto de lectura (vista, planta y texto resaltado)
    const act = t > 0.5 ? Math.min(i + 1, STORY.length - 1) : i;
    if (act !== storyIdx) {
      storyIdx = act;
      const m = STORY[act];
      items.forEach((li, k) => li.classList.toggle("is-active", k === act));
      if (m.floor !== undefined) state.floor = m.floor;
      state.rot = lerp(a.rot ?? state.rot, b.rot ?? state.rot, t);
      setView(m.view || "maqueta");
    }
    // Hora y giro continuos entre un momento y el siguiente
    const hNow = Math.round(lerp(a.hour, b.hour, t) * 60) / 60;
    if (hNow !== state.hour) {
      cancelIntro(); clearNote(); stop();
      state.hour = hNow;
      applySun();
    }
    if (a.rot !== undefined && b.rot !== undefined) {
      state.rot = lerp(a.rot, b.rot, t);
      world.style.setProperty("--rot", state.rot + "deg");
      $("#compass-rot").style.transform = `rotate(${state.rot}deg)`;
      followTags();
    }
    stageMoment.textContent = `${STORY[act].title} · ${fmt(state.hour)}`;
  }

  function setStoryMode(on) {
    if (on === storyOn) return;
    // Móvil: la maqueta se fija arriba mientras dura el recorrido. Se reserva su alto
    // en el flujo para que la página no salte.
    const stage = view.parentElement;
    if (on && mobileStory()) stage.style.setProperty("--view-h", view.offsetHeight + "px");
    document.documentElement.style.setProperty("--top-h", $(".top").offsetHeight + "px");
    storyOn = on;
    document.body.classList.toggle("is-story", on);
    if (on) { storyIdx = -1; driveStory(); } else stageMoment.textContent = "";
  }
  if (storyList) {
    new IntersectionObserver(([e]) => setStoryMode(e.isIntersecting), { rootMargin: "-30% 0px -25% 0px" }).observe(storyList);
    addEventListener("scroll", () => {
      if (storyOn && !storyRaf) storyRaf = requestAnimationFrame(() => { storyRaf = 0; driveStory(); });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* 5d. Aparición de textos al entrar en pantalla (guía la lectura)    */
  /* ------------------------------------------------------------------ */
  const revealIO = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" })
    : null;
  function observeReveal() {
    $$(".reveal:not(.is-in)").forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add("is-in")));
  }
  if (revealIO) document.documentElement.classList.add("has-reveal");

  /* ------------------------------------------------------------------ */
  /* 5e. Intro: la maqueta se construye mientras amanece                 */
  /* ------------------------------------------------------------------ */
  // Zócalo → suelos → muros que crecen → vegetación → rótulos, con la cámara bajando
  // en espiral y el sol saliendo. Dura ~3 s; se salta con movimiento reducido y se
  // cancela en cuanto el usuario toca un control.
  let introRaf = 0;
  function cancelIntro() {
    if (!introRaf) return;
    cancelAnimationFrame(introRaf);
    introRaf = 0;
  }
  function intro() {
    if (reduceMotion || scrollY > innerHeight * 0.5) return;
    const root = document.documentElement;
    const goal = { rot: state.rot, tilt: state.tilt, hour: state.hour };
    const h0 = clamp((dayInfo().sunrise ?? 7) - 0.1, 6, goal.hour);
    root.classList.add("is-intro", "is-intro-start");
    state.rot = goal.rot - 75; state.tilt = 18; state.hour = h0;
    applyCamera(); applySun();
    floorGroups.forEach(({ g }) => g.style.setProperty("--wh", "0px")); // muros a ras de suelo
    void world.offsetWidth; // fija el estado inicial antes de animar
    root.classList.remove("is-intro-start");
    requestAnimationFrame(() => {
      state.rot = goal.rot; state.tilt = goal.tilt;
      applyCamera(); // devuelve --wh: los muros crecen (transición en styles.css)
      const t0 = performance.now(), DUR = 2600;
      const step = (now) => {
        const k = clamp((now - t0) / DUR, 0, 1), e = 1 - Math.pow(1 - k, 3);
        state.hour = Math.round(lerp(h0, goal.hour, e) * 60) / 60;
        applySun();
        introRaf = k < 1 ? requestAnimationFrame(step) : 0;
      };
      introRaf = requestAnimationFrame(step);
      setTimeout(() => { root.classList.remove("is-intro"); followTags(); }, 3400);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 6. Cámara y vistas                                                 */
  /* ------------------------------------------------------------------ */
  function applyCamera() {
    const ext = state.view === "exterior";
    const exploded = state.view === "despiece";
    world.dataset.view = state.view;
    world.style.setProperty("--rot", state.rot + "deg");
    world.style.setProperty("--tilt", state.tilt + "deg");
    $("#compass-rot").style.transform = `rotate(${state.rot}deg)`;
    if (!drag) fit();

    floorGroups.forEach(({ g, floor }, fi) => {
      const hidden = !ext && !exploded && fi > state.floor;
      g.classList.toggle("is-hidden", hidden);
      g.style.transform = hidden ? `translate3d(0, 0, ${5 * U}px)` : exploded && fi ? `translate3d(0, 0, ${fi * LIFT * U}px)` : "";
      // Muros seccionados a 1,1 m en Maqueta, Planta y Despiece; completos en Exterior
      const wh = ext ? floor.height : 1.1;
      g.style.setProperty("--wh", wh * U + "px");
      // Canto de corte visible solo en las piezas que llegan al plano de corte (o a su altura natural)
      for (const p of floor.wallPieces) p.el.classList.toggle("has-cap", p.zb < wh - 1e-6);
      if (floor.roofEl) {
        floor.roofEl.classList.toggle("is-off", !ext && !exploded);
        floor.roofEl.classList.toggle("is-lifted", exploded);
      }
    });
    H.floors.forEach((f) => (f.overhangEls || []).forEach((el) => el.classList.toggle("is-off", !ext)));
    guides.classList.toggle("is-on", exploded);

    $$("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    // Dentro (solo con WebGL, D-029): las instrucciones cambian
    $("#view-hint").textContent = state.view === "dentro"
      ? "Rueda del ratón para recorrer la casa · arrastra para mirar · toca el suelo para ir · WASD para andar · Esc para salir"
      : "Arrastra para girar · flechas del teclado con la maqueta enfocada · pulsa una estancia para verla";
    $$("[data-floor]").forEach((b) => {
      b.setAttribute("aria-pressed", String(!ext && !exploded && Number(b.dataset.floor) === state.floor));
      b.disabled = ext || exploded;
    });
    followTags();
    emit("camera");
  }

  function setView(v) {
    state.view = v;
    if (v === "planta") { state.tilt = 0; state.rot = 0; }
    else if (v === "exterior") { state.tilt = 64; }
    else if (v === "despiece") { state.tilt = 56; }
    else { state.tilt = 58; }
    applyCamera();
  }

  function fit() {
    const w = view.clientWidth, h = view.clientHeight;
    const depth = 0.5 + 0.5 * Math.cos(rad(state.tilt)); // la inclinación acorta el fondo
    // En Despiece la maqueta crece en altura (unos 14 m): se reserva sitio para ella
    const tall = state.view === "despiece" ? 14 * U * Math.sin(rad(state.tilt)) * 0.55 : 0;
    // Margen para que se vea la maqueta entera, con el canto del zócalo
    // (al girar, lo que ocupa la parcela se acerca a su diagonal)
    const diag = Math.hypot(H.plot.w, H.plot.d) * U;
    const s = clamp(Math.min(w / (diag * 0.98), h / (diag * depth * 1.05 + tall)), 0.35, 1.7);
    world.style.setProperty("--s", s.toFixed(3));
    world.style.setProperty("--wy", state.view === "despiece" ? "62%" : "52%");
  }

  /* ------------------------------------------------------------------ */
  /* 7. Eventos                                                         */
  /* ------------------------------------------------------------------ */
  // Arrastrar para girar (ratón, lápiz y dedo); un toque sin arrastre selecciona
  let drag = null;
  // Dentro de la casa los controles son de scene3d.js (mirar y andar)
  const insideGL = () => state.view === "dentro" && webgl;
  view.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || insideGL()) return;
    cancelIntro();
    drag = { x: e.clientX, y: e.clientY, rot: state.rot, tilt: state.tilt, moved: 0, target: e.target };
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved < 4) return;
    view.classList.add("is-dragging");
    state.rot = drag.rot + dx * 0.35;
    state.tilt = clamp(drag.tilt - dy * 0.25, 0, 80);
    applyCamera();
  });
  const endDrag = () => {
    if (!drag) return;
    if (drag.moved < 4) {
      const room = drag.target.closest && drag.target.closest("[data-room]");
      if (room) { clearNote(); select(room.dataset.room, { fromStage: true }); }
    }
    view.classList.remove("is-dragging");
    drag = null;
  };
  view.addEventListener("pointerup", endDrag);
  view.addEventListener("pointercancel", endDrag);

  view.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key];
    if (!step || insideGL()) return;
    e.preventDefault();
    state.rot += step[0];
    state.tilt = clamp(state.tilt + step[1], 0, 80);
    applyCamera();
  });

  $$("[data-view]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
  $$("[data-floor]").forEach((b) => b.addEventListener("click", () => { state.floor = Number(b.dataset.floor); applyCamera(); }));
  $$("[data-rotate]").forEach((b) => b.addEventListener("click", () => { state.rot += Number(b.dataset.rotate); applyCamera(); }));

  // Fecha: atajos (21 dic, 21 mar, 21 jun) o cualquier día
  const dateInput = $("#date");
  function setDate(d, { keepNote = false } = {}) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
    if (!keepNote) clearNote();
    state.date = d;
    dateInput.value = d;
    $$("[data-preset]").forEach((x) => x.setAttribute("aria-pressed", String(d.slice(5) === x.dataset.preset)));
    renderRooms();
    renderStory();
    applySun();
  }
  $$("[data-preset]").forEach((b) => b.addEventListener("click", () => setDate(`${YEAR}-${b.dataset.preset}`)));
  dateInput.addEventListener("change", () => setDate(dateInput.value));
  dateInput.value = state.date;
  $("#loc-label").textContent = LOC.label;
  // Brújula: la flecha N marca el norte geográfico, girado respecto al plano si northOffset ≠ 0
  $$("#compass-rot path, #compass-rot text").forEach((el) => el.setAttribute("transform", `rotate(${-(H.northOffset || 0)})`));

  // Dos controles de hora sincronizados: el de la sección "La luz" y el de la maqueta
  // (en móvil la maqueta y la sección quedan lejos; así se mueve el sol sin perder la casa de vista)
  const hour = $("#hour");
  const hourStage = $("#hour-stage");
  for (const input of [hour, hourStage]) {
    input.addEventListener("input", () => { cancelIntro(); clearNote(); stop(); state.hour = Number(input.value); applySun(); });
  }

  // Reproducir el día: avanza ~1,5 h por segundo hasta las 23:00
  const play = $("#play");
  let raf = 0, last = 0;
  function tick(now) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    state.hour = Math.min(23, state.hour + dt * 1.5);
    hour.value = state.hour;
    applySun();
    if (state.hour >= 23) return stop();
    raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; last = 0; play.setAttribute("aria-pressed", "false"); play.textContent = "Reproducir el día"; }
  play.addEventListener("click", () => {
    if (raf) return stop();
    cancelIntro();
    clearNote();
    if (state.hour >= 22.9) state.hour = 6;
    play.setAttribute("aria-pressed", "true");
    play.textContent = "Pausar";
    raf = requestAnimationFrame(tick);
  });

  $("#rooms").addEventListener("click", (e) => {
    const b = e.target.closest(".room-btn");
    if (!b) return;
    clearNote();
    select(b.dataset.room);
    // En pantallas estrechas la maqueta no está a la vista: llevarla a la vista
    if (innerWidth < 1024) view.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  // Formulario de demostración: valida, pero no envía nada
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = [...form.querySelectorAll("[required]")].filter((f) => !f.checkValidity());
    form.querySelectorAll("[required]").forEach((f) => f.setAttribute("aria-invalid", String(bad.includes(f))));
    const status = $("#form-status");
    if (bad.length) {
      status.textContent = "Revisa los campos marcados: nombre y un correo válido.";
      bad[0].focus();
      return;
    }
    status.textContent = "Gracias. Esto es una demostración: no se ha enviado ningún dato.";
    form.reset();
  });

  /* ------------------------------------------------------------------ */
  /* 8. Arranque                                                        */
  /* ------------------------------------------------------------------ */
  renderRooms();
  renderNotes();
  $("#notes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go-note]");
    if (b) goToNote(b.dataset.goNote);
  });
  applyCamera();
  applySun();
  fit();
  new ResizeObserver(() => { fit(); followTags(100); }).observe(view);
  // Lo que necesita scene3d.js (solo lectura salvo setWebGL)
  window.Habitat = {
    H, state, U, PERSP, LIFT, ROOF_LIFT, view, world, sunAt, roomById,
    onChange: (fn) => listeners.push(fn),
    setView,
    // El recorrido guiado de Dentro cambia de planta: los botones de Nivel lo reflejan
    setFloor: (fi) => { if (state.floor !== fi) { state.floor = fi; applyCamera(); } },
    // Al activarse WebGL deja de calcularse la luz CSS; si se desactiva, se recalcula
    setWebGL: (on) => { webgl = on; if (!on) applySun(); },
  };
  $$(".block, .story__head").forEach((el) => el.classList.add("reveal"));
  // Enlace directo a un momento: ?view=exterior&hour=18.5&date=06-21&rot=20 (p. ej. para enviárselo a un cliente)
  const q = new URLSearchParams(location.search);
  const deep = ["view", "hour", "date", "rot"].some((k) => q.has(k));
  if (q.has("date")) setDate(`${YEAR}-${q.get("date")}`);
  if (q.has("hour")) state.hour = clamp(Number(q.get("hour")) || state.hour, 6, 23);
  if (["maqueta", "despiece", "exterior", "planta", "dentro"].includes(q.get("view"))) setView(q.get("view"));
  // ?view=dentro&room=cocina: entra en esa estancia (scene3d.js entra al cargar las texturas)
  if (q.has("room") && roomById[q.get("room")]) select(q.get("room"));
  if (q.has("rot")) { state.rot = Number(q.get("rot")) || state.rot; applyCamera(); }
  if (deep) applySun();
  renderStory(); // también llama a observeReveal()
  if (!deep) intro(); // con enlace directo se va al momento pedido, sin intro
})();
