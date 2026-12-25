# Ronald A. Shousky III Memorial Scholarship — Website

## Structure
index.html          Home
who-we-are.html      Ronnie's story, history, purpose, mission
sponsors.html        Stock's Bakery + community sponsors
recipients.html      Past scholarship recipients (placeholder cards)
events.html          Upcoming + past events
gallery.html         Photo gallery, grouped by event, with a photo viewer
nominate.html        Nomination + essay forms for teachers/students
donate.html          Donate online / by mail
faq.html             FAQ accordion + contact form

css/style.css   All styling. Colors and fonts are set once at the top as
                CSS variables (--navy, --gold, etc.) — change a variable
                and it updates the whole site.
js/global.js    Shared header + footer, injected into every page from one
                place (NAV_ITEMS list at the top). Also runs the mobile
                menu.

## Colors & Fonts
- Navy: `#003571` (`--navy`), with `--navy-deep` / `--navy-soft` shades
  derived from it.
- Gold: `#C5A95E` (`--gold`), with `--gold-deep` / `--gold-pale` shades.
- Headings: **Fredoka** (friendly, rounded display font).
- Body text: **Poppins**.
- Both are free Google Fonts, loaded via a CDN link at the top of
  `style.css` — no local font files needed, just an internet connection
  when the page loads.

## To edit shared nav/footer
Edit `js/main.js` once — `NAV_ITEMS` for links, `renderFooter()` for the
footer content. Every page picks it up automatically.

## Deploying
Any static host works: GitHub Pages, Netlify, Vercel, or just upload the
whole folder via FTP to your current GoDaddy hosting.
