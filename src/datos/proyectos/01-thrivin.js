export default {
  id: "thrivin", // ancla en la home: /#thrivin
  url: "thrivin", // página: /thrivin.html
  nombre: "Thrivin",
  color: "terracota", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/thrivin/thrivin_demo_04.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "escalera",
    es: {
      titulo: "Thrivin",
      subtitulo: "UGC & Demo Vertical Video",
      texto: "Producción de vídeo vertical (9:16) a alto volumen para campañas de Paid Social, con pipeline asistido por IA generativa.",
      enlace: "Ver vídeos",
    },
    en: {
      titulo: "Thrivin",
      subtitulo: "UGC & Demo Vertical Video",
      texto: "High-volume vertical video (9:16) production for Paid Social campaigns, powered by an AI-assisted pipeline.",
      enlace: "See videos",
    },
    piezas: [
      { video: "projectes/thrivin/thrivin_demo_04", formato: "9:16", alt: { es: "Thrivin — vídeo vertical 1", en: "Thrivin — vertical video 1" } },
      { video: "projectes/thrivin/thrivin_demo_05", formato: "9:16", alt: { es: "Thrivin — vídeo vertical 2", en: "Thrivin — vertical video 2" } },
      { video: "projectes/thrivin/thrivin_demo_07", formato: "9:16", alt: { es: "Thrivin — vídeo vertical 3", en: "Thrivin — vertical video 3" } },
      { video: "projectes/thrivin/thrivin_demo_12", formato: "9:16", alt: { es: "Thrivin — vídeo vertical 4", en: "Thrivin — vertical video 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Thrivin — Vídeo Vertical UGC & Demo | Jorge Carrillo",
    descripcionSeo: "Proyecto Thrivin: producción de vídeo vertical (9:16) de alto volumen para Paid Social, con pipeline asistido por IA generativa (Kling, Veo, Seedance, Nano Banana Pro).",
    texto: [
      "Producción de <strong>vídeo vertical (9:16)</strong> a alto volumen para las campañas de <strong>Paid Social</strong> de Thrivin, marca de <strong>activewear</strong>, con hooks, iteración rápida y testing continuo al servicio de la conversión.",
      "El motor es un <strong>pipeline de IA generativa</strong> (Kling, Veo, Seedance, Nano Banana Pro, Final Cut Pro y Motion) que permite trabajar a escala, con varias variantes de hook por concepto organizadas en dos formatos, <strong>UGC</strong> y <strong>Demo</strong>.",
    ],
  },
  en: {
    tituloSeo: "Thrivin — Vertical Video UGC & Demo | Jorge Carrillo",
    descripcionSeo: "Thrivin project: high-volume vertical video (9:16) production for Paid Social, powered by an AI-assisted pipeline (Kling, Veo, Seedance, Nano Banana Pro).",
    texto: [
      "High-volume <strong>vertical video (9:16)</strong> production for Thrivin's <strong>Paid Social</strong> campaigns, an <strong>activewear</strong> brand, with hooks, fast iteration and continuous testing built for conversion.",
      "The engine is a <strong>generative AI pipeline</strong> (Kling, Veo, Seedance, Nano Banana Pro, Final Cut Pro and Motion) that runs at scale, with multiple hook variants per concept split into two formats, <strong>UGC</strong> and <strong>Demo</strong>.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "Demo", en: "Demo" },
      rejilla: "verticales",
      piezas: [
        { video: "projectes/thrivin/thrivin_demo_04", formato: "9:16", alt: { es: "Thrivin — Demo 4", en: "Thrivin — Demo 4" } },
        { video: "projectes/thrivin/thrivin_demo_05", formato: "9:16", alt: { es: "Thrivin — Demo 5", en: "Thrivin — Demo 5" } },
        { video: "projectes/thrivin/thrivin_demo_06", formato: "9:16", alt: { es: "Thrivin — Demo 6", en: "Thrivin — Demo 6" } },
        { video: "projectes/thrivin/thrivin_demo_07", formato: "9:16", alt: { es: "Thrivin — Demo 7", en: "Thrivin — Demo 7" } },
        { video: "projectes/thrivin/thrivin_demo_08", formato: "9:16", alt: { es: "Thrivin — Demo 8", en: "Thrivin — Demo 8" } },
        { video: "projectes/thrivin/thrivin_demo_10", formato: "9:16", alt: { es: "Thrivin — Demo 10", en: "Thrivin — Demo 10" } },
        { video: "projectes/thrivin/thrivin_demo_11", formato: "9:16", alt: { es: "Thrivin — Demo 11", en: "Thrivin — Demo 11" } },
        { video: "projectes/thrivin/thrivin_demo_12", formato: "9:16", alt: { es: "Thrivin — Demo 12", en: "Thrivin — Demo 12" } },
        { video: "projectes/thrivin/thrivin_demo_13", formato: "9:16", alt: { es: "Thrivin — Demo 13", en: "Thrivin — Demo 13" } },
        { video: "projectes/thrivin/thrivin_demo_14", formato: "9:16", alt: { es: "Thrivin — Demo 14", en: "Thrivin — Demo 14" } },
        { video: "projectes/thrivin/thrivin_demo_15", formato: "9:16", alt: { es: "Thrivin — Demo 15", en: "Thrivin — Demo 15" } },
      ],
    },
    {
      titulo: { es: "UGC", en: "UGC" },
      rejilla: "verticales",
      piezas: [
        { video: "projectes/thrivin/thrivin_ugc_01", formato: "9:16", alt: { es: "Thrivin — UGC 1", en: "Thrivin — UGC 1" } },
        { video: "projectes/thrivin/thrivin_ugc_02", formato: "9:16", alt: { es: "Thrivin — UGC 2", en: "Thrivin — UGC 2" } },
        { video: "projectes/thrivin/thrivin_ugc_03", formato: "9:16", alt: { es: "Thrivin — UGC 3", en: "Thrivin — UGC 3" } },
        { video: "projectes/thrivin/thrivin_ugc_04", formato: "9:16", alt: { es: "Thrivin — UGC 4", en: "Thrivin — UGC 4" } },
        { video: "projectes/thrivin/thrivin_ugc_05", formato: "9:16", alt: { es: "Thrivin — UGC 5", en: "Thrivin — UGC 5" } },
      ],
    },
  ],
};
