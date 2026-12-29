// Textos generales: menú, portada y pie.
// Los de cada proyecto están en src/datos/proyectos/ y los del About en src/datos/cv.js

export const contacto = {
  email: "jorgecarrillo.design@gmail.com",
  lugar: "Barcelona & Madrid",
  mapa: "https://goo.gl/maps/RdUe4Zqo9YeqmYZq7",
};

export const textos = {
  es: {
    menu: { inicio: "Home", trabajos: "Work", about: "About" },
    siguiente: "Siguiente proyecto",
    accesibilidad: {
      logo: "Jorge Carrillo — inicio",
      navegacion: "Navegación principal",
      abrirMenu: "Abrir menú de navegación",
      cerrarMenu: "Cerrar menú de navegación",
      cambiarIdioma: "Switch to English version",
    },
    inicio: {
      tituloSeo: "Jorge Carrillo | Senior Creative Technologist · Barcelona",
      descripcionSeo:
        "Portfolio de Jorge Carrillo, Senior Creative Technologist con más de 10 años de experiencia en diseño digital, vídeo, motion graphics e Inteligencia Artificial para marcas globales como Fabletics y Cocunat.",
      // Cada línea del titular gigante. En móvil, cada palabra ocupa su propia línea.
      titular: ["Hola!", "Soy Jorge"],
      cargo: "Senior Creative Technologist",
      retrato: "Retrato de Jorge Carrillo, diseñador y Creative Technologist",
      presentacion: "Intersección entre Diseño, Vídeo e Inteligencia Artificial.",
      texto:
        "Ayudo a marcas globales a escalar su presencia visual mediante sistemas de diseño de alto rendimiento y automatización creativa.",
      masSobreMi: "Más sobre mí",
      queHago: "Qué hago",
      servicios: [
        {
          titulo: "Escalabilidad Global",
          texto: "+10 años de experiencia en diseño y vídeo, con marcas D2C líderes en mercados internacionales.",
        },
        {
          titulo: "Perfil Interdisciplinar",
          texto: "Experto en la convergencia de diseño de producto (UX/UI), narrativa audiovisual y desarrollo (HTML/CSS).",
        },
        {
          titulo: "Creative Automation",
          texto: "Optimización de flujos de trabajo mediante IA Generativa para maximizar el output sin sacrificar calidad premium.",
        },
        {
          titulo: "Performance Design",
          texto: "Creatividad estratégica orientada a la conversión, retención de usuario y optimización de métricas de negocio.",
        },
      ],
    },
    contacto: { titulo: "Contacto", email: "Correo Electrónico", lugar: "Localización" },
  },

  en: {
    menu: { inicio: "Home", trabajos: "Work", about: "About" },
    siguiente: "Next project",
    accesibilidad: {
      logo: "Jorge Carrillo — home",
      navegacion: "Main navigation",
      abrirMenu: "Open navigation menu",
      cerrarMenu: "Close navigation menu",
      cambiarIdioma: "Cambiar a la versión en español",
    },
    inicio: {
      tituloSeo: "Jorge Carrillo | Senior Creative Technologist · Barcelona",
      descripcionSeo:
        "Portfolio of Jorge Carrillo, Senior Creative Technologist working across digital design, video, motion graphics and generative AI for global brands such as Fabletics and Cocunat.",
      titular: ["Hi,", "I'm Jorge"],
      cargo: "Senior Creative Technologist",
      retrato: "Portrait of Jorge Carrillo",
      presentacion: "Intersection of Design, Video, and Artificial Intelligence.",
      texto:
        "I help global brands scale their visual presence through high-performance design systems and creative automation.",
      masSobreMi: "More about me",
      queHago: "What I do",
      servicios: [
        {
          titulo: "Global Scalability",
          texto: "10+ years of experience in design and video, working with leading D2C brands in international markets.",
        },
        {
          titulo: "Interdisciplinary Profile",
          texto: "Expert in the convergence of product design (UX/UI), audiovisual narrative, and development (HTML/CSS).",
        },
        {
          titulo: "Creative Automation",
          texto: "Workflow optimization through Generative AI to maximize output without sacrificing premium quality.",
        },
        {
          titulo: "Performance Design",
          texto: "Strategic creativity aimed at conversion, user retention, and optimization of business metrics.",
        },
      ],
    },
    contacto: { titulo: "Contact", email: "Email", lugar: "Location" },
  },
};
