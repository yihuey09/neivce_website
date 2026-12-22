// ---- Services management editor ----
const { $, $$, readStore, writeStore, showToast } = AdminCore;

const SAVE_KEY = 'neivce_services';

const DEFAULTS = [
  {
    icon: '🛒',
    name: 'E-Commerce Solutions',
    desc: 'We operate multi-channel online retail platforms and assist local businesses in launching, managing, and scaling their e-commerce operations with secure payment gateways and inventory workflows.'
  },
  {
    icon: '💻',
    name: 'Computer Programming Services',
    desc: 'Our engineering team designs and develops custom websites, internal management portals, API integrations, and database systems tailored to solve real operational bottlenecks.'
  },
  {
    icon: '🎓',
    name: 'Computer Training',
    desc: 'We conduct structured, hands-on technical courses covering web development, programming fundamentals, cybersecurity awareness, and productivity software for students and corporate teams.'
  }
];

const list = $('#svcList');

function renumber() {
  $$('.hl', list).forEach((hl, i) => {
    $('.num', hl).textContent = String(i + 1).padStart(2, '0');
  });
}

function rowHTML(icon, name, desc) {
  const div = document.createElement('div');
  div.className = 'hl';
  div.innerHTML = `
    <div class="hl-row">
      <span class="num"></span>
      <span class="svc-icon"></span>
      <strong class="hl-name"></strong>
      <span class="hl-desc"></span>
      <button class="btn-blue sm" data-act="edit">✎ Edit</button>
      <button class="btn-red sm" data-act="delete">🗑 Delete</button>
    </div>
    <div class="confirm" hidden>
      <span>Are you sure you want to delete this service?</span>
      <button class="btn-red sm" data-act="yes">Yes, Delete</button>
      <button class="btn-gray sm" data-act="cancel">Cancel</button>
    </div>`;
  $('.svc-icon', div).textContent = icon || '📦';
  $('.hl-name', div).textContent = name;
  $('.hl-desc', div).textContent = desc;
  return div;
}

function startEdit(hl) {
  const row = $('.hl-row', hl);
  const icon = $('.svc-icon', row);
  const name = $('.hl-name', row);
  const desc = $('.hl-desc', row);

  const i = Object.assign(document.createElement('input'), {
    className: 'svc-icon-in', value: icon.textContent, maxlength: 2
  });
  const n = Object.assign(document.createElement('input'), {
    className: 'name-in', value: name.textContent
  });
  const d = Object.assign(document.createElement('input'), {
    className: 'desc-in', value: desc.textContent
  });

  icon.replaceWith(i);
  name.replaceWith(n);
  desc.replaceWith(d);

  const btn = $('[data-act="edit"]', row);
  btn.textContent = '✔ Save';
  btn.dataset.act = 'save';
  n.focus();
}

function finishEdit(hl) {
  const row = $('.hl-row', hl);
  const i = $('.svc-icon-in', row);
  const n = $('.name-in', row);
  const d = $('.desc-in', row);
  if (!i || !n || !d) return;

  const icon = document.createElement('span');
  icon.className = 'svc-icon';
  icon.textContent = i.value.trim() || '📦';

  const name = document.createElement('strong');
  name.className = 'hl-name';
  name.textContent = n.value.trim() || 'Untitled Service';

  const desc = document.createElement('span');
  desc.className = 'hl-desc';
  desc.textContent = d.value.trim();

  i.replaceWith(icon);
  n.replaceWith(name);
  d.replaceWith(desc);

  const btn = $('[data-act="save"]', row);
  if (btn) {
    btn.textContent = 'Edit';
    btn.dataset.act = 'edit';
  }
}

list.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const hl = btn.closest('.hl');
  const confirmBox = $('.confirm', hl);
  switch (btn.dataset.act) {
    case 'edit': startEdit(hl); break;
    case 'save': finishEdit(hl); break;
    case 'delete': confirmBox.hidden = false; break;
    case 'cancel': confirmBox.hidden = true; break;
    case 'yes': hl.remove(); renumber(); break;
  }
});

$('#addSvc').addEventListener('click', () => {
  const hl = rowHTML('📦', 'New Service', 'Short service description');
  list.appendChild(hl);
  renumber();
  startEdit(hl);
});

function collect() {
  return [...$$('.hl', list)].map((hl) => {
    const iconEl = $('.svc-icon', hl) || $('.svc-icon-in', hl);
    const nameEl = $('.hl-name', hl) || $('.name-in', hl);
    const descEl = $('.hl-desc', hl) || $('.desc-in', hl);
    return {
      icon: iconEl ? (iconEl.textContent || iconEl.value) : '📦',
      name: nameEl ? (nameEl.textContent || nameEl.value) : '',
      desc: descEl ? (descEl.textContent || descEl.value) : ''
    };
  });
}

function load() {
  const saved = readStore(SAVE_KEY, null);
  const data = Array.isArray(saved) && saved.length ? saved : DEFAULTS;
  list.innerHTML = '';
  data.forEach((s) => list.appendChild(rowHTML(s.icon, s.name, s.desc)));
  renumber();
}

$('#publish').addEventListener('click', () => {
  $$('[data-act="save"]', list).forEach((b) => finishEdit(b.closest('.hl')));
  writeStore(SAVE_KEY, collect());
  const msg = $('#saveMsg');
  msg.textContent = '✔ Changes saved & published';
  showToast('Services updated');
  setTimeout(() => (msg.textContent = ''), 3000);
});

load();
