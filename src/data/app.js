const svgUri = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const APP_PREVIEW_PLACEHOLDER = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="Wireframe preview for live build">
  <rect width="800" height="500" fill="#F8F7F4"/>
  <rect x="24" y="24" width="752" height="452" fill="none" stroke="#141413" stroke-width="2"/>
  <line x1="24" y1="68" x2="776" y2="68" stroke="#141413" stroke-width="1.5"/>
  <circle cx="48" cy="46" r="5" fill="#2D4A3E"/>
  <circle cx="68" cy="46" r="5" fill="none" stroke="#141413" stroke-width="1.5"/>
  <circle cx="88" cy="46" r="5" fill="none" stroke="#141413" stroke-width="1.5"/>
  <text x="114" y="51" font-family="Courier,monospace" font-size="14" fill="#666560">APP_PREVIEW // DROP ./assets/app-preview.webp</text>
  <rect x="52" y="96" width="220" height="348" fill="#F1EFE9" stroke="#C9C6BC" stroke-width="1.5"/>
  <rect x="72" y="120" width="180" height="18" fill="#141413"/>
  <rect x="72" y="156" width="144" height="10" fill="#666560"/>
  <rect x="72" y="176" width="160" height="10" fill="#666560"/>
  <rect x="72" y="216" width="180" height="64" fill="none" stroke="#2D4A3E" stroke-width="1.5" stroke-dasharray="4 4"/>
  <rect x="72" y="300" width="180" height="118" fill="#F8F7F4" stroke="#C9C6BC" stroke-width="1"/>
  <rect x="296" y="96" width="452" height="210" fill="#F1EFE9" stroke="#141413" stroke-width="1.5"/>
  <polyline points="326,266 406,220 476,238 566,158 646,184 718,128" fill="none" stroke="#2D4A3E" stroke-width="3"/>
  <circle cx="566" cy="158" r="5" fill="#141413"/>
  <circle cx="718" cy="128" r="5" fill="#2D4A3E"/>
  <rect x="296" y="328" width="216" height="116" fill="#F8F7F4" stroke="#141413" stroke-width="1.5"/>
  <rect x="532" y="328" width="216" height="116" fill="#F8F7F4" stroke="#141413" stroke-width="1.5"/>
  <text x="316" y="364" font-family="Courier,monospace" font-size="14" font-weight="700" fill="#141413">METRIC // 01</text>
  <text x="552" y="364" font-family="Courier,monospace" font-size="14" font-weight="700" fill="#2D4A3E">BUILD // LIVE</text>
  <path d="M12 12 H36 M12 12 V36 M788 12 H764 M788 12 V36 M12 488 H36 M12 488 V464 M788 488 H764 M788 488 V464" stroke="#141413" stroke-width="1.5" fill="none"/>
</svg>
`);

/**
 * Editable placeholder for the featured vibe-coded web build.
 * Replace `previewImage` with './assets/app-preview.webp' once exported.
 */
export const FEATURED_APP = {
  frame: 'FRAME 01 // LIVE BUILD',
  frameMeta: '16:10 STATIC PLATE',
  status: 'LIVE PROTOTYPE // EDITABLE PLACEHOLDER',
  name: 'Project Name — Vibe-Coded Web App',
  pitch:
    'One-line commercial pitch goes here: state the problem solved, user workflow automated, and measurable outcome.',
  notes:
    'Placeholder config in src/data/app.js. Swap in your deployed URL, concise pitch, and ./assets/app-preview.webp screenshot.',
  liveUrl: 'https://example.com',
  ctaLabel: 'Open Live Build ↗',
  meta: ['Vanilla / AI-Assisted Build', 'Commercial Workflow', 'Responsive Web'],
  // Drop final WebP at public/assets/app-preview.webp and set './assets/app-preview.webp'
  previewImage: APP_PREVIEW_PLACEHOLDER,
  previewAlt: 'Monochrome wireframe schematic preview for featured vibe-coded web application',
  plateCode: '16:10 // APP-01',
};
