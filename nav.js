/* Marca en el menú la sección que se está viendo */
(() => {
  const links = [...document.querySelectorAll(".nav__links a")];
  const groups = { top: "#top", index: "#index", about: "#about", cv: "#about", contact: "#contact" };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const href = groups[e.target.id];
    links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === href));
  }), { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(groups).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
