{
const $ = id => document.getElementById(id);
const crear = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};
const enlace = (texto, href, clase = "") => crear("a", { href, textContent: texto, className: clase });

/* ---------- Obra de la portada ----------
   Misma geometría que el icono: u avanza a lo largo del ladrillo (medio
   ladrillo por unidad), v hacia el frente y z hacia arriba. */
const P = (u, v, z = 0) => [51.95 * u - 52 * v, 30 * u + 30 * v - 54 * z];
const poli = (pts, fill, extra = "") => `<polygon points="${pts.map(p => p.join()).join(" ")}" fill="${fill}" ${extra}/>`;

const huecos = [[67.43, 31.46], [45.21, 44.29], [97.09, 48.58], [74.87, 61.42], [126.75, 65.71], [104.53, 78.54]];
const hueco = ([x, y]) =>
  `<path d="M${x} ${y - 8.5}l14.73 8.5-14.73 8.5-14.73-8.5z" fill="#9E3B20"/>` +
  `<path d="M${x} ${y - 2.5}l9.53 5.5-9.53 5.5-9.53-5.5z" fill="#5E2312"/>`;
const junta = 'stroke="#5E2312" stroke-opacity=".45" stroke-width="1.2" stroke-linejoin="round"';
const ladrillo = `<g id="ladrillo">
  <polygon points="60,10 163.9,70 111.9,100 8,40" fill="#E27A55" ${junta}/>
  <polygon points="8,40 111.9,100 111.9,154 8,94" fill="#C8502D" ${junta}/>
  <polygon points="111.9,100 163.9,70 163.9,124 111.9,154" fill="#9E3B20" ${junta}/>
  ${huecos.map(hueco).join("")}</g>`;

const FILAS = [3, 2, 2, 1, 1];          // filas de fondo en cada altura
const plano = [];
FILAS.forEach((filas, z) => {
  for (let v = 0; v < filas; v++)
    for (let u = z; u < 10 - z; u += 2) plano.push([u, v, z]);
});

let suelo = poli([P(-1, -1), P(12, -1), P(12, 4), P(-1, 4)], "#EAD8C3");
for (let u = 1; u < 12; u += 2) suelo += lineaSuelo(P(u, -1), P(u, 4));
for (let v = 0; v < 4; v++) suelo += lineaSuelo(P(-1, v), P(12, v));
function lineaSuelo(a, b) {
  return `<path d="M${a}L${b}" stroke="#F6EBDD" stroke-width="2"/>`;
}
const sombra = poli([P(10, 3), P(11.6, 2.4), P(11.6, .2), P(10, 0)], "#CDB297");

const [bx, by] = P(5, .5, 5);
const bandera = `<g id="bandera"><path d="M${bx} ${by}v-112" stroke="#2A1A14" stroke-width="7" stroke-linecap="round"/>
  <path class="tela" d="M${bx + 3} ${by - 110}l70 22-70 24z" fill="#FFC93C"/></g>`;

const escena = $("escena");
escena.innerHTML = `<defs>${ladrillo}</defs>${suelo}${sombra}` + plano.map(([u, v, z]) => {
  const [x, y] = P(u, v, z + 1);
  return `<g class="pieza" transform="translate(${x - 60} ${y - 10})"><use href="#ladrillo"/></g>`;
}).join("") + bandera;

const piezas = [...escena.querySelectorAll(".pieza")];
let puestas = 0;

const pintar = () => {
  const fin = puestas === piezas.length;
  $("bandera").classList.toggle("izada", fin);
  $("poner").textContent = fin ? "Tirarlo todo abajo" : "Poner un ladrillo";
  $("cuenta").textContent = fin ? "¡Obra terminada! Sin licencia, pero terminada." : puestas ? `${puestas} de ${piezas.length}. Venga, que no se pone sola.` : "Muy bonito. Ahora lo recoges.";
};
const poner = () => {
  if (puestas === piezas.length) {
    piezas.forEach(p => p.classList.remove("puesta", "cae"));
    puestas = 0;
  } else {
    piezas[puestas++].classList.add("puesta", "cae");
  }
  pintar();
};
for (; puestas < piezas.length - 4; puestas++) piezas[puestas].classList.add("puesta");
pintar();
$("poner").addEventListener("click", poner);
escena.addEventListener("click", () => { if (puestas < piezas.length) poner(); });

/* ---------- Datos de config.js ---------- */
const { email, juego, redes } = CONFIG;
$("estado").textContent = juego.estado;
$("plataformas").textContent = juego.plataformas;
for (const [texto, url] of [["Ir a la web del juego", juego.web], ["Ver en Steam", juego.steam], ["Ver en itch.io", juego.itch], ["Ver el tráiler", juego.trailer]])
  if (url) $("tiendas").append(enlace(texto, url, "boton"));

$("capturas").hidden = !juego.capturas.length;
for (const { src, alt } of juego.capturas) $("capturas").append(crear("img", { src, alt, loading: "lazy" }));

const activas = Object.entries(redes).filter(([, url]) => url);
// Si el valor no es un enlace (p. ej. un usuario de Discord), se muestra como texto.
for (const [nombre, valor] of activas)
  $("redes").append(/^https?:/.test(valor)
    ? crear("li", {}, enlace(nombre, valor))
    : crear("li", {}, nombre + ": ", crear("b", { textContent: valor })));
if (email) $("correo").replaceChildren(enlace(email, "mailto:" + email));

$("anio").textContent = new Date().getFullYear();
}
