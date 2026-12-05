/*
  ART SPACE · modo editorial
  1. Pinta una ficha por obra a partir de window.ARTWORKS (artworks.js).
  2. Abre cada obra en un visor (<dialog>) con navegación por teclado.
  3. Recuerda la obra abierta en la URL (#slug) para poder compartirla.
*/
(function () {
  "use strict";

  const works = window.ARTWORKS || [];
  const gallery = document.querySelector("[data-gallery]");
  const viewer = document.querySelector("[data-viewer]");
  if (!gallery || !viewer || works.length === 0) return;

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

  let current = -1;       // índice de la obra abierta
  let lastTrigger = null; // botón que abrió el visor (para devolverle el foco)

  /* ---------- Utilidades ---------- */

  // Wikimedia Commons sirve miniaturas en anchos fijos.
  const SIZES = [500, 960, 1280, 1920];

  function imageUrl(image, width) {
    return (
      "https://upload.wikimedia.org/wikipedia/commons/thumb/" +
      image.path + "/" + image.file + "/" + width + "px-" + image.file
    );
  }

  // Solo pedimos tamaños que no superen el original (Commons no amplía).
  function srcset(image, maxWidth) {
    return SIZES.filter((w) => w <= image.width && w <= maxWidth)
      .map((w) => imageUrl(image, w) + " " + w + "w")
      .join(", ");
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /* ---------- 1. Recorrido ---------- */

  works.forEach((work, index) => {
    const isPortrait = work.image.height > work.image.width;

    const item = el("li", "work" + (isPortrait ? " work--portrait" : ""));
    item.id = work.slug;

    const frame = el("figure", "work__frame");
    const img = el("img", "work__image");
    img.src = imageUrl(work.image, 960);
    img.srcset = srcset(work.image, 1280);
    img.sizes = isPortrait
      ? "(min-width: 48rem) 40vw, 100vw"
      : "(min-width: 48rem) 65vw, 100vw";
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
    open.addEventListener("click", () => openViewer(index, open));
    heading.append(open);
    caption.append(heading);

    caption.append(el("p", "work__meta", work.artist + " · " + work.date));
    const cta = el("span", "work__cta", "Ver de cerca");
    cta.setAttribute("aria-hidden", "true");
    caption.append(cta);

    item.append(frame, caption);
    gallery.append(item);
  });

  /* ---------- 2. Visor ---------- */

  function render(index) {
    const work = works[index];
    current = index;

    ui.image.src = imageUrl(work.image, 960);
    ui.image.srcset = srcset(work.image, 1920);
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

    // La línea de crédito es el texto oficial del museo: se cita en su idioma
    // original y se marca con lang="en" para que los lectores de pantalla la
    // pronuncien bien.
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

  function openViewer(index, trigger) {
    lastTrigger = trigger || null;
    render(index);
    if (!viewer.open) viewer.showModal();
    ui.close.focus();
  }

  function step(delta) {
    const target = current + delta;
    if (target < 0 || target >= works.length) return;
    render(target);
    // Si el botón pulsado queda desactivado, movemos el foco al otro
    const fallback = delta < 0 ? ui.next : ui.prev;
    if (document.activeElement && document.activeElement.disabled) fallback.focus();
  }

  ui.prev.addEventListener("click", () => step(-1));
  ui.next.addEventListener("click", () => step(1));
  ui.close.addEventListener("click", () => viewer.close());

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // Al cerrar (botón o tecla Esc): limpiar la URL y devolver el foco
  viewer.addEventListener("close", () => {
    history.replaceState(null, "", location.pathname + location.search);
    // Volvemos a la obra que se estaba viendo (puede no ser la que se abrió)
    const item = document.getElementById(works[current].slug);
    const button = (item && item.querySelector(".work__open")) || lastTrigger;
    if (button) {
      button.focus({ preventScroll: true });
      item.scrollIntoView({ block: "center" });
    }
    lastTrigger = null;
  });

  /* ---------- 3. Enlace directo a una obra (#slug) ---------- */

  function openFromHash() {
    const index = works.findIndex((w) => "#" + w.slug === location.hash);
    if (index < 0) return;
    const button = document.querySelector("#" + works[index].slug + " .work__open");
    openViewer(index, button);
  }

  openFromHash();                                       // al cargar la página
  window.addEventListener("hashchange", openFromHash);  // al seguir un enlace #obra
})();
