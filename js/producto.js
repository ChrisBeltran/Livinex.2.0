const p = productos.find((x) => x.id === new URLSearchParams(location.search).get("id"));
if (!p) {
  $("#main").innerHTML = '<section class="wrap"><p class="empty">Producto no encontrado.</p><a class="btn btn-primary btn-block" href="index.html">Volver al catálogo</a></section>';
} else {
  document.title = `${p.nombre} | LIVINEX`;
  // Para agregar fotos o video: añade más rutas en "imagenes" y, opcional, "video" y "poster" en productos.js
  const slides = p.imagenes.map((s, i) => `<div class="slide">${img(s, p.nombre + " " + (i + 1))}</div>`);
  if (p.video) slides.push(`<div class="slide vid" data-src="${p.video}">${p.poster ? img(p.poster, "Video") : ""}<button class="play" aria-label="Reproducir video">${svg("play")}</button></div>`);
  const puntos = [p.beneficio, ...p.ingredientes.slice(0, 2)];
  const rel = productos.filter((x) => x.id !== p.id).sort((a, b) => (b.linea === p.linea) - (a.linea === p.linea)).slice(0, 6);
  $("#main").innerHTML = `
  <div class="gal-wrap"><div class="gal" id="gal">${slides.join("")}</div>
  <div class="dots" id="dots">${slides.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div>
  <section class="wrap info">
    <h1>${p.nombre}</h1>
    <p class="pres">Tarro · ${p.gramaje}${p.stevia ? " · Con stevia" : ""}</p>
    <p class="price big">${money(p.precio)}</p>
    <ul class="bul">${puntos.map((t) => `<li>${svg("check")}${t}</li>`).join("")}</ul>
    <details open><summary>Descripción y beneficios</summary><div class="det-body"><p>${p.descripcionCompleta}</p></div></details>
    <details><summary>Modo de uso</summary><div class="det-body"><p>Consulta el modo de uso y la porción en la etiqueta del envase, o pregúntanos por WhatsApp.</p></div></details>
    <details><summary>Ingredientes / Alérgenos</summary><div class="det-body"><p>${p.ingredientes.join(", ")}.</p><p>Revisa la etiqueta para alérgenos y registro sanitario.</p></div></details>
    <a class="ask" target="_blank" rel="noopener" href="https://wa.me/${TELEFONO}?text=${encodeURIComponent(`Hola LIVINEX, tengo una consulta sobre ${p.nombre} (${p.gramaje}).`)}">${svg("chat")} Preguntar por WhatsApp</a>
  </section>
  <section class="wrap rel"><h2>También te puede interesar</h2><div class="rail">${rel.map(card).join("")}</div></section>
  <div class="bar"><div class="qty big"><button id="menos" aria-label="Menos">−</button><span id="cant">1</span><button id="mas" aria-label="Más">+</button></div>
  <button class="btn btn-primary" id="add">Agregar al carrito</button></div>`;

  const g = $("#gal"), dots = $$("#dots i");
  g.addEventListener("scroll", () => { const i = Math.round(g.scrollLeft / g.clientWidth); dots.forEach((d, k) => d.classList.toggle("on", k === i)); }, { passive: true });
  g.addEventListener("click", (e) => {
    const v = e.target.closest(".vid"); if (!v || v.querySelector("video")) return;
    v.innerHTML = `<video src="${v.dataset.src}" controls autoplay playsinline></video>`;
  });
  let n = 1;
  $("#menos").onclick = () => { n = Math.max(1, n - 1); $("#cant").textContent = n; };
  $("#mas").onclick = () => { n = Math.min(50, n + 1); $("#cant").textContent = n; };
  $("#add").onclick = () => { agregar(p.id, n); n = 1; $("#cant").textContent = 1; };
}
