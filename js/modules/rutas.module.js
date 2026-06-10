/* ═══════════════════════════════════════════════════
   Z-ROUTE — rutas.module.js
   UI y lógica del módulo de rutas
   ═══════════════════════════════════════════════════ */

const RutasModule = {

    _editId: null,

    async init() {
        AuthGuard.check();
        Sidebar.render('rutas');
        this._initEvents();
        await this.loadTable();
    },

    _initEvents() {
        document.getElementById('filter-ciudad')?.addEventListener('input', () => this.loadTable());
        document.getElementById('btn-nuevo')?.addEventListener('click',     () => this.openModal());
        Modal.initOutsideClick('modal-ruta');
    },

    async loadTable() {
        const tbody = document.getElementById('tabla-body');
        Loading.show(tbody);

        const filtros = {
            ciudad: document.getElementById('filter-ciudad')?.value.trim() || null,
        };

        const res  = await RutasService.getAll(filtros);

        if (!res?.ok) {
            Loading.error(tbody, res?.data?.message || 'Error al cargar rutas.');
            return;
        }

        const lista = res.data?.data || [];
        document.getElementById('tabla-count').textContent = `${lista.length} registro(s)`;

        if (lista.length === 0) {
            Loading.empty(tbody, 'Sin rutas', 'No hay rutas configuradas aún.', '🗺️');
            return;
        }

        tbody.innerHTML = lista.map(r => `
            <tr>
                <td class="td-bold">${r.ciudad_origen}</td>
                <td class="td-bold">${r.ciudad_destino}</td>
                <td>${Format.distance(r.distancia)}</td>
                <td>${Format.value(r.tiempo_estimado)}</td>
                <td class="text-muted fs-12">${Format.value(r.observaciones)}</td>
                <td>
                    <div class="td-actions">
                        <button class="btn btn-secondary btn-sm"
                            onclick="RutasModule.openModal(${r.id})">Editar</button>
                    </div>
                </td>
            </tr>`).join('');
    },

    async openModal(id = null) {
        this._editId = id;

        const title   = document.getElementById('modal-ruta-title');
        const btnSave = document.getElementById('btn-guardar');

        if (id) {
            title.textContent   = 'Editar Ruta';
            btnSave.textContent = 'Guardar Cambios';

            const res = await RutasService.getById(id);
            if (!res?.ok) { Toast.error('No se pudo cargar la ruta.'); return; }
            FormHelper.fill('form-ruta', res.data.data);
        } else {
            title.textContent   = 'Nueva Ruta';
            btnSave.textContent = 'Crear Ruta';
            FormHelper.reset('form-ruta');
        }

        Modal.open('modal-ruta');
    },

    async guardar() {
        const payload = FormHelper.getData('form-ruta');

        FormHelper.setLoading('btn-guardar', true);

        const res = this._editId
            ? await RutasService.update(this._editId, payload)
            : await RutasService.create(payload);

        FormHelper.setLoading('btn-guardar', false);

        if (res?.ok) {
            Toast.success(res.data.message || 'Operación exitosa.');
            Modal.close('modal-ruta');
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al guardar.');
        }
    },
};

document.addEventListener('DOMContentLoaded', () => RutasModule.init());
