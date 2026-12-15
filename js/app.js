/* ===== LIVINEX · núcleo compartido: encabezado, menú, carrito, footer ===== */
const TELEFONO = "573001234567"; // ← CAMBIA por tu número (57 + celular)
const KEY = "livinex_carrito_v2";
const CATS = [["todos", "Todos"], ["800g", "Tarros 800 g"], ["especializada", "Especializados"], ["stevia", "Con Stevia"]];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (v) => "$" + v.toLocaleString("es-CO");
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#F3F4F6"/><text x="200" y="210" font-family="Arial" font-size="26" fill="#9CA3AF" text-anchor="middle">Nutrideli</text></svg>');
const img = (src, alt, x = "") => `<img src="${src}" alt="${alt}" ${x} onerror="this.onerror=null;this.src=FALLBACK">`;
const P = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12 5 5 9-10"/>', play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>'
};
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

let carrito = [];
try { carrito = JSON.parse(localStorage.getItem(KEY)) || []; if (!Array.isArray(carrito)) carrito = []; } catch (e) { carrito = []; }

function filtrar(cat = "todos", q = "") {
  q = q.trim().toLowerCase();
  return productos.filter((p) =>
    (cat === "todos" || (cat === "stevia" ? p.stevia : p.categoria === cat)) &&
    (!q || (p.nombre + " " + p.beneficio + " " + p.linea).toLowerCase().includes(q)));
}
const card = (p) => `<article class="card">
  <a href="producto.html?id=${p.id}" class="card-img">${img(p.imagenes[0], p.nombre, 'loading="lazy"')}${p.stevia ? '<span class="tag">Stevia</span>' : ""}</a>
  <div class="card-body"><a href="producto.html?id=${p.id}"><h3>${p.nombre}</h3></a>
  <p class="pres">${p.gramaje}</p><p class="price">${money(p.precio)}</p></div>
  <button class="btn btn-primary" data-add="${p.id}">Agregar</button></article>`;

/* ----- Estructura común ----- */
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr">
  <div class="hdr-l"><button class="ib" id="btnMenu" aria-label="Abrir menú">${svg("menu")}</button>
  <a class="logo" href="index.html">LIVINEX</a></div>
  <div class="hdr-r"><button class="ib" id="btnSearch" aria-label="Buscar">${svg("search")}</button>
  <button class="ib" id="btnCart" aria-label="Abrir carrito">${svg("cart")}<span class="badge" id="badge">0</span></button></div>
</header>
<form class="searchbar" id="searchbar" hidden><input id="q" type="search" placeholder="Buscar colágeno…" autocomplete="off" /></form>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="footer" id="pie">
  <p class="pay-title">Medios de pago</p>
  <div class="pay"><span>Nequi</span><span>Daviplata</span><span>Bancolombia</span><span>Contra entrega*</span></div>
  <details><summary>Categorías</summary><div class="det-body">${CATS.map((c) => `<a href="index.html?cat=${c[0]}">${c[1]}</a>`).join("")}</div></details>
  <details><summary>Información de envíos</summary><div class="det-body"><p>Enviamos a toda Colombia. El valor del domicilio y el tiempo de entrega se confirman por WhatsApp según tu ciudad.</p><p>*Pago contra entrega sujeto a cobertura.</p></div></details>
  <details><summary>Contacto y redes</summary><div class="det-body"><a href="https://wa.me/${TELEFONO}" target="_blank" rel="noopener">WhatsApp</a><a href="#" aria-disabled="true">Instagram (próximamente)</a></div></details>
  <p class="legal"><strong>LIVINEX</strong> · Los suplementos alimenticios no reemplazan una alimentación balanceada ni constituyen tratamiento médico.</p>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="menu" id="menu" aria-hidden="true">
  <div class="sheet-head"><strong>Categorías</strong><button class="ib" data-close aria-label="Cerrar">${svg("x")}</button></div>
  <nav>${CATS.map((c) => `<a href="index.html?cat=${c[0]}">${c[1]}</a>`).join("")}<a href="#pie" data-close>Envíos y contacto</a></nav>
</aside>
<section class="sheet" id="sheet" aria-hidden="true" aria-label="Carrito">
  <div class="grab"></div>
  <div class="sheet-head"><strong>Tu carrito (<span id="nItems">0</span>)</strong><button class="ib" data-close aria-label="Cerrar">${svg("x")}</button></div>
  <div class="sheet-items" id="items"></div>
  <div class="sheet-foot" id="foot">
    <label class="city">Ciudad o municipio (opcional)<input id="ciudad" type="text" placeholder="Ej: Barranquilla" autocomplete="address-level2" /></label>
    <div class="subtotal"><span>Subtotal</span><strong id="subtotal">$0</strong></div>
    <p class="note">El domicilio y el pago los confirmamos por WhatsApp.</p>
    <button class="btn btn-wa" id="btnWa">${svg("chat")} Enviar pedido por WhatsApp</button>
  </div>
</section>
<div class="toast" id="toast" role="status"></div>`);

/* ----- Panel lateral, carrito y búsqueda ----- */
function panel(el, abrir) {
  if (abrir) { $$(".open").forEach((x) => x.classList.remove("open")); }
  el.classList.toggle("open", abrir);
  el.setAttribute("aria-hidden", String(!abrir));
  $("#overlay").classList.toggle("open", abrir);
  document.body.classList.toggle("lock", abrir);
}
const cerrarTodo = () => ["#menu", "#sheet"].forEach((s) => panel($(s), false));
$("#btnMenu").onclick = () => panel($("#menu"), true);
$("#btnCart").onclick = () => panel($("#sheet"), true);
$("#overlay").onclick = cerrarTodo;
document.addEventListener("keydown", (e) => e.key === "Escape" && cerrarTodo());
$$("[data-close]").forEach((b) => b.addEventListener("click", cerrarTodo));
$("#btnSearch").onclick = () => { const b = $("#searchbar"); b.hidden = !b.hidden; if (!b.hidden) $("#q").focus(); };
$("#searchbar").onsubmit = (e) => { e.preventDefault(); if (!window.onBuscar) location.href = "index.html?q=" + encodeURIComponent($("#q").value); };
$("#q").oninput = (e) => window.onBuscar && window.onBuscar(e.target.value);

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800); }
function guardar() { localStorage.setItem(KEY, JSON.stringify(carrito)); pintar(); }
function agregar(id, n = 1) {
  const p = productos.find((x) => x.id === id); if (!p) return;
  const it = carrito.find((x) => x.id === id);
  if (it) it.cantidad += n; else carrito.push({ id, nombre: p.nombre, gramaje: p.gramaje, precio: p.precio, imagen: p.imagenes[0], cantidad: n });
  guardar(); toast("Agregado al carrito ✓");
}
function cambiar(id, d) {
  const it = carrito.find((x) => x.id === id); if (!it) return;
  it.cantidad += d; if (it.cantidad <= 0) carrito = carrito.filter((x) => x.id !== id);
  guardar();
}
const total = () => carrito.reduce((a, i) => a + i.precio * i.cantidad, 0);
function pintar() {
  const n = carrito.reduce((a, i) => a + i.cantidad, 0);
  $("#badge").textContent = n; $("#badge").hidden = n === 0; $("#nItems").textContent = n; $("#subtotal").textContent = money(total());
  $("#foot").hidden = n === 0;
  $("#items").innerHTML = n === 0 ? '<p class="empty">Tu carrito está vacío.<br>Agrega un colágeno para empezar.</p>' :
    carrito.map((i) => `<div class="line">${img(i.imagen, i.nombre)}
      <div class="line-info"><h4>${i.nombre}</h4><span>${i.gramaje}</span><strong>${money(i.precio * i.cantidad)}</strong></div>
      <div class="qty"><button data-q="${i.id}" data-d="-1" aria-label="Quitar uno">−</button><span>${i.cantidad}</span><button data-q="${i.id}" data-d="1" aria-label="Agregar uno">+</button></div></div>`).join("");
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-add]"); if (a) agregar(a.dataset.add);
  const q = e.target.closest("[data-q]"); if (q) cambiar(q.dataset.q, +q.dataset.d);
});
$("#btnWa").onclick = () => {
  if (!carrito.length) return;
  const ciudad = $("#ciudad").value.trim();
  const lista = carrito.map((i) => `• ${i.cantidad}x ${i.nombre} (${i.gramaje}) — ${money(i.precio * i.cantidad)}`).join("\n");
  const msg = `Hola *LIVINEX* 👋, quiero hacer este pedido:\n\n${lista}\n\n*Subtotal:* ${money(total())}\n*Ciudad:* ${ciudad || "Por confirmar"}\n\nQuedo atento(a) al valor del domicilio y los datos de pago.`;
  window.open(`https://wa.me/${TELEFONO}?text=${encodeURIComponent(msg)}`, "_blank");
};
pintar();
