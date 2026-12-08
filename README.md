# Gutiérrez Fajardo Archive

Portafolio de arquitectura: un sitio estático (HTML, CSS y JS) que no necesita instalar nada.

## Estructura
```
index.html     → estructura de la página
styles.css     → diseño
projects.js    → CONTENIDO: proyectos, bio y contacto (el único archivo que hay que editar)
main.js        → funcionamiento
cylinder.js    → cilindro giratorio de la portada
images/        → imágenes de los proyectos
```

## Publicar en Vercel (unos 5 minutos)
**Opción A: sin código**
1. Entra a vercel.com e inicia sesión (con GitHub o con tu correo).
2. Haz clic en **Add New → Project**.
3. Arrastra la carpeta `gutierrez-fajardo-archive` completa.
4. En Framework Preset escoge **Other** y luego haz clic en **Deploy**.
5. Listo: el sitio queda en una dirección como `gutierrez-fajardo-archive.vercel.app`.

**Opción B: con GitHub (recomendada si vas a actualizarlo seguido)**
1. Sube la carpeta a un repositorio nuevo en GitHub.
2. En Vercel ve a **Add New → Project → Import** y selecciona ese repositorio.
3. Cada vez que cambies algo en GitHub, el sitio se actualiza solo.

## Dominio propio (opcional)
En Vercel ve a Project → Settings → Domains y agrega por ejemplo `gutierrezfajardo.com`. El dominio se compra aparte, cuesta aproximadamente USD 10–15 al año.

## Recomendaciones para las imágenes
- Formato JPG o WebP, máximo 2000 px en el lado largo y menos de 500 KB por imagen.
- Nombres sin espacios ni tildes, por ejemplo `planta-general.jpg`.
