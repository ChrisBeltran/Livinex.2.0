const params = new URLSearchParams(location.search);
let cat = CATS.some((c) => c[0] === params.get("cat")) ? params.get("cat") : "todos";
let busqueda = params.get("q") || "";
const ESTRELLA = ["nutrideli-marino", "nutrideli-resveratrol", "nutrigen-verisol"].map((id) => productos.find((p) => p.id === id)).filter(Boolean);

$("#main").innerHTML = `
<section class="banner"><div class="banner-card">
  <span class="eyebrow">Naturlab · Nutrideli</span>
  <h1>Suplementos originales con envío a toda Colombia</h1>
  <div class="stars">${ESTRELLA.map((p) => `<a href="producto.html?id=${p.id}">${img(p.imagenes[0], p.nombre)}<span>${p.nombre.replace("Nutrideli ", "").replace("Colágeno ", "")}</span></a>`).join("")}</div>
  <a href="#catalogo" class="btn btn-primary btn-block">Ver catálogo</a>
</div></section>
<div class="strip">${["Pago contra entrega*", "Nequi / Bancolombia", "Productos originales", "Asesoría por WhatsApp"].map((t) => `<span class="pill">${svg("check")}${t}</span>`).join("")}</div>
<section class="wrap" id="catalogo">
  <div class="chips" id="chips">${CATS.map((c) => `<button class="chip${c[0] === cat ? " active" : ""}" data-cat="${c[0]}">${c[1]}</button>`).join("")}</div>
  <div class="grid" id="grid"></div>
</section>`;

function pintarGrid() {
  const l = filtrar(cat, busqueda);
  $("#grid").innerHTML = l.length ? l.map(card).join("") : '<p class="empty wide">No encontramos productos con esa búsqueda.</p>';
}
$("#chips").onclick = (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  cat = b.dataset.cat; $$(".chip").forEach((c) => c.classList.toggle("active", c === b)); pintarGrid();
};
window.onBuscar = (v) => { busqueda = v; pintarGrid(); };
if (busqueda) { $("#searchbar").hidden = false; $("#q").value = busqueda; }
pintarGrid();
