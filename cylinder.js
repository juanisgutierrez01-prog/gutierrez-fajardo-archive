/* ==========================================================
   CILINDRO GIRATORIO — imágenes de todos los proyectos
   Gira solo, se puede arrastrar, y al hacer clic abre el proyecto.
   ========================================================== */
(() => {
  const ring = document.getElementById("cyl-ring");
  const stage = ring.parentElement;
  const pad = (n) => String(n).padStart(3, "0");

  // un panel por imagen; mínimo 3 por proyecto para que el cilindro se vea lleno
  const panels = [];
  PROJECTS.forEach((p, pi) => {
    const imgs = (p.images || []).length ? p.images : [null];
    const list = imgs.length >= 3 ? imgs : [...imgs, ...imgs, ...imgs].slice(0, 3);
    list.forEach((img, j) => panels.push({ p, pi, img: img && (typeof img === "string" ? img : img.src), j }));
  });

  const n = panels.length;
  const step = 360 / n;
  let radius = 0;

  ring.innerHTML = panels.map((it, i) => `
    <div class="cyl__panel" data-i="${i}">
      ${it.img ? `<img src="${it.img}" alt="${it.p.title}" draggable="false" />`
               : `<div class="ph" style="--tint:${["#17140f","#101418","#161111","#111611","#141218"][it.pi % 5]}">${pad(it.pi + 1)}<br>${it.p.title}</div>`}
    </div>`).join("");
  const els = [...ring.children];

  function layout() {
    const w = stage.clientWidth;
    // ancho de panel para que el cilindro ocupe el escenario
    const pw = Math.max(70, Math.min(150, (w * Math.PI) / n * 0.92 / 1.0));
    radius = (pw / 2) / Math.tan(Math.PI / n) + 2;
    const ph = Math.min(360, Math.max(220, w * 0.55));
    stage.style.setProperty("--pw", pw + "px");
    stage.style.setProperty("--ph", ph + "px");
    els.forEach((el, i) => (el.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`));
    ring.style.transformOrigin = `50% 50%`;
  }

  let angle = 0, vel = 0, dragging = false, lastX = 0, moved = 0, hover = false, front = -1;
  const AUTO = -0.06; // grados por frame

  function update() {
    ring.style.transform = `translateZ(${-radius}px) rotateX(-7deg) rotateY(${angle}deg)`;
    // panel al frente y sombreado según profundidad
    els.forEach((el, i) => {
      let a = ((i * step + angle) % 360 + 360) % 360; if (a > 180) a -= 360;
      const depth = Math.abs(a) / 180; // 0 frente, 1 atrás
      el.style.setProperty("--shade", (depth * 0.82).toFixed(2));
    });
    const f = ((Math.round(-angle / step) % n) + n) % n;
    if (f !== front) {
      els[front]?.classList.remove("is-front"); els[f].classList.add("is-front"); front = f;
      const { p, pi } = panels[f];
      document.getElementById("cyl-num").textContent = pad(pi + 1);
      document.getElementById("cyl-title").textContent = p.title;
      document.getElementById("cyl-cat").textContent = p.type === p.title ? "" : p.type;
    }
  }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick() {
    if (!dragging) {
      vel *= 0.95;
      angle += vel + (hover || reduce ? 0 : AUTO);
    }
    update();
    requestAnimationFrame(tick);
  }

  stage.addEventListener("pointerdown", (e) => { dragging = true; moved = 0; lastX = e.clientX; vel = 0; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    const d = dx * 0.25; angle += d; vel = d;
  });
  const end = (e) => {
    if (!dragging) return; dragging = false;
    if (moved < 5) { // clic: abrir el proyecto del panel tocado
      stage.releasePointerCapture?.(e.pointerId);
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest(".cyl__panel");
      const it = panels[el ? +el.dataset.i : front];
      if (it) location.hash = `#/${it.p.slug}`;
    }
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", () => (dragging = false));
  stage.addEventListener("mouseenter", () => (hover = true));
  stage.addEventListener("mouseleave", () => (hover = false));
  document.getElementById("cyl-title").addEventListener("click", () => panels[front] && (location.hash = `#/${panels[front].p.slug}`));

  addEventListener("resize", layout);
  layout(); tick();
})();
