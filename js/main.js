/* ============================================================
   Shared header + footer, injected on every page.
   Edit the HTML strings below ONCE and every page updates.
   ============================================================ */

const NAV_ITEMS = [
  { href: 'who-we-are.html', label: 'Who We Are', key: 'who-we-are' },
  { href: 'sponsors.html', label: 'Our Sponsors', key: 'sponsors' },
/*  { href: 'recipients.html', label: 'Past Recipients', key: 'recipients' }, */
  { href: 'events.html', label: 'Events', key: 'events' },
  { href: 'gallery.html', label: 'Gallery', key: 'gallery' },
  { href: 'nominate.html', label: 'Nominate', key: 'nominate' },
];

function renderHeader(activeKey) {
  const el = document.getElementById('site-header');
  if (!el) return;

  const links = NAV_ITEMS.map(item =>
    `<li><a href="${item.href}" class="${item.key === activeKey ? 'active' : ''}">${item.label}</a></li>`
  ).join('');

  el.innerHTML = `
    <div class="nav-row">
      <a href="https://rshousky3scholarship.github.io/website" class="brand">
        <img src="images/logos/logo-horizontal.png" alt="Ronald A. Shousky III Memorial Scholarship">
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <ul class="nav-links" id="nav-links">
        ${links}
        <li><a href="donate.html" class="nav-cta ${activeKey === 'donate' ? 'active' : ''}">Donate</a></li>
      </ul>
    </div>
  `;

  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
}

/* Footer "Explore" links. The page you are currently on is left out automatically
   (matched by each page's data-page key). Edit this list to add or remove links. */
const FOOTER_LINKS = [
  { href: 'who-we-are.html', label: 'Who We Are', key: 'who-we-are' },
/*  { href: 'recipients.html', label: 'Past Recipients', key: 'recipients' }, */
  { href: 'sponsors.html', label: 'Our Sponsors', key: 'sponsors' },
  { href: 'events.html', label: 'Events', key: 'events' },
  { href: 'gallery.html', label: 'Gallery', key: 'gallery' },
  { href: 'nominate.html', label: 'Nominate', key: 'nominate' },
  { href: 'donate.html', label: 'Donate', key: 'donate' },
  { href: 'faq.html', label: 'FAQ', key: 'faq' },
];

function renderFooter(activeKey) {
  const el = document.getElementById('site-footer');
  if (!el) return;

  const footerLinks = FOOTER_LINKS
    .filter(item => item.key !== activeKey)
    .map(item => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join('\n            ');

  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="images/logos/logo-horizontal-white.png" alt="Ronald A. Shousky III Memorial Scholarship">
          <p style="color:#B9C6DA; max-width:34ch;">Honoring Ronnie&rsquo;s legacy of faith, compassion, service, and resilience by providing financial assistance to students pursuing a Catholic high school education.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul class="footer-links">
            ${footerLinks}
          </ul>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <ul class="footer-links">
            <li><a href="mailto:rshousky3scholarship@gmail.com">rshousky3scholarship@gmail.com</a></li>
            <li>4608 Salmon St<br>Philadelphia, PA 19137</li>
            <li><a href="https://www.facebook.com/profile.php?id=100090334813599" target="_blank" rel="noopener">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span id="year"></span> Ronald A. Shousky III Memorial Scholarship. All Rights Reserved.</span>
        <span>Proudly supported by Stock&rsquo;s Bakery.</span>
      </div>
    </div>
  `;
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================================
   Photo carousel. Any element with [data-carousel] becomes one.
   Arrows, dots, swipe, keyboard, and a pause button. It stops
   auto-advancing while hovered or focused, and never auto-plays
   for visitors who prefer reduced motion.
   ============================================================ */
function initCarousels() {
  const INTERVAL = 5500;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carousel]').forEach(root => {
    const track = root.querySelector('.carousel-track');
    const slides = Array.from(root.querySelectorAll('.carousel-slide'));
    const dotsEl = root.querySelector('[data-carousel-dots]');
    const prevBtn = root.querySelector('[data-carousel-prev]');
    const nextBtn = root.querySelector('[data-carousel-next]');
    const toggleBtn = root.querySelector('[data-carousel-toggle]');
    const viewport = root.querySelector('.carousel-viewport');
    if (!track || slides.length === 0) return;

    let index = 0;
    let wantsPlay = !reducedMotion; // the visitor's choice (pause button)
    let held = false;               // temporarily held by hover or focus
    let timer = null;

    // Dots
    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'carousel-dot';
      b.setAttribute('aria-label', `Go to photo ${i + 1} of ${slides.length}`);
      b.addEventListener('click', () => goTo(i));
      dotsEl && dotsEl.appendChild(b);
      return b;
    });

    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
    });

    function render() {
      track.style.transform = `translateX(${-index * 100}%)`;
      slides.forEach((s, i) => s.setAttribute('aria-hidden', i === index ? 'false' : 'true'));
      dots.forEach((d, i) => d.setAttribute('aria-current', i === index ? 'true' : 'false'));
      track.setAttribute('aria-live', wantsPlay ? 'off' : 'polite');
      root.classList.toggle('is-paused', !wantsPlay);
      if (toggleBtn) toggleBtn.setAttribute('aria-label', wantsPlay ? 'Pause slideshow' : 'Play slideshow');
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      render();
      restart();
    }

    function stop() { clearInterval(timer); timer = null; }
    function restart() {
      stop();
      if (wantsPlay && !held && slides.length > 1 && !document.hidden) {
        timer = setInterval(() => goTo(index + 1), INTERVAL);
      }
    }

    prevBtn && prevBtn.addEventListener('click', () => goTo(index - 1));
    nextBtn && nextBtn.addEventListener('click', () => goTo(index + 1));
    toggleBtn && toggleBtn.addEventListener('click', () => { wantsPlay = !wantsPlay; render(); restart(); });

    root.addEventListener('mouseenter', () => { held = true; stop(); });
    root.addEventListener('mouseleave', () => { held = false; restart(); });
    root.addEventListener('focusin', () => { held = true; stop(); });
    root.addEventListener('focusout', () => { held = false; restart(); });
    document.addEventListener('visibilitychange', restart);

    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { goTo(index - 1); }
      if (e.key === 'ArrowRight') { goTo(index + 1); }
    });

    // Swipe on touch screens
    let startX = null;
    viewport.addEventListener('pointerdown', e => { startX = e.clientX; });
    viewport.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    });
    viewport.addEventListener('pointercancel', () => { startX = null; });

    if (slides.length < 2) {
      [prevBtn, nextBtn, toggleBtn, dotsEl].forEach(el => el && (el.hidden = true));
    }

    render();
    restart();
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const done = document.getElementById('form-success');
  if (!form || !done) return;
  const errorEl = document.getElementById('form-error');
  const submitBtn = document.getElementById('form-submit');
  const previewNote = document.getElementById('form-preview-note');
  const resetBtn = document.getElementById('form-reset');

  // Attachments: limits are checked here before anything is sent.
  const MAX_FILES = 5;
  const MAX_MB = 10;
  const fileInput = document.getElementById('attachment');
  const fileError = document.getElementById('file-error');

  function filesOk() {
    if (!fileInput || !fileError) return true;
    fileError.hidden = true;
    const files = Array.from(fileInput.files);
    let msg = '';
    if (files.length > MAX_FILES) {
      msg = `Please attach no more than ${MAX_FILES} files.`;
    } else {
      const big = files.find(f => f.size > MAX_MB * 1024 * 1024);
      if (big) msg = `"${big.name}" is larger than ${MAX_MB} MB.`;
    }
    if (msg) { fileError.textContent = msg; fileError.hidden = false; return false; }
    return true;
  }
  fileInput && fileInput.addEventListener('change', () => { if (!filesOk()) fileInput.value = ''; });

  function showThanks(sent) {
    form.reset();
    form.hidden = true;
    errorEl.hidden = true;
    fileError && (fileError.hidden = true);
    previewNote.hidden = sent;   // "preview only" note appears when nothing was really sent
    done.hidden = false;
    done.focus();
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    errorEl.hidden = true;
    if (!filesOk()) return;
    const action = (form.getAttribute('action') || '').trim();

    // Not connected to a form service yet: preview the confirmation only.
    if (!action || action === '#') {
      showThanks(false);
      return;
    }

    submitBtn.disabled = true;
    const label = submitBtn.textContent;
    submitBtn.textContent = 'Sending\u2026';
    try {
      const res = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      showThanks(true);
    } catch (err) {
      errorEl.hidden = false;   // keep what they typed so nothing is lost
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = label;
    }
  });

  resetBtn && resetBtn.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    const first = form.querySelector('input, textarea');
    first && first.focus();
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const activeKey = document.body.getAttribute('data-page') || '';
  renderHeader(activeKey);
  renderFooter(activeKey);
  initCarousels();
  initFaqAccordion();
  initContactForm();
});
