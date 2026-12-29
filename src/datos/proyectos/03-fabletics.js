export default {
  id: "fabletics", // ancla en la home: /#fabletics
  url: "fabletics", // página: /fabletics.html
  nombre: "Fabletics",
  color: "azul", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/fabletics/fabletics_home_01.webp", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "grande-izquierda",
    es: {
      titulo: "Fabletics",
      subtitulo: "Performance Design & UX/UI",
      texto: "Diseño de landings y activos de Paid Social orientados a la conversión y optimización del customer journey.",
      enlace: "Ver estrategia visual",
    },
    en: {
      titulo: "Fabletics",
      subtitulo: "Performance Design & UX/UI",
      texto: "Landing page and Paid Social asset design focused on conversion and customer journey optimization.",
      enlace: "See visual strategy",
    },
    piezas: [
      { imagen: "projectes/fabletics/fabletics_home_01.webp", alt: { es: "Fabletics — pieza publicitaria 1", en: "Fabletics — ad 1" } },
      { video: "projectes/fabletics/fabletics_video_05", formato: "9:16", alt: { es: "Fabletics — pieza publicitaria 2", en: "Fabletics — ad 2" } },
      { imagen: "projectes/fabletics/fabletics_home_02.webp", alt: { es: "Fabletics — pieza publicitaria 3", en: "Fabletics — ad 3" } },
      { video: "projectes/fabletics/fabletics_video_01", formato: "9:16", alt: { es: "Fabletics — pieza publicitaria 4", en: "Fabletics — ad 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Fabletics — Performance Design & UX/UI | Jorge Carrillo",
    descripcionSeo: "Proyecto Fabletics: 5 años como Senior Multimedia Designer produciendo ecosistemas visuales para Meta, TikTok y YouTube. Data-Driven Design para el modelo de suscripción VIP en mercados europeos.",
    texto: [
      "Cinco años como <strong>Senior Multimedia Designer</strong> en el equipo de <strong>Performance Marketing</strong> de Fabletics, marca global de <strong>D2C y Activewear</strong>.",
      "Producción de ecosistemas visuales para <strong>Meta, TikTok y YouTube</strong> orientados al funnel de <strong>suscripción VIP</strong>, con <strong>Data Driven Design</strong> y A/B testing junto a los equipos de Growth y CRM.",
    ],
  },
  en: {
    tituloSeo: "Fabletics — Performance Design & UX/UI | Jorge Carrillo",
    descripcionSeo: "Performance design for Fabletics: YouTube and Instagram video ads and Meta static ads by Jorge Carrillo.",
    texto: [
      "Five years as <strong>Senior Multimedia Designer</strong> within Fabletics' <strong>Performance Marketing</strong> team, a global <strong>D2C and activewear</strong> brand.",
      "Producing visual ecosystems for <strong>Meta, TikTok and YouTube</strong> built around the <strong>VIP subscription</strong> funnel, with <strong>data driven design</strong> and A/B testing alongside the Growth and CRM teams.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "YouTube", en: "YouTube" },
      rejilla: "ancho",
      piezas: [
        { video: "projectes/fabletics/fabletics_video_02", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 1", en: "Fabletics — YouTube video 1" } },
        { video: "projectes/fabletics/fabletics_video_03", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 2", en: "Fabletics — YouTube video 2" } },
        { video: "projectes/fabletics/fabletics_video_04", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 3", en: "Fabletics — YouTube video 3" } },
        { video: "projectes/fabletics/fabletics_video_06", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 4", en: "Fabletics — YouTube video 4" } },
        { video: "projectes/fabletics/fabletics_video_08", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 5", en: "Fabletics — YouTube video 5" } },
        { video: "projectes/fabletics/fabletics_video_09", formato: "16:9", alt: { es: "Fabletics — vídeo YouTube 6", en: "Fabletics — YouTube video 6" } },
      ],
    },
    {
      titulo: { es: "Instagram Stories", en: "Instagram Stories" },
      rejilla: "verticales",
      piezas: [
        { video: "projectes/fabletics/fabletics_video_01", formato: "9:16", alt: { es: "Fabletics — Instagram Story 1", en: "Fabletics — Instagram Story 1" } },
        { video: "projectes/fabletics/fabletics_video_05", formato: "9:16", alt: { es: "Fabletics — Instagram Story 2", en: "Fabletics — Instagram Story 2" } },
        { video: "projectes/fabletics/fabletics_video_07", formato: "9:16", alt: { es: "Fabletics — Instagram Story 3", en: "Fabletics — Instagram Story 3" } },
      ],
    },
    {
      titulo: { es: "Meta (estáticos)", en: "Meta (Static)" },
      rejilla: "estaticos",
      piezas: [
        { imagen: "projectes/fabletics/fabletics_img_01.jpg", alt: { es: "Fabletics — anuncio estático 1", en: "Fabletics — static ad 1" } },
        { imagen: "projectes/fabletics/fabletics_img_02.jpg", alt: { es: "Fabletics — anuncio estático 2", en: "Fabletics — static ad 2" } },
        { imagen: "projectes/fabletics/fabletics_img_03.jpg", alt: { es: "Fabletics — anuncio estático 3", en: "Fabletics — static ad 3" } },
        { imagen: "projectes/fabletics/fabletics_img_04.jpg", alt: { es: "Fabletics — anuncio estático 4", en: "Fabletics — static ad 4" } },
        { imagen: "projectes/fabletics/fabletics_img_05.jpg", alt: { es: "Fabletics — anuncio estático 5", en: "Fabletics — static ad 5" } },
        { imagen: "projectes/fabletics/fabletics_img_06.jpg", alt: { es: "Fabletics — anuncio estático 6", en: "Fabletics — static ad 6" } },
        { imagen: "projectes/fabletics/fabletics_img_07.jpg", alt: { es: "Fabletics — anuncio estático 7", en: "Fabletics — static ad 7" } },
        { imagen: "projectes/fabletics/fabletics_img_08.jpg", alt: { es: "Fabletics — anuncio estático 8", en: "Fabletics — static ad 8" } },
        { imagen: "projectes/fabletics/fabletics_img_09.jpg", alt: { es: "Fabletics — anuncio estático 9", en: "Fabletics — static ad 9" } },
        { imagen: "projectes/fabletics/fabletics_img_10.jpg", alt: { es: "Fabletics — anuncio estático 10", en: "Fabletics — static ad 10" } },
        { imagen: "projectes/fabletics/fabletics_img_11.png", alt: { es: "Fabletics — anuncio estático 11", en: "Fabletics — static ad 11" } },
        { imagen: "projectes/fabletics/fabletics_img_12.png", alt: { es: "Fabletics — anuncio estático 12", en: "Fabletics — static ad 12" } },
      ],
    },
  ],
};
