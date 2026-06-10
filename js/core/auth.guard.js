/* ═══════════════════════════════════════════════════
   Z-ROUTE — auth.guard.js
   Protección de páginas — redirige si no hay sesión
   ═══════════════════════════════════════════════════ */

const AuthGuard = {

    // ─── VERIFICAR SESIÓN ──────────────────────────
    check() {
        const token = sessionStorage.getItem('zroute_token');
        if (!token) {
            this._redirectToLogin();
            return false;
        }
        return true;
    },

    // ─── OBTENER USUARIO ──────────────────────────
    getUser() {
        const raw = sessionStorage.getItem('zroute_user');
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch {
            return null;
        }
    },

    // ─── GUARDAR SESIÓN ───────────────────────────
    setSession(token, usuario) {
        sessionStorage.setItem('zroute_token', token);
        sessionStorage.setItem('zroute_user',  JSON.stringify(usuario));
    },

    // ─── OBTENER TOKEN ────────────────────────────
    getToken() {
        return sessionStorage.getItem('zroute_token');
    },

    // ─── LIMPIAR SESIÓN ───────────────────────────
    clearSession() {
        sessionStorage.removeItem('zroute_token');
        sessionStorage.removeItem('zroute_user');
    },

    // ─── VERIFICAR SI ESTÁ LOGUEADO ───────────────
    isLogged() {
        return !!this.getToken();
    },

    // ─── REDIRIGIR AL LOGIN ───────────────────────
    // Funciona con file:// en Windows, Mac y Linux
    _redirectToLogin() {
        const file = window.location.pathname.split('/').pop();
        // Si NO estamos en index.html, estamos dentro de pages/ → subir un nivel
        if (file !== 'index.html') {
            window.location.href = '../index.html';
        }
    },

    // ─── REDIRIGIR AL DASHBOARD ───────────────────
    redirectToDashboard() {
        const file = window.location.pathname.split('/').pop();
        // Si estamos en index.html (raíz) → bajar a pages/
        if (file === 'index.html' || file === '') {
            window.location.href = 'pages/dashboard.html';
        } else {
            // Ya estamos dentro de pages/ → ir directo
            window.location.href = 'dashboard.html';
        }
    },
};
