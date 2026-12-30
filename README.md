# website.rstl

static website for [rstl.sway](https://github.com/arozoid/rstl.sway). no frameworks, no build step, no gradients, no shadows, no external fonts or scripts.

## preview

```bash
cd ~/documents/@project/website.rstl
python3 -m http.server 8080
```

then open `http://localhost:8080`. or open `index.html` directly in a browser.

## files

- `index.html` — landing page, install instructions, editions, stack, benchmarks, configuration, keybindings, iso builds, related projects, credits
- `style.css` — flat dark theme with a notion-like button style and a light theme toggle
- `script.js` — copy buttons and theme persistence (`localstorage`)

## content sources

facts come from the `rstl.sway` repository (`readme.md`, `manual_install.md`, `packages-install*.txt`, `.github/workflows/build-iso.yml`), the latest github release (`20261227-1`, 90 iso assets), and a local `fastfetch` snapshot / `ratl` render-latency measurements.

to refresh release numbers, check `https://github.com/arozoid/rstl.sway/releases/latest` and update the benchmark table in `index.html`.
