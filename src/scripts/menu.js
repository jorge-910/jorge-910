// Menú de móvil y tablet: abrir, cerrar, clic fuera y tecla Escape.
const menu = document.querySelector("#menu");
const abrir = document.querySelector("#abrir-menu");
const cerrar = document.querySelector("#cerrar-menu");

function cambiarMenu(abierto) {
  menu.classList.toggle("abierto", abierto);
  abrir.setAttribute("aria-expanded", String(abierto));
}

abrir.addEventListener("click", () => cambiarMenu(!menu.classList.contains("abierto")));
cerrar.addEventListener("click", () => cambiarMenu(false));

document.addEventListener("click", (e) => {
  const enlace = e.target.closest(".menu a");
  const dentro = e.target.closest(".menu") || e.target.closest("#abrir-menu");
  if (enlace || !dentro) cambiarMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cambiarMenu(false);
});
