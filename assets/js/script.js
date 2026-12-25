/* ==========================================================================
   Photographer Portfolio — script.js
   1. Photo data (edit this to use your own photographs)
   2. Rendering   3. Lightbox   4. Gallery filter   5. Navigation
   6. Counters    7. Animations (AOS / GSAP / Swiper)   8. Contact form
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PHOTO DATA
     `photo` is either an Unsplash photo ID or a path to your own file, e.g.
         photo: 'assets/images/portraits/my-photo.jpg'
     Local paths are used as they are; Unsplash IDs are sized automatically.
     ------------------------------------------------------------------------ */

  // Featured portfolio (masonry). `ratio` is width / height of the tile.
  const PORTFOLIO = [
    { photo: 'assets/images/portraits/file_00000000160881faab4faa0125fb875c.webp', title: 'Monochrome Study', meta: 'Portrait', ratio: [3, 4], alt: 'Black and white seated portrait with sunglasses in hand' },
    { photo: 'assets/images/product/080A2369.webp', title: 'Artisanal Gold', meta: 'Product', ratio: [3, 2], alt: 'Artisanal Baby Swiss cheese craft packaging flat lay' },
    { photo: 'assets/images/wedding/DSC02538.webp', title: 'Crimson & Silk', meta: 'Wedding', ratio: [2, 3], alt: 'South Indian bride in a red and blue silk saree beside window light' },
    { photo: 'assets/images/events/4X5A0203.webp', title: 'Stage Spotlight', meta: 'Events', ratio: [3, 2], alt: 'Performer speaking under vivid purple and white stage spotlights' },
    { photo: 'assets/images/fashion/109A0156.webp', title: 'Midnight Sequin', meta: 'Fashion', ratio: [2, 3], alt: 'Model in a black sequin gown posing beside carved wooden arches' },
    { photo: 'assets/images/wedding/109A3944.webp', title: 'Bridal Grace', meta: 'Wedding', ratio: [2, 3], alt: 'Bride wearing an embroidered crimson lehenga and kundan jewellery' },
    { photo: 'assets/images/travel/20260726_112129.webp', title: 'Forest Escape', meta: 'Travel', ratio: [3, 4], alt: 'Traveller seated in an open SUV along a misty woodland road' },
    { photo: 'assets/images/events/DSC00552.webp', title: 'Evening Lounge', meta: 'Events', ratio: [4, 3], alt: 'Warmly lit lounge interior set for an evening celebration' },
    { photo: 'assets/images/lifestyle/p16.webp', title: 'Bamboo Kitchen', meta: 'Lifestyle', ratio: [5, 4], alt: 'Candid golden-hour cafe conversation at Bamboo Kitchen' },
  ];

  // Full gallery. `category` must match a filter button's data-filter value.
  const GALLERY = [
    { photo: 'assets/images/portraits/file_00000000160881faab4faa0125fb875c.webp', category: 'portraits', title: 'Quiet Monochrome', alt: 'Black and white seated portrait holding sunglasses' },
    { photo: 'assets/images/wedding/109A3898.webp', category: 'weddings', title: 'Crimson Veil', alt: 'Bride in a crimson embroidered lehenga and kundan necklace' },
    { photo: 'assets/images/fashion/109A0101.webp', category: 'fashion', title: 'Coral Glow', alt: 'Model in a black sequin gown against a coral studio backdrop' },
    { photo: 'assets/images/nature/p6.webp', category: 'nature', title: 'Golden Meadow', alt: 'Sunlit open meadow framed by tall trees at golden hour' },
    { photo: 'assets/images/travel/20260726_112129.webp', category: 'travel', title: 'Woodland Stop', alt: 'Traveller seated in an open SUV surrounded by forest trees' },
    { photo: 'assets/images/events/4X5A0198.webp', category: 'events', title: 'Zura Stage', alt: 'Speaker on a brightly lit cultural festival stage' },
    { photo: 'assets/images/product/080A2301.webp', category: 'product', title: 'Aged Cheddar', alt: 'Le Pondicherry Cheddar Cheese kraft sleeve packaging' },
    { photo: 'assets/images/lifestyle/IMG_20260726_120714.webp', category: 'lifestyle', title: 'Bamboo Shade', alt: 'Woman smiling beside bamboo leaves in soft daylight' },
    { photo: 'assets/images/portraits/DSC09846.webp', category: 'portraits', title: 'Noir Shades', alt: 'Close-up editorial portrait in dark sunglasses' },
    { photo: 'assets/images/wedding/DSC02538.webp', category: 'weddings', title: 'Window Light', alt: 'Bride adjusting gold temple earrings beside a sunlit window' },
    { photo: 'assets/images/fashion/109A0156.webp', category: 'fashion', title: 'Heritage Glamour', alt: 'Model in a black sequined gown beside carved wooden columns' },
    { photo: 'assets/images/events/DSC00552.webp', category: 'events', title: 'Evening Lounge', alt: 'Warmly lit lounge interior set for an evening celebration' },
    { photo: 'assets/images/travel/20260726_124713.webp', category: 'travel', title: 'Hillside Ride', alt: 'Rider seated on an orange KTM sportbike in green hills' },
    { photo: 'assets/images/events/4X5A0178.webp', category: 'events', title: 'Centre Stage', alt: 'Performer speaking under purple and blue concert lights' },
    { photo: 'assets/images/product/080A2327.webp', category: 'product', title: 'Artisanal Fetta', alt: 'Le Pondicherry Fetta soft salad cheese packaging' },
    { photo: 'assets/images/lifestyle/DSC00208.webp', category: 'lifestyle', title: 'Evening Out', alt: 'Two friends smiling together during an evening party' },
    { photo: 'assets/images/portraits/DSC03113.webp', category: 'portraits', title: 'Warm Smile', alt: 'Natural portrait of a smiling woman in a deep purple top' },
    { photo: 'assets/images/wedding/DSC02586.webp', category: 'weddings', title: 'Sunlit Veil', alt: 'South Indian bride caught in warm directional window sunlight' },
    { photo: 'assets/images/fashion/109A0191.webp', category: 'fashion', title: 'Soft Gaze', alt: 'Close-up fashion beauty portrait with sparkling eyeshadow' },
    { photo: 'assets/images/nature/p7.webp', category: 'nature', title: 'Evening Field', alt: 'Warm golden sunlight filtering across an open countryside field' },
    { photo: 'assets/images/travel/20260726_112136.webp', category: 'travel', title: 'Green Trail', alt: 'Overland SUV parked along a forested mountain trail' },
    { photo: 'assets/images/events/4X5A0209.webp', category: 'events', title: 'Encore Light', alt: 'Guest speaker illuminated by warm backlight on stage' },
    { photo: 'assets/images/product/080A2369.webp', category: 'product', title: 'Baby Swiss', alt: 'Le Pondicherry Baby Swiss artisanal cheese packaging' },
    { photo: 'assets/images/lifestyle/DSC00212.webp', category: 'lifestyle', title: 'After Hours', alt: 'Candid evening portrait in a burgundy dress at a lounge' },
  ];

  const isLocal = (photo) => /[\/.]/.test(photo);
  const imageUrl = (photo, w, h) => isLocal(photo)
    ? photo
    : `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

  // Cloudinary-hosted films & reels (`publicId` under cloud `dgmwttjo`)
  const CLOUDINARY_CLOUD = 'dgmwttjo';
  const FILMS = [
    {
      publicId: 'portfolio/films/zura-fest-aftermovie',
      version: 1797434885,
      title: 'Zura Fest 2026',
      meta: 'Event Film',
      duration: '0:49',
      orientation: 'landscape',
      posterOffset: 10,
      featured: true,
      description: 'Widescreen cultural festival highlights — stage spotlights, live performances and candid campus energy cut to rhythm.',
    },
    {
      publicId: 'portfolio/films/plush-bridal-makeup',
      version: 1797434974,
      title: 'Plush Bridal Makeup',
      meta: 'Bridal Reel',
      duration: '0:52',
      orientation: 'portrait',
      posterOffset: 15,
    },
    {
      publicId: 'portfolio/films/crimson-silk-bridal',
      version: 1797434241,
      title: 'Crimson & Silk — Bridal',
      meta: 'Wedding Film',
      duration: '0:16',
      orientation: 'portrait',
      posterOffset: 4,
    },
    {
      publicId: 'portfolio/films/aventure-nightlife',
      version: 1797434499,
      title: 'Aventure Nightlife',
      meta: 'Event Reel',
      duration: '0:38',
      orientation: 'portrait',
      posterOffset: 2,
    },
    {
      publicId: 'portfolio/films/crystal-culinary-showcase',
      version: 1797434618,
      title: 'The Crystal — Culinary',
      meta: 'Commercial',
      duration: '0:48',
      orientation: 'portrait',
      posterOffset: 8,
    },
    {
      publicId: 'portfolio/films/crystal-flaming-grill',
      version: 1797434336,
      title: 'Flaming Grill — Crystal',
      meta: 'Food & Bar',
      duration: '0:29',
      orientation: 'portrait',
      posterOffset: 2,
    },
    {
      publicId: 'portfolio/films/crystal-acoustic-edit',
      version: 1797434521,
      title: 'Acoustic Nights',
      meta: 'Live & Edit',
      duration: '0:33',
      orientation: 'portrait',
      posterOffset: 2,
    },
    {
      publicId: 'portfolio/films/toni-and-guy-studio',
      version: 1797434778,
      title: 'Toni & Guy — Studio Cut',
      meta: 'Brand Reel',
      duration: '0:42',
      orientation: 'portrait',
      posterOffset: 12,
    },
  ];
  const filmVideoUrl = (film) => `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/q_auto/v${film.version}/${film.publicId}.mp4`;
  const filmPosterUrl = (film, w = 900) => `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/so_${film.posterOffset},f_auto,q_auto,w_${w}/v${film.version}/${film.publicId}.jpg`;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------------------------------------------------
     2. RENDERING
     ------------------------------------------------------------------------ */
  const tileMarkup = (item, src, meta) => `
    <button class="photo-tile" type="button" aria-label="Open photo: ${escapeHtml(item.title)}">
      <img src="${src}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async">
      <span class="photo-tile__caption">
        <span class="photo-tile__title">${escapeHtml(item.title)}</span>
        <span class="photo-tile__meta">${escapeHtml(meta)}</span>
      </span>
    </button>`;

  const portfolioGrid = $('#portfolioGrid');
  if (portfolioGrid) {
    portfolioGrid.innerHTML = PORTFOLIO.map((item, i) => {
      const [rw, rh] = item.ratio;
      const src = imageUrl(item.photo, 900, Math.round(900 * rh / rw));
      return `<div class="masonry__item" data-aos="img-reveal" data-aos-delay="${(i % 3) * 90}" data-index="${i}">
        ${tileMarkup(item, src, item.meta).replace('class="photo-tile"', `class="photo-tile" style="aspect-ratio:${rw}/${rh}"`)}
      </div>`;
    }).join('');
  }

  const galleryGrid = $('#galleryGrid');
  const categoryLabel = (c) => c.charAt(0).toUpperCase() + c.slice(1);
  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY.map((item, i) => `
      <div class="gallery-col" data-category="${item.category}" data-index="${i}" data-aos="fade-up" data-aos-delay="${(i % 4) * 70}">
        ${tileMarkup(item, imageUrl(item.photo, 700, 875), categoryLabel(item.category))}
      </div>`).join('');
  }

  // Moving gallery reel: two rows drifting in opposite directions. Each row is
  // written twice so the loop is seamless; the second copy is hidden from assistive tech.
  const galleryReel = $('#galleryReel');
  if (galleryReel) {
    const middle = Math.ceil(GALLERY.length / 2);
    const rows = [GALLERY.slice(0, middle), GALLERY.slice(middle)];
    galleryReel.innerHTML = rows.map((row, r) => `
      <div class="reel__row${r % 2 ? ' reel__row--reverse' : ''}">
        <div class="reel__track">${[0, 1].map((copy) => row.map((item) => `
          <button class="reel__item photo-tile" type="button" data-index="${GALLERY.indexOf(item)}"
            ${copy ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Open photo: ${escapeHtml(item.title)}"`}>
            <img src="${imageUrl(item.photo, 700, 875)}" alt="${copy ? '' : escapeHtml(item.alt)}" loading="lazy" decoding="async">
          </button>`).join('')).join('')}
        </div>
      </div>`).join('');
  }

  // Featured widescreen film + vertical reels carousel
  const filmFeature = $('#filmFeature');
  const featuredIndex = Math.max(0, FILMS.findIndex((f) => f.featured));
  const featuredFilm = FILMS[featuredIndex];
  if (filmFeature && featuredFilm) {
    filmFeature.innerHTML = `
      <article class="film-feature">
        <button class="film-feature__media" type="button" data-film-index="${featuredIndex}" aria-label="Play film: ${escapeHtml(featuredFilm.title)}">
          <img src="${filmPosterUrl(featuredFilm, 1400)}" alt="${escapeHtml(featuredFilm.title)} preview frame" loading="lazy" decoding="async">
          <span class="film-badge film-badge--tag">Featured Film</span>
          <span class="film-badge">${escapeHtml(featuredFilm.duration)}</span>
          <span class="film-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
        </button>
        <div class="film-feature__body">
          <p class="eyebrow eyebrow--light film-feature__eyebrow">${escapeHtml(featuredFilm.meta)}</p>
          <h3 class="film-feature__title">${escapeHtml(featuredFilm.title)}</h3>
          <p class="film-feature__desc">${escapeHtml(featuredFilm.description || '')}</p>
          <div class="film-feature__meta">
            <span><i class="bi bi-aspect-ratio" aria-hidden="true"></i> 16:9 Widescreen</span>
            <span><i class="bi bi-clock" aria-hidden="true"></i> ${escapeHtml(featuredFilm.duration)}</span>
          </div>
          <button class="btn-lux btn-lux--accent" type="button" data-film-index="${featuredIndex}">
            <span><i class="bi bi-play-fill" aria-hidden="true"></i> Watch Film</span>
          </button>
        </div>
      </article>`;
  }

  const filmReelTrack = $('#filmReelTrack');
  if (filmReelTrack) {
    filmReelTrack.innerHTML = FILMS.map((film, i) => (film.featured ? '' : `
      <div class="swiper-slide">
        <button class="film-card" type="button" data-film-index="${i}" aria-label="Play reel: ${escapeHtml(film.title)}">
          <img src="${filmPosterUrl(film, 800)}" alt="${escapeHtml(film.title)} preview frame" loading="lazy" decoding="async">
          <span class="film-badge">${escapeHtml(film.duration)}</span>
          <span class="film-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
          <span class="film-card__caption">
            <span class="photo-tile__title">${escapeHtml(film.title)}</span>
            <span class="photo-tile__meta">${escapeHtml(film.meta)}</span>
          </span>
        </button>
      </div>`)).join('');
  }

  const cinematicVideo = $('.cinematic__media video');
  if (cinematicVideo && reduceMotion) {
    cinematicVideo.pause();
    cinematicVideo.removeAttribute('autoplay');
  }

  /* ------------------------------------------------------------------------
     3. LIGHTBOX — next / previous, counter, keyboard and swipe
     ------------------------------------------------------------------------ */
  const lightbox = $('#lightbox');
  const lbImg = $('#lightboxImg');
  const lbCaption = $('#lightboxCaption');
  const lbCounter = $('#lightboxCounter');
  let lbItems = [];
  let lbIndex = 0;
  let lbTrigger = null;

  const toSlide = (item, meta) => ({ src: imageUrl(item.photo, 1800), title: item.title, meta, alt: item.alt });

  function showSlide(index) {
    lbIndex = (index + lbItems.length) % lbItems.length;
    const slide = lbItems[lbIndex];
    lbImg.classList.remove('is-loaded');
    const loader = new Image();
    loader.onload = loader.onerror = () => {
      if (lbItems[lbIndex] !== slide) return; // user already moved on
      lbImg.src = slide.src;
      lbImg.alt = slide.alt;
      requestAnimationFrame(() => lbImg.classList.add('is-loaded'));
    };
    loader.src = slide.src;
    lbCaption.innerHTML = `${escapeHtml(slide.title)}<small>${escapeHtml(slide.meta)}</small>`;
    lbCounter.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')}`;
    // Warm the cache for the next photo
    if (lbItems.length > 1) new Image().src = lbItems[(lbIndex + 1) % lbItems.length].src;
  }

  function openLightbox(items, index, trigger) {
    lbItems = items;
    lbTrigger = trigger || null;
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    showSlide(index);
    $('.lightbox__close', lightbox).focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    setTimeout(() => { lightbox.hidden = true; lbImg.removeAttribute('src'); }, 350);
    if (lbTrigger) lbTrigger.focus();
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      const action = e.target.closest('[data-lb]')?.dataset.lb;
      if (action === 'close' || e.target === lightbox) closeLightbox();
      else if (action === 'prev') showSlide(lbIndex - 1);
      else if (action === 'next') showSlide(lbIndex + 1);
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showSlide(lbIndex - 1);
      else if (e.key === 'ArrowRight') showSlide(lbIndex + 1);
      else if (e.key === 'Tab') {
        // Keep focus inside the viewer
        const buttons = $$('.lightbox__btn', lightbox);
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Swipe on touch screens
    let touchX = null;
    lightbox.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showSlide(lbIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  portfolioGrid?.addEventListener('click', (e) => {
    const tile = e.target.closest('.photo-tile');
    if (!tile) return;
    const index = Number(tile.parentElement.dataset.index);
    openLightbox(PORTFOLIO.map((p) => toSlide(p, p.meta)), index, tile);
  });

  galleryReel?.addEventListener('click', (e) => {
    const tile = e.target.closest('.reel__item');
    if (!tile) return;
    openLightbox(GALLERY.map((g) => toSlide(g, categoryLabel(g.category))), Number(tile.dataset.index), tile);
  });

  galleryGrid?.addEventListener('click', (e) => {
    const tile = e.target.closest('.photo-tile');
    if (!tile) return;
    // Only step through the photos that are currently visible
    const visible = $$('.gallery-col:not([hidden])', galleryGrid);
    const slides = visible.map((col) => {
      const item = GALLERY[Number(col.dataset.index)];
      return toSlide(item, categoryLabel(item.category));
    });
    openLightbox(slides, visible.indexOf(tile.parentElement), tile);
  });

  /* ------------------------------------------------------------------------
     3b. VIDEO LIGHTBOX — plays Cloudinary films with aspect adaptation & sound
     ------------------------------------------------------------------------ */
  const videoLightbox = $('#videoLightbox');
  const videoWrap = $('#videoLightboxWrap');
  const lbVideo = $('#lightboxVideo');
  const vlbCaption = $('#videoLightboxCaption');
  const vlbCounter = $('#videoLightboxCounter');
  let vlbIndex = 0;
  let vlbTrigger = null;

  function showFilm(index) {
    vlbIndex = (index + FILMS.length) % FILMS.length;
    const film = FILMS[vlbIndex];
    if (videoWrap) {
      videoWrap.classList.toggle('is-landscape', film.orientation === 'landscape');
      videoWrap.classList.toggle('is-portrait', film.orientation !== 'landscape');
    }
    lbVideo.pause();
    lbVideo.poster = filmPosterUrl(film, film.orientation === 'landscape' ? 1400 : 900);
    lbVideo.src = filmVideoUrl(film);
    lbVideo.load();
    lbVideo.play().catch(() => { });
    vlbCaption.innerHTML = `${escapeHtml(film.title)}<small>${escapeHtml(film.meta)} · ${escapeHtml(film.duration)}</small>`;
    vlbCounter.textContent = `${String(vlbIndex + 1).padStart(2, '0')} / ${String(FILMS.length).padStart(2, '0')}`;
  }

  function openVideoLightbox(index, trigger) {
    if (!videoLightbox || !lbVideo) return;
    vlbTrigger = trigger || null;
    if (cinematicVideo) cinematicVideo.pause();
    $$('.film-card video, .film-feature__media video').forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.remove();
    });
    videoLightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    requestAnimationFrame(() => videoLightbox.classList.add('is-open'));
    showFilm(index);
    $('.lightbox__close', videoLightbox).focus();
  }

  function closeVideoLightbox() {
    if (!videoLightbox || !lbVideo) return;
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    lbVideo.removeAttribute('poster');
    lbVideo.load();
    videoLightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    setTimeout(() => { videoLightbox.hidden = true; }, 350);
    if (cinematicVideo && !reduceMotion) cinematicVideo.play().catch(() => { });
    if (vlbTrigger) vlbTrigger.focus();
  }

  if (videoLightbox) {
    videoLightbox.addEventListener('click', (e) => {
      const action = e.target.closest('[data-vlb]')?.dataset.vlb;
      if (action === 'close' || e.target === videoLightbox) closeVideoLightbox();
      else if (action === 'prev') showFilm(vlbIndex - 1);
      else if (action === 'next') showFilm(vlbIndex + 1);
    });

    document.addEventListener('keydown', (e) => {
      if (videoLightbox.hidden) return;
      if (e.key === 'Escape') closeVideoLightbox();
      else if (e.key === 'ArrowLeft') showFilm(vlbIndex - 1);
      else if (e.key === 'ArrowRight') showFilm(vlbIndex + 1);
      else if (e.key === 'Tab') {
        const focusables = $$('.lightbox__btn, #lightboxVideo', videoLightbox);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-film-index], [data-play-film]');
    if (!trigger) return;
    const raw = trigger.dataset.filmIndex ?? trigger.dataset.playFilm;
    const idx = Number(raw);
    if (!Number.isNaN(idx)) openVideoLightbox(idx, trigger);
  });

  // Silent hover preview on desktop film cards (detached on leave to conserve bandwidth)
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.film-card, .film-feature__media').forEach((card) => {
      let hoverTimer;
      let preview;
      card.addEventListener('mouseenter', () => {
        const film = FILMS[Number(card.dataset.filmIndex)];
        if (!film) return;
        hoverTimer = setTimeout(() => {
          preview = document.createElement('video');
          preview.src = filmVideoUrl(film);
          preview.muted = true;
          preview.loop = true;
          preview.playsInline = true;
          preview.preload = 'metadata';
          preview.setAttribute('aria-hidden', 'true');
          card.insertBefore(preview, card.querySelector('.film-badge, .film-play, .film-card__caption'));
          preview.play().catch(() => { });
        }, 180);
      });
      card.addEventListener('mouseleave', () => {
        clearTimeout(hoverTimer);
        if (preview) {
          preview.pause();
          preview.removeAttribute('src');
          preview.remove();
          preview = null;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. GALLERY FILTER
     ------------------------------------------------------------------------ */
  const filterBar = $('#galleryFilters');
  let filterTimer;

  function setFilter(filter) {
    if (!galleryGrid || !filterBar) return;
    $$('.filters__btn', filterBar).forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (active) btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    clearTimeout(filterTimer);
    galleryGrid.classList.add('is-filtering'); // fade everything out
    filterTimer = setTimeout(() => {
      let shown = 0;
      $$('.gallery-col', galleryGrid).forEach((col) => {
        const match = filter === 'all' || col.dataset.category === filter;
        col.hidden = !match;
        const tile = col.firstElementChild;
        // Hidden columns never met AOS's scroll trigger — make sure they can appear
        col.classList.add('aos-animate');
        tile.style.transitionDelay = match ? `${Math.min(shown++, 12) * 45}ms` : '';
      });
      requestAnimationFrame(() => galleryGrid.classList.remove('is-filtering')); // staggered fade in
      setTimeout(() => $$('.photo-tile', galleryGrid).forEach((t) => { t.style.transitionDelay = ''; }), 1000);
      window.ScrollTrigger?.refresh();
    }, reduceMotion ? 0 : 320);
  }

  filterBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filters__btn');
    if (btn && !btn.classList.contains('is-active')) setFilter(btn.dataset.filter);
  });

  // Category cards jump to the gallery with that category selected
  $$('.category-card[data-filter]').forEach((card) => {
    card.addEventListener('click', () => setFilter(card.dataset.filter));
  });

  /* ------------------------------------------------------------------------
     5. NAVIGATION — sticky state, mobile menu, active link, back to top
     ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const navToggle = $('#navToggle');
  const backToTop = $('#backToTop');
  const progressBar = $('#scrollProgress');

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 40);
    backToTop?.classList.toggle('is-visible', y > 700);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('nav-open')));
  $$('#siteMenu a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) setMenu(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 992) setMenu(false); });

  // Highlight the nav link for the section in view
  const navLinks = $$('.nav-link-lux');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach((link) => {
    const section = $(link.getAttribute('href'));
    if (section) spy.observe(section);
  });

  /* ------------------------------------------------------------------------
     6. COUNTERS
     ------------------------------------------------------------------------ */
  function runCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  $$('.counter').forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------------
     7. ANIMATIONS — each library is optional; the page works without them
     ------------------------------------------------------------------------ */
  const hasGsap = Boolean(window.gsap) && !reduceMotion;
  const hasScrollTrigger = hasGsap && Boolean(window.ScrollTrigger);

  // Wrap every word of a heading in a mask so GSAP can slide the words up one by one
  function splitWords(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const mask = document.createElement('span');
          mask.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = part;
          mask.append(inner);
          frag.append(mask);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        splitWords(child);
      }
    });
  }
  const splitTitles = hasScrollTrigger ? $$('.section-title') : [];
  splitTitles.forEach((title) => {
    title.removeAttribute('data-aos'); // GSAP animates these instead of AOS
    title.removeAttribute('data-aos-delay');
    splitWords(title);
  });

  // Groups whose children rise in one after another as the group scrolls into view
  const staggerGroups = hasScrollTrigger
    ? $$('.stats, .filters, .insta-grid, .contact-list, .contact-form .row, .site-footer .row, .site-footer__links, .site-footer__social')
    : [];
  staggerGroups.forEach((group) => {
    group.removeAttribute('data-aos');
    group.removeAttribute('data-aos-delay');
  });

  // Paragraphs whose words light up one by one as you scroll through them
  const scrubTexts = hasScrollTrigger ? $$('#about .lead-text, #contact .lead-text') : [];
  scrubTexts.forEach((text) => {
    text.removeAttribute('data-aos');
    text.removeAttribute('data-aos-delay');
    splitWords(text);
  });

  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 60, disable: reduceMotion });
  } else {
    $$('[data-aos]').forEach((el) => el.removeAttribute('data-aos'));
  }

  if (window.Swiper) {
    // Cards keep sliding on their own; hovering (or reduced-motion) stops them
    const autoSlide = (delay) => (reduceMotion ? false : { delay, disableOnInteraction: false, pauseOnMouseEnter: true });

    new Swiper('.category-swiper', {
      slidesPerView: 1.5,
      spaceBetween: 12,
      speed: 900,
      loop: true,
      grabCursor: true,
      autoplay: autoSlide(2200),
      breakpoints: { 576: { slidesPerView: 2.5, spaceBetween: 16 }, 992: { slidesPerView: 4, spaceBetween: 24 } },
    });

    new Swiper('.testimonial-swiper', {
      rewind: true,
      autoplay: autoSlide(4000),
      slidesPerView: 1,
      spaceBetween: 16,
      speed: 800,
      grabCursor: true,
      navigation: { prevEl: '#testimonialPrev', nextEl: '#testimonialNext' },
      pagination: { el: '.testimonial-pagination', clickable: true },
      keyboard: { enabled: true, onlyInViewport: true },
      breakpoints: { 768: { slidesPerView: 2, spaceBetween: 24 }, 1200: { slidesPerView: 3, spaceBetween: 28 } },
    });

    new Swiper('.film-swiper', {
      rewind: true,
      autoplay: autoSlide(4500),
      slidesPerView: 1.3,
      spaceBetween: 14,
      speed: 800,
      grabCursor: true,
      navigation: { prevEl: '#filmPrev', nextEl: '#filmNext' },
      pagination: { el: '.film-pagination', clickable: true },
      keyboard: { enabled: true, onlyInViewport: true },
      breakpoints: {
        576: { slidesPerView: 2.3, spaceBetween: 18 },
        992: { slidesPerView: 3.3, spaceBetween: 22 },
        1200: { slidesPerView: 4, spaceBetween: 24 },
      },
    });
  }

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Section headings: words rise into place as the heading scrolls in
    splitTitles.forEach((title) => {
      gsap.from($$('.w > span', title), {
        yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.06,
        scrollTrigger: { trigger: title, start: 'top 88%' },
      });
    });

    staggerGroups.forEach((group) => {
      const zoom = group.classList.contains('insta-grid');
      gsap.from(group.children, {
        opacity: 0, y: zoom ? 0 : 28, scale: zoom ? 0.85 : 1, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: group, start: 'top 90%' },
      });
    });

    scrubTexts.forEach((text) => {
      gsap.fromTo($$('.w', text), { opacity: 0.18 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: text, start: 'top 88%', end: 'bottom 55%', scrub: 0.6 },
      });
    });

    // Showcase photo opens from a rounded window to the full width of the screen
    gsap.fromTo('.cinematic', { clipPath: 'inset(12% 8% 12% 8% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: '.cinematic', start: 'top 92%', end: 'top 20%', scrub: 0.5 },
    });

    // Moving strips lean with the scroll speed, then settle back
    const leaners = $$('.reel__row');
    if (leaners.length) {
      const lean = { skew: 0 };
      const setSkew = gsap.quickSetter(leaners, 'skewX', 'deg');
      const clampSkew = gsap.utils.clamp(-9, 9);
      ScrollTrigger.create({
        onUpdate: (self) => {
          const skew = clampSkew(self.getVelocity() / -350);
          if (Math.abs(skew) > Math.abs(lean.skew)) {
            lean.skew = skew;
            gsap.to(lean, { skew: 0, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: () => setSkew(lean.skew) });
          }
        },
      });
    }

    // The contact badge turns with the scroll as well as on its own
    gsap.to('.spin-badge', {
      rotation: 220, ease: 'none',
      scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    });

    // Hero background drifts slower than the page
    gsap.to('.hero__media', {
      yPercent: 14, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    // Subtle reveal on the cinematic top title and bottom caption
    gsap.from('.cinematic .line > span', {
      yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: 0.14,
      scrollTrigger: { trigger: '.cinematic', start: 'top 78%' },
    });
    gsap.from('.cinematic .eyebrow, .cinematic__text', {
      opacity: 0, y: 16, duration: 1, ease: 'power2.out', stagger: 0.18,
      scrollTrigger: { trigger: '.cinematic', start: 'top 78%' },
    });
  }

  // Marquees: repeat the items until one half is wider than the screen, so the
  // strip loops forever with no gap at any screen width
  const marquees = $$('.marquee__track').map((track) => {
    const items = [...track.children];
    return { track, base: items.slice(0, items.length / 2).map((el) => el.cloneNode(true)) };
  });
  function fillMarquees() {
    marquees.forEach(({ track, base }) => {
      track.replaceChildren(...base.map((el) => el.cloneNode(true)));
      const setWidth = track.scrollWidth;
      if (!setWidth) return;
      const repeats = Math.ceil(window.innerWidth / setWidth) + 1;
      const half = [];
      for (let i = 0; i < repeats; i++) half.push(...base);
      track.replaceChildren(...half.map((el) => el.cloneNode(true)), ...half.map((el) => el.cloneNode(true)));
      const speed = track.closest('.marquee--band') ? 90 : 45; // pixels per second
      track.style.animationDuration = `${(setWidth * repeats) / speed}s`;
    });
  }
  fillMarquees();
  document.fonts?.ready.then(fillMarquees);
  let marqueeTimer;
  window.addEventListener('resize', () => { clearTimeout(marqueeTimer); marqueeTimer = setTimeout(fillMarquees, 200); });

  // Desktop pointer effects: hero layers follow the mouse, plus a custom cursor
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hasGsap && finePointer) {
    const hero = $('.hero');
    const layers = $$('[data-depth]', hero).map((el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
    }));
    hero?.addEventListener('mousemove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.depth); l.y(ny * l.depth); });
    });
    hero?.addEventListener('mouseleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));

    // Buttons lean toward the pointer
    $$('.btn-lux, .swiper-btn, .site-menu__social, .site-footer__social a').forEach((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.3);
        my((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      el.addEventListener('mouseleave', () => { mx(0); my(0); });
    });

    // Category cards tilt in 3D under the pointer
    $$('.category-card').forEach((card) => {
      gsap.set(card, { transformPerspective: 900 });
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      card.addEventListener('mouseleave', () => { rx(0); ry(0); });
    });

    // A soft glow follows the pointer across service and testimonial cards
    $$('.service-card, .testimonial').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span>View</span>';
    document.body.append(cursor);
    const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
    window.addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); cursor.classList.add('is-visible'); });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
    const cursorLabel = $('span', cursor);
    document.addEventListener('mouseover', (e) => {
      const film = e.target.closest('.film-card, .film-feature__media');
      const photo = !film && e.target.closest('.photo-tile, .category-card, .insta-item');
      const link = e.target.closest('a, button, select, input, textarea');
      if (cursorLabel) cursorLabel.textContent = film ? 'Play' : 'View';
      cursor.classList.toggle('is-view', Boolean(film || photo));
      cursor.classList.toggle('is-link', Boolean(link) && !film && !photo);
    });
  }

  // Page loader, then the hero text reveal
  let revealed = false;
  function revealPage() {
    if (revealed) return;
    revealed = true;
    document.body.classList.add('is-loaded');
    if (hasGsap) {
      // Hero entrance: portrait wipes up, headline rises, badge and chip pop in
      gsap.timeline({ delay: 0.55 })
        .fromTo('.hero__portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' }, 0)
        .from('.hero__portrait img', { scale: 1.4, duration: 2.1, ease: 'power3.out' }, 0)
        .from('.hero .line > span', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: 0.15 }, 0.2)
        .from('.hero [data-hero-fade], .scroll-indicator', { opacity: 0, y: 22, duration: 1, ease: 'power2.out', stagger: 0.12 }, 0.7)
        .from('.hero__outline', { opacity: 0, duration: 1.1, ease: 'power2.out' }, 1)
        .from('.hero__badge, .hero__chip', { opacity: 0, scale: 0.6, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.15 }, 1.2)
        .from('.marquee--hero', { opacity: 0, duration: 1 }, 1.2)
        .from('.site-nav', { yPercent: -100, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.5)
        .timeScale(0.85); // lower = slower entrance (1 is the original speed)
    }
    window.AOS?.refresh();
    window.ScrollTrigger?.refresh();
  }
  // Keep the name screen up for at least this long, even when the page loads instantly
  const LOADER_HOLD = reduceMotion ? 0 : 2000; // milliseconds
  // Loading counter: runs 0 → 100 once, in step with the gold line
  const loader = $('.preloader');
  const loaderCount = $('#preloaderCount');
  const countStart = performance.now();
  const COUNT_TIME = 1800; // milliseconds
  if (loader && loaderCount) {
    if (reduceMotion) {
      loaderCount.textContent = '100';
    } else {
      loader.classList.add('is-counting');
      const tickLoader = (now) => {
        const p = Math.min((now - countStart) / COUNT_TIME, 1);
        const eased = 1 - Math.pow(1 - p, 2.2); // quick start, gentle finish
        loader.style.setProperty('--p', eased);
        loaderCount.textContent = Math.round(eased * 100);
        if (p < 1) requestAnimationFrame(tickLoader);
      };
      requestAnimationFrame(tickLoader);
    }
  }

  const revealAfterHold = () => setTimeout(revealPage, Math.max(0, countStart + LOADER_HOLD - performance.now()));
  if (document.readyState === 'complete') revealAfterHold();
  else window.addEventListener('load', revealAfterHold);
  setTimeout(revealPage, LOADER_HOLD + 3000); // never leave visitors stuck on the loader

  /* ------------------------------------------------------------------------
     8. CONTACT FORM — validation only. There is no backend: a valid form opens
        the visitor's email app with the message filled in. Nothing is stored.
     ------------------------------------------------------------------------ */
  const form = $('#contactForm');
  const statusEl = $('#formStatus');

  const validators = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: (v) => /^\+?[\d\s().-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15,
    service: (v) => v !== '',
    message: (v) => v.trim().length >= 10,
  };

  function validateField(field) {
    const check = validators[field.name];
    if (!check) return true;
    const ok = check(field.value);
    field.classList.toggle('is-invalid', !ok);
    field.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  if (form) {
    const fields = $$('input, select, textarea', form);
    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => { if (field.classList.contains('is-invalid')) validateField(field); });
      field.addEventListener('change', () => validateField(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const invalid = fields.filter((field) => !validateField(field));
      if (invalid.length) {
        invalid[0].focus();
        statusEl.hidden = true;
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      const subject = `Photography enquiry — ${data.service}`;
      const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\n\n${data.message}`;
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      statusEl.textContent = 'Your email app should now be open with your message ready — press send there to deliver it. If nothing opened, please email or WhatsApp me directly using the details on this page.';
      statusEl.hidden = false;
    });
  }

  // "Learn More" on a service card pre-selects that service in the form
  $$('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const select = $('#service');
      if (!select) return;
      select.value = link.dataset.service;
      select.classList.remove('is-invalid');
    });
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = Math.max(2027, new Date().getFullYear());
})();
