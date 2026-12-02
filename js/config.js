/* ==========================================================================
   ME. — CONFIGURACIÓN CENTRAL (edita SOLO este archivo para cambiar redes y contacto)
   - Redes sociales: pon tu URL real. Si dejas una en '' (vacío), su icono se oculta.
   - Los iconos se dibujan solos en el pie de todas las páginas y en el asistente.
   ========================================================================== */
window.ME_CONFIG = {
  whatsapp: '50378452910',               // número con código de país, sin + ni espacios
  correo: 'marvin@marvinescobar.com',
  redes: {
    instagram: 'https://www.instagram.com/',   // ← cambia por tu perfil, ej. https://www.instagram.com/tuusuario
    linkedin:  'https://www.linkedin.com/',    // ← https://www.linkedin.com/in/tuusuario
    youtube:   'https://www.youtube.com/',     // ← https://www.youtube.com/@tucanal
    tiktok:    'https://www.tiktok.com/',      // ← https://www.tiktok.com/@tuusuario
    facebook:  'https://www.facebook.com/'     // ← https://www.facebook.com/tupagina
  }
};

(function () {
  const C = window.ME_CONFIG;
  const A = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const ICON = {
    instagram: `<svg ${A}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>`,
    linkedin: `<svg ${A}><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6M8 7.5v.01M12 16v-6M12 12.5c0-1.5 1-2.5 2.5-2.5S17 11 17 12.5V16"/></svg>`,
    youtube: `<svg ${A}><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>`,
    tiktok: `<svg ${A}><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.3 2.3 1.9 3.8 4.5 4"/></svg>`,
    facebook: `<svg ${A}><path d="M14 21v-7.5h2.6l.4-3H14V8.6c0-.9.3-1.6 1.6-1.6H17V4.3C16.7 4.2 15.8 4 14.8 4 12.6 4 11 5.3 11 7.8v2.7H8.5v3H11V21"/></svg>`,
    whatsapp: `<svg ${A}><path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/></svg>`,
    correo: `<svg ${A}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/></svg>`
  };
  const LABEL = { instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok', facebook: 'Facebook', whatsapp: 'WhatsApp', correo: 'Correo' };
  const links = Object.assign({}, C.redes, {
    whatsapp: 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent('Hola Marvin, vi tu sitio web y quisiera más información.'),
    correo: 'mailto:' + C.correo
  });
  C.links = links;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.social').forEach((box) => {
      box.innerHTML = Object.keys(ICON).filter((k) => links[k]).map((k) =>
        `<a href="${links[k]}" ${k === 'correo' ? '' : 'target="_blank" rel="noopener"'} aria-label="${LABEL[k]}" title="${LABEL[k]}">${ICON[k]}</a>`).join('');
    });
  });
})();
