export default {
  id: "fedefarma", // ancla en la home: /#fedefarma
  url: "fedefarma", // página: /fedefarma.html
  nombre: "Fedefarma",
  color: "salvia", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/fedefarma/cabecera.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  home: {
    es: {
      titulo: "Fedefarma",
      subtitulo: "Motion y vídeo personalizado",
      texto: "Un resumen del año que se monta solo con los datos de cada farmacia, en dos idiomas y dos formatos.",
      enlace: "Ver el proyecto",
    },
    en: {
      titulo: "Fedefarma",
      subtitulo: "Motion & Personalised Video",
      texto: "A year in review that builds itself from each pharmacy's data, in two languages and two formats.",
      enlace: "See the project",
    },
    piezas: [
      { video: "projectes/fedefarma/wrapped-vertical", formato: "9:16", entera: true, alt: { es: "Fedefarma — Wrapped 2026, vertical", en: "Fedefarma — Wrapped 2026, vertical" } },
      { video: "projectes/fedefarma/wrapped-horizontal", formato: "16:9", alt: { es: "Fedefarma — Wrapped 2026, horizontal", en: "Fedefarma — Wrapped 2026, landscape" } },
      { video: "projectes/fedefarma/nitia-operativo", formato: "16:9", alt: { es: "Fedefarma — Nitia, vídeo de producto", en: "Fedefarma — Nitia, product video" } },
      { video: "projectes/fedefarma/nitia-aspiracional", formato: "16:9", alt: { es: "Fedefarma — Nitia, vídeo de marca", en: "Fedefarma — Nitia, brand film" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Fedefarma — Motion y vídeo personalizado | Jorge Carrillo",
    descripcionSeo: "Wrapped 2026 de Fedefarma: diseño, motion y automatización de un vídeo que se monta solo con los datos de cada farmacia. Y dos vídeos de Nitia, su asistente con IA.",
    texto: [
      "Diseñé y animé el <strong>Wrapped 2026</strong> de Fedefarma: un único reproductor web que crea el vídeo de cada farmacia con sus datos, en castellano y catalán, en horizontal y vertical.",
      "Tiene <strong>16 escenas posibles</strong>. Si a una farmacia le falta un dato, esa escena desaparece y el resto se junta. Para la misma marca hice dos vídeos de <strong>Nitia</strong>, su asistente con IA: uno de marca, de 53 segundos, y otro de producto, de 88.",
    ],
  },
  en: {
    tituloSeo: "Fedefarma — Motion & Personalised Video | Jorge Carrillo",
    descripcionSeo: "Fedefarma's Wrapped 2026: design, motion and automation of a video that builds itself from each pharmacy's data. Plus two videos for Nitia, its AI assistant.",
    texto: [
      "I designed and animated Fedefarma's <strong>Wrapped 2026</strong>: a single web player that creates each pharmacy's video from its own data, in Spanish and Catalan, landscape and vertical.",
      "It has <strong>16 possible scenes</strong>. If a pharmacy is missing a figure, that scene drops out and the rest close up. For the same client I made two videos for <strong>Nitia</strong>, its AI assistant: a 53-second brand film and an 88-second product one.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "Wrapped 2026", en: "Wrapped 2026" },
      texto: { es: "Diseño, motion y automatización.", en: "Design, motion and automation." },
      rejilla: "apaisado-y-vertical",
      piezas: [
        { video: "projectes/fedefarma/wrapped-horizontal", formato: "16:9", pie: { es: "Datos de una farmacia inventada", en: "Fictional pharmacy data" }, alt: { es: "Fedefarma — Wrapped 2026, horizontal", en: "Fedefarma — Wrapped 2026, landscape" } },
        { video: "projectes/fedefarma/wrapped-vertical", formato: "9:16", pie: { es: "Datos de una farmacia inventada", en: "Fictional pharmacy data" }, alt: { es: "Fedefarma — Wrapped 2026, vertical", en: "Fedefarma — Wrapped 2026, vertical" } },
      ],
    },
    {
      titulo: { es: "Nitia", en: "Nitia" },
      texto: { es: "Motion graphics y edición.", en: "Motion graphics and editing." },
      rejilla: "una-columna",
      piezas: [
        { video: "projectes/fedefarma/nitia-aspiracional", formato: "16:9", pie: { es: "Vídeo de marca", en: "Brand film" }, alt: { es: "Fedefarma — Nitia, vídeo de marca", en: "Fedefarma — Nitia, brand film" } },
        { video: "projectes/fedefarma/nitia-operativo", formato: "16:9", pie: { es: "Vídeo de producto", en: "Product video" }, alt: { es: "Fedefarma — Nitia, vídeo de producto", en: "Fedefarma — Nitia, product video" } },
      ],
    },
  ],
};
