/* ==========================================================
   CONTENIDO DEL PORTAFOLIO
   Edita solo este archivo para cambiar textos e imágenes.
   - Las imágenes van en /images/<carpeta-del-proyecto>/
   - Si una imagen está en null, se muestra un placeholder.
   ========================================================== */

const PROFILE = {
  name: "Juanita Gutiérrez Fajardo",
  role: "Arquitecta",
  photo: "images/perfil.webp",
  bio: "Arquitecta en formación, enfocada en el interiorismo y la arquitectura como medio para transformar experiencias, generar bienestar y conectar a las personas con el espacio.",
  facts: [
    ["Formación", "Arquitectura — Pontificia Universidad Javeriana"],
    ["Base", "Bogotá, Colombia"],
    ["Intereses", "Interiorismo · Neuroarquitectura · Arquitectura sensorial · Arquitectura salutogénica · Diseño biofílico · Experimentación espacial"],
    ["Herramientas", "Revit · AutoCAD · Adobe · D5 · SketchUp"],
  ],
  cv: null, // ej: "cv-juanita-gutierrez-fajardo.pdf"
  email: "juanita.arquitectura@gmail.com",
  links: [
    ["Instagram", "https://instagram.com/"],
    ["LinkedIn", "https://linkedin.com/"],
  ],
};

const PROJECTS = [
  {
    slug: "patrimonio",
    title: "Patrimonio",
    location: "",
    type: "Patrimonio",
    area: "",
    description: "[Descripción pendiente] Proyecto de patrimonio.",
    cover: null,
    images: [null, null, null, null],
  },
  {
    slug: "arquitectura-interior",
    title: "Arquitectura Interior",
    location: "",
    type: "Interiores",
    area: "",
    description: "[Descripción pendiente] Proyecto de diseño interior.",
    cover: null,
    images: [null, null, null, null],
  },
  {
    slug: "vivienda-popular",
    title: "Vivienda Popular",
    location: "",
    type: "Vivienda",
    area: "",
    description: "[Descripción pendiente] Proyecto de vivienda popular.",
    cover: null,
    images: [null, null, null, null],
  },
  {
    slug: "centros-urbanos",
    title: "Centros Urbanos",
    location: "Calle 72, Bogotá",
    type: "Urbanismo",
    area: "",
    description: "[Descripción pendiente] Proyecto urbanístico de diseño urbano sobre la Calle 72.",
    cover: null,
    images: [null, null, null, null],
  },
];

/* ==========================================================
   CURRICULUM VITAE
   - pdf: ruta del PDF para descargar (ej: "cv.pdf"); en null se oculta el botón
   - Las secciones con "items" se muestran como lista con periodo;
     las que tienen "tags" se muestran como etiquetas.
   ========================================================== */
const CV = {
  pdf: null,
  sections: [
    {
      title: "Formación",
      items: [
        { when: "2021 — Actualidad", what: "Arquitectura", where: "Pontificia Universidad Javeriana · Bogotá", note: "" },
        { when: "2020", what: "Bachiller", where: "UNICAB", note: "" },
        { when: "2009 — 2019", what: "Educación básica y media", where: "Colegio Nuestra Señora del Pilar · Chapinero, Bogotá", note: "" },
      ],
    },
    {
      title: "Experiencia",
      items: [
        { when: "Ago — Oct 2026", what: "Asesora de ventas y editora de video para redes sociales", where: "Cinnamon Shuga", note: "" },
        { when: "Jun 2025", what: "Recepcionista", where: "Life — Clínica oncológica", note: "Summer job." },
      ],
    },
    {
      title: "Software",
      tags: [
        { t: "Revit", l: "Principal", main: true },
        { t: "AutoCAD", l: "Avanzado" },
        { t: "InDesign", l: "Avanzado" },
        { t: "Illustrator", l: "Avanzado" },
        { t: "Photoshop", l: "Avanzado" },
        { t: "D5 Render", l: "Avanzado" },
        { t: "SketchUp", l: "Avanzado" },
        { t: "Twinmotion", l: "Intermedio" },
      ],
    },
    {
      title: "Idiomas",
      tags: [
        { t: "Español", l: "Nativo" },
        { t: "Inglés", l: "B2" },
      ],
    },
  ],
};

/* Formato de una imagen real:
   images: [
     "images/proyecto-01/render-1.jpg",
     { src: "images/proyecto-01/planta.jpg", caption: "Planta general" },
   ]
*/
