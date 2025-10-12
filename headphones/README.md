# Headphones — ALX HTML/CSS Project

Building a web page the right way is easier with good foundations:

- reset CSS styling
- use CSS variables
- prefer simple, generic selectors
- avoid overly specific selectors
- keep HTML structure simple (div containers are your friend)

This repo contains a progressive set of tasks that build a landing page step‑by‑step (header → hero → sections → footer → animations → hamburger menu).

Preview rule highlights (apply to all pages)

- Mobile layout triggers at screen widths of 480px or less.
- Link hover/active color: #FF6565
- Button hover/active: opacity: 0.9
- Max content width: 1000px, centered horizontally
- Keep selectors simple and components reusable.

Assets

- images\_.zip — all image assets used throughout tasks
- holberton_school-icon.zip — custom icon font demo (used in task 1)

How the tasks are organized

- 0-index.html / 0-styles.css — Header / Hero (task 1)
- 1-index.html / 1-styles.css — "What we do..." section (task 2, uses icon font)
- 2-index.html / 2-styles.css — "Our results" section (task 3)
- 3-index.html / 3-styles.css — Contact form (task 4)
- 4-index.html / 4-styles.css — Footer + full page (task 5)
- 6-index.html / 6-styles.css — Draw pentagons via HTML/CSS (task 6)
- 7-index.html / 7-styles.css — Add animations to items (task 7)
- 8-index.html / 8-styles.css / 8-script.js — Hamburger menu (task 8)

Quick start — local preview

1. Unzip assets:
   - images\_.zip → keep files in the same folder as the index files (or update paths in the CSS).
   - holberton_school-icon.zip → import the font files and demo CSS, or copy font files into the project and reference them in the stylesheet used by 1-index.html.
2. Open any index file in your browser (e.g., open `0-index.html`) to preview that step.
3. For final preview open `8-index.html` to see the responsive hamburger menu and full page.

Notes / Implementation tips

- Start layout from outside → inside (container → sections → components).
- Reuse components (cards, icons, buttons) across tasks.
- For the "Our results" pentagons (task 6) use pure HTML + CSS (no images).
- For the hamburger menu (task 8) use a small vanilla JS file (`8-script.js`) that toggles a CSS class to open/close the menu.
- Keep animations smooth and lightweight; prefer transforms and opacity over layout changes.

Accessibility & performance

- Prefer semantic tags where appropriate (header, nav, main, footer).
- Add alt attributes for images.
- Keep animations subtle and provide reduced-motion support where possible.

License

- MIT

If you need a live preview workflow, use a lightweight static-server (e.g., `npx http-server`), or open the HTML files directly in the browser.
