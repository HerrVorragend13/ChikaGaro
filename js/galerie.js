// Zeigt alle Bilder aus bilder.js groß untereinander an.
(function () {
  const container = document.querySelector("[data-gallery]");
  if (!container || typeof BILDER === "undefined") return;

  BILDER.forEach((bild, i) => {
    const fig = document.createElement("figure");
    fig.className = "work";
    const img = document.createElement("img");
    img.src = "bilder/" + bild.datei;
    img.srcset = "bilder/klein/" + bild.datei + " 800w, bilder/" + bild.datei + " 2000w";
    img.sizes = "(max-width: 760px) 100vw, 900px";
    img.alt = bild.titel;
    img.loading = i < 2 ? "eager" : "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = bild.titel;
    fig.append(img, cap);
    container.appendChild(fig);
  });
})();
