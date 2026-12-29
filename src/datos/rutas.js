// Dirección de una página en cada idioma. ruta("about", "en") → /en/about.html
export function ruta(pagina, idioma) {
  const base = idioma === "en" ? "/en/" : "/";
  return pagina === "index" ? base : `${base}${pagina}.html`;
}
