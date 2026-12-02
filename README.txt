SITIO WEB MULTIPAGINA — MARVIN ESCOBAR (ME.) | 2026  ·  v2 editorial
"Conectando Ideas con Proposito"

PAGINAS
  index.html      Hero + aliados + cintillos + esencia + servicios + sobre mi + trabajo + talleres + testimonios + newsletter
  sobre-mi.html   Historia, filosofia, trayectoria, galeria documental, aliados, recursos descargables, newsletter
  servicios.html  4 lineas, metodo, segmentos, FAQ
  talleres.html   Cartelera con modalidad/duracion/temario + modal de inscripcion
  portafolio.html Filtros + visor (imagen, carrusel, MP4 local, YouTube/Vimeo) + kit de recursos
  sorteo.html     Brujula QR (ruleta) — apunta tu QR a https://tudominio.com/sorteo.html
  contacto.html   Formulario + FAQ
  destacados.html Proyectos destacados, premios y apariciones

ARCHIVOS NUEVOS
  js/config.js    Redes sociales y contacto (un solo lugar)
  js/asistente.js Asistente virtual (base de respuestas editable)
  assets/proyectos, assets/destacados  Imágenes de la galería y de Destacados

COMO SUSTITUIR TUS ACTIVOS (mismo nombre de archivo = cambio automatico)
  Logotipo ......... assets/logos/logo-me-marca-blanco.svg (header), logo-me-blanco.svg (footer), logo-me-oscuro.svg (fondos claros)
                     Recomendado: SVG, o PNG transparente 600x200 px.
  Fotos de marca ... assets/img/ (marvin-retrato 800x1000, marvin-accion 800x800, galeria-01..06 1000x1000, etc.) en .webp/.jpg
                     Si cambias la extension, actualiza la ruta en el HTML.
  Aliados .......... assets/aliados/aliado-01..06.svg (logos monocromo blanco)
  Portafolio ....... assets/portafolio/*.svg (miniaturas); en portafolio.html cada proyecto es un <button class="work" data-...>
                     data-type: image | carousel (data-slides="a.jpg,b.jpg") | video (data-src="assets/video/x.mp4") | embed (data-src="https://www.youtube.com/embed/ID" o Vimeo player)
  Descargables ..... assets/descargables/*.pdf (PDF reales de muestra: checklist, cuadernillo y tablero SCRUM; reemplázalos por los tuyos con el mismo nombre)

VIDEO: assets/video/presentacion-me.mp4 es una animación de marca de 14 s; sustitúyela por tu video final.

TEXTOS A COMPLETAR (ver REVISAR.md para la lista completa)
  - sobre-mi.html: historia y linea de tiempo (entre corchetes).
  - Testimonios marcados "Ejemplo": reemplaza texto y quita la etiqueta <span class="ph-badge">.
  - Fechas de talleres: "Por confirmar" en talleres.html. Duraciones y temarios son propuestas editables.
  - Contadores (index.html): data-count editable; hoy solo usan cifras ya presentes en tu brief.
  - Redes del footer (href="#").
  - Formularios (contacto, talleres, newsletter) son de front-end: muestran confirmacion y WhatsApp, pero no envian correos.
    Para recibirlos conecta Formspree/Netlify Forms/tu backend.

TIPOGRAFIA ROC GROTESK
  Typekit: pega el <link> comentado en el <head> de cada HTML. Local: descomenta @font-face al inicio de css/styles.css.

VISUAL STUDIO CODE: abre la carpeta y usa Live Server.
