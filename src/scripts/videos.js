// Vídeos en bucle: se cargan al acercarse a la pantalla y se pausan al salir.
const videos = document.querySelectorAll("video[data-autoplay]");
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function cargar(video) {
  if (!video.dataset.src) return;
  video.src = video.dataset.src;
  delete video.dataset.src;
}

if (menosMovimiento) {
  // Quien pide menos movimiento ve los vídeos parados, con controles
  videos.forEach((video) => {
    cargar(video);
    video.controls = true;
  });
} else {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(({ target: video, isIntersecting }) => {
        if (!isIntersecting) {
          video.pause();
          return;
        }
        cargar(video);
        video.play().catch((error) => {
          // Solo si el navegador bloquea la reproducción; una pausa por scroll no cuenta
          if (error.name === "NotAllowedError") video.controls = true;
        });
      });
    },
    { rootMargin: "200px 0px" },
  );
  videos.forEach((video) => observador.observe(video));
}
