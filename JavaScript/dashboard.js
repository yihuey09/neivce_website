// ---- Dashboard welcome toast & last sync time ----
const user = AdminCore.getCurrentUser();
AdminCore.showToast(`Logged in as ${user.name} • System ready`);

const syncEl = document.getElementById('lastSync');
if (syncEl) {
  const now = new Date();
  syncEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
