/*
  ART SPACE · CONFIGURACIÓN DE LA EXPOSICIÓN  (plantilla para galerías)

  Para montar otra exposición basta con editar ESTE archivo y los textos
  marcados con "EDITAR" en index.html. Guía paso a paso: TEMPLATE.md.

  Licencias de "Luz de tarde":
  - Metadatos: API del Art Institute of Chicago (CC0). No usamos su campo
    "description" (licencia CC-BY): las notas son textos propios.
  - Imágenes: Wikimedia Commons (dominio público / CC0).
  - Se carga con un <script> normal (no módulo) para que la página funcione
    también abriendo index.html con doble clic (file://).
*/
window.EXHIBITION = {
  // Institución que presta las obras (aparece en la ficha de cada obra)
  collection: "Instituto de Arte de Chicago",
  // Enlace a la ficha de cada obra en el museo; {id} se sustituye por work.museumId
  museumUrl: "https://www.artic.edu/artworks/{id}",

  // El día pasa: hora al empezar y al terminar el recorrido (HH:MM)
  // night (opcional): a esta hora se apaga la luz natural y se encienden los focos de la sala.
  // Igual a start = la sala está en penumbra con focos durante todo el recorrido (decisión v0.9)
  hours: { start: "16:00", end: "20:30", night: "16:00" },

  /*
    Luz de la sala en tres momentos del recorrido (t: 0 = inicio, 1 = final).
      wall:   color de la pared (RGB)
      light:  color de la luz (RGB) y su intensidad (a)
      sun:    posición del foco de luz en la pantalla (% x, % y)
      shadow: desplazamiento x, y y desenfoque de la sombra de los cuadros (px)
      sky:    cielo de la ventana del pasillo: color arriba y abajo (RGB)
    Para una exposición "de mañana" bastaría con invertir el recorrido del sol.
  */
  light: [
    { t: 0.0, wall: [243, 239, 231], light: [255, 232, 196], a: 0.38, sun: [8, -12], shadow: [8, 20, 36],
      sky: [[74, 78, 128], [222, 158, 124]] },
    { t: 0.55, wall: [242, 233, 218], light: [255, 190, 120], a: 0.5, sun: [60, -4], shadow: [-6, 22, 44],
      sky: [[52, 48, 98], [206, 120, 98]] },
    { t: 1.0, wall: [232, 224, 214], light: [238, 146, 118], a: 0.42, sun: [98, 18], shadow: [-26, 16, 56],
      sky: [[24, 22, 48], [128, 66, 74]] },
  ],

  /*
    Capítulos (v0.12): textos pintados en la pared del pasillo, como el
    vinilo de un museo. Cada uno empieza en la obra "from" (0 = la primera)
    y se lee en la pared de esa obra, justo antes de ella.
      number  numeral del capítulo; title  título; text  una frase (texto propio)
    La última obra no va en la pared: cuelga sola al fondo, en la sala final.
  */
  chapters: [
    { from: 0, number: "I", title: "El tiempo que hace", text: "Una ola, una playa, una calle mojada: pintar la luz empieza por mirar el cielo." },
    { from: 3, number: "II", title: "La luz en pedazos", text: "Puntos y pinceladas: el color se separa para que el ojo vuelva a juntarlo." },
    { from: 6, number: "III", title: "La última luz", text: "Final del verano, final del día. Al fondo, una sala para quedarse." },
  ],

  /*
    Obras, en el orden del recorrido. Campos de cada obra:
      slug          identificador para el enlace directo (#slug), sin espacios
      title, originalTitle, artist, date, medium, origin, credit
      museumId      número de la obra en el museo (para museumUrl)
      size          tamaño real, [alto, ancho] en cm (sin marco). Da la escala en el pasillo
      ambience      sonido de sala: sea, surf, rain, park, vibrato, room, field, pond
      aura          tinte de luz propio de la obra (RGB)
      details       "Mirar de cerca": x, y en % de la imagen; zoom = aumento
      image         archivo de Wikimedia Commons: path (2 carpetas), file, width, height, license
      alt           descripción de la imagen para lectores de pantalla
      note          nota de sala (texto propio)
  */
  works: [
    {
      slug: "bajo-la-ola",
      title: "Bajo la ola de Kanagawa",
      originalTitle: "Kanagawa oki nami ura",
      artist: "Katsushika Hokusai",
      date: "1830–1833",
      medium: "Xilografía en color",
      origin: "Japón",
      credit: "Clarence Buckingham Collection",
      museumId: 24645,
      size: [25.4, 37.6],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 46, y: 29, zoom: 3, label: "Las garras de la ola", note: "La espuma termina en dedos que se cierran sobre las barcas. Es el blanco del papel, sin pintar." },
        { x: 62, y: 67, zoom: 3.5, label: "El monte Fuji", note: "Diminuto y quieto entre las olas: la montaña sagrada parece otra ola más, cubierta de nieve." }
      ],
      ambience: "sea", // sonido de sala (ambience.js)
      aura: [120, 160, 200], // tinte de luz propio de la obra (RGB)
      image: {
        path: "3/33",
        file: "1952.343_-_Under_the_Wave_off_Kanagawa_%28Kanagawa_oki_nami.jpg",
        width: 3000,
        height: 2074,
        license: "CC0",
      },
      alt: "Una ola enorme, con la cresta rota en garras de espuma, se cierne sobre unas barcas estrechas llenas de remeros; al fondo, pequeño, el monte Fuji nevado.",
      note: "En un grabado la luz no se pinta: se reserva. El blanco del papel hace de espuma y de nieve, y el azul de Prusia —un pigmento entonces nuevo en Japón— da profundidad al mar.",
    },
    {
      slug: "playa-sainte-adresse",
      title: "La playa de Sainte-Adresse",
      originalTitle: "La Plage à Sainte-Adresse",
      artist: "Claude Monet",
      date: "1867",
      medium: "Óleo sobre lienzo",
      origin: "Francia",
      credit: "Mr. and Mrs. Lewis Larned Coburn Memorial Collection",
      museumId: 14598,
      size: [75.8, 102.5],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 20, y: 73, zoom: 3, label: "Pescadores en la orilla", note: "Unas pocas pinceladas bastan para las figuras: Monet pinta la escena, no los retratos." },
        { x: 69, y: 63, zoom: 3, label: "Velas en el agua", note: "Las velas oscuras recortadas contra el mar verde son lo más contrastado del cuadro." }
      ],
      ambience: "surf", // sonido de sala (ambience.js)
      aura: [190, 200, 210], // tinte de luz propio de la obra (RGB)
      image: {
        path: "0/01",
        file: "Claude_Monet_-_The_Beach_at_Sainte-Adresse_-_Google_Art_Project.jpg",
        width: 6793,
        height: 5021,
        license: "Dominio público",
      },
      alt: "Playa de arena bajo un cielo nublado, con barcas varadas en la orilla, veleros en el agua y dos pequeños grupos de personas.",
      note: "Un día cubierto en la costa de Normandía. Sin sol directo, la luz es plateada y uniforme: el cielo ocupa más de la mitad del cuadro y lo tiñe todo.",
    },
    {
      slug: "calle-de-paris",
      title: "Calle de París, día de lluvia",
      originalTitle: "Rue de Paris, temps de pluie",
      artist: "Gustave Caillebotte",
      date: "1877",
      medium: "Óleo sobre lienzo",
      origin: "Francia",
      credit: "Charles H. and Mary F. S. Worcester Collection",
      museumId: 20684,
      size: [212.2, 276.2],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 20, y: 87, zoom: 3, label: "El adoquín mojado", note: "Cada piedra tiene un pequeño brillo arriba: así se pinta una calle mojada sin pintar el agua." },
        { x: 66, y: 45, zoom: 2.6, label: "La pareja", note: "Miran hacia algo que queda fuera del cuadro. Caillebotte los corta como en una fotografía." }
      ],
      ambience: "rain", // sonido de sala (ambience.js)
      aura: [170, 175, 185], // tinte de luz propio de la obra (RGB)
      image: {
        path: "1/17",
        file: "Gustave_Caillebotte_-_Paris_Street%3B_Rainy_Day_-_Google_Art_Project.jpg",
        width: 5982,
        height: 4531,
        license: "Dominio público",
      },
      alt: "Cruce de calles en París bajo la lluvia. En primer plano, una pareja elegante camina bajo un paraguas; detrás, transeúntes con paraguas cruzan un adoquinado brillante.",
      note: "Luz gris y difusa, casi sin sombras. El protagonista silencioso es el adoquín mojado, que devuelve el cielo de la ciudad como un espejo apagado.",
    },
    {
      slug: "grande-jatte",
      title: "Tarde de domingo en la isla de la Grande Jatte",
      originalTitle: "Un dimanche après-midi à l'Île de la Grande Jatte",
      artist: "Georges Seurat",
      date: "1884–1886",
      medium: "Óleo sobre lienzo",
      origin: "Francia",
      credit: "Helen Birch Bartlett Memorial Collection",
      museumId: 27992,
      size: [207.5, 308.1],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 75, y: 82, zoom: 4, label: "El mono", note: "De cerca la escena se deshace en puntos; a distancia, el ojo los mezcla y aparece el animal." },
        { x: 46, y: 47, zoom: 3.5, label: "La niña de blanco", note: "La única figura que nos mira. El blanco está hecho de puntos naranjas y azules." }
      ],
      ambience: "park", // sonido de sala (ambience.js)
      aura: [220, 205, 130], // tinte de luz propio de la obra (RGB)
      image: {
        path: "b/b7",
        file: "Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg",
        width: 30000,
        height: 19970,
        license: "Dominio público",
      },
      alt: "Parque junto a un río en una tarde soleada, lleno de paseantes inmóviles, sombrillas y barcas; toda la escena está construida con pequeños puntos de color.",
      note: "Seurat no mezcla los colores en la paleta: coloca puntos de color puro uno junto a otro y deja que el ojo los mezcle a distancia. Es la luz construida casi como un experimento.",
    },
    {
      slug: "autorretrato",
      title: "Autorretrato",
      originalTitle: "Zelfportret",
      artist: "Vincent van Gogh",
      date: "1887",
      medium: "Óleo sobre cartón",
      origin: "Países Bajos",
      credit: "Joseph Winterbotham Collection",
      museumId: 80607,
      size: [41, 32.5],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 34, y: 37, zoom: 3, label: "La mirada", note: "Verde en los ojos, rojo en los párpados: colores opuestos uno junto a otro para que vibren." },
        { x: 12, y: 20, zoom: 3, label: "El fondo", note: "Toques cortos de azul y naranja que giran alrededor de la cabeza, como un halo." }
      ],
      ambience: "vibrato", // sonido de sala (ambience.js)
      aura: [235, 150, 80], // tinte de luz propio de la obra (RGB)
      image: {
        path: "3/37",
        file: "Vincent_van_Gogh_-_Self-Portrait_-_1954.326_-_Art_Institute_of_Chicago.jpg",
        width: 1774,
        height: 2250,
        license: "Dominio público",
      },
      alt: "Retrato de un hombre pelirrojo con barba, de mirada fija, pintado con pinceladas cortas; el fondo es una trama de puntos verdes, azules y anaranjados.",
      note: "Pintado en París, poco después de conocer el puntillismo. Las pinceladas cortas de colores complementarios hacen vibrar la cara: la luz ya no viene de fuera, sale del color.",
    },
    {
      slug: "el-dormitorio",
      title: "El dormitorio",
      originalTitle: "De slaapkamer",
      artist: "Vincent van Gogh",
      date: "1889",
      medium: "Óleo sobre lienzo",
      origin: "Países Bajos",
      credit: "Helen Birch Bartlett Memorial Collection",
      museumId: 28560,
      size: [73.6, 92.3],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 31, y: 14, zoom: 3, label: "La ventana", note: "La única entrada de luz exterior, y aun así es un verde plano, sin sol." },
        { x: 57, y: 45, zoom: 2.6, label: "La colcha roja", note: "El rojo más intenso del cuadro, rodeado de amarillos y azules que lo calman." }
      ],
      ambience: "room", // sonido de sala (ambience.js)
      aura: [160, 180, 235], // tinte de luz propio de la obra (RGB)
      image: {
        path: "0/0b",
        file: "Vincent_van_Gogh_-_The_Bedroom_-_Google_Art_Project.jpg",
        width: 7171,
        height: 5596,
        license: "Dominio público",
      },
      alt: "Habitación sencilla con paredes azules, una ventana verde entreabierta, una cama de madera con colcha roja, dos sillas y cuadros colgados.",
      note: "Casi no hay sombras: Van Gogh sustituye la luz natural por colores planos y saturados. Quería que la habitación transmitiera descanso. Esta es la tercera de sus tres versiones.",
    },
    {
      slug: "almiares",
      title: "Almiares (final del verano)",
      originalTitle: "Meules, fin de l'été",
      artist: "Claude Monet",
      date: "1890–1891",
      medium: "Óleo sobre lienzo",
      origin: "Francia",
      credit: "Gift of Arthur M. Wood, Sr. in memory of Pauline Palmer Wood",
      museumId: 64818,
      size: [60, 100.5],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 83, y: 40, zoom: 3, label: "El borde encendido", note: "El sol bajo enciende solo el contorno del almiar: una línea naranja entre la sombra y el cielo." },
        { x: 79, y: 81, zoom: 3, label: "La sombra azul", note: "Las sombras no son grises: son azules y violetas, el color complementario de la luz." }
      ],
      ambience: "field", // sonido de sala (ambience.js)
      aura: [255, 180, 110], // tinte de luz propio de la obra (RGB)
      image: {
        path: "6/68",
        file: "Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg",
        width: 3000,
        height: 1778,
        license: "Dominio público",
      },
      alt: "Dos almiares redondeados en un campo, iluminados por una luz baja que proyecta sombras largas; al fondo, árboles y casas difuminados.",
      note: "La luz baja estira las sombras sobre el campo. Monet pintó estos mismos almiares a distintas horas y estaciones: el tema real de la serie es cómo cambia la luz.",
    },
    {
      slug: "nenufares",
      title: "Nenúfares",
      originalTitle: "Nymphéas",
      artist: "Claude Monet",
      date: "1906",
      medium: "Óleo sobre lienzo",
      origin: "Francia",
      credit: "Mr. and Mrs. Martin A. Ryerson Collection",
      museumId: 16568,
      size: [89.9, 94.1],
      // Mirar de cerca: x, y en % de la imagen; zoom = aumento
      details: [
        { x: 60, y: 75, zoom: 3.5, label: "Una flor", note: "Dos o tres toques de rosa y blanco sobre el verde. No hay dibujo: solo color." },
        { x: 30, y: 37, zoom: 2.6, label: "El cielo en el agua", note: "No vemos el cielo, solo su reflejo: azules y lilas que flotan entre las hojas." }
      ],
      ambience: "pond", // sonido de sala (ambience.js)
      aura: [190, 170, 230], // tinte de luz propio de la obra (RGB)
      image: {
        path: "6/65",
        file: "Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg",
        width: 3000,
        height: 2887,
        license: "Dominio público",
      },
      alt: "Superficie de un estanque vista de cerca, salpicada de nenúfares rosas y blancos pintados con pinceladas gruesas, con una franja de sombra en la parte superior.",
      note: "Ya no hay horizonte ni cielo: solo agua que lo refleja. Al final del recorrido la luz deja de iluminar un tema y se convierte en el tema.",
    },
  ],
};
