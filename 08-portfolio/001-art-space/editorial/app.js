/*
  ART SPACE · modo editorial — "Luz de tarde"
  1. Pinta una ficha por obra a partir de window.ARTWORKS (artworks.js).
  2. EL DÍA PASA: traduce el scroll en una hora y mueve la luz de la sala.
  3. Ilumina cada obra cuando llegas a ella.
  4. Visor (<dialog>) con transición miniatura → obra y navegación por teclado.
  5. Enlace directo a una obra (#slug).
*/
(function () {
  "use strict";

  const works = window.ARTWORKS || [];
  const gallery = document.querySelector("[data-gallery]");
  const viewer = document.querySelector("[data-viewer]");
  if (!gallery || !viewer || works.length === 0) return;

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

    const frame = el("figure", "work__frame");
    const img = el("img", "work__image");
    img.src = imageUrl(work.image, 960);
    img.srcset = srcset(work.image, 1280);
    img.sizes = isPortrait ? "(min-width: 48rem) 40vw, 100vw" : "(min-width: 48rem) 65vw, 100vw";
    img.alt = work.alt;
    img.width = work.image.width;
    img.height = work.image.height;
    img.style.setProperty("--ratio", work.image.width + " / " + work.image.height);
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
    const cta = el("span", "work__cta", "Ver de cerca");
    cta.setAttribute("aria-hidden", "true");
    caption.append(cta);

    item.append(frame, caption);
    gallery.append(item);
  });

  /* ---------- 2. El día pasa ---------- */
  /*
    Tres "fotografías" de la luz de la sala. Según el avance del scroll (0 → 1)
    mezclamos los valores de la más cercana a la siguiente.
      wall:   color de la pared (RGB)
      light:  color de la luz (RGB) y su intensidad (a)
      sun:    posición del foco de luz en la pantalla (% x, % y)
      shadow: desplazamiento y desenfoque de la sombra de los cuadros (px)
    Al bajar el sol, la luz se desplaza a la derecha, se vuelve más cálida y
    las sombras se alargan hacia el lado contrario.
  */
  const DAY = [
    { t: 0.0, wall: [243, 239, 231], light: [255, 232, 196], a: 0.38, sun: [8, -12], shadow: [8, 20, 36] },
    { t: 0.55, wall: [242, 233, 218], light: [255, 190, 120], a: 0.5, sun: [60, -4], shadow: [-6, 22, 44] },
    { t: 1.0, wall: [232, 224, 214], light: [238, 146, 118], a: 0.42, sun: [98, 18], shadow: [-26, 16, 56] },
  ];
  const START_MIN = 16 * 60; // 16:00
  const END_MIN = 20 * 60 + 30; // 20:30

  const clock = document.querySelector("[data-clock]");
  let ticking = false;

  function mix(a, b, t) {
    return a.map((v, i) => lerp(v, b[i], t));
  }

  function updateDay() {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

    let i = 0;
    while (i < DAY.length - 2 && p > DAY[i + 1].t) i++;
    const a = DAY[i];
    const b = DAY[i + 1];
    const t = clamp((p - a.t) / (b.t - a.t), 0, 1);

    const wall = mix(a.wall, b.wall, t).map(Math.round);
    const light = mix(a.light, b.light, t).map(Math.round);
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
      ["Colección", "Art Institute of Chicago"],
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
    museum.href = "https://www.artic.edu/artworks/" + work.aicId;
    const source = el("a", "", "Archivo de la imagen");
    source.href = "https://commons.wikimedia.org/wiki/File:" + work.image.file;
    [museum, source].forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener";
      a.append(el("span", "visually-hidden", " (se abre en otra pestaña)"));
    });
    ui.links.append(museum, source);

    ui.prev.disabled = index === 0;
    ui.next.disabled = index === works.length - 1;

    history.replaceState(null, "", "#" + work.slug);
  }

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
    transition.finished.finally(() => {
      ui.image.style.viewTransitionName = "";
      upgradeImage(index);
    });
  }

  function afterClose() {
    history.replaceState(null, "", location.pathname + location.search);
    const item = gallery.children[current];
    item.scrollIntoView({ block: "center" });
    buttonOf(current).focus({ preventScroll: true });
  }

  function closeViewer() {
    if (!viewer.open) return;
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
  });

  // Esc: usamos nuestro cierre (con transición) en lugar del del navegador
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeViewer();
  });

  /* ---------- 5. Enlaces ---------- */

  function openFromHash() {
    const index = works.findIndex((w) => "#" + w.slug === location.hash);
    if (index >= 0) openViewer(index);
  }

  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  const back = document.querySelector("[data-back-to-top]");
  if (back) {
    back.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      document.querySelector(".skip-link").focus({ preventScroll: true });
    });
  }
})();
