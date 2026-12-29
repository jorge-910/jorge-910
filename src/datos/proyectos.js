// Reúne todos los archivos de src/datos/proyectos/ ordenados por el número del nombre.
// Para añadir un trabajo basta con crear otro archivo ahí: sale solo en la home y tiene su página.
const archivos = import.meta.glob("./proyectos/*.js", { eager: true });

export const proyectos = Object.keys(archivos)
  .sort()
  .map((ruta) => archivos[ruta].default);
