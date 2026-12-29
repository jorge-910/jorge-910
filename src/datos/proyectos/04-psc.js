export default {
  id: "psc", // ancla en la home: /#psc
  url: "psc", // página: /psc.html
  nombre: "PSC",
  color: "ocre", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "inici/psc-image-1.webp", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "escalera",
    es: {
      titulo: "PSC",
      subtitulo: "High-Impact Social Media",
      texto: "Narrativa visual y motion graphics de gran formato para campañas de comunicación institucional.",
      enlace: "Ver proyectos de social",
    },
    en: {
      titulo: "PSC",
      subtitulo: "High-Impact Social Media",
      texto: "Large-format visual narrative and motion graphics for institutional communication campaigns.",
      enlace: "See social media projects",
    },
    piezas: [
      { imagen: "inici/psc-image-1.webp", alt: { es: "PSC — pieza de comunicación 1", en: "PSC — communication piece 1" } },
      { imagen: "inici/psc-image-2.webp", alt: { es: "PSC — pieza de comunicación 2", en: "PSC — communication piece 2" } },
      { imagen: "inici/psc-image-3.webp", alt: { es: "PSC — pieza de comunicación 3", en: "PSC — communication piece 3" } },
      { imagen: "inici/psc-image-4.webp", alt: { es: "PSC — pieza de comunicación 4", en: "PSC — communication piece 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "PSC — High-Impact Social Media | Jorge Carrillo",
    descripcionSeo: "Proyecto PSC: estrategia y ejecución multimedia para el Partit dels Socialistes de Catalunya. Motion graphics, sistemas visuales y comunicación institucional durante la crisis sanitaria 2020-2022.",
    texto: [
      "Estrategia y ejecución multimedia para el <strong>PSC</strong> a través de la agencia <strong>Lemon &amp; hijos</strong>, liderando la narrativa visual de sus canales digitales durante la crisis sanitaria de 2020 a 2022.",
      "<strong>Motion graphics</strong> de alto impacto y comunicación política bajo plazos críticos, incluida la dirección técnica del sistema gráfico del <strong>14è Congrés del PSC</strong>.",
    ],
  },
  en: {
    tituloSeo: "PSC — High-Impact Social Media | Jorge Carrillo",
    descripcionSeo: "Motion graphics and social media pieces for the PSC's institutional communication by Jorge Carrillo.",
    texto: [
      "Multimedia strategy and execution for the <strong>PSC</strong> through agency <strong>Lemon & hijos</strong>, leading the visual narrative of its digital channels during the 2020 to 2022 health crisis.",
      "<strong>High-impact motion graphics</strong> and political communication under critical deadlines, including technical direction of the graphic system for the <strong>14th PSC Congress</strong>.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "14è Congrés PSC-PSOE", en: "14th PSC-PSOE Congress" },
      rejilla: "ancho",
      piezas: [
        { video: "projectes/psc/PSC-Motion-Marca", formato: "3:2", bucle: true, alt: { es: "PSC — Motion Marca del 14è Congrés", en: "PSC — 14th Congress brand motion" } },
        { video: "projectes/psc/PSC-Motion-Claim-Blanc", formato: "16:9", bucle: true, alt: { es: "PSC — Claim fondo blanco", en: "PSC — claim on white" } },
        { video: "projectes/psc/PSC-Motion-Claim-Vermell", formato: "16:9", bucle: true, alt: { es: "PSC — Claim fondo rojo", en: "PSC — claim on red" } },
        { video: "projectes/psc/PSC-Motion-Entrevista", formato: "16:9", bucle: true, alt: { es: "PSC — Motion entrevista", en: "PSC — interview motion" } },
        { video: "projectes/psc/PSC-Motion-InstaStories", formato: "16:9", bucle: true, alt: { es: "PSC — Instagram Stories motion", en: "PSC — Instagram Stories motion" } },
        { video: "projectes/psc/PSC-nadala", formato: "16:9", bucle: true, alt: { es: "PSC — Felicitación navideña", en: "PSC — Christmas greeting" } },
      ],
    },
    {
      titulo: { es: "PSC (Social)", en: "PSC (Social)" },
      rejilla: "dos-columnas",
      piezas: [
        { video: "projectes/psc_social/psc_video_01", formato: "1:1", bucle: true, alt: { es: "PSC Social — vídeo cuadrado 1", en: "PSC Social — square video 1" } },
        { video: "projectes/psc_social/psc_video_02", formato: "1:1", bucle: true, alt: { es: "PSC Social — vídeo cuadrado 2", en: "PSC Social — square video 2" } },
        { video: "projectes/psc_social/psc_video_03", formato: "4:5", alt: { es: "PSC Social — vídeo portrait 3", en: "PSC Social — portrait video 3" } },
        { video: "projectes/psc_social/psc_video_04", formato: "4:5", alt: { es: "PSC Social — vídeo portrait 4", en: "PSC Social — portrait video 4" } },
        { video: "projectes/psc_social/psc_video_05", formato: "4:5", alt: { es: "PSC Social — vídeo portrait 5", en: "PSC Social — portrait video 5" } },
      ],
    },
    {
      titulo: { es: "Instagram (estáticos)", en: "Instagram (Static)" },
      rejilla: "estaticos",
      piezas: [
        { imagen: "projectes/psc_social/psc_img_01.jpg", alt: { es: "PSC — post Instagram estático 1", en: "PSC — post Instagram static 1" } },
        { imagen: "projectes/psc_social/psc_img_02.jpg", alt: { es: "PSC — post Instagram estático 2", en: "PSC — post Instagram static 2" } },
        { imagen: "projectes/psc_social/psc_img_03.jpg", alt: { es: "PSC — post Instagram estático 3", en: "PSC — post Instagram static 3" } },
        { imagen: "projectes/psc_social/psc_img_04.jpg", alt: { es: "PSC — post Instagram estático 4", en: "PSC — post Instagram static 4" } },
        { imagen: "projectes/psc_social/psc_img_05.jpg", alt: { es: "PSC — post Instagram estático 5", en: "PSC — post Instagram static 5" } },
        { imagen: "projectes/psc_social/psc_img_06.jpg", alt: { es: "PSC — post Instagram estático 6", en: "PSC — post Instagram static 6" } },
        { imagen: "projectes/psc_social/psc_img_07.jpg", alt: { es: "PSC — post Instagram estático 7", en: "PSC — post Instagram static 7" } },
        { imagen: "projectes/psc_social/psc_img_08.jpg", alt: { es: "PSC — post Instagram estático 8", en: "PSC — post Instagram static 8" } },
        { imagen: "projectes/psc_social/psc_img_09.jpg", alt: { es: "PSC — post Instagram estático 9", en: "PSC — post Instagram static 9" } },
        { imagen: "projectes/psc_social/psc_img_10.jpg", alt: { es: "PSC — post Instagram estático 10", en: "PSC — post Instagram static 10" } },
        { imagen: "projectes/psc_social/psc_img_11.jpg", alt: { es: "PSC — post Instagram estático 11", en: "PSC — post Instagram static 11" } },
        { imagen: "projectes/psc_social/psc_img_12.jpg", alt: { es: "PSC — post Instagram estático 12", en: "PSC — post Instagram static 12" } },
        { imagen: "projectes/psc_social/psc_img_13.jpg", alt: { es: "PSC — post Instagram estático 13", en: "PSC — post Instagram static 13" } },
        { imagen: "projectes/psc_social/psc_img_14.jpg", alt: { es: "PSC — post Instagram estático 14", en: "PSC — post Instagram static 14" } },
        { imagen: "projectes/psc_social/psc_img_15.jpg", alt: { es: "PSC — post Instagram estático 15", en: "PSC — post Instagram static 15" } },
        { imagen: "projectes/psc_social/psc_img_16.jpg", alt: { es: "PSC — post Instagram estático 16", en: "PSC — post Instagram static 16" } },
        { imagen: "projectes/psc_social/psc_img_17.jpg", alt: { es: "PSC — post Instagram estático 17", en: "PSC — post Instagram static 17" } },
        { imagen: "projectes/psc_social/psc_img_18.jpg", alt: { es: "PSC — post Instagram estático 18", en: "PSC — post Instagram static 18" } },
        { imagen: "projectes/psc_social/psc_img_19.jpg", alt: { es: "PSC — post Instagram estático 19", en: "PSC — post Instagram static 19" } },
        { imagen: "projectes/psc_social/psc_img_20.jpg", alt: { es: "PSC — post Instagram estático 20", en: "PSC — post Instagram static 20" } },
        { imagen: "projectes/psc_social/psc_img_21.jpg", alt: { es: "PSC — post Instagram estático 21", en: "PSC — post Instagram static 21" } },
        { imagen: "projectes/psc_social/psc_img_22.jpg", alt: { es: "PSC — post Instagram estático 22", en: "PSC — post Instagram static 22" } },
      ],
    },
  ],
};
