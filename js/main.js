/* ==========================================================================
   ME. — MARVIN ESCOBAR · INTERACTIVIDAD (2026)
   Menú · reveal · contadores · FAQ · portafolio + lightbox · talleres (modal)
   newsletter · ruleta QR · formulario de contacto
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initReveal();
  initCounters();
  initFaq();
  initPortfolio();
  initWorkshops();
  initNewsletter();
  initPrizeWheel();
  initContactForm();
  initParallax();
});

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Menú móvil */
function initMobileMenu() {
  const btn = $('#menuToggle');
  const nav = $('#navLinks');
  if (!btn || !nav) return;
  // Botones de acción dentro del menú móvil (en escritorio quedan ocultos por CSS)
  const cta = $('.nav-cta-group');
  if (cta && !$('.nav-cta-mobile', nav)) {
    const li = document.createElement('li');
    li.className = 'nav-cta-mobile';
    li.innerHTML = cta.innerHTML;
    nav.appendChild(li);
  }
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    btn.textContent = open ? '✕' : '☰';
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.documentElement.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
}

/* 2. Aparición editorial al hacer scroll */
function initReveal() {
  const els = $$('[data-reveal]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => io.observe(e));
}

/* 3. Contadores animados */
function initCounters() {
  const nums = $$('[data-count]');
  if (!nums.length) return;
  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    const dur = 1600;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.5 });
  nums.forEach((n) => io.observe(n));
}

/* 4. FAQ: un acordeón abierto a la vez */
function initFaq() {
  $$('.faq').forEach((group) => {
    const items = $$('details', group);
    items.forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
    }));
  });
}

/* 5. Portafolio: filtros + lightbox (imagen, carrusel, MP4 local, YouTube/Vimeo) */
function initPortfolio() {
  const cards = $$('.work');
  if (!cards.length) return;

  $$('.filter-btn').forEach((btn) => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach((c) => c.classList.toggle('hide', !(f === 'all' || c.dataset.category === f)));
  }));

  const lb = $('#lightbox');
  if (!lb) return;
  const stage = $('#lbStage'), title = $('#lbTitle'), desc = $('#lbDesc'), dots = $('#lbDots');
  const prev = $('#lbPrev'), next = $('#lbNext');
  let slides = [], idx = 0, lastFocus = null;

  const note = (html) => `<div class="lb-note">${html}</div>`;

  function render() {
    stage.innerHTML = '';
    const s = slides[idx];
    if (s.type === 'img') {
      stage.innerHTML = `<img src="${s.src}" alt="${s.alt || ''}">`;
    } else if (s.type === 'video') {
      stage.innerHTML = `<video controls playsinline preload="metadata" poster="${s.poster || ''}"><source src="${s.src}" type="video/mp4"></video>`;
      const v = $('video', stage);
      v.addEventListener('error', () => { stage.innerHTML = note(`<b>Coloca tu video aquí:</b><br>${s.src}<br><small>Formato .MP4 (H.264) en la carpeta <code>assets/video/</code>.</small>`); }, true);
    } else if (s.type === 'embed') {
      if (/VIDEO_ID/.test(s.src)) {
        stage.innerHTML = note(`<b>Pega tu enlace de YouTube o Vimeo:</b><br>En portafolio.html cambia <code>data-src</code> de este proyecto por <code>https://www.youtube.com/embed/TU_ID</code> o <code>https://player.vimeo.com/video/TU_ID</code>.`);
      } else {
        stage.innerHTML = `<iframe src="${s.src}" title="${s.alt || 'Video'}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
      }
    }
    const multi = slides.length > 1;
    prev.style.display = next.style.display = multi ? '' : 'none';
    dots.innerHTML = multi ? slides.map((_, i) => `<i class="${i === idx ? 'on' : ''}"></i>`).join('') : '';
  }

  function open(card) {
    lastFocus = document.activeElement;
    const type = card.dataset.type;
    title.textContent = card.dataset.title || '';
    desc.textContent = card.dataset.desc || '';
    idx = 0;
    if (type === 'carousel') {
      slides = card.dataset.slides.split(',').map((s) => ({ type: 'img', src: s.trim(), alt: card.dataset.title }));
    } else {
      slides = [{ type: type === 'image' ? 'img' : type, src: card.dataset.src, poster: card.dataset.poster, alt: card.dataset.title }];
    }
    render();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function close() {
    lb.classList.remove('open');
    stage.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  const go = (d) => { if (slides.length > 1) { idx = (idx + d + slides.length) % slides.length; render(); } };

  cards.forEach((c) => c.addEventListener('click', () => open(c)));
  $('#lbClose').addEventListener('click', close);
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
}

/* 6. Talleres: modal de inscripción */
function initWorkshops() {
  const modal = $('#enrollModal');
  if (!modal) return;
  const form = $('#enrollForm'), ok = $('#enrollOk'), tName = $('#enrollTaller'), hid = $('#enrollTallerInput');
  const open = (name) => {
    tName.textContent = name; hid.value = name;
    form.style.display = ''; ok.style.display = 'none';
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
    $('#enrollName').focus();
  };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };
  $$('[data-enroll]').forEach((b) => b.addEventListener('click', () => open(b.dataset.enroll)));
  $('#enrollClose').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#enrollName').value.trim();
    const mail = $('#enrollEmail').value.trim();
    const org = $('#enrollOrg').value.trim() || 'Independiente';
    const msg = encodeURIComponent(`Hola Marvin, quiero inscribirme al taller "${hid.value}". Soy ${name} (${org}) — ${mail}.`);
    form.style.display = 'none';
    ok.style.display = 'block';
    ok.innerHTML = `<strong>¡Registro recibido, ${name}!</strong><br>Te escribiremos a <em>${mail}</em> con fechas y detalles de <em>${hid.value}</em>.<br><br>
      <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://wa.me/50378452910?text=${msg}">Confirmar por WhatsApp <span class="arr">→</span></a>`;
  });
}

/* 7. Newsletter + lead magnet */
function initNewsletter() {
  $$('.news-form').forEach((form) => {
    const ok = form.parentElement.querySelector('.news-ok');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('input[type=email]', form).value.trim();
      if (!email) return;
      try { localStorage.setItem('me_newsletter', email); } catch (_) { /* almacenamiento no disponible */ }
      form.style.display = 'none';
      if (ok) {
        ok.classList.add('show');
        ok.innerHTML = `<strong>¡Bienvenido a la Bitácora ME.!</strong><br>Tu descarga está lista:
          <a href="assets/descargables/cuaderno-metodologico-muestra.pdf" download>Descargar cuadernillo de muestra ↓</a>`;
      }
    });
  });
}

/* 8. Ruleta Brújula QR (sorteo.html) */
function initPrizeWheel() {
  const canvas = $('#prizeCanvas');
  const spinForm = $('#sorteoForm');
  const spinBtn = $('#spinBtn');
  const resultCard = $('#prizeResultCard');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prizes = [
    { label: '20% OFF + Análisis Gratis', short: '20% + Análisis', color: '#09062E', textColor: '#FFFFFF', detail: '20% de descuento en consultoría estratégica + Diagnóstico Situacional de Marca y Funnel sin costo.' },
    { label: 'Análisis Situacional Gratis', short: 'Análisis Gratis', color: '#2639E8', textColor: '#FFFFFF', detail: 'Sesión 1 a 1 de 45 min con Análisis Situacional completo de tu comunicación y presencia digital.' },
    { label: '15% OFF + Auditoría IA', short: '15% + IA Ética', color: '#8E9BF5', textColor: '#09062E', detail: '15% de descuento en talleres o proyectos SCRUM + Auditoría inicial de adopción de IA Ética.' },
    { label: '25% OFF Identidad Visual', short: '25% Identidad', color: '#161152', textColor: '#C7B9FF', detail: '25% de descuento en arquitectura de identidad visual o rediseño de ecosistema digital + Análisis Gratis.' },
    { label: 'Análisis + Kit SCRUM', short: 'Análisis + SCRUM', color: '#C7B9FF', textColor: '#09062E', detail: 'Análisis Situacional gratuito + Plantilla ejecutiva de tablero ágil SCRUM para comunicación.' },
    { label: '10% OFF + Diagnóstico 360°', short: '10% + Diag. 360°', color: '#3B4DF0', textColor: '#FFFFFF', detail: '10% de beneficio directo en cualquier línea de servicio + Diagnóstico Situacional 360° gratuito.' }
  ];
  const numSlices = prizes.length;
  const arc = (2 * Math.PI) / numSlices;
  let currentRotation = 0;
  let isSpinning = false;

  function drawWheel() {
    const cx = canvas.width / 2, cy = canvas.height / 2, radius = cx - 6;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < numSlices; i++) {
      const angle = i * arc - Math.PI / 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, radius, angle, angle + arc); ctx.closePath();
      ctx.fillStyle = prizes[i].color; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle + arc / 2);
      ctx.textAlign = 'right'; ctx.fillStyle = prizes[i].textColor;
      ctx.font = '700 16px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(prizes[i].short, radius - 26, 6, radius - 26 - 58); ctx.restore(); // maxWidth: el texto no pasa bajo el badge central
    }
  }
  drawWheel();

  let saved = null;
  try { saved = localStorage.getItem('me_sorteo_2026'); } catch (_) { /* sin storage */ }
  if (saved && resultCard) {
    try { const p = JSON.parse(saved); renderPrizeResult(p.userName, p.userOrg, p.prize, p.code); }
    catch (e) { try { localStorage.removeItem('me_sorteo_2026'); } catch (_) {} }
  }

  if (spinForm) {
    spinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSpinning) return;
      const userName = $('#participantName').value.trim();
      const userOrg = $('#participantOrg').value.trim() || 'Proyecto / Organización';
      const userEmail = $('#participantEmail').value.trim();
      if (!userName || !userEmail) return;

      isSpinning = true;
      if (spinBtn) { spinBtn.disabled = true; spinBtn.firstChild.textContent = 'Girando Brújula... '; }

      const winningIndex = Math.floor(Math.random() * numSlices);
      const sliceDeg = 360 / numSlices;
      const stopAngle = 360 - (winningIndex * sliceDeg + sliceDeg / 2);
      currentRotation += 360 * 6 + stopAngle;
      canvas.style.transform = `rotate(${currentRotation}deg)`;

      setTimeout(() => {
        isSpinning = false;
        const won = prizes[winningIndex];
        const code = `ME26-${won.short.replace(/[^A-Z0-9]/gi, '').slice(0, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const record = { userName, userOrg, userEmail, prize: won, code, date: new Date().toLocaleDateString('es-SV') };
        try { localStorage.setItem('me_sorteo_2026', JSON.stringify(record)); } catch (_) {}
        renderPrizeResult(userName, userOrg, won, code);
        if (spinBtn) spinBtn.firstChild.textContent = '¡Beneficio Activado! ';
      }, 4600);
    });
  }

  function renderPrizeResult(name, org, prize, code) {
    if (!resultCard) return;
    $('#winnerTitle').textContent = `¡Felicidades, ${name}!`;
    $('#winnerPrizeName').textContent = prize.label;
    $('#winnerPrizeDetail').textContent = `${prize.detail} Aplicable para ${org}.`;
    $('#voucherCode').textContent = code;
    const wa = $('#claimWhatsappBtn');
    if (wa) {
      const msg = encodeURIComponent(`Hola Marvin, escaneé tu QR y gané en la Brújula de Beneficios: *${prize.label}* (Código: ${code}) para ${org}. Quisiera agendar mi Análisis Situacional gratuito.`);
      wa.href = `https://wa.me/50378452910?text=${msg}`;
    }
    resultCard.classList.add('active');
  }

  const copyBtn = $('#copyCodeBtn');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText($('#voucherCode').textContent).then(() => {
      copyBtn.textContent = '¡Copiado!'; setTimeout(() => (copyBtn.textContent = 'Copiar'), 2000);
    });
  });
}

/* 9. Contacto */
function initContactForm() {
  const form = $('#contactForm'), feedback = $('#contactFeedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#contactName').value.trim();
    const service = $('#contactService').value;
    const voucher = $('#contactVoucher').value.trim();
    feedback.style.display = 'block';
    feedback.innerHTML = `<strong>¡Solicitud recibida, ${name}!</strong><br>Hemos registrado tu interés en <em>${service}</em>${voucher ? ` con el código promocional <strong>${voucher}</strong>` : ''}. Marvin Escobar se pondrá en contacto contigo en menos de 24 horas hábiles.`;
    form.reset();
  });
}

/* 10. Parallax sutil de orbes / formas con el puntero */
function initParallax() {
  const hero = $('.hero-shell');
  if (!hero || reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
  const orbs = $$('.orb', hero);
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    orbs.forEach((o, i) => { o.style.translate = `${x * (i ? -50 : 50)}px ${y * (i ? -40 : 40)}px`; });
  });
}
