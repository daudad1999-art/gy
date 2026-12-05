/*
  HABITAT · datos de la vivienda (plantilla).
  Una vivienda nueva se monta editando SOLO este archivo.

  Unidades: metros. Ejes del plano: x hacia el ESTE, y hacia el SUR.
  El origen (0, 0) es la esquina noroeste de la planta baja.

  Muros: [x1, y1, x2, y2, tipo]
    "ext"   fachada opaca      "int"  tabique interior
    "glass" ventanal / puerta  "rail" barandilla (1 m)
  Ventanas de cada estancia ("windows"): orientaciones "N", "E", "S", "W".
  Sirven para calcular las horas de sol directo; "outdoor: true" = exterior.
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
      rooms: [
        { id: "salon", name: "Salón-comedor", x: 0, y: 3, w: 9, d: 7, windows: ["S", "W"], kind: "living",
          note: "Ventanal corrido al jardín y a la piscina; doble orientación." },
        { id: "cocina", name: "Cocina", x: 9, y: 4, w: 5, d: 6, windows: ["S"], kind: "living",
          note: "Abierta al salón, con salida directa al porche." },
        { id: "estudio", name: "Estudio", x: 14, y: 4, w: 4, d: 6, windows: ["E", "S"], kind: "living",
          note: "Despacho o cuarto dormitorio. Luz de mañana." },
        { id: "recibidor", name: "Recibidor", x: 9, y: 0, w: 5, d: 4, windows: ["N"], kind: "living",
          note: "Entrada desde el acceso norte." },
        { id: "aseo", name: "Aseo y lavadero", x: 14, y: 0, w: 4, d: 4, windows: ["N", "E"], kind: "wet",
          note: "Aseo de cortesía y zona de lavado." },
        { id: "escalera", name: "Escalera y despensa", x: 0, y: 0, w: 9, d: 3, windows: ["N"], kind: "service",
          note: "Escalera a la planta alta y almacenaje." }
      ],
      walls: [
        // Fachada norte
        [0, 0, 10.5, 0, "ext"], [10.5, 0, 12.5, 0, "glass"], [12.5, 0, 15, 0, "ext"], [15, 0, 16.5, 0, "glass"], [16.5, 0, 18, 0, "ext"],
        // Fachada este
        [18, 0, 18, 1.5, "ext"], [18, 1.5, 18, 3, "glass"], [18, 3, 18, 5.5, "ext"], [18, 5.5, 18, 8.5, "glass"], [18, 8.5, 18, 10, "ext"],
        // Fachada sur
        [0, 10, 14, 10, "glass"], [14, 10, 15, 10, "ext"], [15, 10, 17, 10, "glass"], [17, 10, 18, 10, "ext"],
        // Fachada oeste
        [0, 0, 0, 5, "ext"], [0, 5, 0, 8.5, "glass"], [0, 8.5, 0, 10, "ext"],
        // Tabiques
        [0, 3, 5, 3, "int"], [9, 0, 9, 4, "int"], [9, 4, 9, 5.5, "int"],
        [9, 4, 18, 4, "int"], [14, 0, 14, 4, "int"], [14, 4, 14, 10, "int"]
      ]
    },
    {
      id: "pa",
      name: "Planta alta",
      z: 3.2,
      height: 3.0,
      rooms: [
        { id: "principal", name: "Dormitorio principal", x: 0, y: 4, w: 7, d: 5, windows: ["S", "W"], kind: "living",
          note: "Suite con salida al balcón corrido y vistas al jardín." },
        { id: "bano-principal", name: "Baño y vestidor", x: 0, y: 0, w: 7, d: 4, windows: ["N", "W"], kind: "wet",
          note: "Baño completo de la suite con vestidor." },
        { id: "dorm2", name: "Dormitorio 2", x: 7, y: 5, w: 7, d: 4, windows: ["S", "E"], kind: "living",
          note: "Acceso a la terraza este." },
        { id: "dorm3", name: "Dormitorio 3", x: 7, y: 0, w: 4, d: 5, windows: ["N"], kind: "living",
          note: "Luz norte, estable y sin deslumbramiento." },
        { id: "bano2", name: "Baño 2", x: 11, y: 0, w: 3, d: 5, windows: ["N", "E"], kind: "wet",
          note: "Baño completo compartido." },
        { id: "balcon", name: "Balcón corrido", x: 0, y: 9, w: 14, d: 1, outdoor: true, kind: "outdoor",
          note: "Sobre el porche, a lo largo de la fachada sur." },
        { id: "terraza", name: "Terraza este", x: 14, y: 0, w: 4, d: 10, outdoor: true, kind: "outdoor",
          note: "Cubierta transitable sobre el estudio y el aseo." }
      ],
      walls: [
        [0, 0, 2, 0, "ext"], [2, 0, 4, 0, "glass"], [4, 0, 8, 0, "ext"], [8, 0, 9.5, 0, "glass"], [9.5, 0, 12, 0, "ext"], [12, 0, 13, 0, "glass"], [13, 0, 14, 0, "ext"],
        [14, 0, 14, 2, "ext"], [14, 2, 14, 3.5, "glass"], [14, 3.5, 14, 6, "ext"], [14, 6, 14, 8, "glass"], [14, 8, 14, 9, "ext"],
        [0, 9, 1, 9, "ext"], [1, 9, 6, 9, "glass"], [6, 9, 8, 9, "ext"], [8, 9, 13, 9, "glass"], [13, 9, 14, 9, "ext"],
        [0, 0, 0, 2, "ext"], [0, 2, 0, 3.5, "glass"], [0, 3.5, 0, 5, "ext"], [0, 5, 0, 8, "glass"], [0, 8, 0, 9, "ext"],
        [0, 4, 7, 4, "int"], [7, 0, 7, 9, "int"], [7, 5, 14, 5, "int"], [11, 0, 11, 5, "int"],
        // Barandillas
        [0, 10, 18, 10, "rail"], [18, 0, 18, 10, "rail"], [14, 0, 18, 0, "rail"], [0, 9, 0, 10, "rail"]
      ],
      // Cubierta (solo en la vista Exterior)
      roof: { x: 0, y: 0, w: 14, d: 9 }
    }
  ],

  // Exterior: porche con pérgola, terraza de piedra, piscina y árboles
  site: {
    deck: { x: 0, y: 10, w: 15, d: 4.5 },
    pergola: { x: 0, y: 10, w: 9, d: 3.5, z: 3.0 },
    pool: { x: 3, y: 16, w: 11, d: 4 },
    path: { x: 10.5, y: -5, w: 2, d: 5 },
    trees: [[-3, 2, 4.5], [21, 15, 5], [-3, 17, 4], [21.5, 4, 4.5], [17.5, 21, 5.5], [5, -3, 4]]
  },

  // Bloques que proyectan sombra: huella y altura total (m)
  shadowCasters: [
    { x: 0, y: 0, w: 18, d: 10, h: 3.2 },
    { x: 0, y: 0, w: 14, d: 9, h: 6.2 },
    { x: 0, y: 10, w: 9, d: 3.5, h: 3.0, soft: true }
  ]
};
