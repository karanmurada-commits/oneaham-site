# One Aham site source

React + Vite. `npm install`, then `npx vite build --mode site` builds into `site/`.
The live site at the repository root is a flattened copy of that build: images and assets moved to the root, `/assets/` and `img/` paths rewritten, `.woff` fallbacks dropped. Then `node prerender.mjs` and `python3 inject.py <index.html>` add crawlable text and JSON-LD.
GitHub Pages ignores this `_source` folder because its name starts with an underscore.
