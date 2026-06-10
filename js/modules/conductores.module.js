/* ═══════════════════════════════════════════════════
   Z-ROUTE — conductores.module.js
   UI y lógica del módulo de conductores
   ═══════════════════════════════════════════════════ */

const ConductoresModule = {

    _editId: null,

    // ─── INIT ─────────────────────────────────────
    async init() {
        AuthGuard.check();
        Sidebar.render('conductores');
        this._initEvents();
        await this.loadTable();
    },

    // ─── EVENTOS ──────────────────────────────────
    _initEvents() {
        document.getElementById('filter-documento')?.addEventListener('input',  () => this.loadTable());
        document.getElementById('filter-licencia')?.addEventListener('input',   () => this.loadTable());
        document.getElementById('filter-estado')?.addEventListener('change',    () => this.loadTable());
        document.getElementById('btn-nuevo')?.addEventListener('click',         () => this.openModal());
        Modal.initOutsideClick('modal-conductor');
        Modal.initOutsideClick('modal-estado');
    },

    // ─── CARGAR TABLA ─────────────────────────────
    async loadTable() {
        const tbody = document.getElementById('tabla-body');
        Loading.show(tbody);

        const filtros = {
            documento: document.getElementById('filter-documento')?.value.trim() || null,
            licencia:  document.getElementById('filter-licencia')?.value.trim()  || null,
            estado:    document.getElementById('filter-estado')?.value            || null,
        };

        const res = await ConductoresService.getAll(filtros);

        if (!res?.ok) {
            Loading.error(tbody, res?.data?.message || 'Error al cargar conductores.');
            return;
        }

        const lista = res.data?.data || [];
        document.getElementById('tabla-count').textContent = `${lista.length} registro(s)`;

        if (lista.length === 0) {
            Loading.empty(tbody, 'Sin conductores', 'No hay conductores que coincidan con los filtros.', '👤');
            return;
        }

        tbody.innerHTML = lista.map(c => `
            <tr>
                <td class="td-bold">${Format.fullName(c.nombres, c.apellidos)}</td>
                <td class="td-mono">${c.documento}</td>
                <td>${Format.value(c.telefono)}</td>
                <td class="td-mono">${c.numero_licencia}
                    <small class="text-muted">(${c.categoria_licencia})</small>
                </td>
                <td>${Format.date(c.fecha_vencimiento_licencia)}</td>
                <td>${Badge.render(c.estado)}</td>
                <td>
                    <div class="td-actions">
                        <button class="btn btn-secondary btn-sm"
                            onclick="ConductoresModule.openModal(${c.id})">
                            Editar
                        </button>
                        <button class="btn btn-info btn-sm"
                            onclick="ConductoresModule.modalEstado(${c.id}, '${c.estado}')">
                            Estado
                        </button>
                    </div>
                </td>
            </tr>`).join('');
    },

    // ─── MODAL CREAR / EDITAR ─────────────────────
    async openModal(id = null) {
        this._editId = id;

        const title   = document.getElementById('modal-conductor-title');
        const btnSave = document.getElementById('btn-guardar');
        const campoEstado = document.getElementById('campo-estado');

        if (id) {
            title.textContent   = 'Editar Conductor';
            btnSave.textContent = 'Guardar Cambios';
            campoEstado.classList.remove('hidden');

            const res = await ConductoresService.getById(id);
            if (!res?.ok) { Toast.error('No se pudo cargar el conductor.'); return; }
            FormHelper.fill('form-conductor', res.data.data);
        } else {
            title.textContent   = 'Nuevo Conductor';
            btnSave.textContent = 'Crear Conductor';
            campoEstado.classList.add('hidden');
            FormHelper.reset('form-conductor');
        }

        Modal.open('modal-conductor');
    },

    // ─── GUARDAR ──────────────────────────────────
    async guardar() {
        const payload = FormHelper.getData('form-conductor');

        FormHelper.setLoading('btn-guardar', true);

        const res = this._editId
            ? await ConductoresService.update(this._editId, payload)
            : await ConductoresService.create(payload);

        FormHelper.setLoading('btn-guardar', false);

        if (res?.ok) {
            Toast.success(res.data.message || 'Operación exitosa.');
            Modal.close('modal-conductor');
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al guardar.');
        }
    },

    // ─── MODAL ESTADO ─────────────────────────────
    modalEstado(id, estadoActual) {
        document.getElementById('estado-select').value = estadoActual;
        document.getElementById('btn-confirmar-estado').onclick = () => this.cambiarEstado(id);
        Modal.open('modal-estado');
    },

    async cambiarEstado(id) {
        const estado = document.getElementById('estado-select').value;
        const res    = await ConductoresService.cambiarEstado(id, estado);

        if (res?.ok) {
            Toast.success('Estado actualizado correctamente.');
            Modal.close('modal-estado');
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al cambiar estado.');
        }
    },
};

document.addEventListener('DOMContentLoaded', () => ConductoresModule.init());
