/* ═══════════════════════════════════════════════════
   Z-ROUTE — vehiculos.module.js
   UI y lógica del módulo de vehículos
   ═══════════════════════════════════════════════════ */

const VehiculosModule = {

    _editId: null,

    async init() {
        AuthGuard.check();
        Sidebar.render('vehiculos');
        this._initEvents();
        await this.loadTable();
    },

    _initEvents() {
        document.getElementById('filter-placa')?.addEventListener('input',   () => this.loadTable());
        document.getElementById('filter-tipo')?.addEventListener('input',    () => this.loadTable());
        document.getElementById('filter-estado')?.addEventListener('change', () => this.loadTable());
        document.getElementById('btn-nuevo')?.addEventListener('click',      () => this.openModal());
        Modal.initOutsideClick('modal-vehiculo');
        Modal.initOutsideClick('modal-estado');
    },

    async loadTable() {
        const tbody = document.getElementById('tabla-body');
        Loading.show(tbody);

        const filtros = {
            placa:  document.getElementById('filter-placa')?.value.trim()  || null,
            tipo:   document.getElementById('filter-tipo')?.value.trim()   || null,
            estado: document.getElementById('filter-estado')?.value         || null,
        };

        const res  = await VehiculosService.getAll(filtros);

        if (!res?.ok) {
            Loading.error(tbody, res?.data?.message || 'Error al cargar vehículos.');
            return;
        }

        const lista = res.data?.data || [];
        document.getElementById('tabla-count').textContent = `${lista.length} registro(s)`;

        if (lista.length === 0) {
            Loading.empty(tbody, 'Sin vehículos', 'No hay vehículos que coincidan con los filtros.', '🚛');
            return;
        }

        tbody.innerHTML = lista.map(v => `
            <tr>
                <td class="td-mono" style="font-size:15px;font-weight:700;color:var(--text-bright)">${v.placa}</td>
                <td>${v.tipo_vehiculo}</td>
                <td class="td-bold">${v.marca} <span class="text-muted fw-500">${v.modelo}</span></td>
                <td>${Format.weight(v.capacidad_carga)}</td>
                <td>${Badge.render(v.estado)}</td>
                <td>
                    <div class="td-actions">
                        <button class="btn btn-secondary btn-sm"
                            onclick="VehiculosModule.openModal(${v.id})">Editar</button>
                        <button class="btn btn-info btn-sm"
                            onclick="VehiculosModule.modalEstado(${v.id}, '${v.estado}')">Estado</button>
                    </div>
                </td>
            </tr>`).join('');
    },

    async openModal(id = null) {
        this._editId = id;

        const title       = document.getElementById('modal-vehiculo-title');
        const btnSave     = document.getElementById('btn-guardar');
        const campoEstado = document.getElementById('campo-estado');

        if (id) {
            title.textContent   = 'Editar Vehículo';
            btnSave.textContent = 'Guardar Cambios';
            campoEstado.classList.remove('hidden');

            const res = await VehiculosService.getById(id);
            if (!res?.ok) { Toast.error('No se pudo cargar el vehículo.'); return; }
            FormHelper.fill('form-vehiculo', res.data.data);
        } else {
            title.textContent   = 'Nuevo Vehículo';
            btnSave.textContent = 'Crear Vehículo';
            campoEstado.classList.add('hidden');
            FormHelper.reset('form-vehiculo');
        }

        Modal.open('modal-vehiculo');
    },

    async guardar() {
        const payload = FormHelper.getData('form-vehiculo');

        FormHelper.setLoading('btn-guardar', true);

        const res = this._editId
            ? await VehiculosService.update(this._editId, payload)
            : await VehiculosService.create(payload);

        FormHelper.setLoading('btn-guardar', false);

        if (res?.ok) {
            Toast.success(res.data.message || 'Operación exitosa.');
            Modal.close('modal-vehiculo');
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al guardar.');
        }
    },

    modalEstado(id, estadoActual) {
        document.getElementById('estado-select').value = estadoActual;
        document.getElementById('btn-confirmar-estado').onclick = () => this.cambiarEstado(id);
        Modal.open('modal-estado');
    },

    async cambiarEstado(id) {
        const estado = document.getElementById('estado-select').value;
        const res    = await VehiculosService.cambiarEstado(id, estado);

        if (res?.ok) {
            Toast.success('Estado actualizado correctamente.');
            Modal.close('modal-estado');
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al cambiar estado.');
        }
    },
};

document.addEventListener('DOMContentLoaded', () => VehiculosModule.init());
