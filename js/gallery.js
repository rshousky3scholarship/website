---
---
/* ============================================================
   GALLERY
   ------------------------------------------------------------
   HOW TO ADD PHOTOS
   1. Copy your photo into images/gallery/<event-id>/ (JPG works best,
      about 1600 px on the long side keeps pages fast).
   2. Add a line for it in that event"s `photos` list below:
        { src: "images/gallery/cornhole-2026/07.jpg",
          alt: "Two teams playing cornhole",          <- describes the picture for screen readers
          title: "Championship round",                <- shown on hover and in the viewer
          description: "The final match of the day."  <- shown in the viewer (optional)
        },
   HOW TO ADD AN EVENT
   Copy one whole event block, give it a new unique `id`, and edit
   the title, date, and photos. Leave `photos: []` empty to show a
   "photos coming soon" note.
   ============================================================ */
{% assign gallery = site.data.gallery %}
const GALLERY_EVENTS = [
  {% for event in gallery.gallery %}
  {
    id: "{{ event.eventName | jsonify }}".replaceAll(' ', ''),
    title: "{{ event.eventName | jsonify }}",
    date: "{{ event.eventDate.month | jsonify }} {{ event.eventDate.day | jsonify }}, {{ event.eventDate.year | jsonify }}",
    blurb: "{{ event.description | jsonify }}",
    photos: [
      {% for image in event.images %}
      { src: "{{ image.image | relative_url | jsonify }}", alt: "{{ image.alt | jsonify }}", title: "{{ image.title | jsonify }}", description: "{{ image.description | jsonify }}" },
      {% endfor %}
    ],
  },
  {% endfor %}
];


/* ============================================================
   Everything below builds the page. You should not need to edit it.
   ============================================================ */
(function () {
  const filterBar = document.getElementById("gallery-filters");
  const root = document.getElementById("gallery-root");
  const dialog = document.getElementById("lightbox");
  if (!filterBar || !root || !dialog) return;

  const els = {
    img: document.getElementById("lb-img"),
    event: document.getElementById("lb-event"),
    title: document.getElementById("lb-title"),
    desc: document.getElementById("lb-desc"),
    count: document.getElementById("lb-count"),
    prev: document.getElementById("lb-prev"),
    next: document.getElementById("lb-next"),
    close: document.getElementById("lb-close"),
    stage: document.getElementById("lb-stage"),
  };

  const esc = s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/"/g, "&#39;");

  const total = GALLERY_EVENTS.reduce((n, e) => n + e.photos.length, 0);

  /* ---------- Filter buttons ---------- */
  function renderFilters(activeId) {
    const pills = [{ id: "all", label: "All events", count: total }].concat(
      GALLERY_EVENTS.map(e => ({ id: e.id, label: e.title, count: e.photos.length }))
    );
    filterBar.innerHTML = pills.map(p => `
      <button type="button" class="filter-pill" data-filter="${esc(p.id)}" aria-pressed="${p.id === activeId}">
        ${esc(p.label)}<span class="count">${p.count}</span>
      </button>`).join("");
  }

  /* ---------- Event sections ---------- */
  function renderEvents() {
    root.innerHTML = GALLERY_EVENTS.map((ev, ei) => {
      const n = ev.photos.length;
      const meta = [ev.date, `${n} ${n === 1 ? "photo" : "photos"}`].filter(Boolean).join(" · ");
      const body = n === 0
        ? `<p class="placeholder-note">Check back later! Photos from this event are coming soon!</p>`
        : `<div class="gallery-grid">${ev.photos.map((p, pi) => `
            <button type="button" class="gallery-item" data-event="${ei}" data-photo="${pi}" aria-label="View photo: ${esc(p.title || "Photo " + (pi + 1))}">
              <img src="${esc(p.src)}" alt="${esc(p.alt || p.title || "")}" loading="lazy" decoding="async">
              ${p.title ? `<span class="gallery-item-label">${esc(p.title)}</span>` : ""}
            </button>`).join("")}</div>`;
      return `
        <div class="gallery-event" id="${esc(ev.id)}" data-event-id="${esc(ev.id)}">
          <div class="gallery-event-head">
            <div>
              <h2>${esc(ev.title)}</h2>
              <p class="gallery-event-meta">${esc(meta)}</p>
            </div>
            ${ev.blurb ? `<p class="gallery-event-blurb">${esc(ev.blurb)}</p>` : ""}
          </div>
          ${body}
        </div>`;
    }).join("");
  }

  function applyFilter(id, updateHash) {
    const valid = id === "all" || GALLERY_EVENTS.some(e => e.id === id);
    const active = valid ? id : "all";
    root.querySelectorAll(".gallery-event").forEach(el => {
      el.hidden = active !== "all" && el.dataset.eventId !== active;
    });
    filterBar.querySelectorAll(".filter-pill").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.filter === active));
    });
    if (updateHash) {
      history.replaceState(null, "", active === "all" ? location.pathname + location.search : "#" + active);
    }
  }

  filterBar.addEventListener("click", e => {
    const btn = e.target.closest(".filter-pill");
    if (btn) applyFilter(btn.dataset.filter, true);
  });
  window.addEventListener("hashchange", () => applyFilter(location.hash.slice(1), false));

  /* ---------- Photo viewer ---------- */
  let current = { event: 0, photo: 0 };

  function show() {
    const ev = GALLERY_EVENTS[current.event];
    const p = ev.photos[current.photo];
    els.img.src = p.src;
    els.img.alt = p.alt || p.title || "";
    els.event.innerHTML = [ev.title, ev.date].filter(Boolean).map(esc).join("<br>");
    els.title.textContent = p.title || "";
    els.title.hidden = !p.title;
    els.desc.textContent = p.description || "";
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
    document.documentElement.classList.add("lb-open");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    els.close.focus();
  }

  root.addEventListener("click", e => {
    const item = e.target.closest(".gallery-item");
    if (item) openViewer(Number(item.dataset.event), Number(item.dataset.photo));
  });

  els.prev.addEventListener("click", () => step(-1));
  els.next.addEventListener("click", () => step(1));
  els.close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => document.documentElement.classList.remove("lb-open"));
  // Clicking the dark area around the photo closes the viewer
  dialog.addEventListener("click", e => {
    if (e.target === dialog || e.target === els.stage) dialog.close();
  });
  dialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Swipe left/right inside the viewer on touch screens
  let sx = null;
  dialog.addEventListener("pointerdown", e => { if (e.target === els.img) sx = e.clientX; });
  dialog.addEventListener("pointerup", e => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  /* ---------- Start ---------- */
  renderEvents();
  renderFilters("all");
  applyFilter(location.hash.slice(1), false);
})();
