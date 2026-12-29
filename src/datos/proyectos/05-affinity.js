export default {
  id: "affinity", // ancla en la home: /#affinity
  url: "affinity", // página: /affinity.html
  nombre: "Affinity Petcare",
  color: "salvia", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/anuncis/01_ANUNCIOS_TI.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "fila",
    es: {
      titulo: "Affinity",
      subtitulo: "Visual Systems & Graphic Craft",
      texto: "Artes finales, producción editorial y materiales POS para grandes cuentas.",
      enlace: "Ver diseño de marca",
    },
    en: {
      titulo: "Affinity",
      subtitulo: "Visual Systems & Graphic Craft",
      texto: "Artwork, editorial design and POS materials for major accounts.",
      enlace: "See Affinity work",
    },
    piezas: [
      { imagen: "inici/affinity-image-1.webp", alt: { es: "Affinity — sistema visual de marca 1", en: "Affinity — brand visual system 1" } },
      { imagen: "inici/affinity-image-2.webp", alt: { es: "Affinity — sistema visual de marca 2", en: "Affinity — brand visual system 2" } },
      { imagen: "inici/affinity-image-3.webp", alt: { es: "Affinity — sistema visual de marca 3", en: "Affinity — brand visual system 3" } },
      { imagen: "inici/affinity-image-4.webp", alt: { es: "Affinity — sistema visual de marca 4", en: "Affinity — brand visual system 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Affinity Petcare — Artes Finales & POS | Jorge Carrillo",
    descripcionSeo: "Proyecto Affinity Petcare: artes finales, producción editorial y materiales de punto de venta (POS) para las marcas Advance, Ultima y True Instinct.",
    texto: [
      "Artes finales y producción editorial de alta fidelidad para <strong>Affinity Petcare</strong>, en las marcas <strong>Advance, Ultima y True Instinct</strong>.",
      "Diseño de materiales de <strong>punto de venta</strong> (roll ups, stoppers y displays de gran formato) con la precisión técnica en print que exige una marca líder en nutrición animal.",
    ],
  },
  en: {
    tituloSeo: "Affinity Petcare — Final Artwork & POS | Jorge Carrillo",
    descripcionSeo: "Final artwork, advertising and point-of-sale materials for Affinity Petcare by Jorge Carrillo.",
    texto: [
      "High-fidelity artwork and editorial production for <strong>Affinity Petcare</strong>, across the <strong>Advance, Ultima and True Instinct</strong> brands.",
      "Design of <strong>point-of-sale</strong> materials (roll ups, stoppers and large-format displays) with the technical precision in print that a leading pet nutrition brand demands.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      titulo: { es: "Advance", en: "Advance" },
      rejilla: "ancho",
      piezas: [
        { imagen: "projectes/anuncis/01_ANUNCIOS_ADVANCE.jpg", alt: { es: "Advance — anuncio de prensa 1", en: "Advance — press ad 1" } },
        { imagen: "projectes/anuncis/03_ANUNCIOS_ADVANCE.jpg", alt: { es: "Advance — anuncio de prensa 2", en: "Advance — press ad 2" } },
        { imagen: "projectes/anuncis/01-POS-advance_diets.jpg", alt: { es: "Advance — display POS diets", en: "Advance — display POS diets" } },
        { imagen: "projectes/anuncis/01-POS-rollup.jpg", alt: { es: "Advance — roll-up POS", en: "Advance — POS roll-up" } },
        { imagen: "projectes/anuncis/01-POS-stoppers.jpg", alt: { es: "Advance — stoppers POS", en: "Advance — stoppers POS" } },
        { imagen: "projectes/anuncis/03-POS-display_urinary.jpg", alt: { es: "Advance — display POS urinary", en: "Advance — display POS urinary" } },
      ],
    },
    {
      titulo: { es: "True Instinct", en: "True Instinct" },
      rejilla: "ancho",
      piezas: [
        { imagen: "projectes/anuncis/01_ANUNCIOS_TI.jpg", alt: { es: "True Instinct — anuncio 1", en: "True Instinct — ad 1" } },
        { imagen: "projectes/anuncis/02_ANUNCIOS_TI.jpg", alt: { es: "True Instinct — anuncio 2", en: "True Instinct — ad 2" } },
      ],
    },
    {
      titulo: { es: "Ultima", en: "Ultima" },
      rejilla: "ancho",
      piezas: [
        { imagen: "projectes/anuncis/02_ANUNCIOS_ULTIMA.jpg", alt: { es: "Ultima — anuncio de prensa", en: "Ultima — press ad" } },
        { imagen: "projectes/anuncis/03-POS-stoppers.jpg", alt: { es: "Ultima — stoppers POS", en: "Ultima — stoppers POS" } },
      ],
    },
  ],
};
