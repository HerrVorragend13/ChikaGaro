// Zeigt jedes Werk aus bilder.js: links im Raum, rechts im Detail (zum Anklicken).
(function () {
  const container = document.querySelector("[data-gallery]");
  if (!container || typeof BILDER === "undefined") return;

  BILDER.forEach((bild, i) => {
    const nr = String(bild.nr).padStart(2, "0");
    const fig = document.createElement("figure");
    fig.className = "work reveal";
    fig.innerHTML =
      '<div class="work-pair">' +
        '<div class="work-room"><img alt=""></div>' +
        '<button class="work-detail" type="button"><span class="frame"><img alt=""></span></button>' +
      '</div>' +
      '<figcaption><span class="nr">' + nr + '</span><span class="title"></span></figcaption>';
    const room = fig.querySelector(".work-room img");
    room.src = "bilder/raum/" + bild.datei;
    room.alt = bild.titel + " – im Raum";
    room.loading = i < 2 ? "eager" : "lazy";
    const det = fig.querySelector(".work-detail img");
    det.src = "bilder/klein/" + bild.datei;
    det.alt = bild.titel;
    det.loading = i < 2 ? "eager" : "lazy";
    fig.querySelector(".title").textContent = bild.titel;
    fig.querySelector(".work-detail").setAttribute("aria-label", bild.titel + " in voller Größe ansehen");
    fig.querySelector(".work-detail").addEventListener("click", () => oeffnen(i));
    container.appendChild(fig);
  });

  // Vollansicht
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML =
    '<button class="close" aria-label="Schließen">&times;</button>' +
    '<button class="prev" aria-label="Vorheriges Bild">&#8249;</button>' +
    '<img alt=""><div class="caption"></div>' +
    '<button class="next" aria-label="Nächstes Bild">&#8250;</button>';
  document.body.appendChild(box);
  const boxImg = box.querySelector("img"), boxCap = box.querySelector(".caption");
  let aktuell = 0;
  function zeigen(i) {
    aktuell = (i + BILDER.length) % BILDER.length;
    boxImg.src = "bilder/" + BILDER[aktuell].datei;
    boxImg.alt = BILDER[aktuell].titel;
    boxCap.textContent = BILDER[aktuell].titel;
  }
  function oeffnen(i) { zeigen(i); box.classList.add("open"); document.body.style.overflow = "hidden"; }
  function schliessen() { box.classList.remove("open"); document.body.style.overflow = ""; }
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
