/*
  HABITAT · capa WebGL (Three.js r187, MIT) — D-026, D-029, D-030, D-038

  La maqueta CSS (app.js) sigue siendo la fuente de verdad: cámara, vistas, recorrido,
  rótulos, clics y accesibilidad. Esta capa dibuja ENCIMA la misma casa con materiales
  reales (texturas CC0 de Poly Haven), sombras suaves y luz física.

  Truco central: la cámara de Three.js reproduce EXACTAMENTE la proyección CSS
  (perspective 2600px, origen 50% 35%, matriz del div .world leída en cada fotograma).
  Por eso la escena WebGL y la CSS coinciden píxel a píxel y todo lo que ya hacía
  app.js (transiciones, giro con arrastre, rótulos, clic en estancias) sigue valiendo.

  Vista "Dentro" (D-029, solo WebGL): la cámara deja de copiar la CSS, vuela desde la
  maqueta hasta la altura de los ojos (1,6 m) y los muros suben alrededor. Se mira
  arrastrando, se anda con flechas/WASD (con colisión contra los muros) y tocando el
  suelo se va a ese punto. La hora, la fecha y la planta siguen en los mismos controles.

  Recorrido guiado (D-038): la rueda del ratón lleva la cámara por una ruta de house.js
  (tour) que pasa por todas las plantas; arrastrar mira alrededor sin salirse de ella.

  Ejes: plano (x este, y sur) → Three.js (x este, y norte, z arriba), en metros.
  Si no hay WebGL (o con ?css en la URL) no se carga nada y se queda la maqueta CSS.
*/
import * as THREE from "three";
import { RoomEnvironment } from "./vendor/three/RoomEnvironment.js";

const App = window.Habitat;
if (App && !new URLSearchParams(location.search).has("css")) main();

function main() {
  const { H, view, world, U, PERSP } = App;
  // ?shot = modo captura (dossier): sin fundido ni animaciones, todo en su estado final
  const shot = new URLSearchParams(location.search).has("shot");
  if (shot) document.documentElement.classList.add("is-shot");
  const reduceMotion = shot || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rad = (d) => (d * Math.PI) / 180;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  /* 1. Renderizador ---------------------------------------------------- */
  const canvas = document.createElement("canvas");
  canvas.className = "gl";
  canvas.setAttribute("aria-hidden", "true");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    console.info("[HABITAT] Sin WebGL: se queda la maqueta CSS.", e);
    return;
  }
  // Equipos modestos (móvil, ≤ 4 núcleos): menos píxeles y sombras más pequeñas
  const low = matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
  renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // r187: PCFSoft ya no existe; PCF + radius difumina el borde
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0); // el cielo es el degradado CSS de detrás
  view.prepend(canvas);
  // Velo para pasar de una estancia a otra sin atravesar muros
  const veil = document.createElement("div");
  veil.className = "gl-veil";
  veil.setAttribute("aria-hidden", "true");
  canvas.after(veil);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  // Niebla siempre presente (cambiarla de nula a activa recompilaría los materiales):
  // fuera de la casa está tan lejos que no se ve; dentro funde el horizonte con el cielo
  scene.fog = new THREE.Fog(0xf3ece0, 1e5, 1e5 + 1);

  /* 2. Materiales (texturas CC0, 1K) ----------------------------------- */
  const manager = new THREE.LoadingManager();
  const loader = new THREE.TextureLoader(manager);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  let dirty = true;
  const tex = (name, srgb = true) => {
    const t = loader.load(`textures/${name}.jpg`, () => (dirty = true));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = aniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // tile = metros reales que cubre la textura (dato de Poly Haven); las UV se calculan en metros
  const std = (o) => {
    const m = new THREE.MeshStandardMaterial({ color: o.color ?? 0xffffff, roughness: o.rough ?? 0.9, metalness: 0 });
    if (o.map) m.map = tex(o.map);
    if (o.nor) { m.normalMap = tex(o.nor, false); m.normalScale.set(o.ns ?? 0.8, o.ns ?? 0.8); }
    if (o.flat) m.flatShading = true;
    m.userData.tile = o.tile ?? 1;
    return m;
  };
  const stuccoMap = "white_stucco_02_diff_1k";
  const M = {
    stucco: std({ map: stuccoMap, tile: 1.8, color: 0xfbf8f2, rough: 0.93 }),
    stuccoInt: std({ map: stuccoMap, tile: 1.8, color: 0xf1ebe1, rough: 0.95 }),
    poche: std({ color: 0x5b544b, rough: 1 }),
    plinth: std({ map: stuccoMap, tile: 4, color: 0xe4d8bf, rough: 1 }),
    ground: std({ map: "dry_ground_01_diff_1k", nor: "dry_ground_01_nor_gl_1k", tile: 4, rough: 1 }),
    paving: std({ map: "rectangular_paving_diff_1k", nor: "rectangular_paving_nor_gl_1k", tile: 2, rough: 0.85 }),
    deck: std({ map: "wood_floor_deck_diff_1k", nor: "wood_floor_deck_nor_gl_1k", tile: 1.8, color: 0xd6d2c8, rough: 0.7 }),
    oak: std({ map: "wood_floor_diff_1k", nor: "wood_floor_nor_gl_1k", tile: 1.7, rough: 0.55, ns: 0.5 }),
    wet: std({ color: 0xdedcd4, rough: 0.35 }),
    service: std({ map: "wood_floor_diff_1k", tile: 1.7, color: 0xd8ccb6, rough: 0.7 }),
    wood: std({ map: "wood_floor_deck_diff_1k", tile: 1.8, color: 0xb9906a, rough: 0.75 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x3b3a37, roughness: 0.45, metalness: 0.4 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xb4d2db, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide }),
    water: new THREE.MeshPhysicalMaterial({ color: 0x3f93a3, roughness: 0.07, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 }),
    trunk: std({ color: 0x6d5d4a, rough: 1 }),
    olive: std({ color: 0x8b9770, rough: 1, flat: true }),
    cypress: std({ color: 0x44543a, rough: 1, flat: true }),
    shrub: std({ color: 0x7a8a60, rough: 1, flat: true }),
    select: new THREE.MeshBasicMaterial({ color: 0xa4471f, transparent: true, opacity: 0.22, depthWrite: false }),
    // Mobiliario de maqueta: tonos neutros, sin estampados (que se lea la luz, no el objeto)
    fabric: std({ color: 0xcfc6b6, rough: 1 }),
    linen: std({ color: 0xf4f0e8, rough: 1 }),
    lacquer: std({ color: 0xece8e0, rough: 0.5 }),
    stone: std({ color: 0xcdc5b6, rough: 0.35 }),
    rug: std({ color: 0xb6aa93, rough: 1 }),
    oakF: std({ map: "wood_floor_diff_1k", tile: 1.7, color: 0xd9c6a8, rough: 0.6 }),
  };
  M.olive.userData.tile = M.cypress.userData.tile = 1;
  // La tierra seca de Poly Haven es oscura: se aclara (color lineal > 1) para que las sombras contrasten
  M.ground.color.setRGB(1.55, 1.45, 1.25);
  // Igual con el estuco: la textura es gris (reflectancia ≈ 0,3). Un enlucido blanco refleja
  // ≈ 0,8; dentro de casa, sin sol directo, la diferencia se ve mucho
  M.stucco.color.setRGB(2.1, 2.05, 1.95);
  M.stuccoInt.color.setRGB(2.15, 2.05, 1.9);

  /* 3. Geometría a partir de house.js ---------------------------------- */
  // UV en metros según la orientación de cada cara (proyección por ejes): la textura
  // conserva su escala real en cualquier caja, sin estirarse
  function worldUV(g, tile, zMul = 1) {
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      let u, v;
      if (az >= ax && az >= ay) { u = p.getX(i); v = p.getY(i); }
      else if (ax >= ay) { u = p.getY(i); v = p.getZ(i) * zMul; }
      else { u = p.getX(i); v = p.getZ(i) * zMul; }
      uv.setXY(i, u / tile, v / tile);
    }
    uv.needsUpdate = true;
    return g;
  }
  const shadowy = (m) => { m.castShadow = m.receiveShadow = true; return m; };
  // Caja alineada con el plano: esquina (x, y) en metros del plano, z0..z1
  function slab(parent, r, z0, z1, mat) {
    const g = new THREE.BoxGeometry(r.w, r.d, z1 - z0).translate(r.x + r.w / 2, -(r.y + r.d / 2), (z0 + z1) / 2);
    const tile = (Array.isArray(mat) ? mat[0] : mat).userData.tile || 1;
    const m = shadowy(new THREE.Mesh(worldUV(g, tile), mat));
    parent.add(m);
    return m;
  }
  // Caja a lo largo de un tramo (x1,y1)→(x2,y2): largo, grueso, de z = 0 a 1 (se escala en z)
  function along(x1, y1, x2, y2, thick, extend = 0) {
    const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1);
    return new THREE.BoxGeometry(len + 2 * extend, thick, 1)
      .translate(len / 2, 0, 0.5).rotateZ(-ang).translate(x1 - extend * Math.cos(ang), -(y1 - extend * Math.sin(ang)), 0);
  }

  const root = new THREE.Group();
  scene.add(root);
  const site = new THREE.Group();
  root.add(site);

  // Zócalo: canto de caliza y terreno de tierra seca encima
  const P = H.plot, T = H.plinth ?? 1.2;
  slab(site, P, -T, 0, [M.plinth, M.plinth, M.plinth, M.plinth, M.ground, M.plinth]);
  M.ground.userData.tile = 4;
  slab(site, H.site.path, 0, 0.04, M.paving);
  slab(site, H.site.deck, 0, 0.12, M.deck);
  const pool = H.site.pool, cw = 0.45;
  slab(site, pool, -0.02, 0.03, M.water).castShadow = false;
  for (const r of [
    { x: pool.x - cw, y: pool.y - cw, w: pool.w + 2 * cw, d: cw }, { x: pool.x - cw, y: pool.y + pool.d, w: pool.w + 2 * cw, d: cw },
    { x: pool.x - cw, y: pool.y, w: cw, d: pool.d }, { x: pool.x + pool.w, y: pool.y, w: cw, d: pool.d }]) slab(site, r, 0, 0.08, M.paving);

  // Dentro: el terreno sigue más allá del zócalo hasta el horizonte (con niebla)
  const far = new THREE.Mesh(worldUV(new THREE.PlaneGeometry(900, 900).translate(P.x + P.w / 2, -(P.y + P.d / 2), -0.02), 4), M.ground);
  far.receiveShadow = true;
  far.visible = false;
  site.add(far);

  // Vegetación: olivo (tronco + copa de bolas facetadas), ciprés (llama torneada), arbusto
  const veg = new THREE.Group();
  site.add(veg);
  const BLOBS = [[0, 0, -1.3, 2.0], [-0.9, 0.6, -0.7, 1.4], [0.9, -0.5, -0.5, 1.5], [0.3, 0.9, -0.1, 1.1], [-0.5, -0.8, 0, 1.0]];
  const blobGeo = new THREE.IcosahedronGeometry(1, 1);
  const flame = (() => {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(Math.max(0.001, 0.62 * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.35 * t)), t)); }
    return new THREE.LatheGeometry(pts, 9).rotateX(Math.PI / 2);
  })();
  for (const [x, y, h, kind = "olive"] of H.site.trees) {
    if (kind === "cypress") {
      const m = shadowy(new THREE.Mesh(flame, M.cypress));
      m.position.set(x, -y, 0);
      m.scale.set(1.1, 1.1, h);
      veg.add(m);
      continue;
    }
    const trunk = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, h - 1.2, 7).rotateX(Math.PI / 2), M.trunk));
    trunk.position.set(x, -y, (h - 1.2) / 2);
    veg.add(trunk);
    BLOBS.forEach(([dx, dy, dz, r], i) => {
      const b = shadowy(new THREE.Mesh(blobGeo, M.olive));
      b.position.set(x + dx, -(y + dy), h + dz);
      b.scale.set(r, r * (0.85 + 0.1 * (i % 2)), r * 0.62);
      b.rotation.z = i * 1.3;
      veg.add(b);
    });
  }
  for (const [x, y, r] of H.site.shrubs || []) {
    const b = shadowy(new THREE.Mesh(blobGeo, M.shrub));
    b.position.set(x, -y, r * 0.35);
    b.scale.set(r, r, r * 0.6);
    veg.add(b);
  }

  // Plantas: suelos, muros por piezas (antepecho, vidrio, dintel), aleros, pérgola, cubierta
  const floors = H.floors.map((floor, fi) => {
    const g = new THREE.Group();
    root.add(g);
    const z0 = floor.z;
    const F = { g, floor, fi, pieces: [], extra: [], roof: null, lift: 0, roomMeshes: [], blockers: [], segs: [] };
    const roomMat = (r) => r.outdoor ? M.deck : r.kind === "wet" ? M.wet : r.kind === "service" ? M.service : M.oak;
    for (const r of floor.rooms) {
      const m = slab(g, r, z0 - 0.06, z0 + 0.06, roomMat(r));
      m.userData.room = r;
      F.roomMeshes.push(m);
    }

    // Forjado bajo la planta alta (se ve desde fuera y en Despiece; dentro es el techo)
    if (fi > 0) {
      const xs = floor.rooms.flatMap((r) => [r.x, r.x + r.w]), ys = floor.rooms.flatMap((r) => [r.y, r.y + r.d]);
      const minX = Math.min(...xs), minY = Math.min(...ys);
      slab(g, { x: minX, y: minY, w: Math.max(...xs) - minX, d: Math.max(...ys) - minY }, z0 - 0.32, z0 - 0.06, M.stucco);
    }

    const piece = (x1, y1, x2, y2, zb, h, mat, thick, { ext = 0, glass = false } = {}) => {
      const geo = worldUV(along(x1, y1, x2, y2, thick, ext), mat.userData.tile || 1.8, h);
      const mats = glass ? mat : [mat, mat, mat, mat, mat, mat];
      const m = new THREE.Mesh(geo, mats);
      if (!glass) { m.castShadow = m.receiveShadow = true; F.blockers.push(m); }
      m.position.z = z0 + zb;
      g.add(m);
      F.pieces.push({ m, zb, h, glass, mat });
      return m;
    };
    for (const [x1, y1, x2, y2, type, opt = {}] of floor.walls) {
      // Para andar por dentro: cada muro es un segmento con su medio grueso
      F.segs.push({ x1, y1, x2, y2, r: type === "int" ? 0.06 : type === "rail" ? 0.03 : type === "glass" ? 0.06 : 0.125 });
      if (type === "rail") {
        const r = new THREE.Mesh(along(x1, y1, x2, y2, 0.03), M.glass);
        r.scale.z = 1; r.position.z = z0; g.add(r); F.extra.push(r);
        const hr = shadowy(new THREE.Mesh(along(x1, y1, x2, y2, 0.06), M.frame));
        hr.scale.z = 0.05; hr.position.z = z0 + 1; g.add(hr); F.extra.push(hr);
        continue;
      }
      const thick = type === "int" ? 0.12 : 0.25, mat = type === "int" ? M.stuccoInt : M.stucco;
      if (type !== "glass") { piece(x1, y1, x2, y2, 0, floor.height, mat, thick, { ext: thick / 2 }); continue; }
      const sill = opt.sill ?? 0, head = opt.head ?? floor.windowHead ?? 2.5;
      if (sill > 0) piece(x1, y1, x2, y2, 0, sill, mat, thick);
      piece(x1, y1, x2, y2, sill, head - sill, M.glass, 0.04, { glass: true });
      piece(x1, y1, x2, y2, head, floor.height - head, mat, thick);
      // Carpintería: montantes en los extremos y cada ~1,6 m
      const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(len / 1.6));
      for (let i = 0; i <= n; i++) {
        const t = i / n, mx = x1 + (x2 - x1) * t, my = y1 + (y2 - y1) * t;
        const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
        piece(mx - ux * 0.03, my - uy * 0.03, mx + ux * 0.03, my + uy * 0.03, sill, head - sill, M.frame, 0.09);
      }
    }

    // Aleros, voladizos y pérgola (solo en Exterior, como en la maqueta CSS)
    const outward = (a1, b1, a2, b2) => {
      const xs = floor.rooms.flatMap((r) => [r.x, r.x + r.w]), ys = floor.rooms.flatMap((r) => [r.y, r.y + r.d]);
      const c = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
      const len = Math.hypot(a2 - a1, b2 - b1);
      let n = { x: (b2 - b1) / len, y: -(a2 - a1) / len };
      if (n.x * ((a1 + a2) / 2 - c.x) + n.y * ((b1 + b2) / 2 - c.y) < 0) n = { x: -n.x, y: -n.y };
      return n;
    };
    F.overhangs = new THREE.Group();
    g.add(F.overhangs);
    for (const o of floor.overhangs || []) {
      const [a1, b1, a2, b2] = o.edge, n = outward(a1, b1, a2, b2), zo = z0 + o.z;
      const len = Math.hypot(a2 - a1, b2 - b1), ex = (a2 - a1) / len, ey = (b2 - b1) / len;
      if (!o.transmit) {
        const xs = [a1, a2, a1 + n.x * o.depth, a2 + n.x * o.depth], ys = [b1, b2, b1 + n.y * o.depth, b2 + n.y * o.depth];
        const r = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), d: Math.max(...ys) - Math.min(...ys) };
        slab(F.overhangs, r, zo, zo + 0.25, M.stucco);
        continue;
      }
      // Pérgola: lamas perpendiculares a la fachada cada 0,32 m → sombra rayada real
      const nSl = Math.round(len / 0.32);
      for (let i = 0; i <= nSl; i++) {
        const s = (i / nSl) * len, sx = a1 + ex * s, sy = b1 + ey * s;
        const m = shadowy(new THREE.Mesh(along(sx, sy, sx + n.x * o.depth, sy + n.y * o.depth, 0.06), M.wood));
        m.scale.z = 0.18; m.position.z = zo; F.overhangs.add(m);
      }
      const bx = a1 + n.x * (o.depth - 0.1), by = b1 + n.y * (o.depth - 0.1);
      const beam = shadowy(new THREE.Mesh(along(bx, by, bx + ex * len, by + ey * len, 0.14), M.wood));
      beam.scale.z = 0.22; beam.position.z = zo - 0.22; F.overhangs.add(beam);
      const nP = Math.max(2, Math.round(len / 4.5) + 1);
      for (let i = 0; i < nP; i++) {
        const t = i / (nP - 1);
        const px = a1 + (a2 - a1) * t + n.x * (o.depth - 0.15), py = b1 + (b2 - b1) * t + n.y * (o.depth - 0.15);
        const post = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, o.z).translate(px, -py, z0 + o.z / 2), M.wood));
        F.overhangs.add(post);
      }
    }
    if (floor.roof) {
      const R = floor.roof, zr = z0 + floor.height;
      F.roof = slab(g, { x: R.x - 0.15, y: R.y - 0.15, w: R.w + 0.3, d: R.d + 0.3 }, zr, zr + 0.3, M.stucco);
    }
    F.furn = new THREE.Group();
    g.add(F.furn);
    return F;
  });

  // Mobiliario de maqueta (house.js → furniture). Cajas sencillas: dan escala y reciben la luz.
  // band(r, lado, a, b, margen) = franja entre a y b metros desde ese lado del rectángulo
  const band = (r, s, a, b, i = 0) => s === "n" ? { x: r.x + i, y: r.y + a, w: r.w - 2 * i, d: b - a }
    : s === "s" ? { x: r.x + i, y: r.y + r.d - b, w: r.w - 2 * i, d: b - a }
    : s === "o" ? { x: r.x + a, y: r.y + i, w: b - a, d: r.d - 2 * i }
    : { x: r.x + r.w - b, y: r.y + i, w: b - a, d: r.d - 2 * i };
  const inset = (r, i) => ({ x: r.x + i, y: r.y + i, w: r.w - 2 * i, d: r.d - 2 * i });
  const across = (s) => (s === "n" || s === "s" ? ["o", "e"] : ["n", "s"]);
  const halves = (r, s, gap) => s === "n" || s === "s"
    ? [{ ...r, w: (r.w - gap) / 2 }, { ...r, x: r.x + (r.w + gap) / 2, w: (r.w - gap) / 2 }]
    : [{ ...r, d: (r.d - gap) / 2 }, { ...r, y: r.y + (r.d + gap) / 2, d: (r.d - gap) / 2 }];
  for (const [fi, type, x, y, w, d, side = "n"] of H.furniture || []) {
    const F = floors[fi], zf = F.floor.z + 0.06, r = { x, y, w, d };
    const box = (rr, a, b, mat) => slab(F.furn, rr, zf + a, zf + b, mat);
    if (type === "rug") { const m = box(r, 0, 0.012, M.rug); m.castShadow = false; m.userData.walk = true; continue; }
    F.segs.push(...[[x, y, x + w, y], [x + w, y, x + w, y + d], [x + w, y + d, x, y + d], [x, y + d, x, y]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, r: 0 })));
    if (type === "sofa") {
      box(inset(r, 0.03), 0, 0.06, M.poche);
      box(r, 0.06, 0.42, M.fabric);
      box(band(r, side, 0, 0.24), 0.42, 0.8, M.fabric);
      for (const s of across(side)) box(band(r, s, 0, 0.2), 0.42, 0.62, M.fabric);
    } else if (type === "coffee") {
      box(r, 0, 0.36, M.stone);
    } else if (type === "table") {
      box(r, 0.72, 0.76, M.oakF);
      for (const [lx, ly] of [[0, 0], [1, 0], [0, 1], [1, 1]]) box({ x: x + 0.06 + lx * (w - 0.18), y: y + 0.06 + ly * (d - 0.18), w: 0.06, d: 0.06 }, 0, 0.72, M.oakF);
      // Sillas en los lados largos
      const long = w >= d, L = long ? w : d, n = Math.max(1, Math.floor(L / 0.62));
      for (let i = 0; i < n; i++) {
        const c = (long ? x : y) + ((i + 0.5) * L) / n;
        for (const s of long ? ["n", "s"] : ["o", "e"]) {
          const out = s === "n" ? y - 0.38 : s === "s" ? y + d - 0.06 : s === "o" ? x - 0.38 : x + w - 0.06;
          const seat = long ? { x: c - 0.22, y: out, w: 0.44, d: 0.44 } : { x: out, y: c - 0.22, w: 0.44, d: 0.44 };
          box(seat, 0, 0.46, M.lacquer);
          box(band(seat, s, 0, 0.05), 0.46, 0.86, M.lacquer);
        }
      }
    } else if (type === "counter" || type === "island") {
      box(inset(r, 0.05), 0, 0.08, M.poche);
      box(r, 0.08, 0.86, M.lacquer);
      box(type === "island" ? inset(r, -0.03) : r, 0.86, 0.9, M.stone);
    } else if (type === "desk") {
      box(r, 0.72, 0.75, M.oakF);
      for (const s of (w >= d ? ["o", "e"] : ["n", "s"])) box(band(r, s, 0, 0.03), 0, 0.72, M.lacquer);
    } else if (type === "bed") {
      box(r, 0, 0.3, M.oakF);
      box(inset(r, 0.04), 0.3, 0.52, M.linen);
      box(band(r, side, 0, 0.08), 0, 1.0, M.fabric);
      box(band(r, side, 0.7, (side === "n" || side === "s" ? d : w) + 0.02, -0.02), 0.5, 0.57, M.fabric);
      for (const p of halves(band(r, side, 0.14, 0.52, 0.12), side, 0.1)) box(p, 0.52, 0.65, M.linen);
    } else if (type === "bath") {
      box(r, 0, 0.12, M.lacquer);
      for (const s of ["n", "s", "o", "e"]) box(band(r, s, 0, 0.08), 0.12, 0.56, M.lacquer);
    } else if (type === "vanity") {
      box(r, 0.3, 0.84, M.oakF);
      box(r, 0.84, 0.88, M.stone);
    }
  }

  // Guías del Despiece (líneas discontinuas en las esquinas de la cubierta)
  const guides = new THREE.Group();
  root.add(guides);
  const top = H.floors.at(-1);
  if (top.roof) {
    const R = top.roof, z2 = top.z + top.height + App.LIFT * (H.floors.length - 1) + App.ROOF_LIFT;
    const pts = [];
    for (const [x, y] of [[R.x, R.y], [R.x + R.w, R.y], [R.x + R.w, R.y + R.d], [R.x, R.y + R.d]]) pts.push(new THREE.Vector3(x, -y, 1.1), new THREE.Vector3(x, -y, z2));
    const line = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineDashedMaterial({ color: 0x1f1d1a, dashSize: 0.3, gapSize: 0.3, transparent: true, opacity: 0.55 }));
    line.computeLineDistances();
    guides.add(line);
  }

  // Estancia seleccionada: velo terracota sobre su suelo
  const selMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), M.select);
  selMesh.visible = false;
  scene.add(selMesh);

  /* 4. Luz ------------------------------------------------------------- */
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  const center = new THREE.Vector3(P.x + P.w / 2, -(P.y + P.d / 2), 0);
  sun.target.position.copy(center);
  sun.castShadow = true;
  sun.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048);
  const shadowBox = (s) => {
    Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 120 });
    sun.shadow.camera.updateProjectionMatrix(); // sin esto se queda el encuadre por defecto (±5 m)
  };
  shadowBox(24);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xcfe0ea, 0xb3a586, 0.8);
  hemi.position.set(0, 0, 1);
  scene.add(hemi);
  // Rebote: la luz que devuelve el suelo soleado ilumina techos y dinteles (sin él, el techo
  // se ve gris oscuro). Luz direccional hacia arriba, sin sombras, solo dentro.
  const bounce = new THREE.DirectionalLight(0xffe4c8, 0);
  bounce.position.set(0, 0, -1);
  scene.add(bounce);
  // Luces de techo para la noche dentro de la casa: siempre las mismas 6 (cambiar el
  // número de luces recompila los materiales); se colocan en las estancias de la planta actual
  const lamps = low ? [] : Array.from({ length: 6 }, () => {
    const l = new THREE.PointLight(0xffc88a, 0, 0, 2);
    scene.add(l);
    return l;
  });

  const cWarm = new THREE.Color(0xffa65c), cNoon = new THREE.Color(0xfff0d8);
  const sunDir = new THREE.Vector3(0, 0, 1);
  let night = false;
  function applySun() {
    const s = App.sunAt(App.state.date, App.state.hour);
    night = s.night || s.el < 0;
    const k = clamp(s.el / 35, 0, 1), dusk = clamp((s.el + 6) / 8, 0, 1);
    const el = rad(Math.max(s.el, 2)), az = rad(s.az);
    // Hacia el sol: horizontal (sin az, cos az) en ejes Three (y = norte)
    sunDir.set(Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el));
    placeSun();
    sun.color.copy(cWarm).lerp(cNoon, k);
    sun.intensity = night ? 0 : 4.2 * clamp(s.el / 6, 0, 1);
    hemi.color.setHex(night ? 0x34405e : 0xcfe0ea);
    hemi.groundColor.setHex(night ? 0x1d1e26 : 0xb3a586);
    const cs = getComputedStyle(view), sky = cs.getPropertyValue("--sky-bottom").trim();
    if (sky) scene.fog.color.set(sky);
    paintSky(cs.getPropertyValue("--sky-top").trim(), sky);
    applyMood(dusk);
    dirty = true;
  }
  // Ajustes que dependen de estar dentro o fuera
  let lastDusk = 1;
  function applyMood(dusk = lastDusk) {
    lastDusk = dusk;
    const ins = mode === "inside";
    hemi.intensity = ins ? 0.25 + 0.95 * dusk : 0.12 + 0.33 * dusk; // relleno bajo: las sombras tienen que leerse
    // Dentro, el relleno es la luz rebotada en el suelo de madera y el estuco: cálida, no azul
    if (ins && !night) { hemi.color.setHex(0xf7efe4); hemi.groundColor.setHex(0xc8a982); }
    scene.environmentIntensity = ins ? 0.08 + 0.22 * dusk : 0.05 + 0.18 * dusk;
    renderer.toneMappingExposure = ins ? (night ? 1.1 : 1.15) : 1.0;
    // Noche: desde fuera, ventanas y suelos encendidos; dentro, las luces de techo
    const glow = night && !ins;
    M.glass.emissive.setHex(glow ? 0xffc27a : 0x000000);
    M.glass.emissiveIntensity = glow ? 1.4 : 0;
    // Dentro, 6 %: con el posprocesado el vidrio se mezcla antes de comprimir el rango (HDR) y
    // su brillo al sol velaba todo el exterior (medido: +12 en azul sobre la pérgola con 12 %)
    M.glass.opacity = glow ? 0.85 : ins ? 0.06 : 0.26;
    for (const m of [M.oak, M.wet, M.service]) { m.emissive.setHex(glow ? 0x8a5a24 : 0x000000); m.emissiveIntensity = glow ? 0.5 : 0; }
    for (const l of lamps) l.intensity = night && ins && l.userData.on ? 9 : 0;
    bounce.intensity = ins ? (night ? 0.12 : 0.15 + 0.55 * dusk) : 0;
    // Horizonte (suelo lejano y niebla) solo al llegar: durante el vuelo se sigue viendo la maqueta
    const there = ins && !fly;
    scene.fog.near = there ? 28 : 1e5;
    scene.fog.far = there ? 220 : 1e5 + 1;
    far.visible = there;
    // Dentro el cielo se dibuja en el lienzo (opaco): el posprocesado necesita un fondo propio
    scene.background = there ? skyTex : null;
    dirty = true;
  }
  // Cielo de dentro: el mismo degradado que la CSS, en una textura de 2×256
  const skyCanvas = Object.assign(document.createElement("canvas"), { width: 2, height: 256 });
  const skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  function paintSky(topC, bottomC) {
    const c = skyCanvas.getContext("2d"), gr = c.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, topC || "#cfdde3");
    gr.addColorStop(1, bottomC || "#f3ece0");
    c.fillStyle = gr;
    c.fillRect(0, 0, 2, 256);
    skyTex.needsUpdate = true;
  }
  // El sol (y su caja de sombra) sigue a la casa entera o, dentro, al visitante: sombras más nítidas
  function placeSun() {
    if (mode === "inside") {
      sun.target.position.set(me.x, -me.y, floors[me.floor].floor.z);
      shadowBox(13);
    } else {
      sun.target.position.copy(center);
      shadowBox(24);
    }
    sun.position.copy(sun.target.position).addScaledVector(sunDir, 60);
    sun.target.updateMatrixWorld();
  }

  /* 5. Estado de vista (sigue a app.js con la misma suavidad) ---------- */
  const cur = { wh: 0, roofLift: 0, grow: reduceMotion ? 1 : 0 };
  const born = performance.now();
  function syncView(dt) {
    const s = App.state, ext = s.view === "exterior", ex = s.view === "despiece";
    const arrived = mode === "inside" && !fly;
    const full = ext || arrived;
    const a = reduceMotion ? 1 : 1 - Math.exp(-dt * 7);
    let moving = false;
    const ease = (v, target) => { const d = target - v; if (Math.abs(d) < 1e-3) return target; moving = true; return v + d * a; };

    // Altura de corte de los muros: 1,1 m (sección), completa (Exterior) o, al entrar, subiendo
    cur.wh = ease(cur.wh, ext ? 99 : arrived ? 3.25 : 1.1);
    cur.roofLift = ease(cur.roofLift, ex ? App.ROOF_LIFT : 0);
    // Intro: la vegetación crece cuando la casa ya está en pie
    if (cur.grow < 1 && performance.now() - born > 1500) cur.grow = ease(cur.grow, 1);
    veg.scale.set(1, 1, Math.max(0.001, cur.grow));

    floors.forEach((F, fi) => {
      // Dentro, las plantas de arriba aparecen cuando los muros ya llegan al techo
      const shown = ext || ex || fi <= s.floor || (arrived && cur.wh > 3.0);
      if (!shown) { F.g.visible = false; F.lift = 5; return; }
      F.g.visible = true;
      F.lift = ease(F.lift, ex ? fi * App.LIFT : 0);
      F.g.position.z = F.lift;
      const wh = Math.min(cur.wh, 99);
      for (const p of F.pieces) {
        const vis = clamp(wh - p.zb, 0, p.h);
        p.m.visible = vis > 0.01;
        p.m.scale.z = Math.max(vis, 0.001);
        if (!p.glass) {
          const cap = !full && p.zb < wh ? M.poche : p.mat; // canto oscuro del corte (poché)
          if (p.m.material[4] !== cap) { p.m.material[4] = cap; }
        }
      }
      F.overhangs.visible = full;
      if (F.roof) { F.roof.visible = full || ex; F.roof.position.z = cur.roofLift; }
    });
    guides.visible = ex;

    // Selección (dentro no: el suelo ya dice dónde estás)
    const r = s.selected && App.roomById[s.selected];
    selMesh.visible = !!r && floors[r.floor].g.visible && mode !== "inside";
    if (selMesh.visible) {
      const F = floors[r.floor];
      selMesh.scale.set(r.w, r.d, 1);
      selMesh.position.set(r.x + r.w / 2, -(r.y + r.d / 2), F.floor.z + 0.07 + F.lift);
    }
    return moving;
  }

  /* 6. Cámara ---------------------------------------------------------- */
  // Una "pose" = posición + orientación (metros) + proyección (focal y centro óptico).
  // Fuera, la pose sale de la CSS; dentro, del visitante; al entrar o salir se interpola.
  // PerspectiveCamera (no Camera a secas) porque la oclusión ambiental lo comprueba al crearse;
  // la proyección se escribe a mano en applyPose y nunca se llama a updateProjectionMatrix
  const camera = new THREE.PerspectiveCamera();
  camera.matrixAutoUpdate = false;
  camera.matrixWorldAutoUpdate = false;
  const newPose = () => ({ pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fx: 1, fy: 1, cx: 0, cy: 0, near: 1, far: 300 });
  const copyPose = (a, b) => { a.pos.copy(b.pos); a.quat.copy(b.quat); a.fx = b.fx; a.fy = b.fy; a.cx = b.cx; a.cy = b.cy; a.near = b.near; a.far = b.far; return a; };
  const pose = newPose(), cssPose = newPose(), insPose = newPose(), fromPose = newPose();
  const ONE = new THREE.Vector3(1, 1, 1), tmpS = new THREE.Vector3(), tmpM = new THREE.Matrix4();
  const mF = new THREE.Matrix4().makeScale(1, -1, 1), mS = new THREE.Matrix4().makeScale(U, -U, U);
  const mT = new THREE.Matrix4(), mW = new THREE.Matrix4();
  let W = 1, Hh = 1, lastKey = "";

  function resize() {
    W = view.clientWidth; Hh = view.clientHeight;
    const pr = renderer.getPixelRatio();
    if (canvas.width !== Math.round(W * pr) || canvas.height !== Math.round(Hh * pr)) { renderer.setSize(W, Hh, false); sizePost(); return true; }
    return false;
  }
  // La proyección CSS, reproducida: vista = espejo de y · traslado al ojo · matriz de .world · metros→px
  function readCssPose() {
    const tf = getComputedStyle(world).transform;
    const key = `${tf}|${W}|${Hh}|${world.offsetLeft}|${world.offsetTop}`;
    if (key === lastKey) return false;
    lastKey = key;
    const ox = 0.5 * W, oy = 0.35 * Hh, D = PERSP; // perspective-origin: 50% 35%
    mW.fromArray(new DOMMatrix(tf).toFloat64Array());
    mT.makeTranslation(world.offsetLeft - ox, world.offsetTop - oy, -D);
    const V = new THREE.Matrix4().copy(mF).multiply(mT).multiply(mW).multiply(mS);
    // La vista lleva una escala uniforme k (px por metro en pantalla): se separa y queda una
    // vista rígida en metros. En la proyección k se cancela con la división de perspectiva.
    const k = Math.hypot(V.elements[0], V.elements[1], V.elements[2]);
    const e = V.elements;
    for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14]) e[i] /= k;
    tmpM.copy(V).invert().decompose(cssPose.pos, cssPose.quat, tmpS);
    Object.assign(cssPose, { fx: (2 * D) / W, fy: (2 * D) / Hh, cx: 1 - (2 * ox) / W, cy: (2 * oy) / Hh - 1, near: 50 / k, far: 9000 / k });
    return true;
  }
  function applyPose(p) {
    camera.matrixWorld.compose(p.pos, p.quat, ONE);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    const n = p.near, f = p.far;
    camera.near = n; camera.far = f; // los lee la oclusión ambiental para reconstruir la profundidad
    camera.projectionMatrix.set(
      p.fx, 0, p.cx, 0,
      0, p.fy, p.cy, 0,
      0, 0, -(f + n) / (f - n), (-2 * f * n) / (f - n),
      0, 0, -1, 0);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  /* 7. Dentro de la casa (D-029) --------------------------------------- */
  const EYE = 1.6, RADIUS = 0.3;
  const flyFreeze = new URLSearchParams(location.search).has("flyt") ? clamp(Number(new URLSearchParams(location.search).get("flyt")) || 0, 0, 0.999) : -1;
  let mode = "css"; // "css" | "inside"
  let entered = false; // el parámetro ?look solo se aplica a la primera entrada
  let fly = null;   // { t0, dur, to: "inside" | "css" }
  const me = { x: 4.5, y: 5, floor: 0, yaw: Math.PI, pitch: rad(-4), glide: null };
  const hud = document.getElementById("inside-hud"), hudRoom = document.getElementById("inside-room");
  const compass = document.getElementById("compass-rot");
  const eyeM = new THREE.Matrix4(), eye = new THREE.Vector3(), look = new THREE.Vector3(), UP = new THREE.Vector3(0, 0, 1);

  function buildInsidePose() {
    const z = floors[me.floor].floor.z + EYE;
    eye.set(me.x, -me.y, z);
    look.set(me.x + Math.sin(me.yaw) * Math.cos(me.pitch), -me.y + Math.cos(me.yaw) * Math.cos(me.pitch), z + Math.sin(me.pitch));
    eyeM.lookAt(eye, look, UP);
    insPose.pos.copy(eye);
    insPose.quat.setFromRotationMatrix(eyeM);
    const fov = rad(W < Hh ? 74 : 62); // vertical; en vertical (móvil) algo más abierto
    insPose.fy = 1 / Math.tan(fov / 2);
    insPose.fx = (insPose.fy * Hh) / W;
    insPose.cx = insPose.cy = 0;
    insPose.near = 0.05; insPose.far = 600;
  }

  const roomsOf = (fi) => H.floors[fi].rooms;
  const roomAt = (fi, x, y) => roomsOf(fi).find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.d);
  // Punto de vista de una estancia: de espaldas a la pared opuesta al ventanal más largo, mirándolo
  function viewpoint(r, fi) {
    let best = null;
    for (const [x1, y1, x2, y2, type] of H.floors[fi].walls) {
      if (type !== "glass") continue;
      let len = 0, side = null;
      if (y1 === y2 && (y1 === r.y || y1 === r.y + r.d)) { len = Math.min(r.x + r.w, Math.max(x1, x2)) - Math.max(r.x, Math.min(x1, x2)); side = y1 === r.y ? "n" : "s"; }
      if (x1 === x2 && (x1 === r.x || x1 === r.x + r.w)) { len = Math.min(r.y + r.d, Math.max(y1, y2)) - Math.max(r.y, Math.min(y1, y2)); side = x1 === r.x ? "o" : "e"; }
      if (len > 0.3 && (!best || len > best.len)) best = { len, side, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
    }
    let x = r.x + r.w / 2, y = r.y + r.d / 2;
    if (best) {
      const k = 0.3;
      if (best.side === "n") y = r.y + r.d * (1 - k); else if (best.side === "s") y = r.y + r.d * k;
      else if (best.side === "o") x = r.x + r.w * (1 - k); else x = r.x + r.w * k;
      const dx = clamp(best.mx, r.x + 0.5, r.x + r.w - 0.5) - x, dy = clamp(best.my, r.y + 0.5, r.y + r.d - 0.5) - y;
      return { x, y, yaw: Math.atan2(dx, -dy) };
    }
    return { x, y, yaw: r.w >= r.d ? Math.PI / 2 : Math.PI };
  }
  // Estancia por defecto de una planta: la interior más grande
  const mainRoom = (fi) => roomsOf(fi).filter((r) => !r.outdoor).sort((a, b) => b.w * b.d - a.w * a.d)[0];

  // Colisión: el visitante es un círculo que no puede acercarse a los muros (segmentos)
  function collide() {
    const segs = floors[me.floor].segs;
    for (let it = 0; it < 3; it++) {
      for (const s of segs) {
        const vx = s.x2 - s.x1, vy = s.y2 - s.y1, L2 = vx * vx + vy * vy || 1;
        const t = clamp(((me.x - s.x1) * vx + (me.y - s.y1) * vy) / L2, 0, 1);
        const cx = s.x1 + vx * t, cy = s.y1 + vy * t;
        const dx = me.x - cx, dy = me.y - cy, d = Math.hypot(dx, dy), min = s.r + RADIUS;
        if (d < min && d > 1e-6) { me.x = cx + (dx / d) * min; me.y = cy + (dy / d) * min; }
      }
    }
  }
  // ¿Se puede ir en línea recta de A a B sin cruzar un muro?
  function clearPath(ax, ay, bx, by) {
    const cross = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
    for (const s of floors[me.floor].segs) {
      const d1 = cross(ax, ay, bx, by, s.x1, s.y1), d2 = cross(ax, ay, bx, by, s.x2, s.y2);
      const d3 = cross(s.x1, s.y1, s.x2, s.y2, ax, ay), d4 = cross(s.x1, s.y1, s.x2, s.y2, bx, by);
      if (d1 * d2 < 0 && d3 * d4 < 0) return false;
    }
    return true;
  }
  // Cambio de estancia con un velo breve (así no se atraviesan muros)
  let veilTimer = 0;
  function teleport(fn) {
    if (reduceMotion) { fn(); afterMove(); return; }
    veil.classList.add("is-on");
    clearTimeout(veilTimer);
    veilTimer = setTimeout(() => { fn(); afterMove(); veil.classList.remove("is-on"); }, 260);
  }
  function goToRoom(r, fi) {
    detach();
    teleport(() => { const v = viewpoint(r, fi); Object.assign(me, { x: v.x, y: v.y, yaw: v.yaw, pitch: rad(-4), floor: fi, glide: null }); collide(); });
  }
  function walkTo(x, y) {
    detach();
    if (clearPath(me.x, me.y, x, y)) {
      const dist = Math.hypot(x - me.x, y - me.y);
      me.glide = { x0: me.x, y0: me.y, x, y, t0: performance.now(), dur: reduceMotion ? 1 : clamp(dist / 2.2, 0.35, 1.6) * 1000 };
    } else teleport(() => { me.x = x; me.y = y; me.glide = null; collide(); });
  }
  let lastRoomId = null;
  function afterMove() {
    const r = roomAt(me.floor, me.x, me.y);
    const id = r ? r.id : `out${me.floor}`; // fuera de las estancias: porche, jardín
    if (id !== lastRoomId) {
      lastRoomId = id;
      hudRoom.textContent = r ? `${r.name} · ${H.floors[me.floor].name}` : `Exterior · ${H.floors[me.floor].name}`;
    }
    placeLamps();
    placeSun();
    dirty = true;
  }
  function placeLamps() {
    const rooms = roomsOf(me.floor).filter((r) => !r.outdoor).slice(0, lamps.length);
    const f = H.floors[me.floor];
    lamps.forEach((l, i) => {
      const r = rooms[i];
      l.userData.on = !!r;
      if (r) l.position.set(r.x + r.w / 2, -(r.y + r.d / 2), f.z + f.height - 0.45);
    });
    applyMood();
  }

  function enter() {
    const s = App.state;
    const sel = s.selected && App.roomById[s.selected];
    const fi = sel && !sel.outdoor ? sel.floor : s.floor;
    const r = sel && !sel.outdoor ? sel : mainRoom(fi);
    const q = new URLSearchParams(location.search);
    // Enlace directo a una mirada concreta: ?look=rumbo,inclinación en grados (0 = norte, 90 = este)
    const look = q.get("look");
    // Sin estancia elegida se entra en el recorrido guiado (donde se dejó; ?stop=3 = tercera parada)
    if (TR && !(sel && !sel.outdoor) && !(look && !entered)) {
      const n = Number(q.get("stop"));
      if (!entered && n >= 1 && n <= TR.stops.length) tour.target = TR.stops[n - 1].u;
      tour.u = tour.target;
      tour.on = true; tour.blend = null; tour.stop = -1;
      tour.off.yaw = tour.off.pitch = 0;
      const p = tourAt(tour.u);
      Object.assign(me, { x: p.x, y: p.y, yaw: p.yaw, pitch: p.pitch, floor: p.floor, glide: null });
    } else {
      tour.on = false;
      const v = viewpoint(r, fi);
      Object.assign(me, { x: v.x, y: v.y, yaw: v.yaw, pitch: rad(-4), floor: fi, glide: null });
    }
    if (look && !entered) {
      const [yd, pd] = look.split(",").map(Number);
      if (Number.isFinite(yd)) me.yaw = rad(yd);
      if (Number.isFinite(pd)) me.pitch = rad(clamp(pd, -65, 60));
    }
    entered = true;
    if (!tour.on) collide();
    copyPose(fromPose, pose);
    mode = "inside";
    // La planta del recorrido manda (después de fijar el modo: setFloor avisa a onChange)
    if (me.floor !== App.state.floor) App.setFloor(me.floor);
    lastRoomId = null;
    fly = { t0: performance.now(), dur: reduceMotion ? 0 : 1900, to: "inside" };
    view.classList.add("is-inside");
    hud.hidden = false;
    setInsideA11y(true);
    aoFade = 0;
    loadPost(); // en paralelo con el vuelo
    afterMove();
  }
  function exit() {
    copyPose(fromPose, pose);
    mode = "css";
    lastKey = "";
    fly = { t0: performance.now(), dur: reduceMotion ? 0 : 1400, to: "css" };
    view.classList.remove("is-inside");
    hud.hidden = true;
    detach(); // el punto de la pista se conserva: al volver a entrar se sigue desde ahí
    setInsideA11y(false);
    held.clear();
    applySun(); // recoloca el sol y devuelve el relleno y la noche "de fuera"
    compass.style.transform = `rotate(${App.state.rot}deg)`;
  }

  // Interpolación de la pose (posición, giro, focal y centro óptico)
  // Al entrar, la cámara mira todo el rato al punto de destino (3 m delante del visitante):
  // así nunca se queda encuadrando el suelo a medio vuelo. Al final se nivela con la mirada.
  const focus = new THREE.Vector3(), qLook = new THREE.Quaternion(), mLook = new THREE.Matrix4(), qTmp = new THREE.Quaternion();
  function blendPose(a, b, t, entering) {
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    pose.pos.lerpVectors(a.pos, b.pos, e);
    if (entering) {
      focus.set(me.x + Math.sin(me.yaw) * 3, -me.y + Math.cos(me.yaw) * 3, floors[me.floor].floor.z + EYE);
      mLook.lookAt(pose.pos, focus, UP);
      qLook.setFromRotationMatrix(mLook);
      qTmp.slerpQuaternions(a.quat, qLook, smooth(clamp(t / 0.35, 0, 1)));
      pose.quat.slerpQuaternions(qTmp, b.quat, smooth(clamp((t - 0.7) / 0.3, 0, 1)));
    } else pose.quat.slerpQuaternions(a.quat, b.quat, smooth(e));
    // Objetivo: se abre por ángulo (no por focal), y el centro óptico se centra pronto
    // Al entrar, el objetivo se abre en la segunda mitad: si se abre antes que la cámara
    // se acerque, la casa encoge en lugar de crecer
    const eF = entering ? smooth(clamp((t - 0.45) / 0.55, 0, 1)) : e;
    const fovY = lerp(2 * Math.atan(1 / a.fy), 2 * Math.atan(1 / b.fy), eF);
    pose.fy = 1 / Math.tan(fovY / 2);
    pose.fx = pose.fy * (lerp(a.fx / a.fy, b.fx / b.fy, eF));
    const c = smooth(clamp(t / 0.5, 0, 1));
    pose.cx = lerp(a.cx, b.cx, entering ? c : e); pose.cy = lerp(a.cy, b.cy, entering ? c : e);
    const g = (u, v) => Math.exp(lerp(Math.log(u), Math.log(v), e));
    pose.near = g(a.near, b.near); pose.far = g(a.far, b.far);
  }

  // Controles: arrastrar = mirar; tocar el suelo = ir; flechas/WASD = andar; Esc = salir
  const held = new Set();
  let lookDrag = null;
  view.addEventListener("pointerdown", (e) => {
    if (mode !== "inside" || e.button !== 0 || e.target.closest("button")) return;
    // En el recorrido, arrastrar gira la mirada sobre la de la pista (sin salirse de ella)
    const base = tour.on ? tour.off : me;
    lookDrag = { x: e.clientX, y: e.clientY, yaw: base.yaw, pitch: base.pitch, moved: 0 };
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener("pointermove", (e) => {
    if (!lookDrag) return;
    const dx = e.clientX - lookDrag.x, dy = e.clientY - lookDrag.y;
    lookDrag.moved = Math.max(lookDrag.moved, Math.hypot(dx, dy));
    if (lookDrag.moved < 4) return;
    view.classList.add("is-dragging");
    const k = rad(70) / Math.max(400, Hh); // "agarrar" la escena: arrastrar a la derecha gira a la izquierda
    if (tour.on) {
      tour.off.yaw = lookDrag.yaw - dx * k;
      tour.off.pitch = clamp(lookDrag.pitch + dy * k, rad(-60), rad(60));
    } else {
      me.yaw = lookDrag.yaw - dx * k;
      me.pitch = clamp(lookDrag.pitch + dy * k, rad(-65), rad(60));
      me.glide = null;
    }
    dirty = true;
  });
  const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector3();
  const endLook = (e) => {
    if (!lookDrag) return;
    view.classList.remove("is-dragging");
    const click = lookDrag.moved < 5;
    lookDrag = null;
    if (!click || fly || e.type === "pointercancel") return;
    // Rayo desde el ojo por el punto pulsado: si da en un suelo de la planta, se va allí
    const b = view.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1, 0.5)
      .applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
    raycaster.set(pose.pos, ndc.sub(pose.pos).normalize());
    const F = floors[me.floor];
    const hit = raycaster.intersectObjects([...F.roomMeshes, ...F.blockers, ...F.furn.children], false)[0];
    if (!hit || !(hit.object.userData.room || hit.object.userData.walk) || hit.distance > 40) return;
    const tx = hit.point.x, ty = -hit.point.y;
    const save = { x: me.x, y: me.y };
    me.x = tx; me.y = ty; collide();
    const goal = { x: me.x, y: me.y };
    Object.assign(me, save);
    walkTo(goal.x, goal.y);
  };
  view.addEventListener("pointerup", endLook);
  view.addEventListener("pointercancel", endLook);
  const KEYS = { ArrowUp: "f", KeyW: "f", ArrowDown: "b", KeyS: "b", ArrowLeft: "tl", ArrowRight: "tr", KeyA: "l", KeyD: "r", KeyQ: "tl", KeyE: "tr" };
  view.addEventListener("keydown", (e) => {
    if (mode !== "inside") return;
    if (e.key === "Escape") { e.preventDefault(); App.setView("maqueta"); return; }
    // AvPág / RePág: siguiente o anterior parada del recorrido
    if ((e.key === "PageDown" || e.key === "PageUp") && TR) { e.preventDefault(); goStop(e.key === "PageDown" ? 1 : -1); return; }
    const k = KEYS[e.code];
    if (!k || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    detach(); // andar con el teclado suelta el recorrido (la rueda vuelve a él)
    held.add(k);
    // Un toque corto (bajar y subir en el mismo fotograma) también mueve: un paso o un giro
    if (!e.repeat) {
      const step = 0.25;
      if (k === "tl" || k === "tr") me.yaw += (k === "tr" ? 1 : -1) * rad(8);
      else {
        const f = k === "f" ? 1 : k === "b" ? -1 : 0, st = k === "r" ? 1 : k === "l" ? -1 : 0;
        me.x += (Math.sin(me.yaw) * f + Math.cos(me.yaw) * st) * step;
        me.y += (-Math.cos(me.yaw) * f + Math.sin(me.yaw) * st) * step;
      }
      me.glide = null;
      collide();
      afterMove();
    }
  });
  addEventListener("keyup", (e) => held.delete(KEYS[e.code]));
  view.addEventListener("blur", () => held.clear());
  document.getElementById("inside-exit").addEventListener("click", () => App.setView("maqueta"));

  /* 7b. Recorrido guiado con la rueda del ratón (D-038) ---------------- */
  // house.js → tour: paradas y puntos de paso. Se convierte en una "pista" medida en metros
  // virtuales: [parada (HOLD)] → [tramo (su longitud real)] → [parada] … Un cambio de planta
  // es un tramo fijo (CUT) en el que la cámara funde a papel y reaparece arriba.
  // La rueda mueve un objetivo sobre la pista y la cámara lo sigue con suavidad.
  const HOLD = 1.6, CUT = 3, WHEEL = 0.015; // WHEEL: metros por píxel de rueda (una muesca ≈ 1,5 m)
  const TR = (() => {
    const P = (H.tour || []).map((p) => ({ ...p, stop: !!p.title }));
    if (P.length < 2) return null;
    P.forEach((p, i) => {
      if (p.stop) { p.yaw = rad(p.look || 0); p.pit = rad(p.pitch ?? -4); return; }
      // Punto de paso: mira hacia donde va el camino
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
      p.yaw = Math.atan2(b.x - a.x, -(b.y - a.y)); p.pit = rad(-3);
    });
    const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const items = [], stops = [];
    let u = 0;
    P.forEach((p, i) => {
      if (p.stop) { stops.push({ u: u + HOLD / 2, p, n: stops.length + 1 }); items.push({ kind: "hold", p, u0: u, len: HOLD }); u += HOLD; }
      const q = P[i + 1];
      if (!q) return;
      if (q.floor !== p.floor) { items.push({ kind: "cut", p, q, u0: u, len: CUT }); u += CUT; return; }
      // Curva de Catmull-Rom por los puntos de la misma planta, muestreada y medida
      const a = P[i - 1] && P[i - 1].floor === p.floor ? P[i - 1] : p;
      const d = P[i + 2] && P[i + 2].floor === q.floor ? P[i + 2] : q;
      const pts = [];
      let L = 0;
      for (let k = 0; k <= 32; k++) {
        const t = k / 32, x = cr(a.x, p.x, q.x, d.x, t), y = cr(a.y, p.y, q.y, d.y, t);
        if (k) L += Math.hypot(x - pts[k - 1].x, y - pts[k - 1].y);
        pts.push({ x, y, L });
      }
      items.push({ kind: "move", p, q, pts, u0: u, len: L });
      u += L;
    });
    return { items, stops, total: u };
  })();

  const angLerp = (a, b, t) => {
    let d = (b - a) % (2 * Math.PI);
    if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
    return a + d * t;
  };
  const tp = { x: 0, y: 0, floor: 0, yaw: 0, pitch: 0, veil: 0 };
  // Pose de la cámara en el punto u de la pista
  function tourAt(u) {
    u = clamp(u, 0, TR.total);
    const it = TR.items.find((m) => u <= m.u0 + m.len) || TR.items[TR.items.length - 1];
    const f = it.len ? clamp((u - it.u0) / it.len, 0, 1) : 1;
    tp.veil = 0;
    if (it.kind === "hold") {
      const p = it.p;
      Object.assign(tp, { x: p.x, y: p.y, floor: p.floor, yaw: p.yaw, pitch: p.pit });
    } else if (it.kind === "cut") {
      // Primera mitad: avanza un poco y se funde; segunda: aparece arriba algo atrás y llega
      const p = f < 0.5 ? it.p : it.q;
      const drift = f < 0.5 ? 0.8 * smooth(f * 2) : -0.8 * (1 - smooth((f - 0.5) * 2));
      Object.assign(tp, { x: p.x + Math.sin(p.yaw) * drift, y: p.y - Math.cos(p.yaw) * drift, floor: p.floor, yaw: p.yaw, pitch: p.pit });
      tp.veil = smooth(clamp((1 - Math.abs(2 * f - 1)) * 1.6, 0, 1));
    } else {
      const L = f * it.len, pts = it.pts;
      let k = 1;
      while (k < pts.length - 1 && pts[k].L < L) k++;
      const a = pts[k - 1], b = pts[k], s = b.L > a.L ? clamp((L - a.L) / (b.L - a.L), 0, 1) : 0;
      tp.x = lerp(a.x, b.x, s); tp.y = lerp(a.y, b.y, s); tp.floor = it.p.floor;
      // La mirada pasa de la de una parada a la de la siguiente; a mitad de tramo mira por dónde va
      const ahead = Math.atan2(b.x - a.x, -(b.y - a.y));
      tp.yaw = angLerp(angLerp(it.p.yaw, it.q.yaw, smooth(f)), ahead, Math.pow(Math.sin(Math.PI * f), 2) * 0.65);
      tp.pitch = lerp(it.p.pit, it.q.pit, smooth(f));
    }
    return tp;
  }

  const tour = { on: false, u: 0, target: 0, off: { yaw: 0, pitch: 0 }, blend: null, veil: false, stop: -1, used: false };
  const tourEl = document.getElementById("tour");
  const tourCap = document.getElementById("tour-cap"), tourN = document.getElementById("tour-n");
  const tourTitle = document.getElementById("tour-title"), tourText = document.getElementById("tour-text");
  const tourFill = document.getElementById("tour-fill");

  // Punto de la pista más cercano al visitante (en su planta)
  function nearestU() {
    let best = 0, bd = Infinity;
    for (const it of TR.items) {
      if (it.p.floor !== me.floor || it.kind === "cut") continue;
      if (it.kind === "hold") { const d = Math.hypot(it.p.x - me.x, it.p.y - me.y); if (d < bd) { bd = d; best = it.u0 + it.len / 2; } }
      else for (const s of it.pts) { const d = Math.hypot(s.x - me.x, s.y - me.y); if (d < bd) { bd = d; best = it.u0 + s.L; } }
    }
    return best;
  }
  // Volver a la pista desde donde esté el visitante: deslizándose si no hay muro, si no con el velo
  function attach() {
    if (!TR || tour.on || fly) return;
    me.glide = null; held.clear();
    tour.u = tour.target = nearestU();
    tour.off.yaw = tour.off.pitch = 0;
    const p = tourAt(tour.u);
    if (p.floor === me.floor && clearPath(me.x, me.y, p.x, p.y)) {
      tour.blend = { x: me.x, y: me.y, yaw: me.yaw, pitch: me.pitch, t0: performance.now() };
      tour.on = true;
    } else teleport(() => { tour.on = true; tour.blend = null; });
    dirty = true;
  }
  // Andar libre (teclas, tocar el suelo, elegir estancia) suelta la pista
  function detach() {
    if (!tour.on) return;
    tour.on = false; tour.blend = null;
    // La pista cruza ventanales: antes de andar libre, el visitante se separa del muro hacia su lado
    collide();
    clearTourVeil();
    tourCap.classList.remove("is-on");
  }
  function clearTourVeil() {
    if (!tour.veil) return;
    tour.veil = false;
    veil.style.opacity = ""; veil.style.transition = "";
  }
  function goStop(dir) {
    if (!TR) return;
    if (!tour.on) attach();
    const cur = tour.target, us = TR.stops.map((s) => s.u);
    const next = dir > 0 ? us.find((u) => u > cur + 0.05) : us.reverse().find((u) => u < cur - 0.05);
    if (next === undefined) return;
    tour.used = true;
    tourEl.classList.add("is-used");
    if (reduceMotion) teleport(() => { tour.u = tour.target = next; });
    else tour.target = next;
  }
  // Movimiento reducido: la rueda salta de parada en parada (con el velo), sin desplazamiento
  let wheelAcc = 0, wheelT = 0;
  view.addEventListener("wheel", (e) => {
    if (mode !== "inside" || fly || !TR || e.ctrlKey) return;
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * Hh : e.deltaY;
    if (!d) return;
    // En los extremos del recorrido la rueda vuelve a desplazar la página
    const ref = tour.on ? tour.target : -1;
    if (ref >= 0 && ((d > 0 && ref >= TR.total - 1e-3) || (d < 0 && ref <= 1e-3))) return;
    e.preventDefault();
    if (!tour.on) { attach(); return; }
    tour.used = true;
    tourEl.classList.add("is-used");
    if (reduceMotion) {
      const now = performance.now();
      if (now - wheelT > 400) wheelAcc = 0;
      wheelT = now; wheelAcc += d;
      if (Math.abs(wheelAcc) >= 80) { goStop(Math.sign(wheelAcc)); wheelAcc = 0; wheelT = now + 300; }
      return;
    }
    tour.target = clamp(tour.target + d * WHEEL, 0, TR.total);
  }, { passive: false });
  document.getElementById("tour-prev").addEventListener("click", () => goStop(-1));
  document.getElementById("tour-next").addEventListener("click", () => goStop(1));

  // Dentro, la vista deja de ser una imagen: role="img" esconde sus botones a los lectores de pantalla
  const viewA11y = ["role", "aria-roledescription", "aria-label"].map((a) => [a, view.getAttribute(a)]);
  function setInsideA11y(on) {
    tourEl.hidden = !on || !TR;
    if (!on) { viewA11y.forEach(([a, v]) => (v === null ? view.removeAttribute(a) : view.setAttribute(a, v))); return; }
    view.setAttribute("role", "region");
    view.setAttribute("aria-roledescription", "vista dentro de la casa");
    view.setAttribute("aria-label", `Dentro de ${H.name}. Rueda del ratón, AvPág y RePág o los botones de parada para recorrer la casa; arrastrar para mirar; flechas o WASD para andar; Esc para salir.`);
  }

  function stepTour(dt, now) {
    const d = tour.target - tour.u;
    const scrolling = Math.abs(d) > 1e-3;
    tour.u = scrolling && !reduceMotion ? tour.u + d * (1 - Math.exp(-dt * 3.2)) : tour.target;
    // Lo que se ha girado arrastrando se recoge al seguir avanzando
    if (scrolling) { const k = Math.exp(-dt * 2.5); tour.off.yaw *= k; tour.off.pitch *= k; }
    const p = tourAt(tour.u);
    let x = p.x, y = p.y, yaw = p.yaw + tour.off.yaw, pitch = clamp(p.pitch + tour.off.pitch, rad(-65), rad(60));
    if (tour.blend) {
      const b = tour.blend, e = smooth(clamp((now - b.t0) / 800, 0, 1));
      x = lerp(b.x, x, e); y = lerp(b.y, y, e); yaw = angLerp(b.yaw, yaw, e); pitch = lerp(b.pitch, pitch, e);
      if (e >= 1) tour.blend = null;
    }
    const changed = x !== me.x || y !== me.y || yaw !== me.yaw || pitch !== me.pitch || p.floor !== me.floor;
    if (p.floor !== me.floor) { me.floor = p.floor; App.setFloor(p.floor); }
    Object.assign(me, { x, y, yaw, pitch });
    // Velo del cambio de planta, ligado a la rueda
    if (p.veil > 0.001) {
      tour.veil = true;
      veil.style.transition = "none"; veil.style.opacity = p.veil.toFixed(3);
    } else clearTourVeil();
    // Rótulo de la parada más cercana y barra de avance
    let near = null, nd = Infinity;
    for (const s of TR.stops) { const dd = Math.abs(tour.u - s.u); if (dd < nd) { nd = dd; near = s; } }
    const show = nd < HOLD / 2 + 0.9;
    if (show && near.n !== tour.stop) {
      tour.stop = near.n;
      tourN.textContent = String(near.n).padStart(2, "0");
      tourTitle.textContent = near.p.title;
      tourText.textContent = near.p.text || "";
    }
    tourCap.classList.toggle("is-on", show);
    tourFill.style.transform = `scaleX(${(tour.u / TR.total).toFixed(4)})`;
    return changed || scrolling;
  }

  function stepWalk(dt, now) {
    if (tour.on) { const m = stepTour(dt, now); if (m) afterMove(); return m; }
    let moved = false;
    if (me.glide) {
      const g = me.glide, t = clamp((now - g.t0) / g.dur, 0, 1), e = smooth(t);
      me.x = lerp(g.x0, g.x, e); me.y = lerp(g.y0, g.y, e);
      if (t >= 1) me.glide = null;
      moved = true;
    }
    if (held.size) {
      const turn = (held.has("tr") ? 1 : 0) - (held.has("tl") ? 1 : 0);
      const fwd = (held.has("f") ? 1 : 0) - (held.has("b") ? 1 : 0), str = (held.has("r") ? 1 : 0) - (held.has("l") ? 1 : 0);
      me.yaw += turn * rad(75) * dt;
      const v = 1.5 * dt;
      // En el plano: adelante = (sin yaw, −cos yaw) (y del plano crece hacia el sur)
      me.x += (Math.sin(me.yaw) * fwd + Math.cos(me.yaw) * str) * v;
      me.y += (-Math.cos(me.yaw) * fwd + Math.sin(me.yaw) * str) * v;
      if (fwd || str) me.glide = null;
      moved = true;
    }
    if (moved) { collide(); afterMove(); }
    return moved;
  }

  // app.js avisa de los cambios: hora (sol), cámara (vista o planta) y selección
  App.onChange((what) => {
    const s = App.state;
    if (what === "sun") applySun();
    if (what === "camera") {
      if (s.view === "dentro" && mode !== "inside" && ready) enter();
      else if (s.view !== "dentro" && mode === "inside") exit();
      else if (mode === "inside" && s.floor !== me.floor) goToRoom(mainRoom(s.floor), s.floor);
    }
    if (what === "select" && mode === "inside" && s.selected) {
      const r = App.roomById[s.selected];
      if (r) goToRoom(r, r.floor);
    }
    dirty = true;
  });

  /* 8. Posprocesado dentro de la casa (D-030) -------------------------- */
  // Oclusión ambiental (GTAO): oscurece rincones, encuentros de muro y suelo y el contacto
  // de los muebles, lo que más separa una escena 3D de un render. Brillo suave (bloom) en
  // ventanas y manchas de sol. Solo dentro, al llegar, y nunca en equipos modestos.
  // Los módulos (Three.js, MIT) se cargan la primera vez que se entra, durante el vuelo.
  let post = null, postLoading = false, aoFade = 0;
  const BLOOM = 0.16;
  async function loadPost() {
    if (post || postLoading || low || new URLSearchParams(location.search).has("nopost")) return; // ?nopost: sin él, para comparar
    postLoading = true;
    try {
      const base = "./vendor/three/addons/postprocessing/";
      const [{ EffectComposer }, { RenderPass }, { GTAOPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all(
        ["EffectComposer", "RenderPass", "GTAOPass", "UnrealBloomPass", "OutputPass"].map((n) => import(`${base}${n}.js`)));
      const pr = renderer.getPixelRatio();
      // Destino con MSAA ×4: el lienzo ya no hace el antialiasing cuando se pinta en un búfer intermedio
      const rt = new THREE.WebGLRenderTarget(W * pr, Hh * pr, { type: THREE.HalfFloatType, samples: 4 });
      const composer = new EffectComposer(renderer, rt);
      composer.addPass(new RenderPass(scene, camera));
      const ao = new GTAOPass(scene, camera, W * pr, Hh * pr);
      ao.updateGtaoMaterial({ radius: 0.55, distanceExponent: 1.6, thickness: 1.2, scale: 1.15, samples: 16 });
      ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
      // El vidrio no debe contar como pared al calcular la oclusión (ni el cielo, que es fondo)
      const hideBase = ao._overrideVisibility.bind(ao);
      ao._overrideVisibility = () => {
        hideBase();
        scene.traverse((o) => {
          if (o.isMesh && o.visible && (Array.isArray(o.material) ? o.material[0] : o.material).transparent) { o.visible = false; ao._visibilityCache.push(o); }
        });
      };
      // Umbral alto: brilla solo lo muy luminoso (manchas de sol, reflejos); con 0,9 el exterior
      // soleado entero se velaba y la pérgola perdía su color
      const bloom = new UnrealBloomPass(new THREE.Vector2(W, Hh), BLOOM, 0.4, 2.2);
      composer.addPass(ao);
      composer.addPass(bloom);
      composer.addPass(new OutputPass()); // tono (ACES) y sRGB, como el render directo
      post = { composer, ao, bloom };
      sizePost();
      App.gl.post = post;
      dirty = true;
    } catch (e) {
      console.warn("[HABITAT] Sin posprocesado: se sigue sin él.", e);
    }
  }
  function sizePost() {
    if (!post) return;
    post.composer.setPixelRatio(renderer.getPixelRatio());
    post.composer.setSize(W, Hh);
  }

  /* 9. Bucle: solo se dibuja cuando algo cambia ------------------------ */
  // Para inspeccionar desde la consola (y para las pruebas: mover a "me" y llamar a redraw)
  App.gl = { scene, renderer, camera, sun, M, me, tour, TR, goStop, get mode() { return mode; }, redraw: () => { collide(); afterMove(); } };
  applySun();
  let last = performance.now(), ready = false;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    let camMoved = resize();
    if (mode === "css" || fly) camMoved = readCssPose() || camMoved;
    if (mode === "inside") { camMoved = stepWalk(dt, now) || camMoved; buildInsidePose(); }
    if (fly) {
      // ?flyt=0.4 congela la entrada en ese punto (solo para revisar el vuelo fotograma a fotograma)
      const t = flyFreeze >= 0 && fly.to === "inside" ? flyFreeze : fly.dur ? clamp((now - fly.t0) / fly.dur, 0, 1) : 1;
      blendPose(fromPose, fly.to === "inside" ? insPose : cssPose, t, fly.to === "inside");
      if (t >= 1) { fly = null; applyMood(); }
      camMoved = true;
    } else copyPose(pose, mode === "inside" ? insPose : cssPose);
    const moving = syncView(dt);
    // Al llegar, la oclusión entra en 0,6 s (sin salto de imagen)
    const usePost = post && mode === "inside" && !fly;
    if (usePost && aoFade < 1) { aoFade = reduceMotion ? 1 : Math.min(1, aoFade + dt / 0.6); post.ao.blendIntensity = aoFade; post.bloom.strength = BLOOM * aoFade; camMoved = true; }
    if (camMoved || moving || dirty) {
      if (mode === "inside") compass.style.transform = `rotate(${(-me.yaw * 180) / Math.PI}deg)`;
      applyPose(pose);
      if (usePost) post.composer.render(dt);
      else renderer.render(scene, camera);
      dirty = false;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  // Fundido de la maqueta CSS a la WebGL cuando las texturas ya están cargadas
  manager.onLoad = () => {
    if (ready) return;
    ready = true;
    dirty = true;
    requestAnimationFrame(() => {
      view.classList.add("has-webgl");
      document.documentElement.classList.add("gl-ready");
      App.setWebGL(true);
      if (App.state.view === "dentro") enter();
    });
  };
  manager.onError = (url) => console.warn("[HABITAT] No se pudo cargar", url);
}
