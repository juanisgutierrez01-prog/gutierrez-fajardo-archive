(() => {
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(3, "0");
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (img) => (img == null ? null : typeof img === "string" ? { src: img } : img);

  const media = (img, label, ar) => {
    const i = norm(img);
    if (i && i.src) return `<img src="${esc(i.src)}" alt="${esc(i.caption || label)}" loading="lazy" />`;
    return `<div class="ph" style="${ar ? `--ar:${ar}` : ""}">${esc(label)}</div>`;
  };

  /* ---------- PROJECTS ---------- */
  const list = $("#projects");
  let filter = "Todos";

  $("#hero-count").textContent = `${pad(PROJECTS.length)} proyectos`;

  const types = ["Todos", ...new Set(PROJECTS.map((p) => p.type).filter(Boolean))];
  $("#filters").innerHTML = types.map((t) => {
    const n = t === "Todos" ? PROJECTS.length : PROJECTS.filter((p) => p.type === t).length;
    return `<button data-f="${esc(t)}" class="${t === filter ? "is-active" : ""}">${esc(t)} <sup>${n}</sup></button>`;
  }).join("");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    filter = b.dataset.f;
    document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("is-active", x === b));
    render();
  });

  document.querySelectorAll(".view-toggle button").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".view-toggle button").forEach((x) => x.classList.toggle("is-active", x === b));
      list.className = `projects projects--${b.dataset.view}`;
      render();
    })
  );

  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });

  function render() {
    list.innerHTML = PROJECTS.map((p, i) => {
      if (filter !== "Todos" && p.type !== filter) return "";
      const cover = p.cover ?? p.images?.[0];
      return `
        <article class="card" data-i="${i}">
          <span class="list-col">${pad(i + 1)}</span>
          <div class="card__media">${media(cover, "Portada")}</div>
          <div class="card__meta mono"><span>${pad(i + 1)} — ${esc(p.type)}</span><span>${esc(p.year)}</span></div>
          <h3 class="card__title">${esc(p.title)}</h3>
          <span class="list-col list-col--type">${esc(p.type)}</span>
          <span class="list-col list-col--loc">${esc(p.location)}</span>
          <span class="list-col">${esc(p.year)}</span>
        </article>`;
    }).join("");
    list.querySelectorAll(".card").forEach((c) => io.observe(c));
  }
  render();

  list.addEventListener("click", (e) => {
    const c = e.target.closest(".card"); if (c) location.hash = `#/${PROJECTS[c.dataset.i].slug}`;
  });
  // floating preview in list view
  list.addEventListener("mousemove", (e) => {
    if (!list.classList.contains("projects--list")) return;
    const card = e.target.closest(".card");
    list.querySelectorAll(".card.peek").forEach((c) => c !== card && c.classList.remove("peek"));
    if (!card) return;
    card.querySelector(".card__media").style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
    card.classList.add("peek");
  });
  list.addEventListener("mouseleave", () => list.querySelectorAll(".card.peek").forEach((c) => c.classList.remove("peek")));

  /* ---------- OVERLAY ---------- */
  const ov = $("#overlay");
  let current = -1;

  function openProject(i) {
    const p = PROJECTS[i]; if (!p) return;
    current = i;
    $("#ov-index").textContent = `${pad(i + 1)} / ${pad(PROJECTS.length)}`;
    $("#ov-title").textContent = p.title;
    $("#ov-facts").innerHTML = [["Semestre", p.year], ["Lugar", p.location], ["Categoría", p.type], ["Área", p.area]]
      .filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    $("#ov-desc").textContent = p.description || "";
    const imgs = p.images?.length ? p.images : [null];
    $("#ov-gallery").innerHTML = imgs.map((img, j) => {
      const n = norm(img);
      return `<figure data-j="${j}">${media(img, `Imagen ${pad(j + 1)}`, j % 2 ? "4/5" : "4/3")}
        <figcaption class="mono">${pad(j + 1)}${n?.caption ? " — " + esc(n.caption) : ""}</figcaption></figure>`;
    }).join("");
    $("#ov-gallery").scrollLeft = 0;
    ov.classList.add("open"); ov.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
  }
  function closeProject() {
    ov.classList.remove("open"); ov.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked"); current = -1;
  }
  function route() {
    const slug = location.hash.startsWith("#/") ? location.hash.slice(2) : null;
    const i = PROJECTS.findIndex((p) => p.slug === slug);
    i >= 0 ? openProject(i) : closeProject();
  }
  window.addEventListener("hashchange", route);
  route();

  const go = (d) => { const n = (current + d + PROJECTS.length) % PROJECTS.length; location.hash = `#/${PROJECTS[n].slug}`; };
  $("#ov-close").addEventListener("click", () => history.pushState("", "", location.pathname + "#index") || closeProject());
  $("#ov-prev").addEventListener("click", () => go(-1));
  $("#ov-next").addEventListener("click", () => go(1));

  // vertical wheel → horizontal scroll on gallery (desktop)
  $("#ov-gallery").addEventListener("wheel", (e) => {
    if (window.innerWidth > 900 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.currentTarget.scrollLeft += e.deltaY; e.preventDefault();
    }
  }, { passive: false });

  /* ---------- LIGHTBOX ---------- */
  const lb = $("#lightbox");
  let lbIdx = 0;
  const lbImgs = () => (PROJECTS[current]?.images?.length ? PROJECTS[current].images : [null]);
  function showLb(j) {
    const imgs = lbImgs(); lbIdx = (j + imgs.length) % imgs.length;
    $("#lb-fig").innerHTML = media(imgs[lbIdx], `Imagen ${pad(lbIdx + 1)}`);
    $("#lb-count").textContent = `${pad(lbIdx + 1)} / ${pad(imgs.length)}`;
  }
  $("#ov-gallery").addEventListener("click", (e) => {
    const f = e.target.closest("figure"); if (!f) return;
    showLb(+f.dataset.j); lb.classList.add("open");
  });
  const closeLb = () => lb.classList.remove("open");
  $("#lb-close").addEventListener("click", closeLb);
  $("#lb-prev").addEventListener("click", () => showLb(lbIdx - 1));
  $("#lb-next").addEventListener("click", () => showLb(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", (e) => {
    if (lb.classList.contains("open")) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
      if (e.key === "ArrowRight") showLb(lbIdx + 1);
    } else if (current >= 0) {
      if (e.key === "Escape") $("#ov-close").click();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
  });

  /* ---------- PROFILE ---------- */
  $("#about-photo").innerHTML = media(PROFILE.photo, "Retrato");
  $("#about-bio").textContent = PROFILE.bio;
  $("#about-facts").innerHTML = PROFILE.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  const cv = $("#cv-link");
  PROFILE.cv ? (cv.href = PROFILE.cv) : cv.remove();
  const mail = $("#contact-mail");
  mail.textContent = PROFILE.email; mail.href = `mailto:${PROFILE.email}`;
  $("#contact-links").innerHTML = PROFILE.links.map(([k, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(k)} ↗</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();
})();
