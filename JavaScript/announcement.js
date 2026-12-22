// ---- Homepage announcement / hero / highlights editor ----
const { $, $$, readStore, writeStore, showToast } = AdminCore;

const SAVE_KEY = 'neivce_homepage';

const DEFAULTS = {
  bannerOn: true,
  badgeType: 'Notice',
  annText: 'Welcome to NEIVCE Trading PLT — Now enrolling for Q4 Corporate IT & Cybersecurity Training!',
  ctaLink: '#contact',
  heroTitle: 'NEIVCE Trading PLT',
  heroSub: 'Empowering businesses and individuals through reliable e-commerce platforms, custom software engineering, and industry-driven computer training.',
  highlights: [
    { name: 'E-Commerce', desc: 'End-to-end online retail solutions, digital storefronts, and scalable supply chain integration.' },
    { name: 'Programming', desc: 'Tailored web applications, enterprise automation tools, and full-stack software development.' },
    { name: 'IT Training', desc: 'Practical hands-on workshops in software development, networking, and digital workplace skills.' }
  ]
};

const FIELDS = ['bannerOn', 'badgeType', 'annText', 'ctaLink', 'heroTitle', 'heroSub'];
const list = $('#hlList');

// ---- highlight card CRUD ----
function renumber() {
  $$('.hl', list).forEach((hl, i) => {
    $('.num', hl).textContent = String(i + 1).padStart(2, '0');
  });
}

function rowHTML(name, desc) {
  const div = document.createElement('div');
  div.className = 'hl';
  div.innerHTML = `
    <div class="hl-row">
      <span class="num"></span>
      <strong class="hl-name"></strong>
      <span class="hl-desc"></span>
      <button class="btn-blue sm" data-act="edit">✎ Edit</button>
      <button class="btn-red sm" data-act="delete">🗑 Delete</button>
    </div>
    <div class="confirm" hidden>
      <span>Are you sure you want to delete this highlight?</span>
      <button class="btn-red sm" data-act="yes">Yes, Delete</button>
      <button class="btn-gray sm" data-act="cancel">Cancel</button>
    </div>`;
  $('.hl-name', div).textContent = name;
  $('.hl-desc', div).textContent = desc;
  return div;
}

function startEdit(hl) {
  const row = $('.hl-row', hl);
  const name = $('.hl-name', row);
  const desc = $('.hl-desc', row);
  const n = Object.assign(document.createElement('input'), { className: 'name-in', value: name.textContent });
  const d = Object.assign(document.createElement('input'), { className: 'desc-in', value: desc.textContent });
  name.replaceWith(n);
  desc.replaceWith(d);
  const btn = $('[data-act="edit"]', row);
  btn.textContent = '✔ Save';
  btn.dataset.act = 'save';
  n.focus();
}

function finishEdit(hl) {
  const row = $('.hl-row', hl);
  const n = $('.name-in', row);
  const d = $('.desc-in', row);
  if (!n || !d) return;
  const name = document.createElement('strong');
  name.className = 'hl-name';
  name.textContent = n.value.trim() || 'Untitled';
  const desc = document.createElement('span');
  desc.className = 'hl-desc';
  desc.textContent = d.value.trim();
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

$('#addHl').addEventListener('click', () => {
  const hl = rowHTML('New Service Highlight', 'Short description');
  list.appendChild(hl);
  renumber();
  startEdit(hl);
});

// ---- load / save ----
function collect() {
  const data = {};
  FIELDS.forEach((id) => {
    const el = $('#' + id);
    data[id] = el.type === 'checkbox' ? el.checked : el.value;
  });
  data.highlights = [...$$('.hl', list)].map((hl) => {
    const nameEl = $('.hl-name', hl) || $('.name-in', hl);
    const descEl = $('.hl-desc', hl) || $('.desc-in', hl);
    return {
      name: nameEl ? (nameEl.textContent || nameEl.value) : '',
      desc: descEl ? (descEl.textContent || descEl.value) : ''
    };
  });
  return data;
}

function load() {
  const saved = readStore(SAVE_KEY, {});
  const data = Object.assign({}, DEFAULTS, saved);

  FIELDS.forEach((id) => {
    const el = $('#' + id);
    if (id in data) el.type === 'checkbox' ? (el.checked = data[id]) : (el.value = data[id]);
  });

  list.innerHTML = '';
  (Array.isArray(data.highlights) && data.highlights.length ? data.highlights : DEFAULTS.highlights)
    .forEach((h) => list.appendChild(rowHTML(h.name, h.desc)));
  renumber();
}

$('#publish').addEventListener('click', () => {
  $$('[data-act="save"]', list).forEach((b) => finishEdit(b.closest('.hl')));
  writeStore(SAVE_KEY, collect());
  const msg = $('#saveMsg');
  msg.textContent = '✔ Changes saved & published';
  showToast('Homepage announcement updated');
  setTimeout(() => (msg.textContent = ''), 3000);
});

load();
