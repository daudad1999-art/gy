/*
  HABITAT · datos de la vivienda (plantilla).
  Una vivienda nueva se monta editando SOLO este archivo.

  Unidades: metros. Ejes del plano: x hacia el ESTE, y hacia el SUR.
  El origen (0, 0) es la esquina noroeste de la planta baja.

  Muros: [x1, y1, x2, y2, tipo, opciones?]
    "ext"   fachada opaca      "int"  tabique interior
    "glass" hueco acristalado  "rail" barandilla (1 m)
  Opciones de un hueco "glass": { sill, head } = antepecho y dintel en metros sobre
  el suelo de la planta (por defecto 0 y "windowHead" de la planta: ventanal).
  Las ventanas de cada estancia se DEDUCEN de los huecos de su perímetro: no se repiten.

  Aleros, voladizos y pérgolas ("overhangs" de cada planta):
    { edge: [x1, y1, x2, y2], depth, z, transmit?, name }
    edge = tramo de fachada que cubre · depth = vuelo hacia fuera (m)
    z = altura del borde inferior sobre el suelo de la planta (m)
    transmit = fracción de sol que deja pasar (0 = losa maciza; pérgola de lamas ≈ 0,25)
  "outdoor: true" = estancia exterior (terraza, balcón).
*/
window.HOUSE = {
  name: "Casa Albar",

  // Ubicación para el cálculo del sol (sun.js): latitud N+, longitud E+ (oeste negativa)
  // y zona horaria IANA (aplica el horario de verano). Ubicación de demostración.
  location: { lat: 38.64, lon: -0.05, tz: "Europe/Madrid", label: "38,64° N · 0,05° O" },
  // Orientación del plano: grados que hay que girar el "norte" del dibujo para que
  // coincida con el norte geográfico (0 = el eje y del plano apunta exactamente al sur).
  northOffset: 0,

  // Parcela visible en la maqueta (rectángulo)
  plot: { x: -6, y: -5, w: 30, d: 30 },

  floors: [
    {
      id: "pb",
      name: "Planta baja",
      z: 0,
      height: 3.2,
      windowHead: 2.6,
      rooms: [
        { id: "salon", name: "Salón-comedor", x: 0, y: 3, w: 9, d: 7, kind: "living",
          note: "Ventanal corrido al jardín y a la piscina; doble orientación." },
        { id: "cocina", name: "Cocina", x: 9, y: 4, w: 5, d: 6, kind: "living",
          note: "Abierta al salón, con salida directa al porche." },
        { id: "estudio", name: "Estudio", x: 14, y: 4, w: 4, d: 6, kind: "living",
          note: "Despacho o cuarto dormitorio. Luz de mañana." },
        { id: "recibidor", name: "Recibidor", x: 9, y: 0, w: 5, d: 4, kind: "living",
          note: "Entrada desde el acceso norte." },
        { id: "aseo", name: "Aseo y lavadero", x: 14, y: 0, w: 4, d: 4, kind: "wet",
          note: "Aseo de cortesía y zona de lavado." },
        { id: "escalera", name: "Escalera y despensa", x: 0, y: 0, w: 9, d: 3, kind: "service",
          note: "Escalera a la planta alta y almacenaje." }
      ],
      walls: [
        // Fachada norte
        [0, 0, 3, 0, "ext"], [3, 0, 5, 0, "glass", { sill: 1.0 }], [5, 0, 10.5, 0, "ext"], [10.5, 0, 12.5, 0, "glass"], [12.5, 0, 15, 0, "ext"], [15, 0, 16.5, 0, "glass", { sill: 1.2, head: 2.3 }], [16.5, 0, 18, 0, "ext"],
        // Fachada este
        [18, 0, 18, 1.5, "ext"], [18, 1.5, 18, 3, "glass", { sill: 1.2, head: 2.3 }], [18, 3, 18, 5.5, "ext"], [18, 5.5, 18, 8.5, "glass"], [18, 8.5, 18, 10, "ext"],
        // Fachada sur
        [0, 10, 9, 10, "glass"], [9, 10, 14, 10, "glass"], [14, 10, 15, 10, "ext"], [15, 10, 17, 10, "glass"], [17, 10, 18, 10, "ext"],
        // Fachada oeste
        [0, 0, 0, 5, "ext"], [0, 5, 0, 8.5, "glass"], [0, 8.5, 0, 10, "ext"],
        // Tabiques
        // El tramo x = 9 entre y = 3,1 y 4 queda libre: paso del recibidor al salón
        [0, 3, 5, 3, "int"], [9, 0, 9, 3.1, "int"], [9, 4, 9, 5.5, "int"],
        [9, 4, 18, 4, "int"], [14, 0, 14, 4, "int"], [14, 4, 14, 10, "int"]
      ],
      overhangs: [
        // El forjado de la planta alta vuela 1,2 m sobre la cocina y el estudio
        { edge: [9, 10, 18, 10], depth: 1.2, z: 3.2, name: "voladizo sur" },
        // Pérgola de lamas sobre el porche del salón
        { edge: [0, 10, 9, 10], depth: 3.5, z: 3.0, transmit: 0.25, name: "pérgola" }
      ]
    },
    {
      id: "pa",
      name: "Planta alta",
      z: 3.2,
      height: 3.0,
      windowHead: 2.5,
      rooms: [
        { id: "principal", name: "Dormitorio principal", x: 0, y: 4, w: 7, d: 5, kind: "living",
          note: "Suite con salida al balcón corrido y vistas al jardín." },
        { id: "bano-principal", name: "Baño y vestidor", x: 0, y: 0, w: 7, d: 4, kind: "wet",
          note: "Baño completo de la suite con vestidor." },
        { id: "dorm2", name: "Dormitorio 2", x: 7, y: 5, w: 7, d: 4, kind: "living",
          note: "Acceso a la terraza este." },
        { id: "dorm3", name: "Dormitorio 3", x: 7, y: 0, w: 4, d: 5, kind: "living",
          note: "Luz norte, estable y sin deslumbramiento." },
        { id: "bano2", name: "Baño 2", x: 11, y: 0, w: 3, d: 5, kind: "wet",
          note: "Baño completo compartido." },
        { id: "balcon", name: "Balcón corrido", x: 0, y: 9, w: 14, d: 1, outdoor: true, kind: "outdoor",
          note: "Sobre el porche, a lo largo de la fachada sur." },
        { id: "terraza", name: "Terraza este", x: 14, y: 0, w: 4, d: 10, outdoor: true, kind: "outdoor",
          note: "Cubierta transitable sobre el estudio y el aseo." }
      ],
      walls: [
        [0, 0, 2, 0, "ext"], [2, 0, 4, 0, "glass", { sill: 1.1, head: 2.2 }], [4, 0, 8, 0, "ext"], [8, 0, 9.5, 0, "glass", { sill: 0.9 }], [9.5, 0, 12, 0, "ext"], [12, 0, 13, 0, "glass", { sill: 1.1, head: 2.2 }], [13, 0, 14, 0, "ext"],
        [14, 0, 14, 2, "ext"], [14, 2, 14, 3.5, "glass", { sill: 1.1, head: 2.2 }], [14, 3.5, 14, 6, "ext"], [14, 6, 14, 8, "glass"], [14, 8, 14, 9, "ext"],
        [0, 9, 1, 9, "ext"], [1, 9, 6, 9, "glass"], [6, 9, 8, 9, "ext"], [8, 9, 13, 9, "glass"], [13, 9, 14, 9, "ext"],
        [0, 0, 0, 2, "ext"], [0, 2, 0, 3.5, "glass", { sill: 1.1, head: 2.2 }], [0, 3.5, 0, 5, "ext"], [0, 5, 0, 8, "glass"], [0, 8, 0, 9, "ext"],
        [0, 4, 7, 4, "int"], [7, 0, 7, 9, "int"], [7, 5, 14, 5, "int"], [11, 0, 11, 5, "int"],
        // Barandillas
        [0, 10, 18, 10, "rail"], [18, 0, 18, 10, "rail"], [14, 0, 18, 0, "rail"], [0, 9, 0, 10, "rail"]
      ],
      overhangs: [
        // Alero de cubierta: protege el dormitorio principal, el dormitorio 2 y el balcón
        { edge: [0, 9, 14, 9], depth: 1.0, z: 3.0, name: "alero sur" },
        { edge: [0, 0, 0, 9], depth: 0.6, z: 3.0, name: "alero oeste" },
        { edge: [14, 0, 14, 9], depth: 0.6, z: 3.0, name: "alero este" }
      ],
      // Cubierta (solo en la vista Exterior)
      roof: { x: 0, y: 0, w: 14, d: 9 }
    }
  ],

  // Canto del zócalo de la maqueta (m): el terreno se ve como una pieza de maqueta de estudio
  plinth: 1.2,

  // Mobiliario de maqueta (solo en la capa WebGL): da escala y se ve al entrar en la casa.
  // [planta, tipo, x, y, w, d, cabecero?]  cabecero/respaldo = lado "n" | "s" | "e" | "o"
  // Tipos: sofa, coffee, rug, table (con sillas), counter, island, desk, bed, bath, vanity.
  // Todo por debajo de 1,1 m (la altura de corte de la maqueta).
  furniture: [
    [0, "rug", 0.8, 4.6, 3.8, 3.4], [0, "sofa", 1.2, 4.9, 3.0, 0.95, "n"], [0, "coffee", 2.1, 6.4, 1.2, 0.6],
    [0, "table", 5.4, 5.6, 2.2, 1.0], [0, "counter", 9.3, 4.12, 4.4, 0.65], [0, "island", 10.3, 6.5, 2.4, 1.0],
    [0, "desk", 16.85, 5.7, 0.8, 1.7], [0, "vanity", 14.2, 3.2, 1.2, 0.55, "s"],
    [1, "rug", 1.2, 5.6, 4.6, 2.9], [1, "bed", 2.4, 4.1, 2.0, 2.15, "n"],
    [1, "bed", 9.6, 5.1, 1.6, 2.05, "n"], [1, "bed", 8.9, 1.6, 2.0, 1.4, "e"],
    [1, "bath", 0.3, 0.3, 1.75, 0.8], [1, "vanity", 4.4, 3.3, 1.6, 0.55, "s"], [1, "vanity", 13.3, 1.6, 0.55, 1.2, "e"]
  ],

  // Recorrido guiado de la vista Dentro: la rueda del ratón avanza por él (D-038).
  // Puntos en orden. Con "title" es una parada (la cámara se detiene y aparece el texto);
  // sin él, un punto de paso que solo dibuja la curva (por las puertas, rodeando muebles).
  // look = rumbo de la mirada en grados (0 = norte, 90 = este, 180 = sur); pitch = inclinación.
  // Si dos puntos seguidos están en plantas distintas, la cámara funde a papel y reaparece arriba.
  // El camino no choca con nada: debe pasar por huecos (puertas y ventanales que llegan al suelo).
  tour: [
    { floor: 0, x: 11.5, y: -4.4, look: 180, pitch: 5, title: "Llegada", text: "El acceso, por el norte y entre cipreses: la fachada más cerrada de la casa." },
    { floor: 0, x: 11.6, y: -0.6 },
    { floor: 0, x: 12.9, y: 0.9, look: 238, pitch: -2, title: "Recibidor", text: "Una pieza recogida, en penumbra, antes de la luz del sur." },
    { floor: 0, x: 9.9, y: 3.45 },
    { floor: 0, x: 8.6, y: 3.65 },
    { floor: 0, x: 8.2, y: 6.2, look: 105, pitch: -6, title: "Cocina", text: "Abierta al salón, con salida directa al porche." },
    { floor: 0, x: 7.0, y: 8.5, look: 235, pitch: -4, title: "Salón-comedor", text: "Ventanal corrido al jardín y a la piscina; doble orientación, sur y oeste." },
    { floor: 0, x: 5.0, y: 12.4, look: 168, pitch: -5, title: "Porche", text: "Bajo la pérgola de lamas: sombra en verano; en invierno el sol pasa y llega al fondo del salón." },
    { floor: 1, x: 3.8, y: 9.5, look: 170, pitch: -12, title: "Balcón corrido", text: "Justo encima del porche, a lo largo de toda la fachada sur." },
    { floor: 1, x: 5.0, y: 7.4, look: 300, pitch: -6, title: "Dormitorio principal", text: "Suite con salida al balcón y vistas al jardín; baño y vestidor detrás." },
    { floor: 1, x: 5.4, y: 9.45 },
    { floor: 1, x: 8.6, y: 9.55 },
    { floor: 1, x: 11.7, y: 7.2, look: 88, pitch: -4, title: "Dormitorio 2", text: "Con acceso directo a la terraza este." },
    { floor: 1, x: 16.3, y: 6.2, look: 150, pitch: -6, title: "Terraza este", text: "Cubierta transitable sobre el estudio y el aseo: el sol de la mañana." }
  ],

  // Exterior: porche con pérgola, terraza de madera, piscina y vegetación
  site: {
    deck: { x: 0, y: 10, w: 15, d: 4.5 },
    pool: { x: 3, y: 16, w: 11, d: 4 },
    path: { x: 10.5, y: -5, w: 2, d: 5 },
    // Árboles: [x, y, altura, especie]  especie = "olive" (olivo) | "cypress" (ciprés)
    trees: [
      [-3, 2, 4.5, "olive"], [21, 15, 4.5, "olive"], [-3, 17, 4, "olive"], [17.5, 21, 4.8, "olive"],
      [-4.5, -3.5, 7, "cypress"], [-2, -3.7, 6.4, "cypress"], [3, -3.6, 7.4, "cypress"], [6, -3.7, 6.8, "cypress"],
      [16, -3.6, 7, "cypress"], [19, -3.7, 6.5, "cypress"], [22.5, -3.4, 7.2, "cypress"],
      [22.5, 4, 6.6, "cypress"], [22.5, 8, 7, "cypress"]
    ],
    // Arbustos bajos (romero, lavanda): [x, y, radio]
    shrubs: [
      [1, 17, 0.8], [1.2, 19, 0.7], [15.6, 17, 0.8], [16, 19, 0.9],
      [9.6, -1, 0.6], [9.6, -3, 0.6], [13.4, -1, 0.6], [13.4, -3, 0.6],
      [19.6, 1.2, 0.8], [19.6, 7, 0.9], [6, 23, 1], [10, 23.4, 0.9], [-4, 23, 1.1], [23, 23, 1]
    ]
  },

  // "Por qué así": decisiones del proyecto explicadas al cliente.
  // Cada nota lleva a un momento (date "MM-DD", hour decimal) y a una estancia.
  // "expect" es lo que la nota AFIRMA sobre el sol: la página lo comprueba con el
  // cálculo y avisa si no se cumple (sun: true = entra sol directo; false = no entra).
  notes: [
    { id: "pergola-invierno", title: "La pérgola deja pasar el sol de invierno",
      text: "En diciembre el sol va bajo y pasa por debajo de las lamas: llega hasta el fondo del salón y lo calienta sin gastar energía.",
      room: "salon", date: "12-21", hour: 13.25, view: "maqueta", expect: { sun: true } },
    { id: "pergola-verano", title: "…y corta el de verano",
      text: "En junio, a mediodía, el sol está casi encima de la casa. Las lamas de la pérgola, de 3,5 m de fondo, lo frenan antes de que toque el ventanal: el salón se queda en sombra.",
      room: "salon", date: "06-21", hour: 14.25, view: "exterior", expect: { sun: false } },
    { id: "voladizo-cocina", title: "Un voladizo de 1,2 m sobre la cocina",
      text: "Es más corto que la pérgola a propósito: la cocina todavía recibe sol a mediodía en marzo, cuando aún apetece, y deja de recibirlo con el sol alto del verano.",
      room: "cocina", date: "03-21", hour: 13.25, view: "maqueta", expect: { sun: true } },
    { id: "estudio-manana", title: "El estudio, con luz de mañana",
      text: "La ventana al este recoge el primer sol del día incluso en invierno. Por la tarde, a la hora de pantallas, ya no deslumbra.",
      room: "estudio", date: "12-21", hour: 9.5, view: "maqueta", expect: { sun: true } },
    { id: "dorm3-norte", title: "Un dormitorio al norte, a propósito",
      text: "Luz estable y sin sol directo en las mañanas de verano: el dormitorio más fresco de la casa.",
      room: "dorm3", date: "06-21", hour: 10, view: "maqueta", expect: { sun: false } }
  ],

  // "Un día en la casa": recorrido por scroll. Al bajar por la página avanza el día
  // (fecha elegida) y la maqueta cambia de vista en cada momento.
  // at: "sunrise" | "noon" | "sunset" (+ offset en horas) o una hora fija (número).
  // El texto NO afirma qué estancias tienen sol: esa línea la escribe el cálculo.
  story: [
    { at: "sunrise", offset: 0.5, title: "Amanece", view: "exterior", rot: -58,
      text: "El sol aparece bajo y rasante. Los cipreses del norte dibujan sombras largas sobre la parcela y la casa se enciende por el lado que mira al sol." },
    { at: "noon", offset: -2.5, title: "La mañana", view: "maqueta", floor: 0, rot: -36,
      text: "La luz entra en la planta baja. El estudio y la cocina están pensados para empezar el día con ella." },
    { at: "noon", offset: 0, title: "Mediodía", view: "maqueta", floor: 0, rot: -20,
      text: "El sol está en lo más alto, al sur. Aquí trabajan la pérgola y el voladizo: dejan pasar la luz o la frenan según la estación." },
    { at: "noon", offset: 3, title: "La tarde", view: "maqueta", floor: 1, rot: 4,
      text: "La luz gira hacia el oeste y sube a los dormitorios. El balcón corrido, bajo el alero, se queda en una sombra amable." },
    { at: "sunset", offset: -0.4, title: "Atardece", view: "exterior", rot: 24,
      text: "Luz cálida y horizontal sobre la piscina y el jardín: las sombras se estiran hacia el este." },
    { at: "sunset", offset: 1.6, title: "La noche", view: "exterior", rot: 36,
      text: "Las ventanas se encienden. Desde el jardín, la casa se lee como un farol entre olivos." }
  ],

  // Bloques que proyectan sombra: huella y altura total (m)
  shadowCasters: [
    { x: 0, y: 0, w: 18, d: 10, h: 3.2 },
    { x: 0, y: 0, w: 14, d: 9, h: 6.2 },
    { x: 0, y: 10, w: 9, d: 3.5, h: 3.0, soft: true }
  ]
};
