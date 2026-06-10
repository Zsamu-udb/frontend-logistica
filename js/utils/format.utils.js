/* ═══════════════════════════════════════════════════
   Z-ROUTE — format.utils.js
   Funciones de formato: fechas, números, texto
   ═══════════════════════════════════════════════════ */

const Format = {

    // ─── FECHAS ───────────────────────────────────

    // "2026-06-15" → "15 jun 2026"
    date(dateStr) {
        if (!dateStr) return '—';
        const d = new Date(dateStr + 'T12:00:00');
        return d.toLocaleDateString('es-CO', {
            day:   '2-digit',
            month: 'short',
            year:  'numeric',
        });
    },

    // "2026-06-15" → "15/06/2026"
    dateShort(dateStr) {
        if (!dateStr) return '—';
        const d = new Date(dateStr + 'T12:00:00');
        return d.toLocaleDateString('es-CO');
    },

    // "06:00:00" → "06:00"
    time(timeStr) {
        if (!timeStr) return '—';
        return timeStr.substring(0, 5);
    },

    // Fecha y hora juntas
    datetime(dateStr, timeStr) {
        if (!dateStr) return '—';
        const date = this.date(dateStr);
        const time = timeStr ? ` ${this.time(timeStr)}` : '';
        return `${date}${time}`;
    },

    // Hora actual en formato HH:MM:SS
    nowTime() {
        return new Date().toTimeString().substring(0, 8);
    },

    // Fecha actual en formato YYYY-MM-DD
    nowDate() {
        return new Date().toISOString().substring(0, 10);
    },

    // Reloj en tiempo real (actualiza un elemento)
    liveClock(elementId) {
        const update = () => {
            const el = document.getElementById(elementId);
            if (el) {
                el.textContent = new Date().toLocaleTimeString('es-CO', {
                    hour:   '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                });
            }
        };
        update();
        return setInterval(update, 1000);
    },

    // ─── NÚMEROS ──────────────────────────────────

    // 5000 → "5.000"
    number(n) {
        if (n === null || n === undefined) return '—';
        return Number(n).toLocaleString('es-CO');
    },

    // 5000 → "5.000 kg"
    weight(n) {
        if (n === null || n === undefined) return '—';
        return `${this.number(n)} kg`;
    },

    // 420 → "420 km"
    distance(n) {
        if (n === null || n === undefined) return '—';
        return `${this.number(n)} km`;
    },

    // ─── TEXTO ────────────────────────────────────

    // "carlos ramirez" → "Carlos Ramirez"
    capitalize(str) {
        if (!str) return '—';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },

    // "carlos ramirez" → "Carlos Ramirez" (cada palabra)
    titleCase(str) {
        if (!str) return '—';
        return str.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    },

    // Inicial del nombre para avatar: "Carlos Ramirez" → "C"
    avatar(str) {
        if (!str) return '?';
        return str.charAt(0).toUpperCase();
    },

    // Nombre completo truncado
    fullName(nombres, apellidos) {
        if (!nombres) return '—';
        return apellidos ? `${nombres} ${apellidos}` : nombres;
    },

    // null/undefined → "—"
    value(v) {
        if (v === null || v === undefined || v === '') return '—';
        return v;
    },

    // ─── ESTADOS ──────────────────────────────────

    estadoLabels: {
        disponible:    'Disponible',
        en_ruta:       'En Ruta',
        inactivo:      'Inactivo',
        mantenimiento: 'Mantenimiento',
        programado:    'Programado',
        en_transito:   'En Tránsito',
        retrasado:     'Retrasado',
        finalizado:    'Finalizado',
        cancelado:     'Cancelado',
        activo:        'Activo',
        administrador: 'Administrador',
        logistica:     'Logística',
        operador:      'Operador',
    },

    estado(key) {
        return this.estadoLabels[key] || key;
    },

    // Dot de color para timeline
    timelineDotClass(estado) {
        const map = {
            en_transito: 'cyan',
            retrasado:   'warning',
            cancelado:   'danger',
            finalizado:  'muted',
            programado:  '',
        };
        return map[estado] || '';
    },
};
