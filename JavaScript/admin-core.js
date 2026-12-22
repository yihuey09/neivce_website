// ---- Shared admin shell: session, avatar, sign-out, notifications, toast ----
(function () {
  const KEY = 'neivce_admin_user';
  const LOGIN_URL = 'admin_login.html';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => r.querySelectorAll(s);

  function getCurrentUser() {
    try {
      const u = JSON.parse(localStorage.getItem(KEY));
      if (u && u.name) return u;
    } catch (e) {}
    // test-only fallback: Dashboard.html?name=Adrian%20Tan&role=Developer
    const p = new URLSearchParams(location.search);
    if (p.get('name')) return { name: p.get('name'), role: p.get('role') };
    return null;
  }

  function initials(name) {
    return String(name || 'A').trim().split(/\s+/).slice(0, 2)
      .map((w) => w[0]).join('').toUpperCase();
  }

  // Session guard: admin pages require a logged-in user
  const currentUser = getCurrentUser();
  if (!currentUser) {
    location.href = LOGIN_URL;
  } else {
    $$('[data-user-name]').forEach((el) => (el.textContent = currentUser.name));
    $$('[data-user-role]').forEach((el) => (el.textContent = currentUser.role || 'Administrator'));
    document.title = `Dashboard | ${currentUser.name}`;
  }

  // Sign out
  const signOut = $('#signOut');
  if (signOut) {
    signOut.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(KEY);
      location.href = LOGIN_URL;
    });
  }

  // ---- Notifications bell ----
  const DEFAULT_NOTIFS = [
    { id: 1, text: 'New enquiry submitted via the public website.', time: '10 min ago', unread: true },
    { id: 2, text: 'Homepage announcement published successfully.', time: '2 hours ago', unread: true },
    { id: 3, text: 'Contact information synced to Vercel.', time: 'Yesterday', unread: false }
  ];

  let notifications = loadNotifs();

  function loadNotifs() {
    try {
      const saved = JSON.parse(localStorage.getItem('neivce_notifs'));
      if (Array.isArray(saved)) return saved;
    } catch (e) {}
    return DEFAULT_NOTIFS.slice();
  }

  function persistNotifs() {
    localStorage.setItem('neivce_notifs', JSON.stringify(notifications));
  }

  const bellBtn = $('#bellBtn');
  const notifPanel = $('#notifPanel');
  const notifList = $('#notifList');

  function renderNotifs() {
    if (!notifList) return;
    notifList.innerHTML = '';

    if (notifications.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'notif-empty';
      empty.textContent = 'No notifications.';
      notifList.appendChild(empty);
    } else {
      notifications.forEach((n) => {
        const li = document.createElement('li');
        li.className = n.unread ? 'unread' : 'read';
        li.innerHTML = `
          <span class="notif-dot"></span>
          <div class="notif-body">
            <p></p>
            <small></small>
          </div>`;
        li.querySelector('p').textContent = n.text;
        li.querySelector('small').textContent = n.time;
        li.addEventListener('click', () => {
          n.unread = false;
          persistNotifs();
          renderNotifs();
        });
        notifList.appendChild(li);
      });
    }

    const unread = notifications.some((n) => n.unread);
    if (bellBtn) bellBtn.classList.toggle('has-dot', unread);
  }

  if (bellBtn && notifPanel) {
    bellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.hidden = !notifPanel.hidden;
    });

    document.addEventListener('click', (e) => {
      if (!notifPanel.hidden && !e.target.closest('.notif-wrap')) {
        notifPanel.hidden = true;
      }
    });

    const notifClear = $('#notifClear');
    if (notifClear) {
      notifClear.addEventListener('click', () => {
        notifications = [];
        persistNotifs();
        renderNotifs();
      });
    }
  }
  renderNotifs();

  // ---- Toast helper ----
  let toastTimer;
  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    $('#toastText').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 4000);
  }

  const toastClose = $('#toastClose');
  if (toastClose) {
    toastClose.addEventListener('click', () => $('#toast').classList.remove('show'));
  }

  // ---- Local storage helpers ----
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Expose shared helpers to page scripts
  window.AdminCore = { getCurrentUser, showToast, readStore, writeStore, $, $$, initials };
})();