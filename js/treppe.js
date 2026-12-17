// Kellertreppe: Beim Scrollen entstehen Stufe für Stufe die Treppen nach unten.
// Zusätzlich: Inhalte blenden sanft ein, und der Hintergrund wird mit jeder Etage minimal dunkler.
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // sanftes Einblenden
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function beobachten() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
      if (reduce || !io) el.classList.add("in"); else io.observe(el);
    });
  }
  beobachten();
  new MutationObserver(beobachten).observe(document.body, { childList: true, subtree: true });

  // Treppe
  const NS = "http://www.w3.org/2000/svg";
  const wrap = document.createElement("div");
  wrap.className = "treppe";
  wrap.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS(NS, "svg");
  const ghost = document.createElementNS(NS, "path"); ghost.setAttribute("class", "ghost");
  const path = document.createElementNS(NS, "path"); path.setAttribute("class", "steps");
  const dot = document.createElementNS(NS, "rect"); dot.setAttribute("class", "dot");
  dot.setAttribute("width", 7); dot.setAttribute("height", 7);
  svg.append(path, dot); wrap.appendChild(svg);
  document.body.appendChild(wrap);

  let len = 0;
  function bauen() {
    const w = 46, h = window.innerHeight - 40;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    // Podesttreppe: Läufe abwechselnd nach rechts und links, dazwischen ein Podest
    const tread = 5, rise = 7, perFlight = 8, left = 3, right = w - 3;
    let x = left, y = 2, dir = 1, d = "M" + x + " " + y;
    while (y < h - rise) {
      for (let s = 0; s < perFlight && y < h - rise; s++) {
        x += dir * tread; d += " H" + x.toFixed(1);
        y += rise; d += " V" + y.toFixed(1);
      }
      x = dir > 0 ? right : left; d += " H" + x;   // Podest
      dir *= -1;
    }
    path.setAttribute("d", d); ghost.setAttribute("d", d);
    len = path.getTotalLength();
    path.style.strokeDasharray = len;
    zeichnen();
  }
  function zeichnen() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = reduce ? 1 : Math.min(1, Math.max(0.04, max > 0 ? window.scrollY / max : 1));
    path.style.strokeDashoffset = len * (1 - p);
    const pt = path.getPointAtLength(len * p);
    dot.setAttribute("x", pt.x - 3.5); dot.setAttribute("y", pt.y - 7);
    document.documentElement.style.setProperty("--tiefe", (max > 0 ? window.scrollY / max : 0).toFixed(3));
  }
  let tick = false;
  window.addEventListener("scroll", () => {
    if (!tick) { tick = true; requestAnimationFrame(() => { zeichnen(); tick = false; }); }
  }, { passive: true });
  window.addEventListener("resize", bauen);
  window.addEventListener("load", zeichnen);
  bauen();
})();
