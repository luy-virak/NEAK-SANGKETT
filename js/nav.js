/**
 * Shared Navigation & Header Search Behavior
 * Used across index.html and movie-detail.html.
 */
(function initNavigation() {
  const { body } = document;
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const detailSearch = document.getElementById('detailSearch');

  function openNav() {
    mainNav?.classList.add('open');
    menuToggle?.setAttribute('aria-expanded', 'true');
    body.classList.add('nav-open');
  }

  function closeNav() {
    mainNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    body.classList.remove('nav-open');
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav?.classList.contains('open');
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 840) {
      closeNav();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNav();
    }
  });

  // Allow searching from the detail page by redirecting to the homepage archive
  detailSearch?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const query = detailSearch.value.trim();
    const target = query ? `index.html?q=${encodeURIComponent(query)}#archive` : 'index.html#archive';
    window.location.href = target;
  });
})();
