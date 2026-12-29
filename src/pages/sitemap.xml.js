// Mapa del sitio para buscadores: se actualiza solo al añadir proyectos.
import { proyectos } from "../datos/proyectos.js";
import { ruta } from "../datos/rutas.js";

export function GET({ site }) {
  const paginas = ["index", "about", ...proyectos.map((p) => p.url)];
  const url = (pagina, idioma) => new URL(ruta(pagina, idioma), site).href;
  const alternativas = (pagina) =>
    ["es", "en"].map((i) => `<xhtml:link rel="alternate" hreflang="${i}" href="${url(pagina, i)}"/>`).join("");
  const entradas = paginas
    .flatMap((pagina) => ["es", "en"].map((i) => `<url><loc>${url(pagina, i)}</loc>${alternativas(pagina)}</url>`))
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entradas}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
