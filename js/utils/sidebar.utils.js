const Icons = {
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    conductores: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
    vehiculos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="9" width="22" height="9" rx="2"/><path d="M5 9V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
    rutas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4"/></svg>`,
    programaciones: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
    viajes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="m4.93 4.93 2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
    brand: `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="9" width="15" height="9" rx="1"/><path d="M16 13h4l3 3v4h-7V13z"/><circle cx="5.5" cy="18.5" r="1.5"/><circle cx="19.5" cy="18.5" r="1.5"/></svg>`,
};

const Sidebar = {

    pageMeta: {
        dashboard: {
            title: 'Centro de control',
            eyebrow: 'Resumen operativo',
            copy: 'Monitorea flota, conductores, rutas y viajes activos en una sola vista.',
            chips: ['Operación diaria', 'Indicadores', 'Seguimiento']
        },
        conductores: {
            title: 'Gestión de conductores',
            eyebrow: 'Talento operativo',
            copy: 'Administra licencias, estados y disponibilidad del equipo conductor.',
            chips: ['Disponibilidad', 'Licencias', 'Estados']
        },
        vehiculos: {
            title: 'Control de flota',
            eyebrow: 'Activos de transporte',
            copy: 'Consulta capacidad, estado operativo y datos clave de cada vehículo.',
            chips: ['Flota', 'Capacidad', 'Mantenimiento']
        },
        rutas: {
            title: 'Mapa de rutas',
            eyebrow: 'Planeación logística',
            copy: 'Define origen, destino, distancia y tiempos estimados para la operación.',
            chips: ['Origen / destino', 'Distancias', 'Tiempos']
        },
        programaciones: {
            title: 'Programación de viajes',
            eyebrow: 'Asignación operativa',
            copy: 'Cruza conductor, vehículo y ruta para planificar salidas sin fricción.',
            chips: ['Asignaciones', 'Fechas', 'Estados']
        },
        viajes: {
            title: 'Seguimiento de viajes',
            eyebrow: 'Control en ruta',
            copy: 'Registra novedades, retrasos y cierres de operación desde un historial claro.',
            chips: ['Historial', 'Novedades', 'Cierre']
        },
    },

    navItems: [
        { type:'section', label:'General' },
        { type:'link', page:'dashboard',      icon:'dashboard',      label:'Dashboard' },
        { type:'section', label:'Gestión' },
        { type:'link', page:'conductores',    icon:'conductores',    label:'Conductores' },
        { type:'link', page:'vehiculos',      icon:'vehiculos',      label:'Vehículos' },
        { type:'link', page:'rutas',          icon:'rutas',          label:'Rutas' },
        { type:'section', label:'Operaciones' },
        { type:'link', page:'programaciones', icon:'programaciones', label:'Programaciones' },
        { type:'link', page:'viajes',         icon:'viajes',         label:'Seguimiento' },
    ],

    _getPagePath(page) {
        const paths = {
            dashboard:'dashboard.html', conductores:'conductores.html',
            vehiculos:'vehiculos.html', rutas:'rutas.html',
            programaciones:'programaciones.html', viajes:'viajes.html',
        };
        return paths[page] || '#';
    },

    render(activePage) {
        const container = document.getElementById('sidebar-container');
        if (!container) return;

        const navHTML = this.navItems.map(item => {
            if (item.type === 'section') {
                return `<div class="nav-section-label">${item.label}</div>`;
            }
            const isActive = item.page === activePage ? 'active' : '';
            return `
                <a href="${this._getPagePath(item.page)}"
                   class="nav-link ${isActive}"
                   data-page="${item.page}">
                    <span class="nav-icon">${Icons[item.icon] || ''}</span>
                    <span class="nav-label">${item.label}</span>
                </a>`;
        }).join('');

        const user         = AuthGuard.getUser();
        const avatarLetter = user ? Format.avatar(user.nombre) : 'U';
        const userName     = user ? user.nombre : 'Usuario';
        const userRole     = user ? user.rol    : '';

        container.innerHTML = `
            <aside class="sidebar">
                <div class="sidebar-brand">
                    <div class="brand-logo">${Icons.brand}</div>
                    <div class="brand-info">
                        <h2>Z-ROUTE</h2>
                        <span>LogiTrans Express</span>
                    </div>
                </div>
                <nav class="sidebar-nav">${navHTML}</nav>
                <div class="sidebar-footer">
                    <div class="sidebar-user">
                        <div class="user-avatar">${avatarLetter}</div>
                        <div class="user-info">
                            <div class="user-name">${userName}</div>
                            <div class="user-role">${userRole}</div>
                        </div>
                    </div>
                    <button class="theme-row" id="btn-theme" type="button" title="Cambiar tema">
                        <span data-theme-icon></span>
                        <span data-theme-label>Modo claro</span>
                    </button>
                    <button class="btn-logout" id="btn-logout">
                        ${Icons.logout}
                        Cerrar Sesión
                    </button>
                </div>
            </aside>`;

        document.getElementById('btn-theme')?.addEventListener('click', () => App.theme.toggle());
        App.theme.apply();
        document.getElementById('btn-logout')?.addEventListener('click', () => this._logout());
        this._decoratePage(activePage);
    },

    _decoratePage(activePage) {
        document.body.classList.add(`page-${activePage}`);
        const content = document.querySelector('.page-content');
        if (!content || content.querySelector('.module-hero')) return;

        const meta = this.pageMeta?.[activePage];
        if (!meta || activePage === 'dashboard') return;

        const hero = document.createElement('section');
        hero.className = 'module-hero';
        hero.innerHTML = `
            <div class="module-hero-main">
                <span class="module-eyebrow">${meta.eyebrow}</span>
                <h1>${meta.title}</h1>
                <p>${meta.copy}</p>
                <div class="module-route-line" aria-hidden="true">
                    <span></span><i></i><span></span><i></i><span></span>
                </div>
            </div>
            <div class="module-hero-panel">
                ${meta.chips.map(chip => `<span>${chip}</span>`).join('')}
            </div>`;
        content.prepend(hero);
    },
    async _logout() {
        try { await ApiService.post(`${App.config.apis.auth}/logout`, {}); } catch(e) {}
        finally {
            AuthGuard.clearSession();
            window.location.href = '../index.html';
        }
    },
};


