// ---- Contact & map settings editor ----
const { $, readStore, writeStore, showToast } = AdminCore;

const SAVE_KEY = 'neivce_contact';
const FIELDS = ['contactAddress', 'contactPhone', 'contactEmail', 'hoursWeekday', 'hoursSaturday', 'mapSrc'];

const DEFAULT_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3787.286449139512!2d101.78974727472938!3d2.977289496998803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdcb8b8d2adf13%3A0xc20c0ed01b1bf4a5!2sNew%20Era%20Institute%20of%20Vocational%20%26%20Continuing%20Education!5e1!3m2!1sen!2smy!4v1795870770679!5m2!1sen!2smy';

const DEFAULTS = {
  contactAddress: 'B5 - B7, Block B, Jalan TKS 1, Taman Kajang Sentral, 43000 Kajang, Selangor',
  contactPhone: '03-8737 8770 | 03-8737 9292',
  contactEmail: 'enrolment@neivce.edu.my',
  hoursWeekday: 'Monday to Friday, 8:30 AM - 5:00 PM',
  hoursSaturday: 'Saturday, 8:30am - 5:00pm',
  mapSrc: DEFAULT_MAP
};

const preview = $('#mapPreview');

function updatePreview() {
  const src = $('#mapSrc').value.trim();
  preview.src = src || DEFAULT_MAP;
}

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
  updatePreview();
}

$('#mapSrc').addEventListener('input', updatePreview);

$('#publish').addEventListener('click', () => {
  writeStore(SAVE_KEY, collect());
  const msg = $('#saveMsg');
  msg.textContent = '✔ Changes saved & published';
  showToast('Contact & map settings updated');
  setTimeout(() => (msg.textContent = ''), 3000);
});

load();
