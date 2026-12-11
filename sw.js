/* Generado por construir.py. Guarda la app completa para usarla sin conexión: solo estos archivos, todos ficticios. */
const ALCANCE = self.registration.scope;
const PREFIJO = `copai-movil:${encodeURIComponent(ALCANCE)}:`;
const VERSION = `${PREFIJO}3dfab4f23b`;
const ARCHIVOS = new Set(["./", "index.html", "estilos.css", "app.js", "datos.js", "tema.js", "manifest.webmanifest", "fotos/alex.jpg", "fotos/canela.jpg", "fotos/kiwi.jpg", "fotos/perrito.png", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/icono-recortable.png"].map((archivo) => new URL(archivo, ALCANCE).href));

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((copia) => copia.addAll([...ARCHIVOS].map((url) => new Request(url, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((claves) => Promise.all(claves
      .filter((clave) => clave.startsWith(PREFIJO) && clave !== VERSION)
      .map((clave) => caches.delete(clave))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  url.search = "";
  url.hash = "";
  if (!ARCHIVOS.has(url.href)) return;
  e.respondWith(caches.match(url.href, { cacheName: VERSION }).then((respuesta) => respuesta || fetch(e.request)));
});
