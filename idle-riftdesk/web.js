{
const $ = id => document.getElementById(id);
const crear = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};
const { campeones, roles, version, mb } = JUEGO;
const LINEAS = { top: "Top", jungle: "Jungla", mid: "Medio", bot: "Adc", support: "Soporte" };
const RIVAL = campeones.length;          // última fila de monigotes.png
const fila = id => Math.max(0, campeones.findIndex(c => c.id === id));
const mono = (n, f = 4, clase = "") => {
  const e = crear("span", { className: "mono " + clase });
  e.style.setProperty("--fila", n);
  e.style.setProperty("--f", f);
  return e;
};

/* ---------- Descarga, versión y enlaces ---------- */
const enCasa = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
const descarga = CONFIG.descarga || (enCasa ? CONFIG.descargaLocal : "");
for (const b of document.querySelectorAll(".descarga")) {
  if (descarga) {
    b.href = descarga;
    if (!/^https?:/.test(descarga)) b.download = "";
  } else {
    b.textContent = "Descarga muy pronto";
    b.removeAttribute("href");
    b.setAttribute("aria-disabled", "true");
  }
}
if (CONFIG.devlog?.url) {
  Object.assign($("novedad-enlace"), { href: CONFIG.devlog.url, textContent: CONFIG.devlog.titulo || "lee el anuncio" });
  $("novedad").hidden = false;
}
if (CONFIG.itch) Object.assign($("itch"), { href: CONFIG.itch, hidden: false });
for (const p of document.querySelectorAll(".version"))
  p.textContent = `Versión ${version}` + (/\.exe$/.test(descarga) && mb ? `, ${mb} MB` : "") + ". Windows de 64 bits.";
for (const [nombre, url] of Object.entries(CONFIG.redes))
  if (url) $("redes").append(crear("li", {}, crear("a", { href: url, textContent: nombre })));
if (CONFIG.estudio) {
  const a = crear("a", { href: CONFIG.estudio });
  a.append(...$("estudio").childNodes);
  $("estudio").append(a);
}

/* ---------- Tráiler ----------
   El vídeo de YouTube no se carga hasta que se pulsa, para no traer sus cookies. */
const video = $("video");
const fondo = crear("img", { className: "fondo", src: "img/combate.png", alt: "", loading: "lazy" });
const yt = CONFIG.trailer.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
if (yt) {
  const ver = crear("button", { type: "button", textContent: "Ver el tráiler" });
  ver.onclick = () => video.replaceChildren(crear("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`,
    title: "Tráiler de Idle RiftDesk", allow: "autoplay; encrypted-media; picture-in-picture", allowFullscreen: true,
  }));
  video.append(fondo, crear("div", { className: "centro" }, ver));
} else if (CONFIG.trailer) {
  video.append(crear("video", { src: CONFIG.trailer, poster: "img/trailer.jpg", controls: true, preload: "metadata", playsInline: true }));
} else {
  video.append(fondo, crear("div", { className: "centro" },
    crear("h3", { textContent: "Tráiler en camino" }),
    crear("p", { textContent: "El departamento de vídeo es la misma persona que el resto de departamentos." })));
}

/* ---------- Monigotes de adorno ---------- */
$("posando").append(...["darius", "ahri", "yasuo", "leona"].map(id => mono(fila(id))));
$("escena").append(mono(fila("jinx"), 6), mono(RIVAL, 5, "izq"));

/* ---------- Pasivas ----------
   PASIVAS (pasivas.js) trae dos equipos y cuánto poder da cada uno a cada cual. */
const diez = [...PASIVAS.equipo, ...PASIVAS.rival].map(fila);
const fichas = diez.map((n, i) => {
  const b = crear("button", { type: "button", onclick: () => ensenar(i) }, mono(n), crear("span", { textContent: campeones[n].nombre }), crear("span", { className: "pct" }));
  b.style.setProperty("--c", campeones[n].color);
  return b;
});
$("equipos").append(
  crear("div", {}, crear("h4", { textContent: "Tu equipo" }), ...fichas.slice(0, 5)),
  crear("div", { className: "rival" }, crear("h4", { textContent: "Rival" }), ...fichas.slice(5)));
const ensenar = i => {
  const c = campeones[diez[i]];
  fichas.forEach((b, k) => {
    const v = PASIVAS.da[i][k], pct = b.querySelector(".pct");
    b.setAttribute("aria-pressed", k === i);
    b.classList.toggle("nada", !v && k !== i);
    pct.hidden = !v;
    pct.textContent = (v > 0 ? "+" : "") + v + "%";
    pct.classList.toggle("menos", v < 0);
  });
  $("explica").replaceChildren(crear("b", { textContent: `${c.nombre}, «${c.pasiva}»: ` }), c.texto);
};
ensenar(PASIVAS.equipo.indexOf("leona"));

/* ---------- Campeones ---------- */
$("cuantos").textContent = campeones.length;
const botones = campeones.map((c, i) => {
  const b = crear("button", { type: "button", onclick: () => elegir(i, true) }, mono(i), c.nombre);
  b.style.setProperty("--c", c.color);
  return b;
});
$("lista").append(...botones);

let actual = -1;
const elegir = (i, celebra) => {
  const c = campeones[i];
  botones[actual]?.setAttribute("aria-pressed", "false");
  botones[i].setAttribute("aria-pressed", "true");
  actual = i;
  const retrato = crear("div", { className: "retrato" }, mono(i));
  retrato.style.background = `linear-gradient(${c.color}, color-mix(in srgb, ${c.color} 45%, #0B0D1A))`;
  $("ficha").replaceChildren(retrato, crear("div", {},
    crear("h3", { textContent: c.nombre }),
    crear("p", { className: "rol", textContent: `${roles[c.rol]}. ${c.lineas.map(l => LINEAS[l]).join(" o ")}.` }),
    crear("p", {}, crear("span", { className: "pasiva", textContent: c.pasiva + ": " }), c.texto)));
  yo.style.setProperty("--fila", i);
  nombre.textContent = c.nombre;
  nombre.style.setProperty("--alto", c.alto);
  if (celebra) {
    if (parado) alternar();
    fiesta = 1.6;
  }
};

/* ---------- El que corre por la página ----------
   Como en el juego: corre de lado a lado, si lo pulsas te da 1 de oro y de vez
   en cuando se encuentra una pelea. */
const CORRER = [0, 1, 2, 3], PELEAR = [4, 5, 6, 7], FIESTA = [8, 9];
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
const pista = $("pista");
const yo = mono(0), rival = mono(RIVAL);
const nombre = crear("span", { className: "nombre" });
const zona = crear("button", { type: "button", className: "yo", tabIndex: -1 });
pista.append(rival, yo, nombre, zona);
rival.hidden = true;
rival.style.display = "none";

let x = innerWidth * .2, dir = 1, t = 0, fiesta = 0, pelea = 0, espera = 14, oro = 0, parado = false, antes = 0;
const cuadro = (e, f) => e.style.setProperty("--f", f);
const pon = (e, px, mira = 1) => { e.style.transform = `translateX(${Math.round(px)}px) scaleX(${mira})`; };
const gana = n => {
  oro += n;
  $("oro").textContent = oro;
  const mas = crear("span", { className: "mas", textContent: "+" + n });
  mas.style.left = Math.round(x) - 10 + "px";
  mas.onanimationend = () => mas.remove();
  pista.append(mas);
};
const pintar = () => {
  pon(yo, x, dir);
  pon(nombre, x);
  pon(zona, x);
};
const paso = ahora => {
  if (parado || quieto.matches) return;
  const dt = Math.min(.05, (ahora - antes) / 1000 || 0);
  antes = ahora;
  t += dt;
  if (pelea > 0) {
    pelea -= dt;
    cuadro(yo, PELEAR[Math.floor(t / .22) % 4]);
    cuadro(rival, PELEAR[Math.floor(t / .22 + 2) % 4]);
    if (pelea <= 0) {
      rival.style.display = "none";
      gana(30);
      fiesta = 1.8;
      espera = 25 + Math.random() * 20;
    }
  } else if (fiesta > 0) {
    fiesta -= dt;
    cuadro(yo, FIESTA[Math.floor(t * 5) % 2]);
  } else {
    const fin = $("barra").offsetLeft - 40;  // sin meterse detrás de la barrita
    x += dir * 80 * dt;
    if (x > fin) { x = fin; dir = -1; }
    if (x < 40) { x = 40; dir = 1; }
    cuadro(yo, CORRER[Math.floor(t * 9) % 4]);
    espera -= dt;
    const otro = x + dir * 76;           // sitio para el rival, delante
    if (espera <= 0 && otro > 50 && otro < fin) {
      pelea = 5;
      rival.style.display = "";
      pon(rival, otro, -dir);
    }
  }
  pintar();
  requestAnimationFrame(paso);
};
const alternar = () => {
  parado = !parado;
  pista.style.display = parado ? "none" : "";
  $("parar").textContent = parado ? "Que vuelva" : "Parar";
  if (!parado) requestAnimationFrame(a => { antes = a; paso(a); });
};
zona.onclick = () => { gana(1); if (pelea <= 0) fiesta = .6; };
$("parar").onclick = alternar;
quieto.addEventListener("change", () => { if (!parado) requestAnimationFrame(paso); });

elegir(fila("jinx"));
pintar();
requestAnimationFrame(paso);
}
