/* ═══════════════════════════════════════════════════
   Z-ROUTE — app.js
   Inicialización global de la aplicación
   ═══════════════════════════════════════════════════ */

const App = {

    // ─── CONFIGURACIÓN ────────────────────────────
    config: {
        name:    'Z-ROUTE',
        version: '1.0.0',
        apis: {
            auth:        'http://localhost:8001',
            conductores: 'http://localhost:8002',
            vehiculos:   'http://localhost:8003',
            rutas:       'http://localhost:8004',
            viajes:      'http://localhost:8005',
        },
    },

    // ─── INIT ─────────────────────────────────────
    init() {
        console.log(`%c Z-ROUTE v${this.config.version} `, 'background:#3b82f6;color:#fff;font-weight:bold;border-radius:4px;padding:2px 8px;');
        this._initToastContainer();
        this._initGlobalErrorHandler();
    },

    // ─── TOAST CONTAINER ──────────────────────────
    _initToastContainer() {
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id        = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
    },

    // ─── GLOBAL ERROR HANDLER ─────────────────────
    _initGlobalErrorHandler() {
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
        });
    },
};

// Inicializar al cargar el DOM
document.addEventListener('DOMContentLoaded', () => App.init());
