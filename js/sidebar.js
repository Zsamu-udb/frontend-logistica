// ============================================================
// sidebar.js – genera el sidebar dinámicamente
// ============================================================

function renderSidebar(activePage) {
  const nav = [
    { section: 'General' },
    { page: 'dashboard',     icon: '◈', label: 'Dashboard' },
    { section: 'Gestión' },
    { page: 'conductores',   icon: '👤', label: 'Conductores' },
    { page: 'vehiculos',     icon: '🚛', label: 'Vehículos' },
    { page: 'rutas',         icon: '🗺', label: 'Rutas' },
    { section: 'Operaciones' },
    { page: 'programaciones',icon: '📅', label: 'Programaciones' },
    { page: 'viajes',        icon: '📡', label: 'Seguimiento' },
  ];

  // Calcular ruta relativa al root
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  const root  = depth > 1 ? '../'.repeat(depth - 1) : '';

  const PAGE_PATHS = {
    dashboard:      `${root}pages/dashboard.html`,
    conductores:    `${root}pages/conductores.html`,
    vehiculos:      `${root}pages/vehiculos.html`,
    rutas:          `${root}pages/rutas.html`,
    programaciones: `${root}pages/programaciones.html`,
    viajes:         `${root}pages/viajes.html`,
  };

  let navHtml = '';
  nav.forEach(item => {
    if (item.section) {
      navHtml += `<div class="nav-section">${item.section}</div>`;
    } else {
      const isActive = item.page === activePage ? 'active' : '';
      navHtml += `
        <div class="nav-item ${isActive}" data-page="${item.page}"
             onclick="window.location.href='${PAGE_PATHS[item.page]}'">
          <span class="icon">${item.icon}</span>
          <span>${item.label}</span>
        </div>`;
    }
  });

  return `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="brand">LOGITRANS</div>
        <div class="sub">Express</div>
      </div>
      <nav class="sidebar-nav">${navHtml}</nav>
      <div class="sidebar-user">
        <div class="user-avatar" id="sidebar-user-avatar">A</div>
        <div class="user-info">
          <div class="user-name" id="sidebar-user-name">—</div>
          <div class="user-role" id="sidebar-user-role">—</div>
        </div>
        <button class="btn-logout" title="Cerrar sesión" id="btn-logout">⏻</button>
      </div>
    </aside>`;
}

function initSidebar(activePage) {
  document.getElementById('sidebar-container').innerHTML = renderSidebar(activePage);
  initSidebarUser();

  document.getElementById('btn-logout').addEventListener('click', async () => {
    await Http.post(`${API.AUTH}/logout`, {});
    Auth.clearSession();
    const depth = window.location.pathname.split('/').filter(Boolean).length;
    const root  = depth > 1 ? '../'.repeat(depth - 1) : '';
    window.location.href = root + 'index.html';
  });
}
