export default {
  id: "caixabank", // ancla en la home: /#caixabank
  url: "caixabank", // página: /caixabank.html
  nombre: "CaixaBank",
  color: "azul", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/caixabank/cabecera.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  home: {
    es: {
      titulo: "CaixaBank",
      subtitulo: "Pantallas y exterior digital",
      texto: "De la oficina al metro: vídeo y motion graphics para campañas de CaixaBank, adaptados a cada pantalla y a cada idioma.",
      enlace: "Ver campañas",
    },
    en: {
      titulo: "CaixaBank",
      subtitulo: "Screens & Digital Out-of-Home",
      texto: "From the branch to the metro: video and motion graphics for CaixaBank campaigns, adapted to every screen and every language.",
      enlace: "See campaigns",
    },
    piezas: [
      { video: "projectes/caixabank/nuevos-residentes-vertical", formato: "9:16", entera: true, alt: { es: "CaixaBank — Nuevos Residentes, vertical", en: "CaixaBank — Nuevos Residentes, vertical" } },
      { video: "projectes/caixabank/relevo-familiar", formato: "9:16", alt: { es: "CaixaBank — Relevo Familiar", en: "CaixaBank — Relevo Familiar" } },
      { video: "projectes/caixabank/seguridad", formato: "16:9", alt: { es: "CaixaBank — Seguridad", en: "CaixaBank — Seguridad" } },
      { video: "projectes/caixabank/salamanca-cajeros", formato: "16:9", alt: { es: "CaixaBank — Plan Salamanca, cajeros", en: "CaixaBank — Plan Salamanca, ATMs" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "CaixaBank — Pantallas y exterior digital | Jorge Carrillo",
    descripcionSeo: "Vídeo y motion graphics para campañas de CaixaBank a través de Buzz Marketing Networks: pantallas de oficina y exterior digital.",
    texto: [
      "Vídeo y motion graphics para campañas de <strong>CaixaBank</strong> a través de la agencia <strong>Buzz Marketing Networks</strong>, desde el storyboard y el máster hasta las adaptaciones finales.",
      "Cada campaña se convierte en muchas pantallas. En <strong>Nuevos Residentes</strong> fueron 22 vídeos en 11 resoluciones; en <strong>Seguridad</strong>, un storyboard propio con imágenes generadas con <strong>IA</strong> y animadas a partir de la imagen de campaña.",
    ],
  },
  en: {
    tituloSeo: "CaixaBank — Screens & Digital Out-of-Home | Jorge Carrillo",
    descripcionSeo: "Video and motion graphics for CaixaBank campaigns through Buzz Marketing Networks: branch screens and digital out-of-home.",
    texto: [
      "Video and motion graphics for <strong>CaixaBank</strong> campaigns through the agency <strong>Buzz Marketing Networks</strong>, from storyboard and master to final adaptations.",
      "Every campaign becomes many screens. <strong>Nuevos Residentes</strong> meant 22 videos in 11 resolutions; <strong>Seguridad</strong> was built on an original storyboard, with <strong>AI-generated</strong> images animated from the campaign key visual.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "Nuevos Residentes", en: "Nuevos Residentes" },
      texto: { es: "Montaje final y adaptación a gran formato.", en: "Final edit and large-format adaptation." },
      rejilla: "una-columna",
      piezas: [
        { imagen: "projectes/caixabank/nuevos-residentes-metro.webp", pie: { es: "Simulación", en: "Mock-up" }, alt: { es: "Simulación de Nuevos Residentes en una pantalla del metro", en: "Mock-up of Nuevos Residentes on a metro screen" } },
        { video: "projectes/caixabank/nuevos-residentes-panoramico", formato: "panoramico", bucle: true, alt: { es: "CaixaBank — Nuevos Residentes, panorámico", en: "CaixaBank — Nuevos Residentes, panoramic" } },
      ],
    },
    {
      titulo: { es: "Seguridad", en: "Seguridad" },
      texto: { es: "Storyboard, imagen con IA, animación y edición.", en: "Storyboard, AI imagery, animation and editing." },
      rejilla: "una-columna",
      piezas: [
        { video: "projectes/caixabank/seguridad", formato: "16:9", alt: { es: "CaixaBank — Seguridad", en: "CaixaBank — Seguridad" } },
      ],
    },
    {
      titulo: { es: "Pantallas verticales", en: "Vertical screens" },
      rejilla: "pareja",
      piezas: [
        { video: "projectes/caixabank/nuevos-residentes-vertical", formato: "9:16", pie: { es: "Nuevos Residentes. Montaje final y adaptación a gran formato", en: "Nuevos Residentes. Final edit and large-format adaptation" }, alt: { es: "CaixaBank — Nuevos Residentes, vertical", en: "CaixaBank — Nuevos Residentes, vertical" } },
        { video: "projectes/caixabank/relevo-familiar", formato: "9:16", pie: { es: "Relevo Familiar. Rediseño, animación y adaptaciones", en: "Relevo Familiar. Redesign, animation and adaptations" }, alt: { es: "CaixaBank — Relevo Familiar", en: "CaixaBank — Relevo Familiar" } },
      ],
    },
    {
      titulo: { es: "Plan Salamanca", en: "Plan Salamanca" },
      texto: { es: "Edición y entrega.", en: "Editing and delivery." },
      rejilla: "pareja",
      piezas: [
        { video: "projectes/caixabank/salamanca-cajeros", formato: "16:9", pie: { es: "Cajeros", en: "ATMs" }, alt: { es: "CaixaBank — Plan Salamanca, cajeros", en: "CaixaBank — Plan Salamanca, ATMs" } },
        { video: "projectes/caixabank/salamanca-nominas", formato: "16:9", pie: { es: "Nóminas", en: "Payroll" }, alt: { es: "CaixaBank — Plan Salamanca, nóminas", en: "CaixaBank — Plan Salamanca, payroll" } },
      ],
    },
  ],
};
