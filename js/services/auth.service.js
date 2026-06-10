/* ═══════════════════════════════════════════════════
   Z-ROUTE — auth.service.js
   Comunicación con ms-auth
   ═══════════════════════════════════════════════════ */

const AuthService = {

    _base() { return App.config.apis.auth; },

    async login(identificador, contrasena) {
        return await ApiService.post(`${this._base()}/login`, {
            usuario:    identificador,
            contrasena: contrasena,
        });
    },

    async logout() {
        return await ApiService.post(`${this._base()}/logout`, {});
    },

    async validate() {
        return await ApiService.get(`${this._base()}/validate`);
    },
};
