/* ═══════════════════════════════════════════════════
   Z-ROUTE — programaciones.service.js
   Comunicación con ms-rutas (programaciones)
   ═══════════════════════════════════════════════════ */

const ProgramacionesService = {

    _base() { return App.config.apis.rutas; },

    async getAll(filtros = {}) {
        const qs = ApiService.buildQuery(filtros);
        return await ApiService.get(`${this._base()}/programaciones${qs}`);
    },

    async getById(id) {
        return await ApiService.get(`${this._base()}/programaciones/${id}`);
    },

    async create(data) {
        return await ApiService.post(`${this._base()}/programaciones`, data);
    },

    async update(id, data) {
        return await ApiService.put(`${this._base()}/programaciones/${id}`, data);
    },
};
