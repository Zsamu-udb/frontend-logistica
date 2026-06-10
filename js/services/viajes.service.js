/* ═══════════════════════════════════════════════════
   Z-ROUTE — viajes.service.js
   Comunicación con ms-viajes
   ═══════════════════════════════════════════════════ */

const ViajesService = {

    _base() { return App.config.apis.viajes; },

    // Seguimientos
    async getSeguimientos(filtros = {}) {
        const qs = ApiService.buildQuery(filtros);
        return await ApiService.get(`${this._base()}/seguimientos${qs}`);
    },

    async getHistorial(programacionId) {
        return await ApiService.get(`${this._base()}/seguimientos/historial/${programacionId}`);
    },

    async registrarNovedad(data) {
        return await ApiService.post(`${this._base()}/seguimientos`, data);
    },

    // Acciones sobre viajes
    async iniciar(programacionId) {
        return await ApiService.post(`${this._base()}/viajes/${programacionId}/iniciar`, {});
    },

    async finalizar(programacionId, novedad = '') {
        return await ApiService.post(`${this._base()}/viajes/${programacionId}/finalizar`, { novedad });
    },

    async cancelar(programacionId, novedad = '') {
        return await ApiService.post(`${this._base()}/viajes/${programacionId}/cancelar`, { novedad });
    },

    async retrasar(programacionId, novedad) {
        return await ApiService.post(`${this._base()}/viajes/${programacionId}/retrasar`, { novedad });
    },
};
