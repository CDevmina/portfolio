# Portfolio

**Live:** https://chamath-devmina.vercel.app

Chamath Devmina's portfolio site. Each app gets its own section, and as you scroll through it a real
screen recording of that app plays along with the scroll, with notes that say what's happening.

![The top of the site](docs/img/hero.webp)

The apps, in the order they appear:

| Section | App | Repo |
|---|---|---|
| `frontrow` | Front Row, two visitors picking seats for the same showing | [frontrow](https://github.com/CDevmina/frontrow) |
| `docchat` | Doc chat, a question answered with a citation | [doc-chat](https://github.com/CDevmina/doc-chat) |
| `tapiro` | Tapiro, a shop re-sorting its products from a shopper's profile | [Tapiro](https://github.com/CDevmina/Tapiro) |
| `login` | Gatehouse, Google sign-in and an API that trusts its tokens | [gatehouse](https://github.com/CDevmina/gatehouse) |
| `slotted` | Slotted, a broken booking app and its rebuilt version | [ai-app-rescue](https://github.com/CDevmina/ai-app-rescue) |
| `nought` | Nought, a made-up smart ring that opens as you scroll | [nought](https://github.com/CDevmina/nought) |

![The Front Row section halfway through its clip](docs/img/frontrow-scene.webp)

## How the scroll playback works

Seeking a `<video>` on every scroll event stutters, and one big sprite sheet takes too long before
anything shows. So each recording is stored as separate WebP frames (960x600) and drawn onto a
canvas.

- Each section is taller than the screen (280vh by default) and its scene is pinned while you scroll
  through it. How far you are through the section picks the frame to draw.
- A clip's frames are split into 4 packs, `seq/<app>-0.json` to `seq/<app>-3.json`, as base64 WebP.
  Pack k holds frames k, k+4, k+8 and so on, so the first pack alone covers the whole clip at a
  quarter of the frame rate, and the rest fill in the gaps. They load in the order 0, 2, 1, 3.
- Until a frame has arrived, the nearest one that has is drawn. Before any have arrived, the still in
  `vid/<app>.webp` is shown.
- The clip you're looking at jumps to the front of the download queue, at most two packs download at
  once, and only the three most recently watched clips stay in memory.
- "Play this app" plays a section from start to finish without scrolling. The arrow keys, or `j` and
  `k`, jump to the next or previous section.
- With reduced motion turned on in the OS, the clip follows the scroll without easing, jumps between
  sections are instant, and the fades and slides are off.

## Files

- `index.html`: the whole site, its CSS and the scroll logic.
- `apps.js`: the frame loader (`loadClip`, `seekTo`), the frame count per clip (`FRAMES`) and a short
  hash per clip (`CLIPV`).
- `seq/`: the frame packs.
- `vid/`: one still per app.
- `img/`: the photo for the About section.
- `scripts/stamp-clips.py`: recomputes `CLIPV`.
- `vercel.json`: lets browsers cache `seq/`, `vid/` and `img/` for a week.

The raw captures are on the `captures` branch.

## Changing a clip

Files under `seq/` and `vid/` are cached for a week, so a changed clip needs a new URL or visitors
get a mix of old and new frames. After replacing a clip's packs or still, run:

```sh
python3 scripts/stamp-clips.py
```

It hashes each clip's files and writes the hashes to `CLIPV` in `apps.js`, which the site adds to
every clip URL as `?v=<hash>`. If the clip's length changed, update its entry in `FRAMES` too.

## Run it locally

It's a static site with no build step and no dependencies:

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Deployment

Vercel serves the repo as it is, with no framework and no build command. Every push to `main`
deploys.
