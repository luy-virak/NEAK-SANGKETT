/**
 * Homepage Interactions
 * Handles carousel scrolling, archive drawer/filters, live search, and archive triggers.
 */
(function initHomePage() {
  const { body } = document;

  // Carousel elements
  const releaseRow = document.getElementById('releaseRow');
  const scrollLeftBtn = document.getElementById('scrollLeft');
  const scrollRightBtn = document.getElementById('scrollRight');

  // Search & Archive elements
  const siteSearch = document.getElementById('siteSearch');
  const archiveSection = document.getElementById('archive');
  const archiveHeading = archiveSection?.querySelector('.archive-head h2');
  const archiveTag = archiveSection?.querySelector('.archive-head .section-tag');
  const allSections = [...document.querySelectorAll('main > section')];
  const resultsList = document.getElementById('resultsList');
  const resultCount = document.getElementById('resultCount');

  // Filter elements
  const yearMinInput = document.getElementById('yearMin');
  const yearMaxInput = document.getElementById('yearMax');
  const ratingRange = document.getElementById('ratingRange');
  const ratingValue = document.getElementById('ratingValue');
  const applyFiltersBtn = document.getElementById('applyFilters');
  const chips = document.querySelectorAll('.chip');
  const mobileFilterToggle = document.getElementById('mobileFilterToggle');
  const filtersPanel = document.getElementById('filtersPanel');
  const filtersBackdrop = document.getElementById('filtersBackdrop');
  const filterClose = document.getElementById('filterClose');

  const activeGenres = new Set(['Thriller']);
  let searchActive = false;

  /* ---------- Release Carousel ---------- */

  function scrollReleaseRow(direction) {
    if (!releaseRow) return;
    const distance = Math.max(releaseRow.clientWidth * 0.8, 280) * direction;
    releaseRow.scrollBy({ left: distance, behavior: 'smooth' });
  }

  scrollLeftBtn?.addEventListener('click', () => scrollReleaseRow(-1));
  scrollRightBtn?.addEventListener('click', () => scrollReleaseRow(1));

  /* ---------- Mobile Filter Drawer ---------- */

  function openFilters() {
    if (!filtersPanel || window.innerWidth > 1024) return;
    body.classList.add('filters-open');
    mobileFilterToggle?.setAttribute('aria-expanded', 'true');
  }

  function closeFilters() {
    body.classList.remove('filters-open');
    mobileFilterToggle?.setAttribute('aria-expanded', 'false');
  }

  mobileFilterToggle?.addEventListener('click', openFilters);
  filterClose?.addEventListener('click', closeFilters);
  filtersBackdrop?.addEventListener('click', closeFilters);

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) closeFilters();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeFilters();
  });

  /* ---------- Archive Filtering ---------- */

  ratingRange?.addEventListener('input', (event) => {
    if (ratingValue) {
      ratingValue.textContent = Number(event.target.value).toFixed(1);
    }
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const { genre } = chip.dataset;
      if (activeGenres.has(genre)) {
        activeGenres.delete(genre);
        chip.classList.remove('active');
      } else {
        activeGenres.add(genre);
        chip.classList.add('active');
      }
    });
  });

  function applyArchiveFilters() {
    if (!resultsList) return;

    const yearMin = Number(yearMinInput?.value || 0);
    const yearMax = Number(yearMaxInput?.value || 9999);
    const minRating = Number(ratingRange?.value || 0);
    const checkedStudios = [...document.querySelectorAll('.check-list input:checked')].map(
      (input) => input.value
    );
    const searchQuery = searchActive ? (siteSearch?.value || '').trim().toLowerCase() : '';
    const cards = [...resultsList.querySelectorAll('.result-card')];

    let visibleCount = 0;

    cards.forEach((card) => {
      const year = Number(card.dataset.year);
      const rating = Number(card.dataset.rating);
      const studio = card.dataset.studio;
      const genres = (card.dataset.genres || '').split(',');

      const matchesYear = year >= yearMin && year <= yearMax;
      const matchesRating = rating >= minRating;
      const matchesStudio = checkedStudios.length === 0 || checkedStudios.includes(studio);
      const matchesGenre =
        activeGenres.size === 0 || genres.some((genre) => activeGenres.has(genre));
      const matchesSearch = !searchQuery || card.textContent.toLowerCase().includes(searchQuery);

      const shouldShow =
        matchesYear && matchesRating && matchesStudio && matchesGenre && matchesSearch;
      card.classList.toggle('hidden', !shouldShow);

      if (shouldShow) visibleCount += 1;
    });

    if (resultCount) resultCount.textContent = visibleCount;
    if (window.innerWidth <= 1024) closeFilters();
  }

  applyFiltersBtn?.addEventListener('click', applyArchiveFilters);

  /* ---------- Search & Archive View Switching ---------- */

  function showHomeSections() {
    searchActive = false;
    allSections.forEach((section) => {
      section.classList.toggle('hidden', section.id === 'archive');
    });
    if (archiveHeading) archiveHeading.textContent = '"Cerebral Noir"';
    if (archiveTag) archiveTag.textContent = 'Search Results';
  }

  function showArchiveView({ title = '"Cerebral Noir"', tag = 'Archive Directory' } = {}) {
    allSections.forEach((section) => {
      section.classList.toggle('hidden', section.id !== 'archive');
    });
    if (archiveHeading) archiveHeading.textContent = title;
    if (archiveTag) archiveTag.textContent = tag;
    archiveSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function performSearch(rawQuery) {
    const query = rawQuery.trim();
    const normalized = query.toLowerCase();

    if (!normalized) {
      showHomeSections();
      return;
    }

    searchActive = true;
    showArchiveView({ title: `"${query}"`, tag: 'Search Results' });

    const cards = [...(resultsList?.querySelectorAll('.result-card') || [])];
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = card.textContent.toLowerCase().includes(normalized);
      card.classList.toggle('hidden', !matches);
      if (matches) visibleCount += 1;
    });

    if (resultCount) resultCount.textContent = visibleCount;
  }

  siteSearch?.addEventListener('input', (event) => {
    performSearch(event.target.value);
  });

  siteSearch?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      performSearch(siteSearch.value);
    }
  });

  // Wire up any "#archive" links so clicking "Lists" or "View All Rankings" reveals the archive
  document.querySelectorAll('a[href="#archive"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      searchActive = false;
      if (siteSearch) siteSearch.value = '';
      showArchiveView();
      applyArchiveFilters();
    });
  });

  // Restore main sections when clicking top-level homepage anchors (#hero, #top-rated, #news)
  document.querySelectorAll('a[href="#hero"], a[href="#top-rated"], a[href="#news"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (archiveSection && !archiveSection.classList.contains('hidden')) {
        if (siteSearch) siteSearch.value = '';
        showHomeSections();
      }
    });
  });

  /* ---------- Initial Load (supports ?q=... and #archive deep links) ---------- */

  window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q');

    if (initialQuery && siteSearch) {
      siteSearch.value = initialQuery;
      performSearch(initialQuery);
      return;
    }

    if (window.location.hash === '#archive') {
      showArchiveView();
    }

    applyArchiveFilters();
  });
})();
