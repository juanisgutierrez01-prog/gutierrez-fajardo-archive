/* ==========================================================
   CONTENIDO DEL PORTAFOLIO
   Edita solo este archivo para cambiar textos e imágenes.
   - Las imágenes van en /images/<carpeta-del-proyecto>/
   - Si una imagen está en null, se muestra un placeholder.
   ========================================================== */

const PROFILE = {
  name: "Juanita Gutiérrez Fajardo",
  role: "Arquitecta",
  photo: null, // ej: "images/perfil.jpg"
  bio: "Arquitecta enfocada en el espacio público, el paisaje y la relación entre ciudad y naturaleza. [Reemplazar con bio real.]",
  facts: [
    ["Formación", "Arquitectura — [Universidad]"],
    ["Base", "Bogotá, Colombia"],
    ["Intereses", "Espacio público · Paisaje · Urbanismo"],
    ["Herramientas", "[Rhino · AutoCAD · Revit · Adobe]"],
  ],
  cv: null, // ej: "cv-juanita-gutierrez-fajardo.pdf"
  email: "correo@ejemplo.com",
  links: [
    ["Instagram", "https://instagram.com/"],
    ["LinkedIn", "https://linkedin.com/"],
  ],
};

const PROJECTS = [
  {
    slug: "patrimonio",
    title: "Patrimonio",
    year: "2025 — II",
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
    year: "2025 — I",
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
    year: "2024 — II",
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
    year: "2023 — II",
    location: "Calle 72, Bogotá",
    type: "Urbanismo",
    area: "",
    description: "[Descripción pendiente] Proyecto urbanístico de diseño urbano sobre la Calle 72.",
    cover: null,
    images: [null, null, null, null],
  },
];

/* Formato de una imagen real:
   images: [
     "images/proyecto-01/render-1.jpg",
     { src: "images/proyecto-01/planta.jpg", caption: "Planta general" },
   ]
*/
