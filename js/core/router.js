/* ═══════════════════════════════════════════════════
   Z-ROUTE — router.js
   Manejo de navegación entre páginas
   ═══════════════════════════════════════════════════ */

const Router = {

    // ─── MAPA DE PÁGINAS ──────────────────────────
    pages: {
        dashboard:      '../pages/dashboard.html',
        conductores:    '../pages/conductores.html',
        vehiculos:      '../pages/vehiculos.html',
        rutas:          '../pages/rutas.html',
        programaciones: '../pages/programaciones.html',
        viajes:         '../pages/viajes.html',
    },

    // ─── NAVEGAR ──────────────────────────────────
    go(page) {
        if (this.pages[page]) {
            window.location.href = this.pages[page];
        } else {
            console.warn(`Página no encontrada: ${page}`);
        }
    },

    // ─── PÁGINA ACTUAL ────────────────────────────
    current() {
        const path = window.location.pathname;
        const file = path.split('/').pop().replace('.html', '');
        return file || 'dashboard';
    },

    // ─── VOLVER ATRÁS ─────────────────────────────
    back() {
        window.history.back();
    },
};
