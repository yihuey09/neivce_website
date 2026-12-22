// ---- Public homepage: reads content saved from the admin panel ----
(function () {
  const readStore = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => r.querySelectorAll(s);

  // ---------- 1. Announcement banner + hero ----------
  const home = readStore('neivce_homepage', {});
  const bar = $('#announcementBar');
  const badge = $('#annBadge');

  if (bar) {
    if (home.bannerOn === false) {
      bar.style.display = 'none';
    } else {
      if (home.badgeType) badge.textContent = home.badgeType.toUpperCase();
      if (home.annText) {
        const textEl = bar.querySelector('[data-bind="announcement"]');
        if (textEl) {
          textEl.textContent = home.annText;
          if (home.ctaLink) {
            textEl.style.cursor = 'pointer';
            textEl.title = 'Click for more';
            textEl.addEventListener('click', () => {
              const target = home.ctaLink;
              if (target.startsWith('#')) {
                const el = document.querySelector(target);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              } else {
                location.href = target;
              }
            });
          }
        }
      }
    }
  }

  $$('[data-bind="heroTitle"]').forEach((el) => {
    if (home.heroTitle) el.textContent = home.heroTitle;
  });
  $$('[data-bind="heroSub"]').forEach((el) => {
    if (home.heroSub) el.textContent = home.heroSub;
  });

  // ---------- 2. Hero highlight cards ----------
  const grid = $('#highlightsGrid');
  if (grid && Array.isArray(home.highlights) && home.highlights.length) {
    grid.innerHTML = '';
    home.highlights.forEach((h, i) => {
      const card = document.createElement('div');
      card.className = 'highlight-card';
      const title = document.createElement('h3');
      title.textContent = `${String(i + 1).padStart(2, '0')}. ${h.name}`;
      const p = document.createElement('p');
      p.textContent = h.desc;
      card.append(title, p);
      grid.appendChild(card);
    });
  }

  // ---------- 3. About / mission / vision / values ----------
  const company = readStore('neivce_company', {});
  ['aboutIntro', 'mission', 'vision', 'values'].forEach((key) => {
    if (company[key]) {
      $$(`[data-bind="${key}"]`).forEach((el) => (el.textContent = company[key]));
    }
  });

  // ---------- 4. Services ----------
  const services = readStore('neivce_services', null);
  const svcGrid = $('#servicesGrid');
  if (svcGrid && Array.isArray(services) && services.length) {
    svcGrid.innerHTML = '';
    services.forEach((s) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      const icon = document.createElement('div');
      icon.className = 'service-icon';
      icon.textContent = s.icon || '📦';
      const h3 = document.createElement('h3');
      h3.textContent = s.name;
      const p = document.createElement('p');
      p.textContent = s.desc;
      card.append(icon, h3, p);
      svcGrid.appendChild(card);
    });
  }

  // ---------- 5. Contact info + map ----------
  const contact = readStore('neivce_contact', {});
  ['contactAddress', 'contactPhone', 'contactEmail', 'hoursWeekday', 'hoursSaturday'].forEach((key) => {
    if (contact[key]) {
      $$(`[data-bind="${key}"]`).forEach((el) => (el.textContent = contact[key]));
    }
  });
  if (contact.mapSrc) {
    const frame = $('#mapFrame');
    if (frame) frame.src = contact.mapSrc;
  }

  // ---------- 6. Mobile navigation ----------
  const toggle = $('#menuToggle');
  const links = $('#navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('active'));
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => links.classList.remove('active'))
    );
  }

  // ---------- 7. Enquiry form (front-end demo) ----------
  const form = $('#enquiryForm');
  const feedback = $('#enquiryFeedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#senderName').value.trim();
      feedback.textContent = `Thank you, ${name}! Your enquiry has been received. We will reply within 1 working day.`;
      feedback.style.color = '#10b981';
      form.reset();

      // Push a notification into the admin panel notification list
      try {
        const list = readStore('neivce_notifs', []);
        list.unshift({
          id: Date.now(),
          text: `New enquiry from ${name} (${$('#senderEmail').value || 'no email'}).`,
          time: 'Just now',
          unread: true
        });
        localStorage.setItem('neivce_notifs', JSON.stringify(list.slice(0, 20)));
      } catch (err) {}
    });
  }
})();