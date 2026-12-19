// Datos de la web que se cambian a mano. Lo que dejes vacío ("") no aparece,
// salvo el tráiler, que deja su hueco con un "en camino".
// La versión, el tamaño y los campeones salen del juego: python tools/make_web.py
const CONFIG = {
  // Enlace de YouTube (https://youtu.be/...) o un vídeo propio ("video/trailer.mp4").
  trailer: "video/trailer.mp4",

  // Enlace público para descargar el juego (GitHub Releases, itch.io...).
  // Vacío: en la web publicada, los botones dicen "Descarga muy pronto".
  // Siempre la última versión publicada en GitHub Releases de este repositorio.
  descarga: "https://github.com/LadrillitoESP/ladrillo-productions-web/releases/latest/download/IdleRiftDesk.exe",

  // Página del juego en itch.io. Vacío: no sale su botón.
  itch: "https://ladrillitoesp.itch.io/idle-riftdesk",

  // Última entrada del devlog: sale en la portada. Vacío: no sale.
  devlog: {
    titulo: "Idle RiftDesk 0.4.0: rachas en Clasificatoria",
    url: "https://ladrillitoesp.itch.io/idle-riftdesk/devlog/1880837/idle-riftdesk-040-rachas-en-clasificatoria",
  },

  // Copia del juego para probar la web en tu PC. No se publica: pesa demasiado
  // para GitHub y Vercel. Solo se usa al abrir la web desde tu PC.
  descargaLocal: "descarga/IdleRiftDesk.exe",

  // Web de Ladrillo Productions.
  estudio: "../index.html",

  redes: {
    YouTube: "https://www.youtube.com/@LadrillitoESP",
    Discord: "https://discord.com/users/201362408755691529",
    Twitch: "https://www.twitch.tv/ladrillitoesp",
  },
};
