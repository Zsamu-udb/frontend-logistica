/* ═══════════════════════════════════════════════════
   Z-ROUTE — conductores.service.js
   Comunicación con ms-conductores
   ═══════════════════════════════════════════════════ */

const ConductoresService = {

    _base() { return App.config.apis.conductores; },

    async getAll(filtros = {}) {
        const qs = ApiService.buildQuery(filtros);
        return await ApiService.get(`${this._base()}/conductores${qs}`);
    },

    async getById(id) {
        return await ApiService.get(`${this._base()}/conductores/${id}`);
    },

    async create(data) {
        return await ApiService.post(`${this._base()}/conductores`, data);
    },

    async update(id, data) {
        return await ApiService.put(`${this._base()}/conductores/${id}`, data);
    },

    async cambiarEstado(id, estado) {
        return await ApiService.patch(`${this._base()}/conductores/${id}/estado`, { estado });
    },
};
