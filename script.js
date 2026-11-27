(() => {
  'use strict';

  // Identifiants connus de l'application et du serveur [BOT] KTR.
  const BOT_CLIENT_ID = '1551628175421870091';
  const SERVER_ID = '1547964026854580235';
  const INVITE_URL = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(BOT_CLIENT_ID)}&permissions=0&integration_type=0&scope=bot%20applications.commands`;
  const SERVER_URL = `https://discord.com/channels/${SERVER_ID}`;

  document.querySelectorAll('[data-invite]').forEach((link) => {
    link.href = INVITE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
  document.querySelectorAll('[data-server]').forEach((link) => {
    link.href = SERVER_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  // Année du footer.
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile.
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }));
  }

  // Apparition progressive au scroll.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // Navigation active selon la section visible.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Recherche et filtres de commandes.
  const commandRows = [...document.querySelectorAll('.command-row')];
  const tabs = [...document.querySelectorAll('.command-tab')];
  const search = document.getElementById('commandSearch');
  const count = document.getElementById('commandCount');
  const empty = document.getElementById('noResults');
  let activeFilter = 'all';

  function filterCommands() {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    commandRows.forEach((row) => {
      const matchesCategory = activeFilter === 'all' || row.dataset.category === activeFilter;
      const text = `${row.dataset.name || ''} ${row.textContent}`.toLowerCase();
      const matchesQuery = !query || text.includes(query);
      const show = matchesCategory && matchesQuery;
      row.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = `${visible} commande${visible > 1 ? 's' : ''} affichée${visible > 1 ? 's' : ''}`;
    if (empty) empty.hidden = visible !== 0;
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter || 'all';
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    filterCommands();
  }));
  search?.addEventListener('input', filterCommands);
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      filterCommands();
      search.blur();
    }
  });
  filterCommands();

  // Copie rapide d'une commande.
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${value} copié dans le presse-papiers`);
      } catch {
        showToast(`Commande : ${value}`);
      }
    });
  });

  // FAQ accordéon.
  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const icon = other.querySelector('.faq-question i');
        if (icon) icon.textContent = '＋';
      });
      if (!wasOpen) {
        item.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
        const icon = button.querySelector('i');
        if (icon) icon.textContent = '−';
      }
    });
  });
})();
