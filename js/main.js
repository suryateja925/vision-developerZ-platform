// ===== THEME PERSISTENCE (runs on every page) =====
(function () {
  const theme = localStorage.getItem('vdz-theme');
  const accent = localStorage.getItem('vdz-accent');
  if (theme === 'light') document.documentElement.classList.add('light');
  else if (theme === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches)
    document.documentElement.classList.add('light');
  if (accent) document.documentElement.style.setProperty('--purple', accent);
})();

// shared navigation helper

function setActiveNav(pageId) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageId) item.classList.add('active');
  });
}

// Mobile sidebar toggle
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggleBtn = document.querySelector('.mobile-menu-btn');
  const overlay = document.getElementById('sidebarOverlay');

  function openSidebar() {
    sidebar?.classList.add('open');
    overlay?.classList.add('active');
  }
  function closeSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('active');
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebar?.classList.contains('open') ? closeSidebar() : openSidebar();
    });
  }
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }
  document.addEventListener('click', e => {
    if (sidebar && window.innerWidth <= 768 &&
      !sidebar.contains(e.target) &&
      !toggleBtn?.contains(e.target) &&
      !overlay?.contains(e.target)) {
      closeSidebar();
    }
  });
}

// Logout
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = '../pages/login.html';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initTopbarPanels();
});

// ===== NOTIFICATIONS & MESSAGES DROPDOWNS =====
function initTopbarPanels() {
  // ---- Data ----
  const notifications = [
    { id: 1, unread: true, icon: '🏆', iconBg: 'rgba(255,159,67,0.15)', iconColor: 'var(--orange)', title: 'You earned the "Streak Master" badge!', sub: '7-day learning streak completed', time: '2m ago' },
    { id: 2, unread: true, icon: '⚡', iconBg: 'rgba(108,99,255,0.15)', iconColor: 'var(--purple)', title: 'New skill unlocked: Advanced React Hooks', sub: 'Complete 2 more lessons to level up', time: '18m ago' },
    { id: 3, unread: true, icon: '💬', iconBg: 'rgba(0,212,255,0.15)', iconColor: 'var(--cyan)', title: 'Priya replied to your community post', sub: '"Great code! Have you tried using useMemo?"', time: '45m ago' },
    { id: 4, unread: false, icon: '📚', iconBg: 'rgba(0,229,160,0.15)', iconColor: 'var(--green)', title: 'New course: Flutter & Dart Masterclass', sub: 'Just added to the course catalog', time: '2h ago' },
    { id: 5, unread: false, icon: '📊', iconBg: 'rgba(255,107,157,0.15)', iconColor: 'var(--pink)', title: 'Weekly Progress Report is ready', sub: 'You learned 3.5 hours this week', time: 'Yesterday' },
    { id: 6, unread: false, icon: '🎯', iconBg: 'rgba(108,99,255,0.1)', iconColor: 'var(--purple)', title: 'Goal reminder: Complete Python course by Feb 25', sub: 'You\'re 45% through — keep going!', time: 'Yesterday' },
  ];

  const messages = [
    { id: 1, unread: true, name: 'Priya Sharma', init: 'PS', bg: '#6C63FF', online: true, preview: 'Hey! I saw your post about React hooks. I faced the same issue last week...', time: '3m ago' },
    { id: 2, unread: true, name: 'Rahul Dev', init: 'RD', bg: '#FF6B9D', online: true, preview: 'Did you finish the Node.js project? Would love to see the demo!', time: '22m ago' },
    { id: 3, unread: false, name: 'Sneha M.', init: 'SM', bg: '#00E5A0', online: false, preview: 'Thanks for the CSS Grid tips, that really helped!', time: '1h ago' },
    { id: 4, unread: false, name: 'Vikram Singh', init: 'VS', bg: '#FF9F43', online: false, preview: 'Check out my new UI kit — I shared it in the community!', time: '3h ago' },
    { id: 5, unread: false, name: 'Arun K.', init: 'AK', bg: '#00D4FF', online: true, preview: 'Are you joining the Node.js Masterclass tomorrow?', time: 'Yesterday' },
  ];

  let notifData = [...notifications];
  let msgData = [...messages];

  function unreadNotifCount() { return notifData.filter(n => n.unread).length; }
  function unreadMsgCount() { return msgData.filter(m => m.unread).length; }

  // ---- Build panels HTML ----
  function buildNotifPanel() {
    const count = unreadNotifCount();
    return `
        <div id="notifPanel" class="topbar-panel">
            <div class="panel-header">
                <div class="panel-header-title">🔔 Notifications ${count ? `<span style="font-size:0.72rem;color:var(--purple);font-weight:600">(${count} new)</span>` : ''}</div>
                <button class="panel-mark-read" onclick="markAllNotifsRead()">Mark all read</button>
            </div>
            <div class="panel-list">
                ${notifData.map(n => `
                <div class="panel-item ${n.unread ? 'unread' : ''}" data-notif-id="${n.id}" onclick="markNotifRead(${n.id},this)">
                    <div class="panel-icon" style="background:${n.iconBg};color:${n.iconColor}">${n.icon}</div>
                    <div class="panel-item-body">
                        <div class="panel-item-title">${n.title}</div>
                        <div class="panel-item-sub">${n.sub}</div>
                    </div>
                    <div class="panel-item-time">${n.time}</div>
                </div>`).join('')}
            </div>
            <div class="panel-footer"><a href="progress.html">View all activity →</a></div>
        </div>`;
  }

  function buildMsgPanel() {
    const count = unreadMsgCount();
    return `
        <div id="msgPanel" class="topbar-panel" style="right:60px">
            <div class="panel-header">
                <div class="panel-header-title">💬 Messages ${count ? `<span style="font-size:0.72rem;color:var(--cyan);font-weight:600">(${count} unread)</span>` : ''}</div>
                <button class="panel-mark-read" onclick="markAllMsgsRead()" style="color:var(--cyan)">Mark all read</button>
            </div>
            <div class="panel-list">
                ${msgData.map(m => `
                <div class="panel-item ${m.unread ? 'unread' : ''}" data-msg-id="${m.id}" onclick="openThread(${m.id},this)">
                    <div style="position:relative;flex-shrink:0">
                        <div class="panel-avatar" style="background:${m.bg}22;color:${m.bg}">${m.init}</div>
                        ${m.online ? '<div class="msg-online"></div>' : ''}
                    </div>
                    <div class="panel-item-body">
                        <div class="panel-item-title">${m.name}</div>
                        <div class="panel-item-sub">${m.preview}</div>
                    </div>
                    <div class="panel-item-time">${m.time}</div>
                </div>`).join('')}
            </div>
            <div class="panel-footer" style="padding:10px 14px">
                <div style="display:flex;gap:8px">
                    <input id="quickMsgInput" type="text" placeholder="Quick reply to ${msgData[0]?.name || 'someone'}..." 
                        style="flex:1;background:rgba(255,255,255,0.05);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:0.8rem;color:var(--text-primary);font-family:Outfit,sans-serif;outline:none;transition:border-color 0.2s"
                        onfocus="this.style.borderColor='rgba(0,212,255,0.4)'" 
                        onblur="this.style.borderColor=''"
                        onkeydown="if(event.key==='Enter')sendQuickMsg()">
                    <button onclick="sendQuickMsg()" style="background:linear-gradient(135deg,var(--cyan),#009dcc);border:none;border-radius:8px;padding:8px 14px;color:#fff;font-weight:700;cursor:pointer;font-family:Outfit,sans-serif;font-size:0.8rem">Send</button>
                </div>
            </div>
        </div>`;
  }

  function updateBadges() {
    const nb = document.getElementById('notifBadge');
    const mb = document.getElementById('msgBadge');
    const nc = unreadNotifCount();
    const mc = unreadMsgCount();
    if (nb) { nb.textContent = nc || ''; nb.style.display = nc ? 'flex' : 'none'; }
    if (mb) { mb.textContent = mc || ''; mb.style.display = mc ? 'flex' : 'none'; }
  }

  function injectPanels() {
    // Remove old if exist
    document.getElementById('notifPanel')?.remove();
    document.getElementById('msgPanel')?.remove();
    // Inject into topbar parent
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;
    topbar.style.position = 'relative';
    topbar.insertAdjacentHTML('beforeend', buildNotifPanel() + buildMsgPanel());
  }

  function wireButtons() {
    // Find buttons by title
    const notifBtn = document.querySelector('.icon-btn[title="Notifications"]');
    const msgBtn = document.querySelector('.icon-btn[title="Messages"]');

    if (notifBtn) {
      // Replace inner content to add count badge
      const existing = notifBtn.innerHTML;
      notifBtn.innerHTML = `🔔<span class="notif-count" id="notifBadge" style="display:none"></span>`;
      notifBtn.onclick = (e) => { e.stopPropagation(); togglePanel('notifPanel', 'msgPanel'); };
    }
    if (msgBtn) {
      msgBtn.innerHTML = `💬<span class="notif-count" id="msgBadge" style="display:none"></span>`;
      msgBtn.onclick = (e) => { e.stopPropagation(); togglePanel('msgPanel', 'notifPanel'); };
    }
    updateBadges();
  }

  function togglePanel(openId, closeId) {
    const openEl = document.getElementById(openId);
    const closeEl = document.getElementById(closeId);
    if (!openEl) return;
    closeEl?.classList.remove('open');
    openEl.classList.toggle('open');
  }

  // Close on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.topbar-panel') && !e.target.closest('.icon-btn')) {
      document.getElementById('notifPanel')?.classList.remove('open');
      document.getElementById('msgPanel')?.classList.remove('open');
    }
  });

  // ---- Actions (global so onclick can reach them) ----
  window.markNotifRead = function (id, el) {
    notifData = notifData.map(n => n.id === id ? { ...n, unread: false } : n);
    el.classList.remove('unread');
    updateBadges();
    injectPanels(); wireButtons();
    document.getElementById('notifPanel').classList.add('open');
  };
  window.markAllNotifsRead = function () {
    notifData = notifData.map(n => ({ ...n, unread: false }));
    injectPanels(); wireButtons();
    document.getElementById('notifPanel').classList.add('open');
  };
  window.openThread = function (id, el) {
    msgData = msgData.map(m => m.id === id ? { ...m, unread: false } : m);
    el.classList.remove('unread');
    updateBadges();
    const msg = msgData.find(m => m.id === id);
    const inp = document.getElementById('quickMsgInput');
    if (inp && msg) inp.placeholder = `Quick reply to ${msg.name}...`;
    injectPanels(); wireButtons();
    document.getElementById('msgPanel').classList.add('open');
  };
  window.markAllMsgsRead = function () {
    msgData = msgData.map(m => ({ ...m, unread: false }));
    injectPanels(); wireButtons();
    document.getElementById('msgPanel').classList.add('open');
  };
  window.sendQuickMsg = function () {
    const inp = document.getElementById('quickMsgInput');
    if (!inp || !inp.value.trim()) { inp?.focus(); return; }
    const name = (inp.placeholder.replace('Quick reply to ', '').replace('...', '').trim()) || 'Priya Sharma';
    showToastGlobal(`✉️ Message sent to ${name}!`);
    inp.value = '';
  };

  // ---- Toast helper ----
  window.showToastGlobal = function (msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:24px;right:24px;background:linear-gradient(135deg,#6C63FF,#00D4FF);color:#fff;padding:12px 22px;border-radius:12px;font-weight:600;z-index:9999;font-family:Outfit,sans-serif;font-size:0.875rem;animation:fadeInUp 0.3s ease;box-shadow:0 8px 24px rgba(108,99,255,0.3)';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };

  injectPanels();
  wireButtons();
}

