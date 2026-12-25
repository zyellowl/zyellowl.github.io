# Zhang Lei · jojoo.cc

[jojoo.cc](https://jojoo.cc/) is a static portfolio. GitHub Pages publishes the root of `main` with the custom domain in `CNAME`. There is no build step. To check it locally, run `python3 -m http.server --bind 127.0.0.1 8080` from the repository root.

## Current edition

- `index.html` is the cover and includes the selected projects, writing links, and side projects.
- `folio.css`, `folio.js`, and `assets/folio/` supply the layout, interactions, fonts, and artwork. The typography and paper design take inspiration from [exe.dev](https://exe.dev/). The illustrations and bird mark were made for jojoo.
- [Work](work/), [Resume](resume/), [Blog](blog/), [Thoughts](thoughts/), and [Products](products/) have their own HTML pages. Keep list and cover links in sync when publishing new writing.
- `theme.js` supports both editions. Source Serif 4 and Courier Prime are distributed with their SIL Open Font License files in `assets/folio/`.

## Earlier editions

[Classic](classic/) retains the horizontal card layout and reading pages. Its HTML uses `styles.css`, `stage.js`, `nav.js`, and the original shared assets. The unmodified site preceding the paper edition is tagged `pre-redesign-20261225`. The earlier version is tagged `pre-redesign-20261110`.

The game library at [/game/](https://jojoo.cc/game/) is published independently. Keep the standalone product and admin pages separate. The closed chat route redirects home.
