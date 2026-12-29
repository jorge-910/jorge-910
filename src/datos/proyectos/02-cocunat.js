export default {
  id: "cocunat", // ancla en la home: /#cocunat
  url: "cocunat", // página: /cocunat.html
  nombre: "Cocunat",
  color: "salvia", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/cocunat/cocunat_brand_04.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "grande-derecha",
    es: {
      titulo: "Cocunat",
      subtitulo: "Creative AI Implementation",
      texto: "Uso de herramientas de IA Generativa para agilizar la producción de contenido audiovisual en mercados globales.",
      enlace: "Ver proceso y piezas",
    },
    en: {
      titulo: "Cocunat",
      subtitulo: "Creative AI Implementation",
      texto: "Using Generative AI tools to streamline audiovisual content production across global markets.",
      enlace: "See process and work",
    },
    piezas: [
      { video: "projectes/cocunat/cocunat_brand_02", formato: "9:16", alt: { es: "Cocunat — pieza publicitaria 1", en: "Cocunat — ad 1" } },
      { video: "projectes/cocunat/cocunat_brand_04", formato: "9:16", alt: { es: "Cocunat — pieza publicitaria 2", en: "Cocunat — ad 2" } },
      { video: "projectes/cocunat/cocunat_ugc_02", formato: "9:16", alt: { es: "Cocunat — pieza publicitaria 3", en: "Cocunat — ad 3" } },
      { video: "projectes/cocunat/cocunat_ugc_03", formato: "9:16", alt: { es: "Cocunat — pieza publicitaria 4", en: "Cocunat — ad 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Cocunat — Creative AI Implementation | Jorge Carrillo",
    descripcionSeo: "Proyecto Cocunat: producción de anuncios de alto impacto para Meta, TikTok y YouTube en 5 mercados globales, con implementación de IA generativa (voice over, lipsync, b-roll, traducción).",
    texto: [
      "Senior Creative Technologist en el equipo de <strong>Paid Social</strong> de Cocunat, produciendo anuncios de alto impacto para <strong>Meta, TikTok y YouTube</strong> en cinco mercados globales.",
      "Un pipeline propio de <strong>IA generativa</strong> (voice over, lipsync, b-roll y traducción) que permite escalar la producción sin perder calidad, llevando la <strong>Creative Automation</strong> a retos reales de Paid Media.",
    ],
  },
  en: {
    tituloSeo: "Cocunat — Creative AI Implementation | Jorge Carrillo",
    descripcionSeo: "Creative AI in production for Cocunat: YouTube, Instagram and Meta video ads and static pieces by Jorge Carrillo.",
    texto: [
      "Senior Creative Technologist within Cocunat's <strong>Paid Social</strong> team, producing high-impact ads for <strong>Meta, TikTok and YouTube</strong> across five global markets.",
      "A dedicated <strong>generative AI</strong> pipeline (voice over, lipsync, b-roll and translation) lets me scale production without losing quality, bringing <strong>Creative Automation</strong> to real Paid Media challenges.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "YouTube", en: "YouTube" },
      rejilla: "ancho",
      piezas: [
        { video: "projectes/cocunat/cocunat_yt_01", formato: "16:9", alt: { es: "Cocunat — vídeo YouTube 1", en: "Cocunat — YouTube video 1" } },
        { video: "projectes/cocunat/cocunat_yt_02", formato: "16:9", alt: { es: "Cocunat — vídeo YouTube 2", en: "Cocunat — YouTube video 2" } },
        { video: "projectes/cocunat/cocunat_yt_03", formato: "16:9", alt: { es: "Cocunat — vídeo YouTube 3", en: "Cocunat — YouTube video 3" } },
      ],
    },
    {
      titulo: { es: "Instagram Stories", en: "Instagram Stories" },
      rejilla: "verticales",
      piezas: [
        { video: "projectes/cocunat/cocunat_brand_01", formato: "9:16", alt: { es: "Cocunat — Instagram Story 1", en: "Cocunat — Instagram Story 1" } },
        { video: "projectes/cocunat/cocunat_brand_02", formato: "9:16", alt: { es: "Cocunat — Instagram Story 2", en: "Cocunat — Instagram Story 2" } },
        { video: "projectes/cocunat/cocunat_brand_03", formato: "9:16", alt: { es: "Cocunat — Instagram Story 3", en: "Cocunat — Instagram Story 3" } },
        { video: "projectes/cocunat/cocunat_brand_04", formato: "9:16", alt: { es: "Cocunat — Instagram Story 4", en: "Cocunat — Instagram Story 4" } },
        { video: "projectes/cocunat/cocunat_brand_05", formato: "9:16", alt: { es: "Cocunat — Instagram Story 5", en: "Cocunat — Instagram Story 5" } },
      ],
    },
    {
      titulo: { es: "Instagram UGC", en: "Instagram UGC" },
      rejilla: "verticales",
      piezas: [
        { video: "projectes/cocunat/cocunat_ugc_01", formato: "9:16", alt: { es: "Cocunat — UGC 1", en: "Cocunat — UGC 1" } },
        { video: "projectes/cocunat/cocunat_ugc_02", formato: "9:16", alt: { es: "Cocunat — UGC 2", en: "Cocunat — UGC 2" } },
        { video: "projectes/cocunat/cocunat_ugc_03", formato: "9:16", alt: { es: "Cocunat — UGC 3", en: "Cocunat — UGC 3" } },
        { video: "projectes/cocunat/cocunat_ugc_04", formato: "9:16", alt: { es: "Cocunat — UGC 4", en: "Cocunat — UGC 4" } },
        { video: "projectes/cocunat/cocunat_ugc_05", formato: "9:16", alt: { es: "Cocunat — UGC 5", en: "Cocunat — UGC 5" } },
      ],
    },
    {
      titulo: { es: "Meta (estáticos)", en: "Meta (Static)" },
      rejilla: "estaticos",
      piezas: [
        { imagen: "projectes/cocunat/cocunat_img_01.jpg", alt: { es: "Cocunat — anuncio estático Meta 1", en: "Cocunat — static ad Meta 1" } },
        { imagen: "projectes/cocunat/cocunat_img_02.jpg", alt: { es: "Cocunat — anuncio estático Meta 2", en: "Cocunat — static ad Meta 2" } },
        { imagen: "projectes/cocunat/cocunat_img_03.jpg", alt: { es: "Cocunat — anuncio estático Meta 3", en: "Cocunat — static ad Meta 3" } },
        { imagen: "projectes/cocunat/cocunat_img_04.jpg", alt: { es: "Cocunat — anuncio estático Meta 4", en: "Cocunat — static ad Meta 4" } },
        { imagen: "projectes/cocunat/cocunat_img_05.jpg", alt: { es: "Cocunat — anuncio estático Meta 5", en: "Cocunat — static ad Meta 5" } },
        { imagen: "projectes/cocunat/cocunat_img_06.jpg", alt: { es: "Cocunat — anuncio estático Meta 6", en: "Cocunat — static ad Meta 6" } },
      ],
    },
  ],
};
