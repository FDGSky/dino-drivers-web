/* DinoDrivers — Shared Interactive Behavior (Glass-Pill Header, Accessible Drawer, Native Legal Modals, Validation & 470ms SVG Check) */
(function () {
  window.DINO_EMAIL = 'dinodrivers2024@gmail.com';

  // Scroll header state
  const header = document.getElementById('topHeader');
  if (header) {
    const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Accessible mobile drawer (aria-expanded + Escape + focus return)
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeDrawer();
        menuToggle.focus();
      }
    });
  }

  // Zero-shift bold tabs
  document.querySelectorAll('.shot-pill').forEach(el => {
    if (!el.dataset.text) el.dataset.text = (el.textContent || '').trim();
  });

  // Shared 470ms animated SVG check + per-field inline validation helpers
  const DINO_CHECK_SVG = '<svg class="dino-check-svg" viewBox="0 0 24 24" aria-hidden="true"><circle class="dino-check-circle" cx="12" cy="12" r="10"/><path class="dino-check-tick" d="M7.5 12.5l3 3 6-6.5"/></svg>';
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  window.dinoSuccessHtml = function (msg) {
    return `<span class="dino-ok-row">${DINO_CHECK_SVG}<span>${escapeHtml(msg)}</span></span>`;
  };
  window.dinoSetFieldError = function (el, msg) {
    if (!el) return;
    const box = el.closest('.field') || el.closest('.check-row') || el.parentElement;
    if (!box) return;
    let errEl = box.querySelector('.field-err');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'field-err';
      errEl.id = (el.id || 'df') + '-err';
      errEl.setAttribute('role', 'alert');
      box.appendChild(errEl);
    }
    if (msg) {
      el.classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
      el.setAttribute('aria-describedby', errEl.id);
      errEl.textContent = msg;
    } else {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      errEl.textContent = '';
    }
  };

  // Shared native <dialog closedby="any"> + <form method="dialog"> legal modals
  const MODAL_HTML = `
  <dialog class="legal-modal" id="modalTerminos" closedby="any" aria-labelledby="tTerm">
    <div class="modal-head">
      <h3 id="tTerm">Términos de Uso y Cancelaciones</h3>
      <form method="dialog"><button type="submit" class="modal-close" aria-label="Cerrar">×</button></form>
    </div>
    <div class="modal-body">
      <p><strong>Dinodrivers C.A.</strong> facilita la conexión tecnológica entre pasajeros y conductores independientes a través de la aplicación móvil DinoDrivers.</p>
      <ul>
        <li>Las condiciones específicas de ruta, vehículo y tarifa se confirman directamente entre pasajero y conductor dentro de la aplicación antes de iniciar el traslado.</li>
        <li>Puedes cancelar un viaje desde la aplicación antes del encuentro con el conductor.</li>
        <li>El acceso a este sitio informativo web es público y libre.</li>
        <li>Para reclamos, objetos olvidados o incidencias de viaje, escribe a <strong>dinodrivers2024@gmail.com</strong>.</li>
      </ul>
    </div>
  </dialog>

  <dialog class="legal-modal" id="modalCookies" closedby="any" aria-labelledby="tCook">
    <div class="modal-head">
      <h3 id="tCook">Política de Cookies</h3>
      <form method="dialog"><button type="submit" class="modal-close" aria-label="Cerrar">×</button></form>
    </div>
    <div class="modal-body">
      <p><strong>¿Este sitio utiliza cookies de rastreo? No.</strong></p>
      <ul>
        <li><strong>Cookies propias funcionales:</strong> DinoDrivers utiliza cookies propias de preferencias (<code>dino_cookie_consent</code> y <code>dino_pref_mode</code>) para recordar tu modalidad preferida y tus ajustes de navegación.</li>
        <li><strong>Sin almacenamiento de rastreo:</strong> no guardamos perfiles ni identificadores comerciales en tu dispositivo.</li>
        <li><strong>Servicios externos:</strong> al abrir Google Play, App Store, Instagram o <a href="https://dinodrivers.com/" target="_blank" rel="noopener noreferrer" class="inline-link">dinodrivers.com</a>, aplican las políticas propias de esos servicios.</li>
      </ul>
    </div>
  </dialog>

  <dialog class="legal-modal" id="modalEliminacion" closedby="any" aria-labelledby="tElim">
    <div class="modal-head">
      <h3 id="tElim">Eliminación de Cuenta y Datos</h3>
      <form method="dialog"><button type="submit" class="modal-close" aria-label="Cerrar">×</button></form>
    </div>
    <div class="modal-body">
      <p>Para solicitar la eliminación de tu cuenta de usuario, conductor o cualquier dato personal asociado a <strong>Dinodrivers C.A.</strong>:</p>
      <ul>
        <li>Envía un correo a <strong>dinodrivers2024@gmail.com</strong> con el asunto <em>“Solicitud de eliminación de datos”</em>, indicando el correo o número telefónico registrado en la aplicación.</li>
        <li>Consulta también la política oficial vigente publicada en <a href="https://dinodrivers.com/" target="_blank" rel="noopener noreferrer" class="inline-link">https://dinodrivers.com/</a>.</li>
      </ul>
    </div>
  </dialog>`;

  if (!document.getElementById('modalTerminos')) {
    document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
  }

  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.dataset.modal);
      if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
    });
  });

  // Progressive backdrop light-dismiss fallback only where native closedBy is absent
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog.legal-modal[closedby="any"]').forEach(dlg => {
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    });
  }

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

(function () {
  const hasConsent = document.cookie.split(';').some(c => c.trim().startsWith('dino_cookie_consent='));
  if (hasConsent) return;
  const bar = document.createElement('aside');
  bar.className = 'dino-cookie-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Preferencias de cookies');
  bar.innerHTML = '<strong>Cookies de preferencias</strong><p>Usamos cookies propias para recordar tus preferencias en DinoDrivers.</p><div class="dino-cookie-actions"><button type="button" class="dino-ck-accept" data-ck="all">Aceptar cookies</button><button type="button" class="dino-ck-ess" data-ck="essential">Solo esenciales</button></div>';
  bar.querySelectorAll('[data-ck]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.cookie = `dino_cookie_consent=${btn.dataset.ck}; Max-Age=15552000; Path=/; SameSite=Lax`;
      bar.hidden = true;
    });
  });
  document.body.appendChild(bar);
})();
