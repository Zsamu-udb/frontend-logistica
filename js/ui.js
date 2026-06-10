// ============================================================
// ui.js  – helpers de interfaz
// ============================================================

// ── TOAST ──────────────────────────────────────────────────
const Toast = {
  _container: null,

  _getContainer() {
    if (!this._container) {
      this._container = document.createElement('div');
      this._container.className = 'toast-container';
      document.body.appendChild(this._container);
    }
    return this._container;
  },

  show(message, type = 'info', duration = 3500) {
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span>
                    <span class="toast-msg">${message}</span>`;
    this._getContainer().appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s';
      setTimeout(() => el.remove(), 300); }, duration);
  },

  success(msg) { this.show(msg, 'success'); },
  error(msg)   { this.show(msg, 'error'); },
  warning(msg) { this.show(msg, 'warning'); },
};

// ── MODAL ───────────────────────────────────────────────────
const Modal = {
  open(id)  { document.getElementById(id)?.classList.remove('hidden'); },
  close(id) { document.getElementById(id)?.classList.add('hidden'); },

  confirm(message) {
    return new Promise(resolve => {
      const id = 'confirm-modal-' + Date.now();
      const el = document.createElement('div');
      el.id = id;
      el.className = 'modal-overlay';
      el.innerHTML = `
        <div class="modal" style="max-width:400px">
          <div class="modal-header">
            <span class="modal-title">Confirmar acción</span>
          </div>
          <div class="modal-body">
            <p style="color:var(--text);font-size:14px;">${message}</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" id="${id}-cancel">Cancelar</button>
            <button class="btn btn-danger"    id="${id}-ok">Confirmar</button>
          </div>
        </div>`;
      document.body.appendChild(el);
      document.getElementById(`${id}-cancel`).onclick = () => { el.remove(); resolve(false); };
      document.getElementById(`${id}-ok`).onclick    = () => { el.remove(); resolve(true);  };
    });
  },
};

// ── LOADING ─────────────────────────────────────────────────
function showLoading(container) {
  container.innerHTML = `<div class="loading"><div class="spinner"></div> Cargando...</div>`;
}

function showEmpty(container, msg = 'Sin registros encontrados.') {
  container.innerHTML = `
    <div class="empty-state">
      <div class="icon">📭</div>
      <p>${msg}</p>
    </div>`;
}

// ── BADGES ──────────────────────────────────────────────────
const ESTADO_LABELS = {
  disponible:    'Disponible',
  en_ruta:       'En Ruta',
  inactivo:      'Inactivo',
  mantenimiento: 'Mantenimiento',
  programado:    'Programado',
  en_transito:   'En Tránsito',
  retrasado:     'Retrasado',
  finalizado:    'Finalizado',
  cancelado:     'Cancelado',
};

function badge(estado) {
  const label = ESTADO_LABELS[estado] || estado;
  return `<span class="badge badge-${estado}">${label}</span>`;
}

// ── SIDEBAR ACTIVE NAV ───────────────────────────────────────
function setActiveNav(page) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });
}

// ── FORMAT DATE ─────────────────────────────────────────────
function fmtDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('es-CO', { day:'2-digit', month:'short', year:'numeric' });
}

// ── INIT USER IN SIDEBAR ─────────────────────────────────────
function initSidebarUser() {
  const user = Auth.getUser();
  if (!user) return;
  const nameEl   = document.getElementById('sidebar-user-name');
  const roleEl   = document.getElementById('sidebar-user-role');
  const avatarEl = document.getElementById('sidebar-user-avatar');
  if (nameEl)   nameEl.textContent   = user.nombre;
  if (roleEl)   roleEl.textContent   = user.rol;
  if (avatarEl) avatarEl.textContent = user.nombre.charAt(0).toUpperCase();
}
