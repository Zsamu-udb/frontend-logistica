/* ═══════════════════════════════════════════════════
   Z-ROUTE — viajes.module.js
   UI y lógica del módulo de seguimiento de viajes
   ═══════════════════════════════════════════════════ */

const ViajesModule = {

    _progId:       null,
    _progEstado:   null,

    async init() {
        AuthGuard.check();
        Sidebar.render('viajes');
        this._initEvents();
        await this.loadTable();
    },

    _initEvents() {
        document.getElementById('filter-prog-id')?.addEventListener('input',  () => this.loadTable());
        document.getElementById('filter-estado')?.addEventListener('change',  () => this.loadTable());
        Modal.initOutsideClick('modal-viaje');
    },

    // ─── CARGAR TABLA ─────────────────────────────
    async loadTable() {
    const tbody = document.getElementById('tabla-body');
    Loading.show(tbody);

    const filtros = {
        estado: document.getElementById('filter-estado')?.value || null,
    };

    const res = await ProgramacionesService.getAll(filtros);

    if (!res?.ok) {
        Loading.error(tbody, 'Error al cargar viajes.');
        return;
    }

    let lista = res.data?.data || [];

    const progId = document.getElementById('filter-prog-id')?.value;

    if (progId) {
        lista = lista.filter(v => v.id == progId);
    }

    document.getElementById('tabla-count').textContent =
        `${lista.length} registro(s)`;

    if (!lista.length) {
        Loading.empty(
            tbody,
            'Sin viajes',
            'No hay programaciones registradas.',
            '🚚'
        );
        return;
    }

    tbody.innerHTML = lista.map(v => `
        <tr>
            <td class="td-mono">
                #${String(v.id).padStart(4,'0')}
            </td>

            <td>
                ${Format.date(v.fecha_salida)}
            </td>

            <td>
                ${Format.time(v.hora_salida)}
            </td>

            <td>
                ${Badge.render(v.estado)}
            </td>

            <td class="text-muted fs-12">
                ${v.observaciones || '-'}
            </td>

            <td>
                <button
                    class="btn btn-primary btn-sm"
                    onclick="ViajesModule.openDetalle(${v.id})">
                    Ver Viaje
                </button>
            </td>
        </tr>
    `).join('');
},

    // ─── ABRIR DETALLE DEL VIAJE ──────────────────
    async openDetalle(programacionId) {
        this._progId = programacionId;

        document.getElementById('modal-viaje-title').textContent =
            `Viaje #${String(programacionId).padStart(4, '0')}`;

        // Limpiar secciones
        document.getElementById('viaje-detalle').innerHTML   = '<div class="loading-state"><div class="spinner"></div></div>';
        document.getElementById('viaje-acciones').innerHTML  = '';
        document.getElementById('viaje-timeline').innerHTML  = '<div class="loading-state"><div class="spinner"></div></div>';
        document.getElementById('novedad-form').classList.add('hidden');

        Modal.open('modal-viaje');

        // Cargar datos en paralelo
        await Promise.all([
            this._cargarDetalle(programacionId),
            this._cargarTimeline(programacionId),
        ]);
    },

    // ─── DETALLE DE PROGRAMACIÓN ──────────────────
    async _cargarDetalle(programacionId) {
        const res = await ProgramacionesService.getById(programacionId);

        if (!res?.ok) {
            document.getElementById('viaje-detalle').innerHTML =
                `<p class="text-muted">No se pudo cargar la información del viaje.</p>`;
            return;
        }

        const p = res.data.data;
        this._progEstado = p.estado;

        document.getElementById('viaje-detalle').innerHTML = `
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Conductor</label>
                    <span>${p.conductor ? Format.fullName(p.conductor.nombres, p.conductor.apellidos) : `ID ${p.conductor_id}`}</span>
                </div>
                <div class="detail-item">
                    <label>Vehículo</label>
                    <span class="td-mono">${p.vehiculo ? p.vehiculo.placa : `ID ${p.vehiculo_id}`}</span>
                </div>
                <div class="detail-item">
                    <label>Ruta</label>
                    <span>${p.ruta ? `${p.ruta.ciudad_origen} → ${p.ruta.ciudad_destino}` : `ID ${p.ruta_id}`}</span>
                </div>
                <div class="detail-item">
                    <label>Estado Actual</label>
                    <span>${Badge.render(p.estado)}</span>
                </div>
                <div class="detail-item">
                    <label>Fecha de Salida</label>
                    <span>${Format.datetime(p.fecha_salida, p.hora_salida)}</span>
                </div>
                <div class="detail-item">
                    <label>Llegada Estimada</label>
                    <span>${Format.date(p.fecha_estimada_llegada)}</span>
                </div>
            </div>`;

        this._renderAcciones(p.estado);
    },

    // ─── ACCIONES SEGÚN ESTADO ────────────────────
    _renderAcciones(estado) {
        const container    = document.getElementById('viaje-acciones');
        const novedadForm  = document.getElementById('novedad-form');

        if (['finalizado', 'cancelado'].includes(estado)) {
            container.innerHTML = `
                <p class="text-muted fs-12" style="padding:12px 0">
                    Este viaje está ${Format.estado(estado).toLowerCase()}. No se pueden registrar más acciones.
                </p>`;
            novedadForm.classList.add('hidden');
            return;
        }

        novedadForm.classList.remove('hidden');
        let btns = '';

        if (estado === 'programado') {
            btns += `<button class="btn btn-success" onclick="ViajesModule.accion('iniciar')">▶ Iniciar Viaje</button>`;
            btns += `<button class="btn btn-danger"  onclick="ViajesModule.accion('cancelar')">✕ Cancelar</button>`;
        }

        if (estado === 'en_transito') {
            btns += `<button class="btn btn-primary" onclick="ViajesModule.accion('finalizar')">✓ Finalizar</button>`;
            btns += `<button class="btn btn-warning" onclick="ViajesModule.accion('retrasar')">⚠ Retraso</button>`;
        }

        if (estado === 'retrasado') {
            btns += `<button class="btn btn-primary" onclick="ViajesModule.accion('finalizar')">✓ Finalizar</button>`;
        }

        container.innerHTML = `<div class="btn-group">${btns}</div>`;
    },

    // ─── EJECUTAR ACCIÓN ──────────────────────────
    async accion(tipo) {
        const novedadEl = document.getElementById('input-novedad');
        const novedad   = novedadEl?.value.trim();

        if (['cancelar', 'retrasar'].includes(tipo) && !novedad) {
            Toast.warning('Debe ingresar una descripción para esta acción.');
            novedadEl?.focus();
            return;
        }

        const labels = {
            iniciar:   'iniciar este viaje',
            finalizar: 'finalizar este viaje',
            cancelar:  'cancelar este viaje',
            retrasar:  'registrar el retraso',
        };

        Modal.confirm(
            `¿Confirma ${labels[tipo]}?`,
            async () => {
                let res;
                switch (tipo) {
                    case 'iniciar':   res = await ViajesService.iniciar(this._progId);              break;
                    case 'finalizar': res = await ViajesService.finalizar(this._progId, novedad);   break;
                    case 'cancelar':  res = await ViajesService.cancelar(this._progId, novedad);    break;
                    case 'retrasar':  res = await ViajesService.retrasar(this._progId, novedad);    break;
                }

                if (res?.ok) {
                    Toast.success(res.data.message || 'Acción ejecutada correctamente.');
                    if (novedadEl) novedadEl.value = '';
                    await this._cargarDetalle(this._progId);
                    await this._cargarTimeline(this._progId);
                    await this.loadTable();
                } else {
                    Toast.error(res?.data?.message || 'Error al ejecutar la acción.');
                }
            }
        );
    },

    // ─── REGISTRAR NOVEDAD MANUAL ─────────────────
    async registrarNovedad() {
        const estadoEl  = document.getElementById('select-estado-novedad');
        const novedadEl = document.getElementById('input-novedad');
        const estado    = estadoEl?.value;
        const novedad   = novedadEl?.value.trim();

        if (!novedad) {
            Toast.warning('Ingrese una descripción de la novedad.');
            novedadEl?.focus();
            return;
        }

        const res = await ViajesService.registrarNovedad({
            programacion_viaje_id: this._progId,
            estado,
            novedad,
            fecha: Format.nowDate(),
            hora:  Format.nowTime(),
        });

        if (res?.ok) {
            Toast.success('Novedad registrada correctamente.');
            novedadEl.value = '';
            await this._cargarTimeline(this._progId);
            await this.loadTable();
        } else {
            Toast.error(res?.data?.message || 'Error al registrar novedad.');
        }
    },

    // ─── TIMELINE ─────────────────────────────────
    async _cargarTimeline(programacionId) {
        const container = document.getElementById('viaje-timeline');

        const res = await ViajesService.getHistorial(programacionId);

        if (!res?.ok) {
            container.innerHTML = `<p class="text-muted fs-12">No se pudo cargar el historial.</p>`;
            return;
        }

        const lista = res.data?.data || [];

        if (lista.length === 0) {
            container.innerHTML = `<p class="text-muted fs-12">Sin registros de seguimiento aún.</p>`;
            return;
        }

        // Ordenar del más reciente al más antiguo
        const sorted = [...lista].sort((a, b) =>
            new Date(`${b.fecha}T${b.hora}`) - new Date(`${a.fecha}T${a.hora}`)
        );

        container.innerHTML = `
            <div class="timeline">
                ${sorted.map(s => `
                    <div class="timeline-item">
                        <div class="timeline-dot ${Format.timelineDotClass(s.estado)}"></div>
                        <div class="timeline-time">
                            <span>${Format.date(s.fecha)} — ${Format.time(s.hora)}</span>
                        </div>
                        <div class="timeline-content">
                            <div class="timeline-status" style="color:${this._estadoColor(s.estado)}">
                                ${Format.estado(s.estado)}
                            </div>
                            <div class="timeline-note">${Format.value(s.novedad)}</div>
                        </div>
                    </div>`).join('')}
            </div>`;
    },

    _estadoColor(estado) {
        const map = {
            en_transito: 'var(--cyan)',
            retrasado:   'var(--warning)',
            cancelado:   'var(--danger)',
            finalizado:  'var(--text-muted)',
            programado:  'var(--electric)',
        };
        return map[estado] || 'var(--text-secondary)';
    },
};

document.addEventListener('DOMContentLoaded', () => ViajesModule.init());
