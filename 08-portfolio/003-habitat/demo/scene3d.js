/*
  HABITAT · capa WebGL (Three.js r187, MIT) — D-026

  La maqueta CSS (app.js) sigue siendo la fuente de verdad: cámara, vistas, recorrido,
  rótulos, clics y accesibilidad. Esta capa dibuja ENCIMA la misma casa con materiales
  reales (texturas CC0 de Poly Haven), sombras suaves y luz física.

  Truco central: la cámara de Three.js reproduce EXACTAMENTE la proyección CSS
  (perspective 2600px, origen 50% 35%, matriz del div .world leída en cada fotograma).
  Por eso la escena WebGL y la CSS coinciden píxel a píxel y todo lo que ya hacía
  app.js (transiciones, giro con arrastre, rótulos, clic en estancias) sigue valiendo.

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

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;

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
  };
  M.olive.userData.tile = M.cypress.userData.tile = 1;
  // La tierra seca de Poly Haven es oscura: se aclara (color lineal > 1) para que las sombras contrasten
  M.ground.color.setRGB(1.55, 1.45, 1.25);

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
    const F = { g, floor, pieces: [], extra: [], roof: null, lift: 0 };
    const roomMat = (r) => r.outdoor ? M.deck : r.kind === "wet" ? M.wet : r.kind === "service" ? M.service : M.oak;
    for (const r of floor.rooms) slab(g, r, z0 - 0.06, z0 + 0.06, roomMat(r));

    // Forjado bajo la planta alta (se ve desde fuera y en Despiece)
    if (fi > 0) {
      const xs = floor.rooms.flatMap((r) => [r.x, r.x + r.w]), ys = floor.rooms.flatMap((r) => [r.y, r.y + r.d]);
      const minX = Math.min(...xs), minY = Math.min(...ys);
      slab(g, { x: minX, y: minY, w: Math.max(...xs) - minX, d: Math.max(...ys) - minY }, z0 - 0.32, z0 - 0.06, M.stucco);
    }

    const piece = (x1, y1, x2, y2, zb, h, mat, thick, { ext = 0, glass = false } = {}) => {
      const geo = worldUV(along(x1, y1, x2, y2, thick, ext), mat.userData.tile || 1.8, h);
      const mats = glass ? mat : [mat, mat, mat, mat, mat, mat];
      const m = new THREE.Mesh(geo, mats);
      if (!glass) { m.castShadow = m.receiveShadow = true; }
      m.position.z = z0 + zb;
      g.add(m);
      F.pieces.push({ m, zb, h, glass, mat });
      return m;
    };
    for (const [x1, y1, x2, y2, type, opt = {}] of floor.walls) {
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
    return F;
  });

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
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 120 });
  sun.shadow.camera.updateProjectionMatrix(); // sin esto se queda el encuadre por defecto (±5 m)
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xcfe0ea, 0xb3a586, 0.8);
  hemi.position.set(0, 0, 1);
  scene.add(hemi);

  const cWarm = new THREE.Color(0xffa65c), cNoon = new THREE.Color(0xfff0d8);
  function applySun() {
    const s = App.sunAt(App.state.date, App.state.hour);
    const night = s.night || s.el < 0;
    const k = clamp(s.el / 35, 0, 1), dusk = clamp((s.el + 6) / 8, 0, 1);
    const el = rad(Math.max(s.el, 2)), az = rad(s.az);
    // Hacia el sol: horizontal (sin az, cos az) en ejes Three (y = norte)
    sun.position.set(center.x + Math.sin(az) * Math.cos(el) * 60, center.y + Math.cos(az) * Math.cos(el) * 60, Math.sin(el) * 60);
    sun.color.copy(cWarm).lerp(cNoon, k);
    sun.intensity = night ? 0 : 4.2 * clamp(s.el / 6, 0, 1);
    hemi.intensity = 0.12 + 0.33 * dusk; // relleno bajo: las sombras tienen que leerse
    hemi.color.setHex(night ? 0x34405e : 0xcfe0ea);
    hemi.groundColor.setHex(night ? 0x1d1e26 : 0xb3a586);
    scene.environmentIntensity = 0.05 + 0.18 * dusk;
    // Noche: ventanas y suelos interiores encendidos
    M.glass.emissive.setHex(night ? 0xffc27a : 0x000000);
    M.glass.emissiveIntensity = night ? 1.4 : 0;
    M.glass.opacity = night ? 0.85 : 0.26;
    for (const m of [M.oak, M.wet, M.service]) { m.emissive.setHex(night ? 0x8a5a24 : 0x000000); m.emissiveIntensity = night ? 0.5 : 0; }
    dirty = true;
  }

  /* 5. Estado de vista (sigue a app.js con la misma suavidad) ---------- */
  const cur = { wh: 0, roofLift: 0, grow: reduceMotion ? 1 : 0 };
  const born = performance.now();
  function syncView(dt) {
    const s = App.state, ext = s.view === "exterior", ex = s.view === "despiece";
    const a = reduceMotion ? 1 : 1 - Math.exp(-dt * 7);
    let moving = false;
    const ease = (v, target) => { const d = target - v; if (Math.abs(d) < 1e-3) return target; moving = true; return v + d * a; };

    // Altura de corte de los muros: 1,1 m (sección) o completa (Exterior)
    cur.wh = ease(cur.wh, ext ? 99 : 1.1);
    cur.roofLift = ease(cur.roofLift, ex ? App.ROOF_LIFT : 0);
    // Intro: la vegetación crece cuando la casa ya está en pie
    if (cur.grow < 1 && performance.now() - born > 1500) cur.grow = ease(cur.grow, 1);
    veg.scale.set(1, 1, Math.max(0.001, cur.grow));

    floors.forEach((F, fi) => {
      const shown = ext || ex || fi <= s.floor;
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
          const cap = !ext && p.zb < wh ? M.poche : p.mat; // canto oscuro del corte (poché)
          if (p.m.material[4] !== cap) { p.m.material[4] = cap; }
        }
      }
      F.overhangs.visible = ext;
      if (F.roof) { F.roof.visible = ext || ex; F.roof.position.z = cur.roofLift; }
    });
    guides.visible = ex;

    // Selección
    const r = s.selected && App.roomById[s.selected];
    selMesh.visible = !!r && floors[r.floor].g.visible;
    if (selMesh.visible) {
      const F = floors[r.floor];
      selMesh.scale.set(r.w, r.d, 1);
      selMesh.position.set(r.x + r.w / 2, -(r.y + r.d / 2), F.floor.z + 0.07 + F.lift);
    }
    return moving;
  }

  /* 6. Cámara: la proyección CSS, reproducida ------------------------- */
  const camera = new THREE.Camera();
  camera.matrixAutoUpdate = false;
  camera.matrixWorldAutoUpdate = false;
  const mF = new THREE.Matrix4().makeScale(1, -1, 1), mS = new THREE.Matrix4().makeScale(U, -U, U);
  const mT = new THREE.Matrix4(), mW = new THREE.Matrix4();
  let lastKey = "";
  function syncCamera() {
    const W = view.clientWidth, Hh = view.clientHeight;
    const tf = getComputedStyle(world).transform;
    const key = `${tf}|${W}|${Hh}|${world.offsetLeft}|${world.offsetTop}`;
    if (key === lastKey) return false;
    lastKey = key;
    if (canvas.width !== Math.round(W * renderer.getPixelRatio()) || canvas.height !== Math.round(Hh * renderer.getPixelRatio())) renderer.setSize(W, Hh, false);
    const ox = 0.5 * W, oy = 0.35 * Hh, D = PERSP; // perspective-origin: 50% 35%
    mW.fromArray(new DOMMatrix(tf).toFloat64Array());
    mT.makeTranslation(world.offsetLeft - ox, world.offsetTop - oy, -D);
    // Vista: espejo de y (CSS crece hacia abajo) · traslación al ojo · matriz CSS · metros→px
    const V = new THREE.Matrix4().copy(mF).multiply(mT).multiply(mW).multiply(mS);
    // La vista lleva una escala uniforme k (px por metro en pantalla). Three.js da por hecho
    // una vista rígida (sin escala): con ella las sombras no se aplicaban (ver E-011).
    // Se separa: vista rígida en metros y la escala k pasa a la proyección.
    const k = Math.hypot(V.elements[0], V.elements[1], V.elements[2]);
    const e = V.elements;
    for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14]) e[i] /= k;
    camera.matrixWorldInverse.copy(V);
    camera.matrixWorld.copy(V).invert();
    const n = 50, f = 9000; // en px de cámara
    camera.projectionMatrix.set(
      2 * D / W, 0, 1 - 2 * ox / W, 0,
      0, 2 * D / Hh, 2 * oy / Hh - 1, 0,
      0, 0, -(f + n) / (f - n), -2 * f * n / (f - n),
      0, 0, -1, 0).multiply(new THREE.Matrix4().makeScale(k, k, k));
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    return true;
  }

  /* 7. Bucle: solo se dibuja cuando algo cambia ------------------------ */
  App.onChange((what) => { if (what === "sun") applySun(); dirty = true; });
  App.gl = { scene, renderer, sun, M }; // para inspeccionar desde la consola
  applySun();
  let last = performance.now(), ready = false;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const camMoved = syncCamera();
    const moving = syncView(dt);
    if (camMoved || moving || dirty) {
      renderer.render(scene, camera);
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
    requestAnimationFrame(() => { view.classList.add("has-webgl"); App.setWebGL(true); });
  };
  manager.onError = (url) => console.warn("[HABITAT] No se pudo cargar", url);
}
