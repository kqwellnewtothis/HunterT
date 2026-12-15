# Drop-In Media Manifest (`public/media/`)

Place finished **WebP** plates (`< 150 KB` recommended) in `public/media/` and add each filename to `UPLOADED_MEDIA` in `src/data/studioArchive.ts`:

```ts
export const UPLOADED_MEDIA = new Set<string>([
  'chapter-01-campaigns.webp',
  'chapter-02-motion.webp',
]);
```

Unlisted filenames render crisp typographic contact-frame slates with zero `404` console requests.

| Filename | Chapter | Aspect | Max Size |
| --- | --- | --- | --- |
| `chapter-01-campaigns.webp` | `AF·01` — Creative Direction & Digital Campaigns | `16:10` (`1200 × 750`) | `< 150 KB` |
| `chapter-02-motion.webp` | `AF·02` — Short-Form Videography & Animatics | `4:5` (`800 × 1000`) | `< 150 KB` |
| `chapter-03-stills.webp` | `AF·03` — 35mm Monochrome & Field Photography | `4:5` (`800 × 1000`) | `< 150 KB` |
| `chapter-04-bonsai.webp` | `AF·04` — Windswept Bonsai Studies | `4:5` (`800 × 1000`) | `< 150 KB` |
| `chapter-05-aquascape.webp` | `AF·05` — Rimless Aquascape Compositions | `16:10` (`1200 × 750`) | `< 150 KB` |
| `chapter-06-experiments.webp` | `AF·06` — Functional Web Experiments | `16:10` (`1200 × 750`) | `< 150 KB` |
