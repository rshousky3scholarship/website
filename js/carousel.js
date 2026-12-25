/* ============================================================
Photo carousel. Any element with [data-carousel] becomes one.
Arrows, dots, swipe, keyboard, and a pause button. It stops
auto-advancing while hovered or focused, and never auto-plays
for visitors who prefer reduced motion.
============================================================ */
function initCarousels() {
  const INTERVAL = 5500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-carousel]").forEach(root => {
    const track = root.querySelector(".carousel-track");
    const slides = Array.from(root.querySelectorAll(".carousel-slide"));
    const dotsEl = root.querySelector("[data-carousel-dots]");
    const prevBtn = root.querySelector("[data-carousel-prev]");
    const nextBtn = root.querySelector("[data-carousel-next]");
    const toggleBtn = root.querySelector("[data-carousel-toggle]");
    const viewport = root.querySelector(".carousel-viewport");
    if (!track || slides.length === 0) return;

    let index = 0;
    let wantsPlay = !reducedMotion; // the visitor"s choice (pause button)
    let held = false;               // temporarily held by hover or focus
    let timer = null;

    // Dots
    const dots = slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("aria-label", `Go to photo ${i + 1} of ${slides.length}`);
      b.addEventListener("click", () => goTo(i));
      dotsEl && dotsEl.appendChild(b);
      return b;
    });

    slides.forEach((s, i) => {
      s.setAttribute("role", "group");
      s.setAttribute("aria-roledescription", "slide");
      s.setAttribute("aria-label", `${i + 1} of ${slides.length}`);
    });

    function render() {
      track.style.transform = `translateX(${-index * 100}%)`;
      slides.forEach((s, i) => s.setAttribute("aria-hidden", i === index ? "false" : "true"));
      dots.forEach((d, i) => d.setAttribute("aria-current", i === index ? "true" : "false"));
      track.setAttribute("aria-live", wantsPlay ? "off" : "polite");
      root.classList.toggle("is-paused", !wantsPlay);
      if (toggleBtn) toggleBtn.setAttribute("aria-label", wantsPlay ? "Pause slideshow" : "Play slideshow");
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

    prevBtn && prevBtn.addEventListener("click", () => goTo(index - 1));
    nextBtn && nextBtn.addEventListener("click", () => goTo(index + 1));
    toggleBtn && toggleBtn.addEventListener("click", () => { wantsPlay = !wantsPlay; render(); restart(); });

    root.addEventListener("mouseenter", () => { held = true; stop(); });
    root.addEventListener("mouseleave", () => { held = false; restart(); });
    root.addEventListener("focusin", () => { held = true; stop(); });
    root.addEventListener("focusout", () => { held = false; restart(); });
    document.addEventListener("visibilitychange", restart);

    root.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { goTo(index - 1); }
      if (e.key === "ArrowRight") { goTo(index + 1); }
    });

    // Swipe on touch screens
    let startX = null;
    viewport.addEventListener("pointerdown", e => { startX = e.clientX; });
    viewport.addEventListener("pointerup", e => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    });
    viewport.addEventListener("pointercancel", () => { startX = null; });

    if (slides.length < 2) {
      [prevBtn, nextBtn, toggleBtn, dotsEl].forEach(el => el && (el.hidden = true));
    }

    render();
    restart();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCarousels();
});
