# Portfolio

Chamath Devmina's portfolio site. Each app section plays a real screen recording of the app as you scroll.

It's a static site with no build step: `index.html`, `apps.js`, and the assets below. Vercel serves it as is.

- `apps.js`: the frame loader and the frame counts per app.
- `seq/<app>-<k>.json`: the recordings, as WebP frames (960x600, base64) in 4 packs per app. Pack k holds frames k, k+4, k+8 and so on, so the first pack covers the whole clip and the rest fill in.
- `vid/<app>.webp`: one still per app, shown before the frames arrive.
- `img/`: the photo for the About section.

The raw captures are on the `captures` branch.

To run it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
