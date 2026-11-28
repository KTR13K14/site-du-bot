(() => {
  'use strict';

  const BOT_CLIENT_ID = '1551628175421870091';
  const GUNS_URL = 'https://guns.lol/ktr13k144';
  const INVITE_URL = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(BOT_CLIENT_ID)}&permissions=3230720&integration_type=0&scope=bot%20applications.commands`;

  // Configure tous les liens d'invitation depuis un seul endroit.
  document.querySelectorAll('[data-invite]').forEach((link) => {
    link.href = INVITE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  document.querySelectorAll('[data-guns]').forEach((link) => {
    link.href = GUNS_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  // Navigation mobile.
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
      mainNav.classList.toggle('open', !isOpen);
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
      }
    });
  }

  // Filtrage et recherche des commandes.
  const commandRows = Array.from(document.querySelectorAll('.command-row'));
  const searchInput = document.getElementById('commandSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const commandCount = document.getElementById('commandCount');
  const emptyState = document.getElementById('emptyState');
  let activeFilter = 'all';

  function updateCommands() {
    const query = (searchInput?.value || '').trim().toLocaleLowerCase('fr');
    let visible = 0;
    commandRows.forEach((row) => {
      const categoryMatches = activeFilter === 'all' || row.dataset.category === activeFilter;
      const haystack = `${row.dataset.name || ''} ${row.textContent || ''}`.toLocaleLowerCase('fr');
      const queryMatches = !query || haystack.includes(query);
      const show = categoryMatches && queryMatches;
      row.hidden = !show;
      if (show) visible += 1;
    });
    if (commandCount) commandCount.textContent = `${visible} commande${visible > 1 ? 's' : ''} affichée${visible > 1 ? 's' : ''}`;
    if (emptyState) emptyState.hidden = visible !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      filterButtons.forEach((other) => {
        const selected = other === button;
        other.classList.toggle('is-active', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      updateCommands();
    });
  });
  if (searchInput) searchInput.addEventListener('input', updateCommands);
  updateCommands();

  // Toast d'information.
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  // Copier les commandes (avec solution de secours pour les contextes sans Clipboard API).
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      if (!value) return;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temporary = document.createElement('textarea');
          temporary.value = value;
          temporary.setAttribute('readonly', '');
          temporary.style.position = 'fixed';
          temporary.style.opacity = '0';
          document.body.appendChild(temporary);
          temporary.select();
          const copied = document.execCommand('copy');
          temporary.remove();
          if (!copied) throw new Error('copy failed');
        }
        showToast(`${value} copié !`);
      } catch {
        showToast(`Commande : ${value}`);
      }
    });
  });

  // Année dynamique et progression de lecture.
  const year = document.getElementById('currentYear');
  if (year) year.textContent = String(new Date().getFullYear());

  const progress = document.getElementById('topProgress');
  let scrollQueued = false;
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.width = `${ratio * 100}%`;
    scrollQueued = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateProgress);
      scrollQueued = true;
    }
  }, { passive: true });
  updateProgress();
})();
