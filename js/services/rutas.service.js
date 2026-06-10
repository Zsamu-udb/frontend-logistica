/* ═══════════════════════════════════════════════════
   Z-ROUTE — rutas.service.js
   Comunicación con ms-rutas (rutas)
   ═══════════════════════════════════════════════════ */

const RutasService = {

    _base() { return App.config.apis.rutas; },

    async getAll(filtros = {}) {
        const qs = ApiService.buildQuery(filtros);
        return await ApiService.get(`${this._base()}/rutas${qs}`);
    },

    async getById(id) {
        return await ApiService.get(`${this._base()}/rutas/${id}`);
    },

    async create(data) {
        return await ApiService.post(`${this._base()}/rutas`, data);
    },

    async update(id, data) {
        return await ApiService.put(`${this._base()}/rutas/${id}`, data);
    },
};
