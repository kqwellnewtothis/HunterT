# Drop-In Media Manifest (`public/media/`)

Drop finished **WebP** images (`< 150 KB` recommended) or short muted **MP4** clips into this `public/media/` folder, then add each uploaded filename to `UPLOADED_MEDIA` in `src/data/portfolio.ts`:

```ts
export const UPLOADED_MEDIA = new Set<string>([
  'hunter-frame-1.webp',
  'hunter-frame-2.webp',
  'papermarket-mini-vip.webp',
]);
```

Files not listed in `UPLOADED_MEDIA` automatically render clean Director's Viewfinder / Editorial Slate fallbacks with zero `404` requests.

## Exact Filenames & Slots

| Filename | Slot | Aspect | Max Size |
| --- | --- | --- | --- |
| `hunter-frame-1.webp` | Hero 2.5D Animatic Frame A (Portrait / Sketch) | `4:5` (`800 × 1000`) | `< 150 KB` |
| `hunter-frame-2.webp` | Hero 2.5D Animatic Frame B (2-Frame Boil / Alt Pose) | `4:5` (`800 × 1000`) | `< 150 KB` |
| `papermarket-mini-vip.webp` | PaperMarket `"THE MINI VIP"` 9:16 Vertical Reel Poster | `9:16` (`720 × 1280`) | `< 150 KB` |
| `jci-apac-funnel.webp` | Johnson Controls APAC Pardot & LinkedIn Teardown Plate | `16:10` (`1200 × 750`) | `< 150 KB` |
| `craft-rsaf-500hrs.webp` | Exhibition Rail — RSAF Flight Suit Patch Direction | `4:5` (`800 × 1000`) | `< 150 KB` |
| `craft-rsaf-sarex.webp` | Exhibition Rail — Bilateral Exercise Emblem Spec | `4:5` (`800 × 1000`) | `< 150 KB` |
| `craft-rsaf-coin.webp` | Exhibition Rail — Die-Struck Squadron Coin Craft | `4:5` (`800 × 1000`) | `< 150 KB` |
| `craft-photo-aviation.webp` | Exhibition Rail — Aviation Field Contact Frame | `4:5` (`800 × 1000`) | `< 150 KB` |
| `craft-photo-street.webp` | Exhibition Rail — Street Documentary Contact Frame | `4:5` (`800 × 1000`) | `< 150 KB` |
| `craft-ink-study.webp` | Exhibition Rail — Procreate / Fresco Ink Study | `4:5` (`800 × 1000`) | `< 150 KB` |
| `afterhours-apps.webp` | Scene 05 Polaroid — Functional App Tinkering | `1:1` (`640 × 640`) | `< 120 KB` |
| `afterhours-camera.webp` | Scene 05 Polaroid — Street / Field Camera Roll | `1:1` (`640 × 640`) | `< 120 KB` |
| `afterhours-aquascape.webp` | Scene 05 Polaroid — Planted Aquascape Tank | `1:1` (`640 × 640`) | `< 120 KB` |
