# Qué debes revisar antes de publicar

Todo lo de abajo YA tiene contenido visible en el sitio, pero es propuesta o dato genérico. Confírmalo o sustitúyelo.

## Datos que no estaban en tus documentos
- **Redes sociales**: los iconos (Instagram, LinkedIn, YouTube, TikTok, Facebook, WhatsApp y correo) ya funcionan en el pie de todas las páginas. Hoy llevan a la página principal de cada red. Cambia tus URLs reales en UN solo lugar: `js/config.js`. Si dejas una en `''`, su icono desaparece.
- **Fechas y sedes de talleres** (`talleres.html`): dicen "Por confirmar". Escribe la fecha real cuando la definas.
- **Trayectoria** (`sobre-mi.html`): formación en Ciencias de la Comunicación (UJMD, en curso), certificaciones y proyectos son una propuesta. Agrega años, entes certificadores y cargos reales.
- **Testimonios** (`index.html`, `sobre-mi.html`, `talleres.html`): están marcados "Ejemplo". Reemplaza por testimonios reales y quita la etiqueta.
- **Logos de aliados** (`assets/aliados/`): son ejemplos genéricos. Usa los logos reales (con permiso).
- **Dominio**: `tudominio.com` aparece en sitemap.xml, robots.txt y las etiquetas og:image. Cámbialo por tu dominio.
- **Formularios**: solo front-end. Conecta Formspree, Netlify Forms o tu backend para recibir correos.

## Recursos que puedes sustituir (mismo nombre de archivo)
- Fotos: `assets/img/` (hoy ilustraciones de marca). Retrato 800x1000, acción 800x800, galería 1000x1000. Si cambias a .jpg/.webp, actualiza la ruta en el HTML.
- Video: `assets/video/presentacion-me.mp4` (animación de marca).
- PDFs: `assets/descargables/`.
- Tipografía Roc Grotesk: ver README.txt.

## Novedades v4
- **Destacados** (`destacados.html`, ya en el menú): proyectos destacados, premios y apariciones. Los dos primeros proyectos (Plan comunicacional Puerto de La Libertad, en desarrollo, e Identidad visual ME.) salen de tu información; confirma que quieres mostrarlos así. Los premios y apariciones son **ejemplos** marcados: sustitúyelos por reales. Imágenes en `assets/destacados/`.
- **Galería de proyectos** (`portafolio.html`, sección al final, accesible desde el botón "Galería de proyectos ↓" de los filtros): imagen a un lado y explicación al otro, alternando lados. Imágenes en `assets/proyectos/` (hoy ilustraciones). Hay una plantilla comentada para copiar y añadir proyectos. Los 4 proyectos actuales son de muestra: reescribe su texto con tus datos reales.
- **Asistente virtual** (botón "Pregúntame", abajo a la derecha): responde con información del sitio, sin APIs ni servidor. Si no sabe, ofrece escribirte por WhatsApp. Edita o añade respuestas en la lista `BASE` de `js/asistente.js`.

## Novedades v5 · celular
- Revisado en iPhone SE (320px), iPhone 13 y Pixel 7: sin desbordes horizontales en las 8 páginas.
- **Asistente en celular**: botón redondo de 56 px (respeta la zona segura del iPhone), el panel se abre como hoja inferior, se ajusta al teclado, bloquea el scroll del fondo y usa letra de 16 px (evita el zoom automático de iOS). El campo no enfoca solo al abrir para que el teclado no tape la conversación.
