/* ==========================================================================
   ME. — ASISTENTE VIRTUAL (sin servidor ni APIs: responde con la base de abajo)
   Para añadir una respuesta, copia un bloque de BASE y cambia: palabras (claves), respuesta y enlace.
   ========================================================================== */
(function () {
  const C = window.ME_CONFIG || { whatsapp: '50378452910' };
  const NOMBRE = 'Asistente ME.';
  const BIENVENIDA = 'Hola 👋 Soy el asistente de Marvin. Puedo contarte sobre servicios, talleres, proyectos y cómo contactarlo. ¿Qué te gustaría saber?';
  const SUGERENCIAS = ['¿Qué servicios ofreces?', 'Talleres disponibles', 'Beneficio con QR', '¿Cómo te contacto?', 'Proyectos destacados'];

  // claves: palabras que activan la respuesta (sin tildes, en minúscula). r: respuesta (admite HTML). 
  const BASE = [
    { k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'saludos'], r: '¡Hola! Cuéntame qué buscas: servicios, talleres, portafolio o contacto.' },
    { k: ['quien', 'marvin', 'sobre ti', 'sobre mi', 'perfil', 'trayectoria'], r: 'Marvin Escobar es Estratega de Comunicación e Innovación Digital. Integra marketing funnel, gestión ágil SCRUM e IA ética. Conoce su historia en <a href="sobre-mi.html">Sobre mí</a>.' },
    { k: ['servicio', 'ofrece', 'ofreces', 'hacen', 'haces', 'que hace', 'consultoria'], r: 'Hay 4 líneas de trabajo: <b>Estrategia &amp; Funnel</b>, <b>Innovación &amp; IA Ética</b>, <b>Gestión Ágil SCRUM</b> e <b>Identidad &amp; Multimedia</b>. Detalle y método en <a href="servicios.html">Servicios</a>.' },
    { k: ['taller', 'curso', 'capacitacion', 'formacion', 'inscrib', 'inscripcion'], r: 'La cartelera incluye: IA Ética para equipos y aulas (4 h, virtual), Prompts estratégicos para comunicación (3 h, virtual), SCRUM para proyectos de comunicación e impacto (6 h, presencial), Marketing Funnel para emprendimientos y Marca personal con propósito. Las fechas se publican por cohortes: inscríbete en <a href="talleres.html">Talleres</a> y te escriben con el calendario.' },
    { k: ['fecha', 'cuando', 'calendario', 'proxim'], r: 'Las fechas de los talleres están por confirmar. Si te inscribes en <a href="talleres.html">Talleres</a>, recibirás el calendario y los detalles.' },
    { k: ['precio', 'costo', 'cuanto cuesta', 'tarifa', 'cotiz', 'presupuesto', 'pago'], r: 'El valor depende del alcance de cada servicio o taller. Escríbele por <a href="contacto.html">Contacto</a> o WhatsApp y recibirás una propuesta.' },
    { k: ['qr', 'sorteo', 'brujula', 'beneficio', 'ruleta', 'gratis', 'gratuito'], r: 'La Tarjeta-Brújula con QR da acceso a un beneficio, por ejemplo un análisis situacional gratuito de 45 minutos. Pruébalo en <a href="sorteo.html">Beneficio QR</a>.' },
    { k: ['portafolio', 'proyecto', 'trabajos', 'casos', 'galeria'], r: 'Mira los trabajos en el <a href="portafolio.html">Portafolio</a> (con filtros y una galería de proyectos) y lo más representativo en <a href="destacados.html">Destacados</a>.' },
    { k: ['destacado', 'premio', 'reconocimiento', 'logro', 'publicacion', 'prensa'], r: 'Los proyectos, premios y apariciones destacadas están en <a href="destacados.html">Destacados</a>.' },
    { k: ['ia', 'inteligencia artificial', 'etica', 'chatgpt', 'prompt'], r: 'La IA ética es uno de los pilares: uso responsable, transparente y medible. Hay un taller y un <a href="assets/descargables/checklist-ia-etica.pdf" download>checklist descargable</a>.' },
    { k: ['scrum', 'agil', 'sprint', 'tablero'], r: 'Marvin aplica SCRUM a proyectos de comunicación con sprints e indicadores. Descarga la <a href="assets/descargables/plantilla-tablero-scrum.pdf" download>plantilla de tablero SCRUM</a>.' },
    { k: ['funnel', 'embudo', 'marketing', 'conversion'], r: 'El marketing funnel organiza el recorrido de tu audiencia, de conocerte a elegirte. Es parte de la línea <a href="servicios.html#funnel">Estrategia &amp; Funnel</a>.' },
    { k: ['marca personal', 'identidad', 'logo', 'diseno', 'branding'], r: 'Identidad &amp; Multimedia incluye identidad visual, piezas editoriales y contenido. Ejemplos en el <a href="portafolio.html">Portafolio</a>.' },
    { k: ['descarg', 'pdf', 'cuaderno', 'recurso', 'plantilla', 'guia', 'newsletter', 'bitacora', 'suscri'], r: 'Hay recursos descargables en <a href="sobre-mi.html#bitacora-sobre">Sobre mí</a>: cuadernillo metodológico, tablero SCRUM y checklist de IA ética. También puedes suscribirte a la Bitácora ME.' },
    { k: ['contact', 'escrib', 'whatsapp', 'telefono', 'llamar', 'correo', 'email', 'agendar', 'reunion', 'cita', 'sesion'], r: 'Puedes escribir por <a href="contacto.html">Contacto</a>, al correo <a href="mailto:marvin@marvinescobar.com">marvin@marvinescobar.com</a> o por <a href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>. También puedes agendar una sesión desde la web.' },
    { k: ['donde', 'ubicacion', 'direccion', 'pais', 'salvador', 'presencial', 'virtual', 'modalidad'], r: 'Marvin trabaja desde San Salvador, El Salvador. Los talleres pueden ser virtuales o presenciales según el programa.' },
    { k: ['gracias', 'listo', 'perfecto', 'excelente'], r: '¡Con gusto! Si necesitas algo más, aquí estoy.' }
  ];

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  function responder(txt) {
    const q = ' ' + norm(txt) + ' ';
    let best = null, score = 0;
    BASE.forEach((e) => {
      const s = e.k.reduce((n, k) => n + (q.includes(' ' + norm(k)) ? (k.length > 3 ? 2 + k.length / 100 : 1) : 0), 0);
      if (s > score) { score = s; best = e; }
    });
    return best ? best.r : null;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const wrap = document.createElement('div');
    wrap.className = 'asist';
    wrap.innerHTML = `
      <button class="asist-fab" aria-label="Abrir asistente virtual" aria-expanded="false"><span class="asist-fab-ico" aria-hidden="true">✦</span><span class="asist-fab-txt">Pregúntame</span></button>
      <section class="asist-panel" role="dialog" aria-label="${NOMBRE}" hidden>
        <header><div><b>${NOMBRE}</b><small>Responde con la información del sitio</small></div><button class="asist-x" aria-label="Cerrar asistente">✕</button></header>
        <div class="asist-log" role="log" aria-live="polite"></div>
        <div class="asist-chips"></div>
        <form class="asist-form"><input type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" autocomplete="off" maxlength="200"><button class="btn btn-aura btn-sm" type="submit">Enviar</button></form>
      </section>`;
    document.body.appendChild(wrap);
    const $ = (s) => wrap.querySelector(s);
    const fab = $('.asist-fab'), panel = $('.asist-panel'), log = $('.asist-log'), chips = $('.asist-chips'), form = $('.asist-form'), input = form.querySelector('input');
    let started = false;

    const add = (html, who) => {
      const d = document.createElement('div'); d.className = 'asist-msg ' + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    };
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const ask = (txt) => {
      if (!txt.trim()) return;
      add(esc(txt), 'user');
      const typing = add('<span class="dots"><i></i><i></i><i></i></span>', 'bot');
      setTimeout(() => {
        const r = responder(txt);
        typing.innerHTML = r || `No tengo ese dato exacto. ¿Quieres preguntárselo directamente a Marvin? <a href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Hola Marvin, tengo una consulta: ' + txt)}" target="_blank" rel="noopener">Escribir por WhatsApp →</a>`;
        log.scrollTop = log.scrollHeight;
      }, 450);
    };
    const mobile = window.matchMedia('(max-width: 680px)');
    const vv = window.visualViewport;
    // En celular: el panel mide lo mismo que el área visible (se encoge cuando aparece el teclado)
    const fit = () => {
      if (!mobile.matches || panel.hidden) { panel.style.removeProperty('--asist-h'); panel.style.removeProperty('bottom'); return; }
      const h = vv ? vv.height : window.innerHeight;
      const off = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
      const kb = vv && vv.height < window.innerHeight * 0.8; // teclado abierto: usar todo el alto visible
      panel.style.setProperty('--asist-h', Math.round(kb ? h : h * 0.9) + 'px');
      panel.style.bottom = off + 'px';
      log.scrollTop = log.scrollHeight;
    };
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    window.addEventListener('orientationchange', () => setTimeout(fit, 200));
    mobile.addEventListener('change', () => { fit(); if (!mobile.matches) document.documentElement.classList.remove('asist-lock'); });
    const open = (v) => {
      panel.hidden = !v; fab.setAttribute('aria-expanded', v); wrap.classList.toggle('open', v);
      document.documentElement.classList.toggle('asist-lock', v && mobile.matches);
      if (v) {
        if (!started) { started = true; add(BIENVENIDA, 'bot'); }
        fit();
        // En celular no se enfoca solo el campo: así no salta el teclado y tapa la conversación
        if (!mobile.matches) setTimeout(() => input.focus(), 50);
      } else fit();
    };
    SUGERENCIAS.forEach((s) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.addEventListener('click', () => ask(s)); chips.appendChild(b); });
    fab.addEventListener('click', () => open(panel.hidden));
    $('.asist-x').addEventListener('click', () => { open(false); fab.focus(); });
    form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); input.value = ''; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
  });
})();
