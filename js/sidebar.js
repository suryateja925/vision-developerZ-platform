function getSidebarHTML(activePage) {
  const nav = [
    { id: 'dashboard', icon: '⊞', label: 'Dashboard', href: 'dashboard.html', badge: '' },
    { id: 'courses', icon: '📚', label: 'Courses', href: 'courses.html', badge: '' },
    { id: 'skills', icon: '⚡', label: 'Skills', href: 'skills.html', badge: '' },
    { id: 'progress', icon: '📊', label: 'Progress', href: 'progress.html', badge: '' },
    { id: 'community', icon: '💬', label: 'Community', href: 'community.html', badge: 'NEW' },
  ];

  const items = nav.map(n => `
    <a href="${n.href}" class="nav-item${activePage === n.id ? ' active' : ''}" data-page="${n.id}">
      <span class="nav-icon">${n.icon}</span>
      <span>${n.label}</span>
      ${n.badge ? `<span class="nav-badge">${n.badge}</span>` : ''}
    </a>
  `).join('');

  return `
  <aside class="sidebar" id="appSidebar">
    <div class="sidebar-logo">
      <div class="logo-hex">
        <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="30,5 55,20 55,45 30,58 5,45 5,20" fill="none" stroke="url(#g1)" stroke-width="2"/>
          <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="url(#g1)" font-size="22" font-weight="800" font-family="Outfit,sans-serif">V</text>
          <defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6C63FF"/><stop offset="100%" stop-color="#00D4FF"/></linearGradient></defs>
        </svg>
      </div>
      <div class="logo-name">Vision <span>DeveloperZ</span></div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section-label">Main Menu</div>
      ${items}

      <div class="nav-section-label" style="margin-top:12px">Account</div>
      <a href="profile.html" class="nav-item${activePage === 'profile' ? ' active' : ''}" data-page="profile">
        <span class="nav-icon">👤</span>
        <span>Profile</span>
      </a>
      <a href="settings.html" class="nav-item${activePage === 'settings' ? ' active' : ''}" data-page="settings">
        <span class="nav-icon">⚙️</span>
        <span>Settings</span>
      </a>

      <!-- ===== NOTIFICATIONS NAV ITEM ===== -->
      <div class="nav-section-label" style="margin-top:12px">Inbox</div>
      <button class="nav-item sidebar-notif-btn" id="sidebarNotifBtn" onclick="toggleSidebarNotif()" style="width:100%;text-align:left;background:none;border:none;font-family:inherit;cursor:pointer">
        <span class="nav-icon">🔔</span>
        <span>Notifications</span>
        <span class="nav-badge" id="sidebarNotifCount" style="background:linear-gradient(135deg,#FF6B9D,#FF9F43)">3</span>
      </button>

      <!-- INLINE NOTIFICATIONS DRAWER -->
      <div id="sidebarNotifDrawer" style="display:none;margin:6px 0 4px 0;overflow:hidden">
        <!-- Drawer content injected by JS -->
      </div>
    </nav>

    <div class="sidebar-bottom">
      <a href="profile.html" class="sidebar-user">
        <div class="user-avatar-sm" style="position:relative">
          A
          <span style="position:absolute;bottom:0;right:0;width:9px;height:9px;background:#00E5A0;border-radius:50%;border:2px solid var(--bg-secondary);box-shadow:0 0 4px #00E5A0"></span>
        </div>
        <div class="user-info-sm">
          <div class="user-name-sm">Alex Kumar</div>
          <div class="user-role-sm">🟢 Online · Pro Dev</div>
        </div>
        <span style="margin-left:auto;color:#56617a;font-size:0.75rem">▸</span>
      </a>
    </div>
  </aside>`;
}

// ===== SIDEBAR NOTIFICATIONS LOGIC =====
window.toggleSidebarNotif = function () {
  const drawer = document.getElementById('sidebarNotifDrawer');
  const btn = document.getElementById('sidebarNotifBtn');
  if (!drawer) return;
  const isOpen = drawer.style.display !== 'none';
  if (isOpen) {
    drawer.style.display = 'none';
    btn.style.background = '';
  } else {
    renderSidebarNotifs();
    drawer.style.display = 'block';
    btn.style.background = 'rgba(108,99,255,0.1)';
    btn.style.borderRadius = '10px';
  }
};

const _sidebarNotifs = [
  { id: 1, read: false, icon: '🏆', color: '#FF9F43', title: 'Streak Master badge earned!', time: '2m ago' },
  { id: 2, read: false, icon: '⚡', color: '#6C63FF', title: 'New skill unlocked: React Hooks', time: '18m ago' },
  { id: 3, read: false, icon: '💬', color: '#00D4FF', title: 'Priya replied to your post', time: '45m ago' },
  { id: 4, read: true, icon: '📚', color: '#00E5A0', title: 'New course added: Flutter Masterclass', time: '2h ago' },
  { id: 5, read: true, icon: '📊', color: '#FF6B9D', title: 'Weekly Progress Report is ready', time: 'Yesterday' },
];

function renderSidebarNotifs() {
  const drawer = document.getElementById('sidebarNotifDrawer');
  if (!drawer) return;

  const unread = _sidebarNotifs.filter(n => !n.read).length;

  drawer.innerHTML = `
    <div style="background:var(--bg-primary);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin:0 4px">
      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--border)">
        <span style="font-size:0.78rem;font-weight:700;color:var(--text-primary)">
          Notifications ${unread ? `<span style="color:var(--purple)">(${unread} new)</span>` : '<span style="color:var(--text-muted);font-weight:400">· all read</span>'}
        </span>
        <button onclick="sidebarMarkAllRead()" style="font-size:0.68rem;color:var(--purple);background:none;border:none;cursor:pointer;font-family:inherit;font-weight:700;padding:0">Mark all read</button>
      </div>
      <!-- List -->
      <div id="sidebarNotifList" style="max-height:260px;overflow-y:auto">
        ${_sidebarNotifs.map(n => `
          <div class="sn-item" data-id="${n.id}" onclick="sidebarReadNotif(${n.id})" style="
            display:flex;align-items:flex-start;gap:10px;padding:10px 14px;
            border-bottom:1px solid var(--border);cursor:pointer;
            background:${n.read ? 'transparent' : 'rgba(108,99,255,0.04)'};
            transition:background 0.2s;position:relative
          ">
            ${!n.read ? `<span style="position:absolute;left:5px;top:50%;transform:translateY(-50%);width:5px;height:5px;background:var(--purple);border-radius:50%"></span>` : ''}
            <div style="width:32px;height:32px;border-radius:9px;background:${n.color}18;color:${n.color};display:flex;align-items:center;justify-content:center;font-size:0.95rem;flex-shrink:0">${n.icon}</div>
            <div style="flex:1;min-width:0">
              <div style="font-size:0.76rem;font-weight:${n.read ? '500' : '700'};color:${n.read ? 'var(--text-secondary)' : 'var(--text-primary)'};line-height:1.35;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n.title}</div>
              <div style="font-size:0.68rem;color:var(--text-muted)">${n.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <!-- Footer -->
      <div style="padding:8px 14px;text-align:center">
        <a href="progress.html" style="font-size:0.74rem;color:var(--purple);text-decoration:none;font-weight:700">View all activity →</a>
      </div>
    </div>`;

  // Hover effect
  drawer.querySelectorAll('.sn-item').forEach(el => {
    el.onmouseenter = () => { el.style.background = 'rgba(108,99,255,0.07)'; };
    el.onmouseleave = () => {
      const id = +el.dataset.id;
      const n = _sidebarNotifs.find(x => x.id === id);
      el.style.background = n?.read ? 'transparent' : 'rgba(108,99,255,0.04)';
    };
  });
}

window.sidebarReadNotif = function (id) {
  const n = _sidebarNotifs.find(x => x.id === id);
  if (!n || n.read) return;
  n.read = true;
  updateSidebarBadge();
  renderSidebarNotifs();
};

window.sidebarMarkAllRead = function () {
  _sidebarNotifs.forEach(n => n.read = true);
  updateSidebarBadge();
  renderSidebarNotifs();
};

function updateSidebarBadge() {
  const badge = document.getElementById('sidebarNotifCount');
  const unread = _sidebarNotifs.filter(n => !n.read).length;
  if (!badge) return;
  badge.textContent = unread || '';
  badge.style.display = unread ? 'inline-flex' : 'none';
}

// Also sync with topbar badge if present
const _origInitPanels = window.initTopbarPanels;
document.addEventListener('DOMContentLoaded', () => {
  updateSidebarBadge();
});
