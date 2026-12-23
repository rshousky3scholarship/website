/* ============================================================
   GALLERY
   ------------------------------------------------------------
   HOW TO ADD PHOTOS
   1. Copy your photo into images/gallery/<event-id>/ (JPG works best,
      about 1600 px on the long side keeps pages fast).
   2. Add a line for it in that event's `photos` list below:
        { src: 'images/gallery/cornhole-2026/07.jpg',
          alt: 'Two teams playing cornhole',          <- describes the picture for screen readers
          title: 'Championship round',                <- shown on hover and in the viewer
          description: 'The final match of the day.'  <- shown in the viewer (optional)
        },
   HOW TO ADD AN EVENT
   Copy one whole event block, give it a new unique `id`, and edit
   the title, date, and photos. Leave `photos: []` empty to show a
   "photos coming soon" note.
   ============================================================ */

const GALLERY_EVENTS = [
  {
    id: 'cornhole-2026',
    title: 'Cornhole Tournament',
    date: 'October 17, 2026',
    blurb: '',
    photos: [
      { src: '/images/gallery/cornhole/854577797_1064977149856769_2578019541909584121_n.jpg' },
      { src: '/images/gallery/cornhole/854127435_1064977203190097_3733985695627352626_n.jpg' },
    ],
  },
  {
    id: 'phillies-2026',
    title: 'Gift of Life Phillies Game Tailgate',
    date: 'August 22, 2026',
    blurb: '',
    photos: [
      { src: '/images/gallery/phillies/785679809_1018083561212795_5749234451475261288_n.jpg' },
      { src: '/images/gallery/phillies/784435364_1018082481212903_5609253499769050630_n.jpg' },
      { src: '/images/gallery/phillies/778985324_1018082837879534_1620191220178709685_n.jpg' },
      { src: '/images/gallery/phillies/785603353_1018082431212908_2847084636291734367_n.jpg' },
      { src: '/images/gallery/phillies/786072927_1018083257879492_5258354668514214801_n.jpg' },
      { src: '/images/gallery/phillies/785603347_1018083441212807_3644552960977003623_n.jpg' },
      { src: '/images/gallery/phillies/778985154_1018083551212796_3495238721459416129_n.jpg' },
      { src: '/images/gallery/phillies/783858257_1018083417879476_6567256968730902120_n.jpg' },
      { src: '/images/gallery/phillies/784005220_1018082624546222_308761263592572053_n.jpg' },
      { src: '/images/gallery/phillies/778984897_1018082517879566_5781592506919218728_n.jpg' },
      { src: '/images/gallery/phillies/778985080_1018083367879481_6912293883384621070_n.jpg' },
      { src: '/images/gallery/phillies/778985025_1018082811212870_3028028344524760476_n.jpg' },
    ],
  },
  /*{
    id: 'donor-dash-2026',
    title: 'Gift of Life Donor Dash 2026',
    date: 'April 26, 2026',
    blurb: '',
    photos: [
      { src: '' },
    ],
  },*/
  {
    id: 'bingo-fundraiser-2026',
    title: 'Bingo Fundraiser',
    date: 'March 7, 2026',
    blurb: '',
    photos: [
      { src: '/images/gallery/bingo/649074799_877498175271335_4475423010285886480_n.jpg' },
      { src: '/images/gallery/bingo/648576246_877498531937966_4505607290573262248_n.jpg' },
      { src: '/images/gallery/bingo/649119177_877498195271333_4879763591950043016_n.jpg' },
      { src: '/images/gallery/bingo/648855704_877497901938029_8230011119644879960_n.jpg' },
      { src: '/images/gallery/bingo/649137740_877498278604658_7015092834116847367_n.jpg' },
      { src: '/images/gallery/bingo/649108225_877497971938022_2032791747929401409_n.jpg' },
      { src: '/images/gallery/bingo/648941074_877498115271341_3076886472773111192_n.jpg' },
      { src: '/images/gallery/bingo/648864912_877498181938001_5320395638866369419_n.jpg' },
      { src: '/images/gallery/bingo/649685237_877498548604631_2295543709049295911_n.jpg' },
      { src: '/images/gallery/bingo/649192811_877498491937970_3805165916344290513_n.jpg' },
      { src: '/images/gallery/bingo/649663932_877498451937974_706569804078186017_n.jpg' },
      { src: '/images/gallery/bingo/648850857_877498568604629_2837909925251320561_n.jpg' },
      { src: '/images/gallery/bingo/648941078_877498241937995_5119839040459924789_n.jpg' },
    ],
  },
  /*{
    id: 'walk-run',
    title: 'Gift of Life Donor Dash 2025',
    date: 'April 27, 2025',
    blurb: '',
    photos: [
      { src: '' },
      { src: '', alt: '', title: '', description: '' },
    ],
  },*/
];


/* ============================================================
   Everything below builds the page. You should not need to edit it.
   ============================================================ */
(function () {
  const filterBar = document.getElementById('gallery-filters');
  const root = document.getElementById('gallery-root');
  const dialog = document.getElementById('lightbox');
  if (!filterBar || !root || !dialog) return;

  const els = {
    img: document.getElementById('lb-img'),
    event: document.getElementById('lb-event'),
    title: document.getElementById('lb-title'),
    desc: document.getElementById('lb-desc'),
    count: document.getElementById('lb-count'),
    prev: document.getElementById('lb-prev'),
    next: document.getElementById('lb-next'),
    close: document.getElementById('lb-close'),
    stage: document.getElementById('lb-stage'),
  };

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const total = GALLERY_EVENTS.reduce((n, e) => n + e.photos.length, 0);

  /* ---------- Filter buttons ---------- */
  function renderFilters(activeId) {
    const pills = [{ id: 'all', label: 'All events', count: total }].concat(
      GALLERY_EVENTS.map(e => ({ id: e.id, label: e.title, count: e.photos.length }))
    );
    filterBar.innerHTML = pills.map(p => `
      <button type="button" class="filter-pill" data-filter="${esc(p.id)}" aria-pressed="${p.id === activeId}">
        ${esc(p.label)}<span class="count">${p.count}</span>
      </button>`).join('');
  }

  /* ---------- Event sections ---------- */
  function renderEvents() {
    root.innerHTML = GALLERY_EVENTS.map((ev, ei) => {
      const n = ev.photos.length;
      const meta = [ev.date, `${n} ${n === 1 ? 'photo' : 'photos'}`].filter(Boolean).join(' · ');
      const body = n === 0
        ? '<p class="placeholder-note">Check back later! Photos from this event are coming soon!</p>'
        : `<div class="gallery-grid">${ev.photos.map((p, pi) => `
            <button type="button" class="gallery-item" data-event="${ei}" data-photo="${pi}" aria-label="View photo: ${esc(p.title || 'Photo ' + (pi + 1))}">
              <img src="${esc(p.src)}" alt="${esc(p.alt || p.title || '')}" loading="lazy" decoding="async">
              ${p.title ? `<span class="gallery-item-label">${esc(p.title)}</span>` : ''}
            </button>`).join('')}</div>`;
      return `
        <div class="gallery-event" id="${esc(ev.id)}" data-event-id="${esc(ev.id)}">
          <div class="gallery-event-head">
            <div>
              <h2>${esc(ev.title)}</h2>
              <p class="gallery-event-meta">${esc(meta)}</p>
            </div>
            ${ev.blurb ? `<p class="gallery-event-blurb">${esc(ev.blurb)}</p>` : ''}
          </div>
          ${body}
        </div>`;
    }).join('');
  }

  function applyFilter(id, updateHash) {
    const valid = id === 'all' || GALLERY_EVENTS.some(e => e.id === id);
    const active = valid ? id : 'all';
    root.querySelectorAll('.gallery-event').forEach(el => {
      el.hidden = active !== 'all' && el.dataset.eventId !== active;
    });
    filterBar.querySelectorAll('.filter-pill').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.filter === active));
    });
    if (updateHash) {
      history.replaceState(null, '', active === 'all' ? location.pathname + location.search : '#' + active);
    }
  }

  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (btn) applyFilter(btn.dataset.filter, true);
  });
  window.addEventListener('hashchange', () => applyFilter(location.hash.slice(1), false));

  /* ---------- Photo viewer ---------- */
  let current = { event: 0, photo: 0 };

  function show() {
    const ev = GALLERY_EVENTS[current.event];
    const p = ev.photos[current.photo];
    els.img.src = p.src;
    els.img.alt = p.alt || p.title || '';
    els.event.innerHTML = [ev.title, ev.date].filter(Boolean).map(esc).join('<br>');
    els.title.textContent = p.title || '';
    els.title.hidden = !p.title;
    els.desc.textContent = p.description || '';
    els.desc.hidden = !p.description;
    els.count.textContent = `Photo ${current.photo + 1} of ${ev.photos.length}`;
    const single = ev.photos.length < 2;
    els.prev.hidden = single;
    els.next.hidden = single;
    // Warm the cache for the neighbors so arrows feel instant
    [1, -1].forEach(d => {
      const n = ev.photos[(current.photo + d + ev.photos.length) % ev.photos.length];
      if (n) new Image().src = n.src;
    });
  }

  function step(d) {
    const len = GALLERY_EVENTS[current.event].photos.length;
    current.photo = (current.photo + d + len) % len;
    show();
  }

  function openViewer(ei, pi) {
    current = { event: ei, photo: pi };
    show();
    document.documentElement.classList.add('lb-open');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    els.close.focus();
  }

  root.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (item) openViewer(Number(item.dataset.event), Number(item.dataset.photo));
  });

  els.prev.addEventListener('click', () => step(-1));
  els.next.addEventListener('click', () => step(1));
  els.close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.documentElement.classList.remove('lb-open'));
  // Clicking the dark area around the photo closes the viewer
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target === els.stage) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // Swipe left/right inside the viewer on touch screens
  let sx = null;
  dialog.addEventListener('pointerdown', e => { if (e.target === els.img) sx = e.clientX; });
  dialog.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  /* ---------- Start ---------- */
  renderEvents();
  renderFilters('all');
  applyFilter(location.hash.slice(1), false);
})();
