async function loadContent() {
  const response = await fetch("json/index.json");
  const data = await response.json();

  /* Webpage */
  document.title = data.webpage.title;
  document.querySelector('meta[name="description"]').content = data.webpage.description;

  /* Hero Section */
  document.getElementById("indexHeroEyebrow").textContent = data.hero.eyebrow;
  document.getElementById("indexHeroTitle").textContent = data.hero.title;
  document.getElementById("indexHeroDescription").textContent = data.hero.description;
  document.getElementById("indexHeroButtonOne").textContent = data.hero.buttonOne.text;
  document.getElementById("indexHeroButtonOne").href = data.hero.buttonOne.link;
  document.getElementById("indexHeroButtonTwo").textContent = data.hero.buttonTwo.text;
  document.getElementById("indexHeroButtonTwo").href = data.hero.buttonTwo.link;
  document.getElementById("indexHeroImage").src = data.hero.image;

  /* Quick Links Section */
  document.getElementById("indexQuickLinksEyebrow").textContent = data.quickLinks.eyebrow;
  document.getElementById("indexQuickLinksTitle").textContent = data.quickLinks.title;
  document.getElementById("indexQuickLinksOneTitle").textContent = data.quickLinks.linkOne.title;
  document.getElementById("indexQuickLinksOneDescription").textContent = data.quickLinks.linkOne.description;
  document.getElementById("indexQuickLinksOneButton").textContent = data.quickLinks.linkOne.buttonText;
  document.getElementById("indexQuickLinksOneButton").href = data.quickLinks.linkOne.buttonLink;

  document.getElementById("indexQuickLinksTwoTitle").textContent = data.quickLinks.linkTwo.title;
  document.getElementById("indexQuickLinksTwoDescription").textContent = data.quickLinks.linkTwo.description;
  document.getElementById("indexQuickLinksTwoButton").textContent = data.quickLinks.linkTwo.buttonText;
  document.getElementById("indexQuickLinksTwoButton").href = data.quickLinks.linkTwo.buttonLink;

  document.getElementById("indexQuickLinksThreeTitle").textContent = data.quickLinks.linkThree.title;
  document.getElementById("indexQuickLinksThreeDescription").textContent = data.quickLinks.linkThree.description;
  document.getElementById("indexQuickLinksThreeButton").textContent = data.quickLinks.linkThree.buttonText;
  document.getElementById("indexQuickLinksThreeButton").href = data.quickLinks.linkThree.buttonLink;

  /* Spotlight Section */
  document.getElementById("indexSpotlightEyebrow").textContent = data.spotlight.eyebrow;
  document.getElementById("indexSpotlightTitle").textContent = data.spotlight.title;
  document.getElementById("indexSpotlightDescription").textContent = data.spotlight.description;
  document.getElementById("indexSpotlightButton").textContent = data.spotlight.buttonText;
  document.getElementById("indexSpotlightButton").href = data.spotlight.buttonLink;

  /* Makes Image Carousel Images */
  data.spotlight.imageCarousel.forEach(imageSource, altText => {
    const imageCarousel = document.getElementById("indexImageCarousel");
    const figure = document.createElement("figure");
    figure.className = "carousel-slide";

    const carouselImage = document.createElement("img");
    carouselImage.src = imageSource;
    carouselImage.alt - altText;
    
    figure.append(carouselImage);
    imageCarousel.append(figure);
  });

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

  initCarousels();

  /* Call to Action Section */
  document.getElementById("indexCTAEyebrow").textContent = data.index.callToAction.eyebrow;
  document.getElementById("indexCTATitle").textContent = data.index.callToAction.title;
  document.getElementById("indexCTADescription").textContent = data.index.callToAction.description;
  document.getElementById("indexCTAButton").textContent = data.index.callToAction.buttonText;
  document.getElementById("indexCTAButton").href = data.index.callToAction.buttonLink;
}

document.addEventListener("DOMContentLoaded", () => {
  loadContent();
});
