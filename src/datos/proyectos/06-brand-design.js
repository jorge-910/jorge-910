export default {
  id: "brand", // ancla en la home: /#brand
  url: "brand-design", // página: /brand-design.html
  nombre: "Brand",
  color: "terracota", // fondo de la cabecera: ocre, terracota, salvia o azul
  portada: "projectes/brand/argent_00.jpg", // imagen de la cabecera, junto al nombre

  // Bloque de la home
  // montaje: "escalera", "fila", "grande-izquierda" o "grande-derecha"
  home: {
    montaje: "grande-derecha",
    es: {
      titulo: "Branding",
      subtitulo: "Identidad Visual",
      texto: "Proyectos de branding conceptual y experimental en contextos institucionales, culturales y freelance.",
      enlace: "Ver proyectos de branding",
    },
    en: {
      titulo: "Brand Design",
      texto: "Selected Projects | Freelance",
      enlace: "See brand design projects",
    },
    piezas: [
      { imagen: "inici/brand-image-1.webp", alt: { es: "Branding — identidad visual 1", en: "Branding — visual identity 1" } },
      { imagen: "inici/brand-image-2.webp", alt: { es: "Branding — identidad visual 2", en: "Branding — visual identity 2" } },
      { imagen: "inici/brand-image-3.webp", alt: { es: "Branding — identidad visual 3", en: "Branding — visual identity 3" } },
      { imagen: "inici/brand-image-4.webp", alt: { es: "Branding — identidad visual 4", en: "Branding — visual identity 4" } },
    ],
  },

  // Ficha de la página de proyecto
  es: {
    tituloSeo: "Brand Design — Identidad Visual | Jorge Carrillo",
    descripcionSeo: "Selección de proyectos de identidad visual: aniversario de Serra i Abella, barrio del Raval, investigación sobre el género (NoGènere) y proyectos para la Universidad Politécnica de Cartagena.",
    texto: [
      "<strong>Selección de proyectos de identidad visual</strong> en contextos académicos y freelance, con un enfoque <strong>conceptual y experimental</strong>: el 25 aniversario de la Escola Serra i Abella, el barrio del Raval y una investigación sobre el constructo del género.",
      "También incluye <strong>identidad y web</strong> para dos proyectos de la <strong>Universidad Politécnica de Cartagena</strong>, con sistemas gráficos <strong>flexibles y adaptables</strong> a distintos soportes.",
    ],
  },
  en: {
    tituloSeo: "Brand Design — Visual Identity | Jorge Carrillo",
    descripcionSeo: "Visual identity and branding projects by Jorge Carrillo for institutional, cultural and freelance clients.",
    texto: [
      "<strong>A selection of visual identity projects</strong> in academic and freelance contexts, with a <strong>concept-driven and experimental</strong> approach: the 25th anniversary of Escola Serra i Abella, Raval district and a research project on the gender construct.",
      "It also includes <strong>identity and web design</strong> for two projects linked to the <strong>Technical University of Cartagena</strong>, built on <strong>flexible, adaptable</strong> graphic systems across formats.",
    ],
  },

  // Piezas de la página, por secciones
  secciones: [
    {
      rejilla: "ancho",
      piezas: [
        { imagen: "projectes/brand/argent_00.jpg", alt: { es: "Argent — identidad visual, portada", en: "Argent — visual identity, cover" } },
        { imagen: "projectes/brand/argent_02.jpg", alt: { es: "Argent — aplicación de marca 2", en: "Argent — brand application 2" } },
        { imagen: "projectes/brand/argent_05.jpg", alt: { es: "Argent — aplicación de marca 5", en: "Argent — brand application 5" } },
        { imagen: "projectes/brand/argent_07.jpg", alt: { es: "Argent — aplicación de marca 7", en: "Argent — brand application 7" } },
        { imagen: "projectes/brand/argent_09.jpg", alt: { es: "Argent — aplicación de marca 9", en: "Argent — brand application 9" } },
        { imagen: "projectes/brand/raval_01.jpg", alt: { es: "Raval — identidad visual del barrio 1", en: "Raval — neighbourhood visual identity 1" } },
        { imagen: "projectes/brand/raval_03.jpg", alt: { es: "Raval — identidad visual del barrio 3", en: "Raval — neighbourhood visual identity 3" } },
        { imagen: "projectes/brand/raval_04.jpg", alt: { es: "Raval — identidad visual del barrio 4", en: "Raval — neighbourhood visual identity 4" } },
        { imagen: "projectes/brand/raval_05.jpg", alt: { es: "Raval — identidad visual del barrio 5", en: "Raval — neighbourhood visual identity 5" } },
        { imagen: "projectes/brand/raval_06.jpg", alt: { es: "Raval — identidad visual del barrio 6", en: "Raval — neighbourhood visual identity 6" } },
        { imagen: "projectes/brand/nogenere_01.jpg", alt: { es: "NoGènere — identidad proyecto género 1", en: "NoGènere — gender project identity 1" } },
        { imagen: "projectes/brand/nogenere_02.jpg", alt: { es: "NoGènere — identidad proyecto género 2", en: "NoGènere — gender project identity 2" } },
        { imagen: "projectes/brand/nogenere_03.jpg", alt: { es: "NoGènere — identidad proyecto género 3", en: "NoGènere — gender project identity 3" } },
        { imagen: "projectes/brand/nogenere_04.jpg", alt: { es: "NoGènere — identidad proyecto género 4", en: "NoGènere — gender project identity 4" } },
        { imagen: "projectes/brand/mmd_01.jpg", alt: { es: "MMD — branding 1", en: "MMD — branding 1" } },
        { imagen: "projectes/brand/mmd_03.jpg", alt: { es: "MMD — branding 3", en: "MMD — branding 3" } },
        { imagen: "projectes/brand/merlin_01.jpg", alt: { es: "Merlin — identidad UPCT 1", en: "Merlin — UPCT identity 1" } },
        { imagen: "projectes/brand/merlin_02.svg", alt: { es: "Merlin — identidad UPCT 2", en: "Merlin — UPCT identity 2" } },
        { imagen: "projectes/brand/merlin_03.svg", alt: { es: "Merlin — identidad UPCT 3", en: "Merlin — UPCT identity 3" } },
      ],
    },
  ],
};
