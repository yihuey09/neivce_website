// ---- Company introduction editor ----
const { $, readStore, writeStore, showToast } = AdminCore;

const SAVE_KEY = 'neivce_company';
const FIELDS = ['aboutIntro', 'mission', 'vision', 'values'];

const DEFAULTS = {
  aboutIntro:
    "Founded in Kajang, Selangor, NEIVCE Trading PLT is a dynamic technology and trading enterprise bridging the gap between modern digital commerce, custom software development, and practical IT education. We help SMEs and aspiring professionals thrive in Malaysia's growing digital economy.",
  mission:
    'To deliver accessible, high-impact digital solutions and technical training that accelerate business growth and workforce readiness.',
  vision:
    'To become a trusted regional catalyst for digital transformation, software innovation, and lifelong tech learning.',
  values:
    'Integrity, Practical Innovation, Client-Centric Execution, and Continuous Knowledge Sharing.'
};

function collect() {
  const data = {};
  FIELDS.forEach((id) => (data[id] = $('#' + id).value.trim()));
  return data;
}

function load() {
  const saved = readStore(SAVE_KEY, {});
  const data = Object.assign({}, DEFAULTS, saved);
  FIELDS.forEach((id) => {
    $('#' + id).value = data[id] || '';
  });
}

$('#publish').addEventListener('click', () => {
  writeStore(SAVE_KEY, collect());
  const msg = $('#saveMsg');
  msg.textContent = '✔ Changes saved & published';
  showToast('Company introduction updated');
  setTimeout(() => (msg.textContent = ''), 3000);
});

load();
