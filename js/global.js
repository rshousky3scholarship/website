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
      <a href="https://ronaldashousky3memorialscholarship.com" class="brand">
        <img alt="Ronald A. Shousky III Memorial Scholarship" id="headerLogo">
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
          <img alt="Ronald A. Shousky III Memorial Scholarship" id="footerLogo">
          <p style="color:#B9C6DA; max-width:34ch;" id="footerText"></p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul class="footer-links">
            ${footerLinks}
          </ul>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <ul class="footer-links" id="footerExternalLinks">
            <li><a id="footerEmail"></a></li>
            <li id="footerAddress"></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span id="year"></span> <span id="footerCopyright"></span></span>
        <span id="footerShoutout"></span>
      </div>
    </div>
  `;
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  const activeKey = document.body.getAttribute("data-page") || "";
  renderHeader(activeKey);
  renderFooter(activeKey);
});

async function loadGlobalContent() {
  const response = await fetch("json/global.json");
  const data = await response.json();
  
  document.getElementById("headerLogo").src = data.header.logo;

  document.getElementById("footerLogo").src = data.footer.logo;
  document.getElementById("footerText").textContent = data.footer.text;

  document.getElementById("footerEmail").textContent = data.footer.email;
  document.getElementById("footerEmail").href = "mailto:" + data.footer.email;
  document.getElementById("footerAddress").textContent = data.footer.address;

  data.footer.externalLinks.forEach(link => {
    const list = document.getElementById("footerExternalLinks");
    const listItem = document.createElement("li");
    const listLink = document.createElement("a");
    listLink.target = "_blank";
    listLink.rel = "noopener";
    listLink.textContent = link.displayText;
    listLink.href = link.link;
    listItem.append(listLink);
    list.append(listItem);
  });

  document.getElementById("footerCopyright").textContent = data.footer.copyright;
  document.getElementById("footerShoutout").textContent = data.footer.shoutout;
}

document.addEventListener("DOMContentLoaded", () => {
  loadGlobalContent();
});
