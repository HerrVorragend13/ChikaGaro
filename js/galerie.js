// Baut die Galerie aus der Liste in bilder.js und steuert die Vollbildansicht.
(function () {
  const container = document.querySelector("[data-gallery]");
  if (!container || typeof BILDER === "undefined") return;

  const limit = parseInt(container.dataset.limit || "0", 10);
  const liste = limit > 0 ? BILDER.slice(0, limit) : BILDER;

  liste.forEach((bild, i) => {
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.src = "bilder/klein/" + bild.datei;
    img.alt = bild.titel;
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = bild.titel;
    fig.append(img, cap);
    fig.addEventListener("click", () => oeffnen(i));
    container.appendChild(fig);
  });

  // Vollbildansicht
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML =
    '<button class="close" aria-label="Schließen">&times;</button>' +
    '<button class="prev" aria-label="Vorheriges Bild">&#8249;</button>' +
    '<img alt="">' +
    '<div class="caption"></div>' +
    '<button class="next" aria-label="Nächstes Bild">&#8250;</button>';
  document.body.appendChild(box);

  const boxImg = box.querySelector("img");
  const boxCap = box.querySelector(".caption");
  let aktuell = 0;

  function zeigen(i) {
    aktuell = (i + liste.length) % liste.length;
    boxImg.src = "bilder/" + liste[aktuell].datei;
    boxImg.alt = liste[aktuell].titel;
    boxCap.textContent = liste[aktuell].titel;
  }
  function oeffnen(i) { zeigen(i); box.classList.add("open"); }
  function schliessen() { box.classList.remove("open"); }

  box.querySelector(".close").addEventListener("click", schliessen);
  box.querySelector(".prev").addEventListener("click", (e) => { e.stopPropagation(); zeigen(aktuell - 1); });
  box.querySelector(".next").addEventListener("click", (e) => { e.stopPropagation(); zeigen(aktuell + 1); });
  box.addEventListener("click", (e) => { if (e.target === box) schliessen(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") schliessen();
    if (e.key === "ArrowLeft") zeigen(aktuell - 1);
    if (e.key === "ArrowRight") zeigen(aktuell + 1);
  });
})();
