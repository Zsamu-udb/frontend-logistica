/* ═══════════════════════════════════════════════════
   Z-ROUTE — ui.utils.js
   Toast, Modal, Loading, Badges, Estados visuales
   ═══════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────── 
   TOAST
──────────────────────────────────────────────────── */
const Toast = {

    _icons: {
        success: '✓',
        error:   '✕',
        warning: '⚠',
        info:    'ℹ',
    },

    show(message, type = 'info', duration = 3500) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${this._icons[type] || this._icons.info}</span>
            <div class="toast-content">
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="Toast._remove(this.parentElement)">✕</button>
        `;

        container.appendChild(toast);

        // Auto remove
        const timer = setTimeout(() => this._remove(toast), duration);
        toast._timer = timer;
    },

    _remove(toast) {
        if (!toast || toast._removing) return;
        toast._removing = true;
        clearTimeout(toast._timer);
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 250);
    },

    success(msg) { this.show(msg, 'success'); },
    error(msg)   { this.show(msg, 'error', 5000); },
    warning(msg) { this.show(msg, 'warning'); },
    info(msg)    { this.show(msg, 'info'); },
};

/* ─────────────────────────────────────────────────── 
   MODAL
──────────────────────────────────────────────────── */
const Modal = {

    open(id) {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },

    close(id) {
        const el = document.getElementById(id);
        if (el) {
            el.classList.remove('active');
            document.body.style.overflow = '';
        }
    },

    closeAll() {
        document.querySelectorAll('.modal-overlay.active').forEach(el => {
            el.classList.remove('active');
        });
        document.body.style.overflow = '';
    },

    // Cerrar al hacer click fuera del modal
    initOutsideClick(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('click', (e) => {
            if (e.target === el) this.close(id);
        });
    },

    // Modal de confirmación dinámico
    confirm(message, onConfirm, type = 'primary') {
        // Eliminar modal previo si existe
        const prev = document.getElementById('confirm-modal');
        if (prev) prev.remove();

        const btnClass = type === 'danger'
    ? 'btn-danger'
    : 'btn-primary';

const btnLabel = type === 'danger'
    ? 'Eliminar'
    : 'Aceptar';

        const el = document.createElement('div');
        el.id        = 'confirm-modal';
        el.className = 'modal-overlay active';
        el.innerHTML = `
            <div class="modal modal-sm">
                <div class="modal-header">
                    <span class="modal-title">Confirmar acción</span>
                    <button class="modal-close" onclick="Modal.close('confirm-modal')">✕</button>
                </div>
                <div class="modal-body">
                    <p style="color:var(--text-secondary);font-size:14px;line-height:1.6">${message}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="Modal.close('confirm-modal')">Cancelar</button>
                    <button class="btn ${btnClass}" id="confirm-ok-btn">${btnLabel}</button>
                </div>
            </div>`;

        document.body.appendChild(el);
        document.body.style.overflow = 'hidden';

        document.getElementById('confirm-ok-btn').addEventListener('click', () => {
            Modal.close('confirm-modal');
            if (typeof onConfirm === 'function') onConfirm();
        });
    },
};

/* ─────────────────────────────────────────────────── 
   LOADING
──────────────────────────────────────────────────── */
const Loading = {

    // Mostrar spinner en un contenedor
    show(container, message = 'Cargando...') {
        if (typeof container === 'string') {
            container = document.getElementById(container);
        }
        if (!container) return;
        container.innerHTML = `
            <div class="loading-state">
                <div class="spinner"></div>
                <span>${message}</span>
            </div>`;
    },

    // Mostrar estado vacío
    empty(container, title = 'Sin resultados', subtitle = 'No se encontraron registros.', icon = '📭') {
        if (typeof container === 'string') {
            container = document.getElementById(container);
        }
        if (!container) return;
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${icon}</div>
                <h3>${title}</h3>
                <p>${subtitle}</p>
            </div>`;
    },

    // Mostrar error de carga
    error(container, message = 'Error al cargar los datos.') {
        if (typeof container === 'string') {
            container = document.getElementById(container);
        }
        if (!container) return;
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">⚠️</div>
                <h3>Error de conexión</h3>
                <p>${message}</p>
            </div>`;
    },
};

/* ─────────────────────────────────────────────────── 
   BADGE
──────────────────────────────────────────────────── */
const Badge = {

    render(estado) {
        if (!estado) return '<span class="badge badge-inactivo">—</span>';
        const label = Format.estado(estado);
        return `<span class="badge badge-${estado}">${label}</span>`;
    },
};

/* ─────────────────────────────────────────────────── 
   FORM HELPERS
──────────────────────────────────────────────────── */
const FormHelper = {

    // Obtener valores de un formulario como objeto
    getData(formId) {
        const form = document.getElementById(formId);
        if (!form) return {};
        const data = {};
        form.querySelectorAll('[data-field]').forEach(el => {
            const key = el.dataset.field;
            const val = el.value.trim();
            if (val !== '') data[key] = val;
        });
        return data;
    },

    // Limpiar todos los campos
    reset(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        form.querySelectorAll('[data-field]').forEach(el => {
            el.value = '';
        });
    },

    // Rellenar campos con datos
    fill(formId, data) {
        const form = document.getElementById(formId);
        if (!form) return;
        form.querySelectorAll('[data-field]').forEach(el => {
            const key = el.dataset.field;
            if (data[key] !== undefined && data[key] !== null) {
                // Para fechas cortar el timestamp
                if (el.type === 'date' && data[key]) {
                    el.value = data[key].substring(0, 10);
                } else if (el.type === 'time' && data[key]) {
                    el.value = data[key].substring(0, 5);
                } else {
                    el.value = data[key];
                }
            }
        });
    },

    // Deshabilitar botón con texto de loading
    setLoading(btnId, loading = true, originalText = '') {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        btn.disabled = loading;
        if (loading) {
            btn.dataset.originalText = btn.textContent;
            btn.textContent = 'Guardando...';
            btn.classList.add('btn-loading');
        } else {
            btn.textContent = originalText || btn.dataset.originalText || 'Guardar';
            btn.classList.remove('btn-loading');
        }
    },
};
