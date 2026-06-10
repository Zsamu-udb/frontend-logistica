/* ═══════════════════════════════════════════════════
   Z-ROUTE — api.service.js
   Wrapper de fetch — maneja token, errores y JSON
   ═══════════════════════════════════════════════════ */

const ApiService = {

    // ─── REQUEST BASE ─────────────────────────────
    async request(url, options = {}) {
        const token = AuthGuard.getToken();

        const headers = {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...(options.headers || {}),
        };

        try {
            const res = await fetch(url, {
                ...options,
                headers,
            });

            const data = await res.json().catch(() => ({}));

            // Sesión expirada
            if (res.status === 401) {
                AuthGuard.clearSession();
                AuthGuard._redirectToLogin();
                return null;
            }

            return {
                ok:     res.ok,
                status: res.status,
                data,
            };

        } catch (err) {
            console.error(`[ApiService] Error en ${url}:`, err);
            return {
                ok:     false,
                status: 0,
                data:   { success: false, message: 'Error de conexión con el servidor.' },
            };
        }
    },

    // ─── MÉTODOS HTTP ─────────────────────────────
    get(url) {
        return this.request(url, { method: 'GET' });
    },

    post(url, body) {
        return this.request(url, {
            method: 'POST',
            body:   JSON.stringify(body),
        });
    },

    put(url, body) {
        return this.request(url, {
            method: 'PUT',
            body:   JSON.stringify(body),
        });
    },

    patch(url, body) {
        return this.request(url, {
            method: 'PATCH',
            body:   JSON.stringify(body),
        });
    },

    delete(url) {
        return this.request(url, { method: 'DELETE' });
    },

    // ─── HELPER: construir query string ──────────
    buildQuery(params = {}) {
        const qs = Object.entries(params)
            .filter(([, v]) => v !== null && v !== undefined && v !== '')
            .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
            .join('&');
        return qs ? `?${qs}` : '';
    },
};
