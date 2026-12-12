# gambeta-homepage

The public site for [Gambeta](https://github.com/GermanDZ/gambeta), published with GitHub Pages at <https://gambeta.germandz.com>.

Plain HTML, CSS and one small JS file in `site/`, no build step. English is at the root, Spanish under `site/es/`. Themes are variable blocks in `site/assets/themes.css`.

- Preview: `cd site && python3 -m http.server 8000`, then open <http://127.0.0.1:8000/>
- Check: `scripts/check-site` (each page has its twin in the other language, local links exist, nothing loads from another origin, every offered theme is defined)
- Publish: a push to `main` that touches `site/` runs the `pages` workflow. To run it by hand: `gh workflow run pages.yml --ref main`

The domain lives in `site/CNAME`. The downloads page reads the latest release of the Gambeta repository from GitHub's API in the visitor's browser.
