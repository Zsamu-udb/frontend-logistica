/* ═══════════════════════════════════════════════════
   Z-ROUTE — programaciones.module.js
   ═══════════════════════════════════════════════════ */

const ProgramacionesModule = {

    _editId: null,
    _conductores: [],
    _vehiculos: [],

    async init() {
        AuthGuard.check();
        Sidebar.render('programaciones');
        // Precargar conductores y vehículos para resolver nombres en tabla
        await this._precargarCatalogos();
        this._initEvents();
        await this.loadTable();
    },

    async _precargarCatalogos() {
        const [rC, rV] = await Promise.all([
            ConductoresService.getAll(),
            VehiculosService.getAll(),
        ]);
        this._conductores = rC?.data?.data || [];
        this._vehiculos   = rV?.data?.data || [];
    },

    _nombreConductor(id) {
        const c = this._conductores.find(c => c.id == id);
        return c ? Format.fullName(c.nombres, c.apellidos) : `ID ${id}`;
    },

    _placaVehiculo(id) {
        const v = this._vehiculos.find(v => v.id == id);
        return v ? v.placa : `ID ${id}`;
    },

    _initEvents() {
        document.getElementById('filter-estado')?.addEventListener('change',      () => this.loadTable());
        document.getElementById('filter-fecha')?.addEventListener('change',       () => this.loadTable());
        document.getElementById('filter-conductor')?.addEventListener('change',   () => this.loadTable());
        document.getElementById('filter-vehiculo')?.addEventListener('change',    () => this.loadTable());
        document.getElementById('btn-limpiar')?.addEventListener('click',         () => this._limpiarFiltros());
        document.getElementById('btn-nuevo')?.addEventListener('click',           () => this.openModal());
        Modal.initOutsideClick('modal-programacion');

        // Rellenar selects de filtro con conductores y vehículos
        this._rellenarFiltros();
    },

    _rellenarFiltros() {
        const selC = document.getElementById('filter-conductor');
        const selV = document.getElementById('filter-vehiculo');
        if (selC) {
            selC.innerHTML = `<option value="">Todos los conductores</option>` +
                this._conductores.map(c =>
                    `<option value="${c.id}">${Format.fullName(c.nombres, c.apellidos)}</option>`
                ).join('');
        }
        if (selV) {
            selV.innerHTML = `<option value="">Todos los vehículos</option>` +
                this._vehiculos.map(v =>
                    `<option value="${v.id}">${v.placa} — ${v.tipo_vehiculo}</option>`
                ).join('');
        }
    },

    _limpiarFiltros() {
        ['filter-estado','filter-fecha','filter-conductor','filter-vehiculo']
            .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        this.loadTable();
    },

    async loadTable() {
        const tbody = document.getElementById('tabla-body');
        Loading.show(tbody);

        const filtros = {
            estado:       document.getElementById('filter-estado')?.value     || null,
            fecha:        document.getElementById('filter-fecha')?.value      || null,
            conductor_id: document.getElementById('filter-conductor')?.value  || null,
            vehiculo_id:  document.getElementById('filter-vehiculo')?.value   || null,
        };

        const res  = await ProgramacionesService.getAll(filtros);

        if (!res?.ok) {
            Loading.error(tbody, res?.data?.message || 'Error al cargar programaciones.');
            return;
        }

        const lista = res.data?.data || [];
        document.getElementById('tabla-count').textContent = `${lista.length} registro(s)`;

        if (lista.length === 0) {
            Loading.empty(tbody, 'Sin programaciones', 'No hay viajes programados.');
            return;
        }

        tbody.innerHTML = lista.map(p => `
            <tr>
                <td class="td-mono">#${String(p.id).padStart(4,'0')}</td>
                <td class="td-bold">${this._nombreConductor(p.conductor_id)}</td>
                <td class="td-mono">${this._placaVehiculo(p.vehiculo_id)}</td>
                <td>
                    ${p.ruta
                        ? `${p.ruta.ciudad_origen} → ${p.ruta.ciudad_destino}`
                        : `<span class="text-muted">ID ${p.ruta_id}</span>`}
                </td>
                <td>${Format.datetime(p.fecha_salida, p.hora_salida)}</td>
                <td>${Format.date(p.fecha_estimada_llegada)}</td>
                <td>${Badge.render(p.estado)}</td>
                <td>
                    <button class="btn btn-secondary btn-sm"
                        onclick="ProgramacionesModule.openModal(${p.id})">
                        Editar
                    </button>
                </td>
            </tr>`).join('');
    },

    async openModal(id = null) {
        this._editId = id;

        const title       = document.getElementById('modal-prog-title');
        const btnSave     = document.getElementById('btn-guardar');
        const campoEstado = document.getElementById('campo-estado');

        await this._cargarSelectores();

        if (id) {
            title.textContent   = 'Reprogramar Viaje';
            btnSave.textContent = 'Guardar Cambios';
            campoEstado.classList.remove('hidden');

            const res = await ProgramacionesService.getById(id);
            if (!res?.ok) { Toast.error('No se pudo cargar la programación.'); return; }

            const p = res.data.data;
            FormHelper.fill('form-programacion', p);
            document.querySelector('[data-field="conductor_id"]').value = p.conductor_id;
            document.querySelector('[data-field="vehiculo_id"]').value  = p.vehiculo_id;
            document.querySelector('[data-field="ruta_id"]').value      = p.ruta_id;
        } else {
            title.textContent   = 'Programar Viaje';
            btnSave.textContent = 'Programar';
            campoEstado.classList.add('hidden');
            FormHelper.reset('form-programacion');
        }

        Modal.open('modal-programacion');
    },

    async _cargarSelectores() {
        const [rCond, rVeh, rRutas] = await Promise.all([
            ConductoresService.getAll(),
            VehiculosService.getAll({ estado: 'disponible' }),
            RutasService.getAll(),
        ]);

        const conductores = rCond?.data?.data || [];
        const vehiculos   = rVeh?.data?.data  || [];
        const rutas       = rRutas?.data?.data || [];

        document.querySelector('[data-field="conductor_id"]').innerHTML =
            `<option value="">Seleccionar conductor...</option>` +
            conductores.map(c =>
                `<option value="${c.id}" ${c.estado !== 'disponible' ? 'style="color:var(--text-muted)"' : ''}>
                    ${Format.fullName(c.nombres, c.apellidos)} — ${c.numero_licencia} (${Format.estado(c.estado)})
                </option>`
            ).join('');

        document.querySelector('[data-field="vehiculo_id"]').innerHTML =
            `<option value="">Seleccionar vehículo...</option>` +
            vehiculos.map(v =>
                `<option value="${v.id}">
                    ${v.placa} — ${v.tipo_vehiculo} (${Format.weight(v.capacidad_carga)})
                </option>`
            ).join('');

        document.querySelector('[data-field="ruta_id"]').innerHTML =
            `<option value="">Seleccionar ruta...</option>` +
            rutas.map(r =>
                `<option value="${r.id}">
                    ${r.ciudad_origen} → ${r.ciudad_destino} (${Format.distance(r.distancia)})
                </option>`
            ).join('');
    },

    async guardar() {
        const payload = FormHelper.getData('form-programacion');

        FormHelper.setLoading('btn-guardar', true);

        const res = this._editId
            ? await ProgramacionesService.update(this._editId, payload)
            : await ProgramacionesService.create(payload);

        FormHelper.setLoading('btn-guardar', false);

        if (res?.ok) {
            Toast.success(res.data.message || 'Operación exitosa.');
            Modal.close('modal-programacion');
            await this._precargarCatalogos();
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al guardar.');
        }
    },
};

document.addEventListener('DOMContentLoaded', () => ProgramacionesModule.init());