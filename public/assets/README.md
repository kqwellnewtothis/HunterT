# Drop-in Asset Handoff Guide

Place final production images inside this `public/assets/` folder so Vite copies them into `dist/assets/`.
Keep files lightweight (**WebP format, strictly `< 150 KB` per file**) to preserve instant page loads and low memory usage.

Because `vite.config.js` sets `base: './'`, reference every asset in `src/data/*.js` using a **relative `./assets/...` path**:

```js
// Example in src/data/app.js or src/data/logos.js or src/data/art.js:
previewImage: './assets/app-preview.webp',
```

Do **not** use a leading `/assets/...` slash — relative `./assets/...` works seamlessly on both Vercel root domains and GitHub Pages subpaths (`https://<user>.github.io/<repo>/`).

---

## Exact Filenames & Data Mapping

| Target Filename | Recommended Dimensions | Max Size | Data File / Field to Update |
| --- | --- | --- | --- |
| `og-cover.webp` | `1200 x 630` | `< 150 KB` | `index.html` (`og:image`, `twitter:image`) |
| `app-preview.webp` | `1200 x 750` (16:10) | `< 150 KB` | `src/data/app.js` -> `previewImage` |
| `logo-h225m-500-mockup.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `H225M 500 Hours` (`mockup`) |
| `logo-h225m-500-final.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `H225M 500 Hours` (`final`) |
| `logo-h225m-1000-mockup.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `H225M 1000 Hours` (`mockup`) |
| `logo-h225m-1000-final.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `H225M 1000 Hours` (`final`) |
| `logo-sarex-23-mockup.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `SAREX Malsing 23` (`mockup`) |
| `logo-sarex-23-final.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `SAREX Malsing 23` (`final`) |
| `logo-125sqn-coin-mockup.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `125 SQN Coin` (`mockup`) |
| `logo-125sqn-coin-final.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `125 SQN Coin` (`final`) |
| `logo-acs-tee-mockup.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `ACS T-Shirt` (`mockup`) |
| `logo-acs-tee-final.webp` | `800 x 800` (1:1) | `< 150 KB` | `src/data/logos.js` -> `ACS T-Shirt` (`final`) |
| `art-01-tree-1.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 01` (`image`) |
| `art-02-tree-2.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 02` (`image`) |
| `art-03-tree-3.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 03` (`image`) |
| `art-04-tree-4.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 04` (`image`) |
| `art-05-mountain-1.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 05` (`image`) |
| `art-06-mountain-2.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 06` (`image`) |
| `art-07-125sqn-mascot.webp` | `1000 x 1250` (4:5) | `< 150 KB` | `src/data/art.js` -> `ART 07` (`image`) |

---

## Export Checklist (WebP `< 150 KB`)

- Resize to the exact dimensions above (1x or 1.5x max; avoid 4000px raw camera exports).
- Export as WebP at quality `78–85` (using Squoosh, Photoshop, or `cwebp -q 82 input.png -o output.webp`).
- Keep monochrome / contact-sheet contrast crisp without oversized alpha channels when opaque `#F1EFE9` or `#F8F7F4` backgrounds suffice.
