/**
 * Movie Detail Page Renderer
 * Reads ?movie=<slug> from the URL and renders data from window.MOVIE_LIBRARY.
 */
(function initMovieDetailPage() {
  const library = window.MOVIE_LIBRARY || {};
  const FALLBACK_SLUG = 'the-obsidian-echo';

  function initialsFromName(name = '') {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }

  function getSelectedMovie() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('movie');
    return library[slug] || library[FALLBACK_SLUG];
  }

  function renderArtwork(movie) {
    const poster = document.getElementById('detailPoster');
    const posterFallback = document.getElementById('detailPosterFallback');
    const backdrop = document.getElementById('detailBackdrop');

    if (!poster || !backdrop || !posterFallback) return;

    const posterBg = movie.posterImage
      ? `linear-gradient(180deg, rgba(14, 14, 16, 0.04), rgba(14, 14, 16, 0.28)), url("${movie.posterImage}")`
      : movie.posterBackground || 'linear-gradient(180deg, #1f1f22 0%, #0e0e10 100%)';

    const backdropBg = movie.backdropImage
      ? `linear-gradient(90deg, rgba(14, 14, 16, 0.94) 0%, rgba(14, 14, 16, 0.78) 28%, rgba(14, 14, 16, 0.36) 60%, rgba(14, 14, 16, 0.72) 100%), url("${movie.backdropImage}")`
      : movie.backdropBackground || 'linear-gradient(120deg, rgba(14, 14, 16, 0.98) 12%, rgba(25, 25, 28, 0.85) 54%, rgba(14, 14, 16, 0.96) 100%)';

    poster.style.backgroundImage = posterBg;
    backdrop.style.backgroundImage = backdropBg;

    posterFallback.innerHTML = `<span>${movie.title}</span>`;
    posterFallback.style.display = movie.posterImage ? 'none' : 'block';
  }

  function renderGenres(movie) {
    const container = document.getElementById('detailGenres');
    if (!container) return;
    container.innerHTML = movie.genres
      .map((genre) => `<span class="detail-genre-pill">${genre}</span>`)
      .join('');
  }

  function renderMeta(movie) {
    const container = document.getElementById('detailMeta');
    if (!container) return;

    const items = [
      `<span class="detail-rating">★ ${movie.rating}</span>`,
      `<span>${movie.runtime}</span>`,
      `<span>${movie.certification}</span>`,
      `<span>${movie.year}</span>`
    ];

    container.innerHTML = items.join('<span class="meta-divider" aria-hidden="true"></span>');
  }

  function renderSpecs(movie) {
    const container = document.getElementById('detailSpecs');
    if (!container) return;

    container.innerHTML = movie.specs
      .map(
        ([label, value]) => `
          <div class="detail-spec-item">
            <span>${label}</span>
            <strong>${value}</strong>
          </div>
        `
      )
      .join('');
  }

  function renderTrivia(movie) {
    const container = document.getElementById('detailTrivia');
    if (!container) return;

    container.innerHTML = movie.trivia
      .map((item) => `<div class="detail-trivia-item">${item}</div>`)
      .join('');
  }

  function renderCast(movie) {
    const container = document.getElementById('detailCast');
    if (!container) return;

    if (!movie.cast?.length) {
      container.innerHTML =
        '<div class="detail-empty-note">Cast details have not been added for this title yet.</div>';
      return;
    }

    container.innerHTML = movie.cast
      .map(
        (person) => `
          <article class="detail-cast-card">
            <div class="detail-cast-portrait">
              <span class="detail-cast-initials">${initialsFromName(person.name)}</span>
            </div>
            <div class="detail-cast-copy">
              <h3>${person.name}</h3>
              <p>${person.role}</p>
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderReviews(movie) {
    const container = document.getElementById('detailReviews');
    if (!container) return;

    container.innerHTML = movie.reviews
      .map((review, index) => {
        const badgeClass =
          index % 2 === 0 ? 'detail-review-badge--secondary' : 'detail-review-badge--primary';

        return `
          <article class="detail-review-card">
            <div class="detail-review-top">
              <div class="detail-review-source">
                <span class="detail-review-badge ${badgeClass}">${review.badge}</span>
                <div>
                  <strong>${review.source}</strong>
                  <span>${review.label}</span>
                </div>
              </div>
              <div class="detail-review-mark" aria-hidden="true">”</div>
            </div>
            <blockquote>${review.quote}</blockquote>
            <footer>${review.footer}</footer>
          </article>
        `;
      })
      .join('');
  }

  function renderPage() {
    const movie = getSelectedMovie();
    if (!movie) return;

    document.title = `${movie.title} | Neak Sangkett`;

    const titleEl = document.getElementById('detailTitle');
    const synopsisEl = document.getElementById('detailSynopsis');
    if (titleEl) titleEl.textContent = movie.title;
    if (synopsisEl) synopsisEl.textContent = movie.synopsis;

    renderGenres(movie);
    renderMeta(movie);
    renderSpecs(movie);
    renderTrivia(movie);
    renderCast(movie);
    renderReviews(movie);
    renderArtwork(movie);
  }

  renderPage();
})();
