/*
  ART SPACE · modo editorial — "Luz de tarde"
  1. Pinta una ficha por obra a partir de window.EXHIBITION (exhibition.js).
  2. EL DÍA PASA: traduce el scroll en una hora y mueve la luz de la sala.
  3. Ilumina cada obra cuando llegas a ella.
  4. Visor (<dialog>) con transición miniatura → obra y navegación por teclado.
  5. Dirección audiovisual: cada obra tiñe la luz y tiene su sonido (opcional).
  6. La luz responde al ratón o a la inclinación del móvil.
  7. Umbral: la puerta de la sala (entrar con sonido o en silencio).
  8. Enlace directo a una obra (#slug).
*/
(function () {
  "use strict";

  const config = window.EXHIBITION || { works: [] };
  const works = config.works;
  const gallery = document.querySelector("[data-gallery]");
  const viewer = document.querySelector("[data-viewer]");
  if (!gallery || !viewer || works.length === 0) return;

  // Si ambience.js no carga, la exposición sigue funcionando en silencio
  const Ambience = window.Ambience || { play() {}, field() {}, listen() {}, setNight() {}, lightsOn() {}, step() {}, setEnabled() {}, isEnabled: () => false, supported: false };

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const ui = {
    image: viewer.querySelector("[data-viewer-image]"),
    count: viewer.querySelector("[data-viewer-count]"),
    title: viewer.querySelector("[data-viewer-title]"),
    original: viewer.querySelector("[data-viewer-original]"),
    note: viewer.querySelector("[data-viewer-note]"),
    meta: viewer.querySelector("[data-viewer-meta]"),
    links: viewer.querySelector("[data-viewer-links]"),
    prev: viewer.querySelector("[data-viewer-prev]"),
    next: viewer.querySelector("[data-viewer-next]"),
    close: viewer.querySelector("[data-viewer-close]"),
    frame: viewer.querySelector("[data-viewer-frame]"),
    details: viewer.querySelector("[data-viewer-details]"),
    detailNote: viewer.querySelector("[data-viewer-detail-note]"),
  };

  let current = -1;

  /* ---------- Utilidades ---------- */

  const SIZES = [500, 960, 1280, 1920]; // anchos que sirve Wikimedia Commons

  function imageUrl(image, width) {
    return (
      "https://upload.wikimedia.org/wikipedia/commons/thumb/" +
      image.path + "/" + image.file + "/" + width + "px-" + image.file
    );
  }

  function srcset(image, maxWidth) {
    return SIZES.filter((w) => w <= image.width && w <= maxWidth)
      .map((w) => imageUrl(image, w) + " " + w + "w")
      .join(", ");
  }

  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const thumbOf = (index) => gallery.children[index].querySelector(".work__image");
  const buttonOf = (index) => gallery.children[index].querySelector(".work__open");

  /* ---------- 1. Recorrido ---------- */

  works.forEach((work, index) => {
    const isPortrait = work.image.height > work.image.width;

    const item = el("li", "work" + (isPortrait ? " work--portrait" : ""));
    item.id = work.slug;
    item.style.setProperty("--i", index); // orden de encendido de su lámpara (2f)
    // Capítulo que empieza en esta obra: en el pasillo se lee en la pared; aquí, para lectores de pantalla
    const chapter = (config.chapters || []).find((c) => c.from === index);
    if (chapter) item.append(el("p", "visually-hidden", "Capítulo " + chapter.number + ": " + chapter.title + ". " + chapter.text));

    const frame = el("figure", "work__frame");
    const img = el("img", "work__image");
    img.src = imageUrl(work.image, 960);
    img.srcset = srcset(work.image, 1280);
    img.sizes = isPortrait ? "(min-width: 48rem) 40vw, 100vw" : "(min-width: 48rem) 65vw, 100vw";
    img.alt = work.alt;
    img.width = work.image.width;
    img.height = work.image.height;
    img.style.setProperty("--ratio", work.image.width + " / " + work.image.height);
    item.style.setProperty("--r", (work.image.height / work.image.width).toFixed(4)); // alto/ancho, para el reflejo
    // Escala en el pasillo: raíz cuadrada del ancho real en metros. Respeta el
    // orden de tamaños (Seurat > Monet > Hokusai) sin que lo pequeño desaparezca.
    if (work.size) item.style.setProperty("--scale", clamp(Math.sqrt(work.size[1] / 100), 0.62, 1.75).toFixed(3));
    img.loading = index < 2 ? "eager" : "lazy";
    img.decoding = "async";
    frame.append(img);

    const caption = el("div", "work__caption");
    caption.append(el("p", "work__number", pad(index + 1) + " / " + pad(works.length)));

    const heading = el("h3", "work__title");
    const open = el("button", "work__open", work.title);
    open.type = "button";
    open.setAttribute("aria-haspopup", "dialog");
    open.addEventListener("click", () => openViewer(index));
    heading.append(open);
    caption.append(heading);

    caption.append(el("p", "work__meta", work.artist + " · " + work.date));
    // Etiquetas del catálogo (v0.14): tamaño real y capítulo
    const tags = el("p", "work__tags");
    if (work.size) tags.append(el("span", "pill", work.size.map((cm) => Math.round(cm)).join(" × ") + " cm"));
    const inChapter = (config.chapters || []).filter((c) => c.from <= index).pop();
    if (inChapter) tags.append(el("span", "pill", "Cap. " + inChapter.number));
    if (tags.childElementCount) caption.append(tags);
    const cta = el("span", "work__cta", "Ver de cerca");
    cta.setAttribute("aria-hidden", "true");
    caption.append(cta);

    // Nota de sala visible solo al detenerse ante la obra en el paseo.
    // aria-hidden: el lector de pantalla ya la tiene en el visor.
    // v0.15: en el pasillo el texto se condensa en el vaho palabra a palabra (--w = orden)
    const note = el("p", "work__note");
    const noteText = el("span", "work__note-text");
    work.note.split(" ").forEach((word, w) => {
      if (w) noteText.append(" ");
      const span = el("span", "word", word);
      span.style.setProperty("--w", w);
      noteText.append(span);
    });
    note.append(noteText);
    note.setAttribute("aria-hidden", "true");
    caption.append(note);

    item.append(frame, caption);
    gallery.append(item);
  });

  /* ---------- 2. El día pasa ---------- */
  /*
    "Fotografías" de la luz de la sala (config.light en exhibition.js).
    Según el avance del scroll (0 → 1) mezclamos los valores de la más
    cercana a la siguiente. Al bajar el sol, la luz se desplaza a la derecha,
    se vuelve más cálida y las sombras se alargan hacia el lado contrario.
  */
  const DAY = config.light;
  const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  const START_MIN = toMinutes(config.hours.start);
  const END_MIN = toMinutes(config.hours.end);
  // Cae la noche (opcional): hora en que se encienden los focos
  const NIGHT_MIN = config.hours.night ? toMinutes(config.hours.night) : null;
  let isNight = false;
  let dusk = 0; // 0 = luz de tarde, 1 = la luz natural se ha ido (antes de encender los focos)

  // Las horas de la portada, el epílogo y el reloj salen de la configuración
  document.querySelectorAll("[data-hour]").forEach((node) => {
    node.textContent = node.textContent.replace(/\d{1,2}:\d{2}/, config.hours[node.dataset.hour]);
  });

  const clock = document.querySelector("[data-clock]");
  let ticking = false;

  function mix(a, b, t) {
    return a.map((v, i) => lerp(v, b[i], t));
  }

  /*
    Dirección audiovisual por obra. Cercanía de cada obra al centro de la
    pantalla: 1 en el centro, 0 a 0,8 pantallas de distancia. Con ella
    mezclamos los tintes (aura) y elegimos el ambiente de la obra más cercana.
  */
  const AURA_MIX = 0.35; // cuánto puede teñir una obra la luz de la sala
  const AMBIENCE_FROM = 0.35; // cercanía mínima para que suene su ambiente

  function nearestWork() {
    const center = window.innerHeight / 2;
    let total = 0;
    let best = -1;
    let bestC = 0;
    const aura = [0, 0, 0];
    // Distancia de cada obra al "punto de mirar": en pantallas (recorrido
    // normal) o en tramos de pasillo (paseo en 3D). 0 = la tienes delante.
    const offsets = [];
    Array.from(gallery.children).forEach((item, index) => {
      if (corridor) {
        offsets[index] = workDistance(index);
      } else {
        const box = item.getBoundingClientRect();
        offsets[index] = (box.top + box.height / 2 - center) / window.innerHeight;
      }
      const c = clamp(1 - Math.abs(offsets[index]) / 0.8, 0, 1);
      if (c === 0) return;
      total += c;
      works[index].aura.forEach((v, k) => (aura[k] += v * c));
      if (c > bestC) {
        bestC = c;
        best = index;
      }
    });
    return {
      strength: bestC,
      aura: total > 0 ? aura.map((v) => v / total) : aura,
      ambience: bestC >= AMBIENCE_FROM ? works[best].ambience : null,
      offsets,
    };
  }

  /* ---------- 2b. El pasillo (modo paseo en 3D) ---------- */
  /*
    Un pasillo con CSS 3D, sin librerías:
    - .stage es una "pista" alta; dentro, .stage__view se queda fija
      (position: sticky) y tiene perspectiva. Al hacer scroll por la pista,
      la cámara avanza: cam va de 0 a works.length · SPACING píxeles.
    - Cada obra cuelga en un punto del pasillo, alternando pared izquierda y
      derecha: z = −(índice + 1) · SPACING. Su posición respecto a la cámara
      es cam + z (negativo = delante de ti).
    - Lejos, la obra está en la pared, girada de perfil. Al llegar al punto
      de mirar (VIEW px delante de ti) se separa de la pared y te mira; al
      seguir caminando vuelve a la pared y se queda atrás.
    - Suelo y paredes son planos girados 90°. Sus tablas y paneles se
      desplazan con --cam, y eso da la sensación de avanzar.
    Si el visitante pide reducir el movimiento, el paseo es el de antes:
    una obra por pantalla, sin 3D (walking sin corridor).
  */
  const stage = document.querySelector("[data-stage]");
  const SPACING = 750;  // px de pasillo entre obra y obra (= --sp en styles.css 7d)
  const VIEW = 220;     // a cuántos px de la obra te paras a mirarla
  // La cámara termina delante de la última obra, que cuelga sola en la sala final (v0.12)
  const END = works.length * SPACING - VIEW;
  const LAST = works.length - 1;
  // Niebla del fondo: lo que está más lejos de FOG_FAR no se ve; a FOG_NEAR ya se ve entero
  const FOG_FAR = 4600;
  const FOG_NEAR = 3600;
  const fog = (z) => clamp((z + FOG_FAR) / (FOG_FAR - FOG_NEAR), 0, 1);
  let walking = false;  // modo paseo activado
  let corridor = false; // paseo en 3D (solo sin "reducir movimiento")
  let cam = 0;
  let lastCam = 0;
  let travel = 0;       // distancia caminada desde el último paso (sonido)

  /*
    Cámara con inercia: el scroll fija el destino (camTarget) y la cámara lo
    alcanza con un amortiguado exponencial que depende del tiempo, no de los
    fotogramas: k = 1 − e^(−dt/τ). Así la rueda del ratón, que avanza a
    saltos, se convierte en un paseo continuo a 60 fps o a 144 fps.
    pull: acercamiento lento a la obra al detenerse ante ella (0 → 1).
  */
  const CAM_TAU = 170;   // ms: cuanto más alto, más "peso" tiene la cámara
  const PULL_TAU = 900;  // ms: el acercamiento al contemplar es más lento
  const PULL = 90;       // px que te acercas a la obra al contemplarla
  let camTarget = 0;
  let camTime = 0;
  let pull = 0;
  /*
    Atravesar el cuadro: si sigues quieto durante la contemplación, la obra
    avanza hacia ti hasta llenar la pantalla (deep: 0 → 1). La distancia
    sale de la perspectiva: un plano a z px se ve s = P / (P − z) veces más
    grande, así que para verlo s veces mayor hay que ponerlo en z = P − P/s.
  */
  const DEEP_TAU = 1500; // ms: entrar en el cuadro es lento
  const PERSPECTIVE = 900; // = perspective de .stage__view (styles.css 7d)
  let deep = 0;
  let deepTarget = 0;
  const PX_PER_M = 280; // escala del pasillo para el sonido: ~4 m de ancho
  // Hacia dónde mira el visitante (de −1 a 1): ratón o inclinación (sección 6)
  const look = { x: 0, y: 0, tx: 0, ty: 0 };

  // u: tramos de pasillo hasta el punto de mirar (−: viene; +: ya pasó)
  const workDistance = (index) => (cam - ((index + 1) * SPACING - VIEW)) / SPACING;
  const smoothstep = (t) => t * t * (3 - 2 * t);

  function corridorProgress() {
    const range = stage.offsetHeight - window.innerHeight;
    return range > 0 ? clamp((window.scrollY - stage.offsetTop) / range, 0, 1) : 0;
  }

  const walls = {
    "-1": document.querySelector(".corridor__wall--left"),
    "1": document.querySelector(".corridor__wall--right"),
  };
  const floor = document.querySelector(".corridor__floor");
  const WALL_START = 700; // los planos empiezan 700 px por delante de la cámara (styles.css 7d)
  let halfWidth = 0; // se mide al colocar y se borra al cambiar el tamaño de la ventana
  window.addEventListener("resize", () => (halfWidth = 0));

  // Devuelve true mientras la cámara (o el acercamiento) siga en movimiento
  function placeWorks(now) {
    camTarget = corridorProgress() * END;
    const dt = camTime ? Math.min(now - camTime, 100) : 16.7;
    camTime = now;
    cam += (camTarget - cam) * (1 - Math.exp(-dt / CAM_TAU));
    if (Math.abs(camTarget - cam) < 0.3) cam = camTarget;
    const pullTarget = focused >= 0 ? 1 : 0;
    pull += (pullTarget - pull) * (1 - Math.exp(-dt / PULL_TAU));
    if (Math.abs(pullTarget - pull) < 0.002) pull = pullTarget;
    deep += (deepTarget - deep) * (1 - Math.exp(-dt / DEEP_TAU));
    if (Math.abs(deepTarget - deep) < 0.002) deep = deepTarget;
    const moving = cam !== camTarget || pull !== pullTarget || deep !== deepTarget;
    if (!moving) camTime = 0;
    applyLook(); // al entrar en el cuadro, la mirada se va centrando

    root.style.setProperty("--cam", cam.toFixed(1));
    // Cuánto te has acercado al fondo: la ventana crece un poco
    root.style.setProperty("--approach", (cam / END).toFixed(4));
    // Media anchura del pasillo, medida en el suelo y guardada (leerla en cada fotograma forzaría un recálculo de diseño)
    if (!halfWidth && floor) halfWidth = floor.offsetWidth / 2;
    const wall = halfWidth || Math.min(window.innerWidth * 0.3, 400);

    /*
      Cada obra tiñe la pared en la que cuelga y el suelo bajo ella, como la
      luz que rebota en un cuadro iluminado. En cada pared manda la obra más
      cercana; el resplandor se coloca a su altura del pasillo (px a lo largo
      del plano) y se apaga al alejarse.
    */
    const nearest = { "-1": -1, "1": -1 };
    works.forEach((work, index) => {
      if (index === LAST) return; // la última cuelga al fondo, no en una pared
      const side = index % 2 === 0 ? -1 : 1;
      const best = nearest[side];
      if (best < 0 || Math.abs(workDistance(index)) < Math.abs(workDistance(best))) nearest[side] = index;
    });
    let floorGlow = { a: 0 };
    [-1, 1].forEach((side) => {
      const index = nearest[side];
      const plane = walls[side];
      if (index < 0 || !plane) return;
      const along = (index + 1) * SPACING - cam + WALL_START; // posición sobre el plano
      const strength = 0.5 * clamp(1 - Math.abs(workDistance(index)) / 1.4, 0, 1);
      plane.style.setProperty("--glow-x", along.toFixed(0) + "px");
      plane.style.setProperty("--glow-rgb", works[index].aura.join(" "));
      plane.style.setProperty("--glow-a", strength.toFixed(3));
      if (strength > floorGlow.a) floorGlow = { a: strength, along, side, rgb: works[index].aura };
    });
    if (floor && floorGlow.a > 0) {
      floor.style.setProperty("--glow-y", floorGlow.along.toFixed(0) + "px");
      floor.style.setProperty("--glow-x", (50 + floorGlow.side * 22) + "%");
      floor.style.setProperty("--glow-rgb", floorGlow.rgb.join(" "));
      floor.style.setProperty("--glow-a", (floorGlow.a * 0.7).toFixed(3));
    }

    const sounds = [];
    Array.from(gallery.children).forEach((item, index) => {
      const near = index === pulled ? pull : 0;
      let z = cam - (index + 1) * SPACING + PULL * smoothstep(near); // respecto a la cámara
      const inside = index === pulled ? smoothstep(deep) : 0;
      if (inside > 0) {
        // Escala para cubrir la pantalla desde el punto de fuga (a 44 % de alto)
        const w = item.offsetWidth;
        const h = w * Number(item.style.getPropertyValue("--r") || 0.75);
        const s = Math.max(window.innerWidth / w, (1.12 * window.innerHeight) / h) * 1.04;
        z = lerp(z, PERSPECTIVE - PERSPECTIVE / s, inside);
      }
      const u = workDistance(index);
      const side = index % 2 === 0 ? -1 : 1;     // pares a la izquierda
      const last = index === LAST; // sala final: siempre de frente, en la pared del fondo
      const onWall = last ? 0 : smoothstep(clamp(Math.abs(u) * 2, 0, 1)) * (1 - near); // 0 = te mira, 1 = en la pared (en el pasillo estrecho vuelve pronto)
      const x = side * (wall - 60) * onWall;
      const angle = -side * 78 * onWall;
      // Aparece desde la penumbra del fondo y desaparece al pasar a tu lado
      const fadeIn = last ? fog(z) : clamp((z + 4 * SPACING) / SPACING, 0, 1);
      const fadeOut = clamp(1 - (z + VIEW * 0.6) / (VIEW * 1.2), 0, 1); // se va antes de pasar a tu lado
      const opacity = inside > 0 ? 1 : Math.min(fadeIn, fadeOut);
      item.style.transform =
        "translate(-50%, -50%) translate3d(" + x.toFixed(1) + "px, 0, " + z.toFixed(1) + "px) rotateY(" + angle.toFixed(2) + "deg)";
      item.style.opacity = opacity.toFixed(3);
      item.style.pointerEvents = opacity > 0.5 ? "" : "none";

      // Sonido en el espacio: las obras a menos de ~1,6 tramos suenan desde su pared
      if (Math.abs(u) < 1.6) {
        const focus = index === pulled ? deep : 0;
        sounds.push({
          id: index,
          name: works[index].ambience,
          x: last ? 0 : (side * wall * (1 - focus)) / PX_PER_M,
          y: 0.3,
          z: Math.min(z, -40) / PX_PER_M,
          // Dentro del cuadro, su ambiente crece y los demás se apagan
          boost: index === pulled ? 1 + 1.4 * deep : 1 - 0.85 * deep,
        });
      }
    });
    placeRoom(wall);
    if (!viewer.open) Ambience.field(sounds);

    // Pasos: uno cada ~140 px de pasillo recorridos
    travel += Math.abs(cam - lastCam);
    lastCam = cam;
    if (travel > 140) {
      travel = 0;
      if (!viewer.open) Ambience.step();
    }
    return moving;
  }

  function clearPlacement() {
    Array.from(gallery.children).forEach((item) => {
      item.style.transform = "";
      item.style.opacity = "";
      item.style.pointerEvents = "";
    });
  }

  /* ---------- 2e. La sala: textos de capítulo y sala final (v0.12) ---------- */
  /*
    Lo que no se mueve de la sala vive en .room, otro espacio 3D que gira con
    la mirada igual que las obras (styles.css 7g):
    - Textos de capítulo (config.chapters) pintados en la pared, girados 90°,
      un poco antes de la primera obra del capítulo.
    - La pared del fondo, perpendicular al pasillo: ocupa justo su sección
      (2 · media anchura × alto), así que encaja con suelo, techo y paredes.
      En ella cuelga sola la última obra (placeWorks, LAST).
    - Un banco delante de esa última obra.
    Lo lejano aparece desde la niebla del fondo (fog), donde se pierden los planos.
  */
  const room = document.querySelector("[data-room]");
  const roomEnd = room && room.querySelector(".room__end");
  const bench = room && room.querySelector(".room__bench");
  const END_WALL = (LAST + 1) * SPACING + 12; // px desde la entrada hasta la pared del fondo
  const BENCH_AT = END_WALL - 330;           // el banco, 3,3 m antes de la pared
  const CHAPTER_AT = 0.38;                   // tramos antes de su primera obra
  const chapterTexts = (config.chapters || []).map((chapter) => {
    const text = el("div", "room__chapter");
    text.append(
      el("p", "room__number", chapter.number),
      el("p", "room__title", chapter.title),
      el("p", "room__text", chapter.text)
    );
    if (room) room.prepend(text);
    return { chapter, text };
  });

  function placeRoom(wall) {
    if (!room) return;
    chapterTexts.forEach(({ chapter, text }) => {
      const side = chapter.from % 2 === 0 ? -1 : 1; // la pared de su primera obra
      const z = cam - (chapter.from + 1 - CHAPTER_AT) * SPACING;
      const opacity = Math.min(clamp((z + 4 * SPACING) / SPACING, 0, 1), clamp(1 - (z + 60) / 200, 0, 1));
      text.style.transform =
        "translate(-50%, -50%) translate3d(" + (side * (wall - 3)).toFixed(1) + "px, -20px, " + z.toFixed(1) + "px) rotateY(" + -side * 90 + "deg)";
      text.style.opacity = opacity.toFixed(3);
    });
    const zEnd = cam - END_WALL;
    roomEnd.style.transform = "translateZ(" + zEnd.toFixed(1) + "px)";
    roomEnd.style.opacity = fog(zEnd).toFixed(3);
    const zBench = cam - BENCH_AT;
    bench.style.transform = "translateZ(" + zBench.toFixed(1) + "px)";
    bench.style.opacity = fog(zBench).toFixed(3);
  }

  /* ---------- 2f. Llegada: se abren las puertas y se encienden las lámparas (v0.12) ---------- */
  /*
    Si el visitante activa el paseo antes de llegar al pasillo, la sala lo
    espera cerrada y a oscuras (.is-closed, .is-unlit). Al llegar:
    1. Las puertas se abren hacia dentro (CSS, 1,9 s).
    2. Las lámparas se encienden una a una, de la más cercana a la más
       lejana (transition-delay = --i · 260 ms), con un clic cada una.
    3. La cámara avanza sola hasta la primera obra, como un travelling.
       Cualquier gesto del visitante (rueda, toque, tecla) lo detiene.
    Una vez por visita a la página. Sin "reducir movimiento" (no hay pasillo).
  */
  const doors = document.querySelector(".doors");
  const LAMP_GAP = 260; // ms entre lámpara y lámpara (= styles.css 7h)
  let arrival = "";     // "" | "armed" (esperando) | "done"
  let dolly = 0;

  function armArrival() {
    if (!doors || arrival || !corridor) return;
    if (window.scrollY > stage.offsetTop + 2) {
      arrival = "done"; // ya está dentro (recarga a mitad de pasillo): sin ceremonia
      return;
    }
    arrival = "armed";
    root.classList.add("is-closed", "is-unlit");
  }

  function disarmArrival() {
    if (arrival !== "armed") return;
    arrival = "";
    root.classList.remove("is-closed", "is-unlit");
  }

  function openDoors() {
    arrival = "done";
    root.classList.remove("is-closed");
    root.classList.add("is-lighting");
    setTimeout(() => {
      root.classList.remove("is-unlit");
      Ambience.lightsOn(works.length, LAMP_GAP / 1000);
    }, 900);
    setTimeout(() => root.classList.remove("is-lighting"), 900 + works.length * LAMP_GAP + 900);

    // Travelling hasta el punto de mirar la primera obra
    const from = window.scrollY;
    const to = stage.offsetTop + ((SPACING - VIEW) / END) * (stage.offsetHeight - window.innerHeight);
    if (to <= from + 4) return;
    const GESTURES = ["wheel", "touchstart", "keydown", "pointerdown"];
    const stop = () => {
      cancelAnimationFrame(dolly);
      dolly = 0;
      GESTURES.forEach((type) => window.removeEventListener(type, stop));
    };
    GESTURES.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    const t0 = performance.now() + 500;
    const DURATION = 2800;
    const frame = (now) => {
      const k = clamp((now - t0) / DURATION, 0, 1);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; // suave al salir y al llegar
      window.scrollTo({ top: from + (to - from) * e, behavior: "instant" });
      if (k < 1) dolly = requestAnimationFrame(frame);
      else stop();
    };
    dolly = requestAnimationFrame(frame);
  }

  /* ---------- 2d. Atmósfera: polvo en el haz de luz ---------- */
  /*
    Partículas finas que flotan muy despacio. Brillan más dentro del haz que
    entra por la ventana (styles.css 7d) y, al caminar, se apartan del punto
    de fuga, como si las atravesaras.
    Rendimiento: 80 puntos, a ~30 fps, solo en el pasillo, con la pestaña a
    la vista y sin "reducir movimiento"; resolución como mucho 1,5×.
  */
  const dust = document.querySelector(".corridor__dust");
  const DUST_COUNT = 80;
  const VANISH = { x: 0.5, y: 0.44 }; // punto de fuga (perspective-origin)
  let motes = [];
  let dustFrame = 0;
  let dustLast = 0;
  let dustCam = 0;

  function spawnMote(anywhere) {
    return {
      x: anywhere ? Math.random() : VANISH.x + (Math.random() - 0.5) * 0.3,
      y: anywhere ? Math.random() : VANISH.y + (Math.random() - 0.3) * 0.3,
      z: 0.3 + Math.random() * 0.7, // cercanía: más cerca = más grande y rápida
      vx: (Math.random() - 0.5) * 0.00025,
      vy: (Math.random() - 0.5) * 0.00018,
    };
  }

  // ¿Cuánto está un punto dentro del haz? (misma forma que el clip-path)
  function inBeam(x, y) {
    if (y < 0.36) return 0;
    const t = (y - 0.36) / 0.64;
    const center = 0.5025 + (0.36 - 0.5025) * t;
    const half = 0.0175 + (0.24 - 0.0175) * t;
    return clamp(1 - Math.abs(x - center) / half, 0, 1);
  }

  function drawDust(now) {
    dustFrame = requestAnimationFrame(drawDust);
    if (now - dustLast < 33) return; // ~30 fps bastan para algo tan lento
    const dt = Math.min(now - dustLast, 100) / 16.7;
    dustLast = now;

    const ctx = dust.getContext("2d");
    const w = dust.width;
    const h = dust.height;
    ctx.clearRect(0, 0, w, h);
    // Leemos el estilo en línea (lo escribe updateDay): es mucho más barato que getComputedStyle
    const rgb = (root.style.getPropertyValue("--sky-low").trim() || "255 220 170").split(/\s+/).join(",");
    const push = (cam - dustCam) * 0.00035; // al caminar, se apartan
    dustCam = cam;

    motes.forEach((m, i) => {
      m.x += m.vx * dt + (m.x - VANISH.x) * push * m.z;
      m.y += m.vy * dt + (m.y - VANISH.y) * push * m.z;
      if (m.x < -0.05 || m.x > 1.05 || m.y < -0.05 || m.y > 1.05) motes[i] = spawnMote(false);
      const glow = (0.12 + 0.6 * inBeam(m.x, m.y)) * (1 - 0.8 * dusk); // sin sol, casi no se ve
      ctx.fillStyle = "rgba(" + rgb + "," + (glow * m.z).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, (0.6 + 1.6 * m.z) * (w / dust.clientWidth), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function startDust() {
    if (!dust || dustFrame || !corridor || reduceMotion.matches || document.hidden) return;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    dust.width = Math.round(dust.clientWidth * scale);
    dust.height = Math.round(dust.clientHeight * scale);
    if (motes.length === 0) motes = Array.from({ length: DUST_COUNT }, () => spawnMote(true));
    dustCam = cam;
    dustFrame = requestAnimationFrame(drawDust);
  }

  function stopDust() {
    cancelAnimationFrame(dustFrame);
    dustFrame = 0;
  }

  document.addEventListener("visibilitychange", () => (document.hidden ? stopDust() : startDust()));
  window.addEventListener("resize", () => {
    stopDust();
    startDust();
  });

  /* ---------- 2c. Detenerse ante la obra ---------- */
  /*
    En el paseo, si te quedas quieto ~2 s delante de una obra, la sala se
    oscurece a su alrededor, la obra queda bajo un foco y aparece su nota.
    En cuanto vuelves a caminar, todo regresa.
  */
  const STILL_MS = 2200;
  const DEEP_MS = 5000; // tras contemplar 5 s más, se entra en el cuadro (solo en el pasillo)
  let stillTimer = 0;
  let deepTimer = 0;
  let focused = -1;
  let focusCam = 0;
  let pulled = -1; // última obra contemplada: se aleja suavemente al reanudar el paseo

  function endContemplation() {
    if (focused < 0) return;
    clearTimeout(deepTimer);
    gallery.children[focused].classList.remove("is-focus");
    root.classList.remove("is-contemplating", "is-immersed");
    focused = -1;
    deepTarget = 0;
    requestDay(); // la obra vuelve a su sitio con suavidad
  }

  function enterPainting(index) {
    if (!corridor || focused !== index || viewer.open) return;
    // Imagen grande: va a llenar la pantalla
    const img = gallery.children[index].querySelector(".work__image");
    img.srcset = srcset(works[index].image, 1920);
    img.sizes = "100vw";
    deepTarget = 1;
    root.classList.add("is-immersed");
    requestDay();
  }

  function watchStillness(offsets) {
    clearTimeout(stillTimer);
    let index = 0;
    offsets.forEach((d, i) => {
      if (Math.abs(d) < Math.abs(offsets[index])) index = i;
    });
    // Cualquier paso (más de 40 px de scroll) despierta de la contemplación
    const stepped = corridor && Math.abs(camTarget - focusCam) > 40;
    if (focused >= 0 && (focused !== index || Math.abs(offsets[focused]) > 0.15 || stepped)) endContemplation();
    if (dismissed >= 0 && (dismissed !== index || stepped || !corridor)) dismissed = -1;
    if (Math.abs(offsets[index]) > 0.15 || viewer.open || dismissed === index) return;
    stillTimer = setTimeout(() => {
      if (!walking || viewer.open || focused === index) return;
      focused = pulled = index;
      focusCam = camTarget;
      gallery.children[index].classList.add("is-focus");
      root.classList.add("is-contemplating");
      requestDay(); // empieza el acercamiento
      clearTimeout(deepTimer);
      deepTimer = setTimeout(() => enterPainting(index), DEEP_MS);
    }, STILL_MS);
  }

  // Esc sale de la contemplación (y del cuadro) sin tener que hacer scroll.
  // No vuelve a empezar con esa obra hasta que des un paso.
  let dismissed = -1;
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || focused < 0 || viewer.open) return;
    dismissed = focused;
    endContemplation();
  });

  // Lleva el scroll al punto desde el que se mira la obra `index`
  function scrollToWork(index) {
    if (corridor) {
      const target = ((index + 1) * SPACING - VIEW) / END;
      const range = stage.offsetHeight - window.innerHeight;
      window.scrollTo({ top: stage.offsetTop + target * range, behavior: "auto" });
      lastCam = cam = camTarget = target * END; // saltar: sin pasos ni inercia
      camTime = 0;
    } else {
      gallery.children[index].scrollIntoView({ block: "center" });
    }
  }

  function updateDay(now) {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

    let i = 0;
    while (i < DAY.length - 2 && p > DAY[i + 1].t) i++;
    const a = DAY[i];
    const b = DAY[i + 1];
    const t = clamp((p - a.t) / (b.t - a.t), 0, 1);

    const wall = mix(a.wall, b.wall, t).map(Math.round);
    let light = mix(a.light, b.light, t);

    // Mientras la cámara se desliza, pedimos otro fotograma
    // Al llegar al pasillo con la sala cerrada, se abren las puertas (2f)
    if (arrival === "armed" && corridor && !root.classList.contains("is-waiting") && window.scrollY >= stage.offsetTop - window.innerHeight * 0.1) openDoors();
    if (corridor && placeWorks(typeof now === "number" ? now : performance.now())) requestDay();
    // Cada obra tiñe un poco la luz cuando está cerca del centro de la pantalla
    const near = nearestWork();
    if (walking) watchStillness(near.offsets);
    if (near.strength > 0) light = mix(light, near.aura, AURA_MIX * near.strength);
    light = light.map(Math.round);
    // En el pasillo, el sonido va en el espacio (placeWorks → Ambience.field)
    if (viewer.open || !corridor) Ambience.play(viewer.open ? works[current].ambience : near.ambience);

    // Cae la noche: al pasar la hora, se encienden los focos (5 min de margen al volver, sin parpadeos)
    if (NIGHT_MIN !== null) {
      const minute = lerp(START_MIN, END_MIN, p);
      // La luz natural se va apagando en los 35 min anteriores (velo .corridor__dusk)
      dusk = clamp((minute - (NIGHT_MIN - 35)) / 35, 0, 1);
      root.style.setProperty("--dusk", dusk.toFixed(3));
      const on = isNight ? minute > NIGHT_MIN - 5 : minute >= NIGHT_MIN;
      if (on !== isNight) {
        isNight = on;
        root.classList.toggle("is-night", on);
        Ambience.setNight(on);
      }
    }
    const sun = mix(a.sun, b.sun, t);
    const shadow = mix(a.shadow, b.shadow, t);

    const s = root.style;
    s.setProperty("--day", p.toFixed(4));
    s.setProperty("--wall-rgb", wall.join(" "));
    s.setProperty("--light-rgb", light.join(" "));
    s.setProperty("--light-a", lerp(a.a, b.a, t).toFixed(3));
    s.setProperty("--sun-x", sun[0].toFixed(1) + "%");
    s.setProperty("--sun-y", sun[1].toFixed(1) + "%");
    s.setProperty("--shadow-x", shadow[0].toFixed(1) + "px");
    s.setProperty("--shadow-y", shadow[1].toFixed(1) + "px");
    s.setProperty("--shadow-blur", shadow[2].toFixed(1) + "px");
    // Cielo de la ventana del pasillo (si la configuración lo trae)
    if (a.sky && b.sky) {
      s.setProperty("--sky-top", mix(a.sky[0], b.sky[0], t).map(Math.round).join(" "));
      s.setProperty("--sky-low", mix(a.sky[1], b.sky[1], t).map(Math.round).join(" "));
    }

    if (clock) {
      const minutes = Math.round(lerp(START_MIN, END_MIN, p) / 5) * 5;
      clock.textContent = pad(Math.floor(minutes / 60)) + ":" + pad(minutes % 60);
    }
  }

  function requestDay() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateDay); // como mucho una actualización por fotograma
    }
  }

  window.addEventListener("scroll", requestDay, { passive: true });
  window.addEventListener("resize", requestDay);
  updateDay();

  /* ---------- 3. Las obras se iluminan al llegar ---------- */

  const items = Array.from(gallery.children);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-lit");
            observer.unobserve(entry.target); // se enciende una vez y se queda
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add("is-lit"));
  }

  /* ---------- 4. Visor ---------- */

  function render(index, options) {
    const work = works[index];
    const quick = options && options.quickSrc; // imagen ya cargada, para la transición
    current = index;

    if (quick) {
      ui.image.removeAttribute("srcset");
      ui.image.src = quick;
    } else {
      ui.image.src = imageUrl(work.image, 960);
      ui.image.srcset = srcset(work.image, 1920);
    }
    ui.image.sizes = "(min-width: 60rem) calc(100vw - 31rem), 100vw";
    ui.image.alt = work.alt;
    ui.image.width = work.image.width;
    ui.image.height = work.image.height;

    viewer.style.setProperty("--aura-rgb", work.aura.join(" "));
    Ambience.play(work.ambience);

    ui.count.textContent = "Obra " + (index + 1) + " de " + works.length;
    ui.title.textContent = work.title;
    ui.original.textContent = work.originalTitle;
    ui.note.textContent = work.note;

    ui.meta.replaceChildren();
    [
      ["Artista", work.artist],
      ["Fecha", work.date],
      ["Técnica", work.medium],
      ["Origen", work.origin],
      ["Colección", config.collection],
      ["Imagen", work.image.license],
    ].forEach(([term, value]) => {
      ui.meta.append(el("dt", "", term), el("dd", "", value));
    });
    // Línea de crédito oficial del museo, citada en inglés y marcada como tal
    const creditValue = el("dd", "viewer__credit");
    const credit = el("span", "", work.credit);
    credit.lang = "en";
    creditValue.append(credit);
    ui.meta.append(el("dt", "", "Procedencia"), creditValue);

    ui.links.replaceChildren();
    const museum = el("a", "", "Ficha en el museo");
    museum.href = config.museumUrl.replace("{id}", work.museumId);
    const source = el("a", "", "Archivo de la imagen");
    source.href = "https://commons.wikimedia.org/wiki/File:" + work.image.file;
    [museum, source].forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener";
      a.append(el("span", "visually-hidden", " (se abre en otra pestaña)"));
    });
    ui.links.append(museum, source);

    sharpened = -1;
    resetZoom(false);
    renderDetails(work);

    ui.prev.disabled = index === 0;
    ui.next.disabled = index === works.length - 1;

    history.replaceState(null, "", "#" + work.slug);
  }

  /* ---------- 4b. Mirar de cerca ---------- */
  /*
    La imagen se mueve con translate + scale (origen en su esquina superior
    izquierda). zoom.s es el aumento; zoom.x y zoom.y, el desplazamiento en px.
    Para acercarse a un punto P sin que "se escape": x' = P - (P - x) · s'/s.
  */
  const MAX_ZOOM = 5;
  const zoom = { s: 1, x: 0, y: 0 };

  function applyZoom(animate) {
    const w = ui.image.offsetWidth;
    const h = ui.image.offsetHeight;
    zoom.s = clamp(zoom.s, 1, MAX_ZOOM);
    zoom.x = clamp(zoom.x, w - w * zoom.s, 0); // nunca deja ver el hueco
    zoom.y = clamp(zoom.y, h - h * zoom.s, 0);
    ui.image.classList.toggle("is-animated", Boolean(animate));
    ui.image.style.transform =
      zoom.s === 1 ? "" : "translate(" + zoom.x + "px, " + zoom.y + "px) scale(" + zoom.s + ")";
    ui.frame.classList.toggle("is-zoomed", zoom.s > 1);
    if (zoom.s > 1.5) sharpen();
  }

  // Al acercarse, cargamos una versión de 3840 px (si existe) y la cambiamos
  // solo cuando ya está descargada, para que no parpadee.
  let sharpened = -1;
  function sharpen() {
    const index = current;
    const image = works[index].image;
    if (sharpened === index || image.width < 3840) return;
    sharpened = index;
    const big = new Image();
    big.src = imageUrl(image, 3840);
    big.decode().then(() => {
      if (current !== index) return;
      ui.image.removeAttribute("srcset");
      ui.image.src = big.src;
    }, () => {});
  }

  function resetZoom(animate) {
    zoom.s = 1;
    zoom.x = 0;
    zoom.y = 0;
    applyZoom(animate);
  }

  function zoomAt(px, py, factor, animate) {
    const next = clamp(zoom.s * factor, 1, MAX_ZOOM);
    zoom.x = px - (px - zoom.x) * (next / zoom.s);
    zoom.y = py - (py - zoom.y) * (next / zoom.s);
    zoom.s = next;
    applyZoom(animate);
    clearDetail();
  }

  function zoomCenter(factor) {
    zoomAt(ui.image.offsetWidth / 2, ui.image.offsetHeight / 2, factor, true);
  }

  // Centra el punto (x %, y %) de la obra con el aumento indicado
  function goToDetail(detail) {
    const w = ui.image.offsetWidth;
    const h = ui.image.offsetHeight;
    zoom.s = detail.zoom;
    zoom.x = w / 2 - (detail.x / 100) * w * zoom.s;
    zoom.y = h / 2 - (detail.y / 100) * h * zoom.s;
    applyZoom(true);
  }

  // Botones "Mirar de cerca": uno por detalle y "Obra entera" para volver
  function renderDetails(work) {
    ui.details.replaceChildren();
    ui.detailNote.textContent = "";
    const choices = [{ label: "Obra entera" }].concat(work.details || []);
    choices.forEach((detail, i) => {
      const button = el("button", "details__button", detail.label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(i === 0));
      button.addEventListener("click", () => {
        ui.details.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        // En móvil la imagen queda arriba: la traemos a la vista si no se ve
        if (ui.frame.getBoundingClientRect().top < 0) {
          ui.frame.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
        }
        if (detail.note) {
          goToDetail(detail);
          ui.detailNote.textContent = detail.note;
        } else {
          resetZoom(true);
          ui.detailNote.textContent = "";
        }
      });
      const li = el("li");
      li.append(button);
      ui.details.append(li);
    });
  }

  // Zoom libre: ningún detalle queda marcado
  function clearDetail() {
    ui.details.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === 0 && zoom.s === 1)));
    ui.detailNote.textContent = "";
  }

  // Rueda, arrastre, pellizco y doble clic/toque sobre la imagen
  const pointers = new Map();
  let pinch = 0;
  const local = (x, y) => {
    const box = ui.frame.getBoundingClientRect();
    return [x - box.left, y - box.top];
  };

  ui.frame.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const [px, py] = local(event.clientX, event.clientY);
      zoomAt(px, py, Math.exp(-event.deltaY * 0.0015));
    },
    { passive: false }
  );

  ui.frame.addEventListener("pointerdown", (event) => {
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (zoom.s > 1 || pointers.size === 2) ui.frame.setPointerCapture(event.pointerId);
  });

  ui.frame.addEventListener("pointermove", (event) => {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1 && zoom.s > 1) {
      zoom.x += event.clientX - prev.x;
      zoom.y += event.clientY - prev.y;
      applyZoom(false);
    } else if (pointers.size === 2) {
      const [a, b] = Array.from(pointers.values());
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) {
        const [px, py] = local((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomAt(px, py, distance / pinch);
      }
      pinch = distance;
    }
  });

  const release = (event) => {
    pointers.delete(event.pointerId);
    pinch = 0;
  };
  ui.frame.addEventListener("pointerup", release);
  ui.frame.addEventListener("pointercancel", release);

  ui.frame.addEventListener("dblclick", (event) => {
    if (zoom.s > 1) {
      resetZoom(true);
      clearDetail();
    } else {
      const [px, py] = local(event.clientX, event.clientY);
      zoomAt(px, py, 2.5, true);
    }
  });

  window.addEventListener("resize", () => viewer.open && applyZoom(false));

  // Tras la transición, pedimos la versión grande de la imagen
  function upgradeImage(index) {
    ui.image.srcset = srcset(works[index].image, 1920);
  }

  const canTransition = () => typeof document.startViewTransition === "function" && !reduceMotion.matches;

  function openViewer(index) {
    const thumb = thumbOf(index);
    gallery.children[index].classList.add("is-lit");

    if (!canTransition() || !thumb.complete || viewer.open) {
      render(index);
      if (!viewer.open) viewer.showModal();
      ui.close.focus();
      return;
    }

    // La miniatura y la imagen del visor comparten nombre: el navegador anima
    // una hasta la otra.
    thumb.style.viewTransitionName = "artwork";
    const transition = document.startViewTransition(() => {
      thumb.style.viewTransitionName = "";
      render(index, { quickSrc: thumb.currentSrc });
      ui.image.style.viewTransitionName = "artwork";
      viewer.showModal();
      ui.close.focus();
    });
    transition.ready.catch(() => {}); // si el navegador la omite (pestaña oculta), no es un error
    transition.finished.finally(() => {
      ui.image.style.viewTransitionName = "";
      upgradeImage(index);
    });
  }

  function afterClose() {
    history.replaceState(null, "", location.pathname + location.search);
    scrollToWork(current);
    buttonOf(current).focus({ preventScroll: true });
    requestDay(); // devuelve luz y sonido a la obra que queda en pantalla
  }

  function closeViewer() {
    if (!viewer.open) return;
    resetZoom(false); // la obra vuelve entera a su sitio
    const thumb = thumbOf(current);

    if (!canTransition()) {
      viewer.close();
      afterClose();
      return;
    }

    ui.image.style.viewTransitionName = "artwork";
    const transition = document.startViewTransition(() => {
      ui.image.style.viewTransitionName = "";
      viewer.close();
      afterClose();
      thumb.style.viewTransitionName = "artwork";
    });
    transition.ready.catch(() => {}); // si el navegador la omite (pestaña oculta), no es un error
    transition.finished.finally(() => {
      thumb.style.viewTransitionName = "";
    });
  }

  function step(delta) {
    const target = current + delta;
    if (target < 0 || target >= works.length) return;
    render(target);
    gallery.children[target].classList.add("is-lit");
    const fallback = delta < 0 ? ui.next : ui.prev;
    if (document.activeElement && document.activeElement.disabled) fallback.focus();
  }

  ui.prev.addEventListener("click", () => step(-1));
  ui.next.addEventListener("click", () => step(1));
  ui.close.addEventListener("click", closeViewer);

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
    if (event.key === "+" || event.key === "=") zoomCenter(1.5);
    if (event.key === "-") zoomCenter(1 / 1.5);
  });

  // Esc: usamos nuestro cierre (con transición) en lugar del del navegador
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeViewer();
  });

  /* ---------- 5. Sonido de sala ---------- */
  /*
    Apagado por defecto. Dos botones (en la página y en el visor) que
    comparten estado; el audio solo arranca tras un clic del visitante.
  */
  const soundButtons = Array.from(document.querySelectorAll("[data-sound]"));

  function setSound(on) {
    Ambience.setEnabled(on);
    soundButtons.forEach((b) => b.setAttribute("aria-pressed", String(on)));
  }

  if (Ambience.supported) {
    soundButtons.forEach((button) => {
      button.hidden = false;
      button.addEventListener("click", () => setSound(!Ambience.isEnabled()));
    });
  }

  /* ---------- 5b. Modo paseo ---------- */
  const walkButton = document.querySelector("[data-walk]");
  const WALK_KEY = "artspace-walk";
  root.style.setProperty("--works", works.length);

  function setWalking(on) {
    // Mantenemos a la vista la obra que estaba más cerca (si había alguna)
    const before = nearestWork().offsets;
    const anchor = before.reduce((best, d, i) => (Math.abs(d) < Math.abs(before[best]) ? i : best), 0);
    const keep = Math.abs(before[anchor]) < 1;

    walking = on;
    corridor = on && !reduceMotion.matches;
    endContemplation();
    root.classList.toggle("is-walking", walking);
    root.classList.toggle("is-corridor", corridor);
    if (walkButton) walkButton.setAttribute("aria-pressed", String(walking));
    if (!corridor) clearPlacement();
    if (corridor) items.forEach((item) => item.classList.add("is-lit"));
    if (corridor) startDust();
    else stopDust();
    if (corridor) armArrival();
    else disarmArrival();
    try { sessionStorage.setItem(WALK_KEY, on ? "1" : ""); } catch (e) { /* sin almacenamiento */ }

    if (keep) scrollToWork(anchor);
    updateDay();
  }

  if (walkButton) {
    walkButton.hidden = false;
    walkButton.addEventListener("click", () => setWalking(!walking));
  }

  // En el pasillo, al llegar con el tabulador a una obra, caminamos hasta ella
  gallery.addEventListener("focusin", (event) => {
    if (!corridor) return;
    const item = event.target.closest(".work");
    if (item) scrollToWork(Array.from(gallery.children).indexOf(item));
  });

  // Si cambia la preferencia de movimiento con el paseo activo, rehacemos el modo
  reduceMotion.addEventListener("change", () => walking && setWalking(true));

  // El paseo se recuerda durante la visita (misma pestaña)
  try { if (sessionStorage.getItem(WALK_KEY)) setWalking(true); } catch (e) { /* sin almacenamiento */ }

  /* ---------- 6. La luz responde a ti ---------- */
  /*
    look.x y look.y (de −1 a 1) dicen hacia dónde "mira" el visitante:
    posición del ratón o inclinación del móvil. El CSS desplaza un poco el
    foco de luz hacia ahí y las sombras de los cuadros hacia el lado contrario.
    Se suaviza (lerp) para que la luz "persiga" al visitante sin brusquedad.
  */
  let lookFrame = 0;
  let lookTime = 0;

  function easeLook(now) {
    // Suavizado por tiempo, no por fotograma: igual a 60 Hz que a 144 Hz
    const dt = lookTime ? Math.min(now - lookTime, 100) : 16.7;
    lookTime = now;
    const k = 1 - Math.pow(0.94, dt / 16.7);
    look.x = lerp(look.x, look.tx, k);
    look.y = lerp(look.y, look.ty, k);
    root.style.setProperty("--look-x", look.x.toFixed(3));
    root.style.setProperty("--look-y", look.y.toFixed(3));
    applyLook();
    const moving = Math.abs(look.x - look.tx) + Math.abs(look.y - look.ty) > 0.002;
    lookFrame = moving ? requestAnimationFrame(easeLook) : 0;
    if (!moving) lookTime = 0;
  }

  /*
    Mirar alrededor (solo en el pasillo). Girar la cabeza = girar el mundo
    alrededor de la cámara: .corridor y .gallery rotan con el origen en el
    ojo (styles.css 7d: translateZ(P) rotate… translateZ(−P)). Lo que está
    "en el infinito" (fondo, ventana, haz, polvo) no gira: se desplaza
    P · tan(ángulo), igual que el punto de fuga.
    Al contemplar y al entrar en el cuadro, la mirada se va centrando.
  */
  const YAW_MAX = 12;   // grados a izquierda y derecha
  const PITCH_MAX = 6;  // grados arriba y abajo

  function applyLook() {
    if (!corridor) return;
    const free = Math.max(0.05, 1 - 0.5 * smoothstep(pull) - 0.5 * smoothstep(deep));
    const yaw = look.x * YAW_MAX * free;
    const pitch = -look.y * PITCH_MAX * free;
    const rad = Math.PI / 180;
    const s = root.style;
    s.setProperty("--yaw", yaw.toFixed(2) + "deg");
    s.setProperty("--pitch", pitch.toFixed(2) + "deg");
    s.setProperty("--vx", (-Math.tan(yaw * rad) * PERSPECTIVE).toFixed(1) + "px");
    s.setProperty("--vy", (Math.tan(pitch * rad) * PERSPECTIVE).toFixed(1) + "px");
    Ambience.listen(yaw * rad, pitch * rad); // el sonido gira contigo
  }

  function setLook(x, y) {
    look.tx = clamp(x, -1, 1);
    look.ty = clamp(y, -1, 1);
    if (!lookFrame) lookFrame = requestAnimationFrame(easeLook);
  }

  // Inclinación del móvil: gamma = izquierda/derecha; beta = adelante/atrás
  // (sostenido a unos 45°)
  function onTilt(event) {
    if (event.gamma === null) return;
    setLook(event.gamma / 25, (event.beta - 45) / 25);
  }

  let tiltOn = false;
  function startTilt() {
    if (tiltOn || reduceMotion.matches || !("DeviceOrientationEvent" in window)) return;
    const permission = window.DeviceOrientationEvent.requestPermission;
    if (typeof permission === "function") {
      // iPhone: hay que pedir permiso, y solo se puede dentro de un clic
      permission().then((state) => {
        if (state === "granted") window.addEventListener("deviceorientation", onTilt);
      }, () => {});
    } else {
      window.addEventListener("deviceorientation", onTilt);
    }
    tiltOn = true;
  }

  if (!reduceMotion.matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;
        setLook((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
      },
      { passive: true }
    );
    // Android y otros: la inclinación no necesita permiso
    if (window.matchMedia("(pointer: coarse)").matches && !window.DeviceOrientationEvent?.requestPermission) startTilt();
  }

  /* ---------- 7. Umbral: la puerta de la sala ---------- */
  /*
    La entrada: título, una frase y un botón "Entrar" (el sonido es una casilla,
    marcada por defecto). Ese clic es el "gesto" que los navegadores exigen
    para el audio y para la inclinación en iPhone. No aparece si llega con un
    enlace directo a una obra o si ya entró en esta pestaña.
  */
  const threshold = document.querySelector("[data-threshold]");
  const ENTERED = "artspace-entered";
  const remember = {
    get: () => { try { return sessionStorage.getItem(ENTERED); } catch (e) { return "1"; } },
    set: () => { try { sessionStorage.setItem(ENTERED, "1"); } catch (e) { /* sin almacenamiento */ } },
  };

  // v0.13: un solo botón. Entrar = paseo (pasillo 3D si no se pide reducir movimiento);
  // al apagarse la entrada quedan las puertas de la sala, que se abren solas (2f).
  function enter(withSound, toRoom = true) {
    remember.set();
    if (withSound && Ambience.supported) setSound(true);
    setWalking(toRoom); // "o ver el catálogo": sin paseo (v0.14)
    startTilt();
    const open = () => {
      threshold.close();
      root.classList.remove("is-waiting");
      document.querySelector(".intro__title").focus({ preventScroll: true });
      if (corridor) window.scrollTo({ top: stage.offsetTop, behavior: "instant" });
      requestDay(); // ya sin la entrada delante: se abren las puertas
    };
    if (reduceMotion.matches) open();
    else {
      threshold.classList.add("is-leaving");
      setTimeout(open, 1100); // = lo que dura la salida en styles.css (7b)
    }
  }

  if (threshold && !location.hash && !remember.get()) {
    root.classList.add("is-waiting");
    threshold.showModal();
    const soundChoice = threshold.querySelector("[data-enter-sound]");
    threshold.querySelector("[data-enter]").addEventListener("click", () => enter(!!soundChoice && soundChoice.checked));
    const toCatalog = threshold.querySelector("[data-enter-catalog]");
    if (toCatalog) toCatalog.addEventListener("click", () => enter(!!soundChoice && soundChoice.checked, false));
    if (!Ambience.supported) threshold.querySelector("[data-enter-sound-label]").hidden = true;
    // Esc: entrar en silencio
    threshold.addEventListener("cancel", (event) => {
      event.preventDefault();
      enter(false);
    });
  }

  /* ---------- 8. Enlaces ---------- */

  function openFromHash() {
    const index = works.findIndex((w) => "#" + w.slug === location.hash);
    if (index >= 0) openViewer(index);
  }

  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  document.querySelectorAll("[data-back-to-top]").forEach((back) => {
    back.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      document.querySelector(".skip-link").focus({ preventScroll: true });
    });
  });

  /* ---------- 9. Catálogo (v0.14) ---------- */
  // "Entrar a la sala": del catálogo al pasillo, por las puertas (2f)
  const enterRoom = document.querySelector("[data-enter-room]");
  if (enterRoom) {
    enterRoom.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setWalking(true);
      startTilt();
      if (corridor) window.scrollTo({ top: stage.offsetTop, behavior: "instant" });
      requestDay();
    });
  }
  const count = document.querySelector(".catalog-head .pill span");
  if (count) count.textContent = works.length;
})();
