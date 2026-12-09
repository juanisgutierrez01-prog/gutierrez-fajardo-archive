/* Sección CV — se arma con los datos de CV en projects.js */
(() => {
  if (typeof CV === "undefined") return;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const grid = document.getElementById("cv-grid");
  grid.innerHTML = CV.sections.map((s, i) => `
    <div class="cv__block${s.tags ? " cv__block--tags" : ""}">
      <h3 class="cv__title"><span class="mono">${String(i + 1).padStart(2, "0")}</span>${esc(s.title)}</h3>
      ${s.items ? `<ul class="cv__list">${s.items.map((it) => `
        <li class="cv__item">
          <span class="cv__when mono">${esc(it.when)}</span>
          <div>
            <p class="cv__what">${esc(it.what)}</p>
            ${it.where ? `<p class="cv__where mono">${esc(it.where)}</p>` : ""}
            ${it.note ? `<p class="cv__note">${esc(it.note)}</p>` : ""}
          </div>
        </li>`).join("")}</ul>` : ""}
      ${s.tags ? `<ul class="cv__tags mono">${s.tags.map((t) => typeof t === "string" ? `<li>${esc(t)}</li>` : `<li class="${t.main ? "is-main" : ""}">${esc(t.t)}${t.l ? `<span>${esc(t.l)}</span>` : ""}</li>`).join("")}</ul>` : ""}
    </div>`).join("");
  const dl = document.getElementById("cv-dl");
  CV.pdf ? (dl.href = CV.pdf) : dl.remove();
})();
