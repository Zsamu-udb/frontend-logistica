/* ═══════════════════════════════════════════════════
   Z-ROUTE — vehiculos.service.js
   Comunicación con ms-vehiculos
   ═══════════════════════════════════════════════════ */

const VehiculosService = {

    _base() { return App.config.apis.vehiculos; },

    async getAll(filtros = {}) {
        const qs = ApiService.buildQuery(filtros);
        return await ApiService.get(`${this._base()}/vehiculos${qs}`);
    },

    async getById(id) {
        return await ApiService.get(`${this._base()}/vehiculos/${id}`);
    },

    async create(data) {
        return await ApiService.post(`${this._base()}/vehiculos`, data);
    },

    async update(id, data) {
        return await ApiService.put(`${this._base()}/vehiculos/${id}`, data);
    },

    async cambiarEstado(id, estado) {
        return await ApiService.patch(`${this._base()}/vehiculos/${id}/estado`, { estado });
    },
};
