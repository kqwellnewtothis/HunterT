const svgUri = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const frame = (body) =>
  svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#F1EFE9"/>
  <path d="M18 18 H34 M18 18 V34 M382 18 H366 M382 18 V34 M18 382 H34 M18 382 V366 M382 382 H366 M382 382 V366" stroke="#C9C6BC" stroke-width="1.5" fill="none"/>
  ${body}
</svg>
`);

export const LOGOS = [
  {
    id: 'h225m-500',
    code: 'PATCH 01',
    title: 'H225M 500 Hours',
    medium: 'Flight Suit Patch · 90mm',
    mockupLabel: 'Mock-up',
    finalLabel: 'Final',
    mockupNote:
      'Vector draft: 0.35pt rotor blade hairlines, micro-tracking numerals, and thin inner border guides.',
    finalNote:
      'Embroidery constraint: thickened strokes >=1.2mm, merged rotor hub, 3.5mm merrowed border for legibility on Nomex.',
    // Drop final WebP at public/assets/logo-h225m-500-mockup.webp & logo-h225m-500-final.webp
    mockupImage: frame(`
      <circle cx="200" cy="200" r="136" fill="none" stroke="#666560" stroke-width="1" stroke-dasharray="5 4"/>
      <circle cx="200" cy="200" r="122" fill="#F8F7F4" stroke="#141413" stroke-width="1.2"/>
      <line x1="78" y1="200" x2="322" y2="200" stroke="#C9C6BC" stroke-width="1"/>
      <line x1="200" y1="78" x2="200" y2="322" stroke="#C9C6BC" stroke-width="1"/>
      <path d="M108 176 H292 M200 132 V176 M162 200 L200 176 L238 200 L226 220 H174 Z" fill="none" stroke="#141413" stroke-width="1.5"/>
      <text x="200" y="118" text-anchor="middle" font-family="Courier,monospace" font-size="14" letter-spacing="3" fill="#666560">H225M</text>
      <text x="200" y="264" text-anchor="middle" font-family="Courier,monospace" font-size="30" fill="#141413">500 HRS</text>
      <text x="200" y="294" text-anchor="middle" font-family="Courier,monospace" font-size="11" fill="#666560">SPEC DRAFT // 0.35PT</text>
    `),
    finalImage: frame(`
      <circle cx="200" cy="200" r="136" fill="#141413"/>
      <circle cx="200" cy="200" r="124" fill="none" stroke="#2D4A3E" stroke-width="6" stroke-dasharray="4 3"/>
      <circle cx="200" cy="200" r="112" fill="#F8F7F4" stroke="#141413" stroke-width="4"/>
      <rect x="106" y="166" width="188" height="10" fill="#141413"/>
      <path d="M192 134 H208 V166 H192 Z M156 184 H244 L232 216 H168 Z" fill="#2D4A3E"/>
      <text x="200" y="122" text-anchor="middle" font-family="Courier,monospace" font-size="18" font-weight="700" letter-spacing="2" fill="#141413">H225M</text>
      <text x="200" y="262" text-anchor="middle" font-family="Courier,monospace" font-size="34" font-weight="700" fill="#141413">500</text>
      <text x="200" y="286" text-anchor="middle" font-family="Courier,monospace" font-size="13" font-weight="700" letter-spacing="2" fill="#2D4A3E">FLIGHT HOURS</text>
    `),
  },
  {
    id: 'h225m-1000',
    code: 'PATCH 02',
    title: 'H225M 1000 Hours',
    medium: 'Flight Suit Patch · 95mm',
    mockupLabel: 'Mock-up',
    finalLabel: 'Final',
    mockupNote:
      'Vector draft: multi-tiered chevron wings, fine sunburst lines, and condensed 1000 numeral spacing.',
    finalNote:
      'Embroidery constraint: reduced wing feather count from 14 to 6 bars, widened digit counters to avoid satin stitch bleed.',
    // Drop final WebP at public/assets/logo-h225m-1000-mockup.webp & logo-h225m-1000-final.webp
    mockupImage: frame(`
      <polygon points="200,58 318,118 302,262 200,342 98,262 82,118" fill="#F8F7F4" stroke="#141413" stroke-width="1.2"/>
      <polygon points="200,72 304,126 290,254 200,326 110,254 96,126" fill="none" stroke="#666560" stroke-width="1" stroke-dasharray="4 3"/>
      <path d="M116 164 L200 132 L284 164 M124 176 L200 148 L276 176 M132 188 L200 164 L268 188" fill="none" stroke="#141413" stroke-width="1.1"/>
      <text x="200" y="232" text-anchor="middle" font-family="Courier,monospace" font-size="36" fill="#141413">1000</text>
      <text x="200" y="264" text-anchor="middle" font-family="Courier,monospace" font-size="13" letter-spacing="2" fill="#666560">H225M // MILESTONE</text>
      <text x="200" y="290" text-anchor="middle" font-family="Courier,monospace" font-size="10" fill="#666560">UNSIMPLIFIED CHEVRONS</text>
    `),
    finalImage: frame(`
      <polygon points="200,56 322,118 304,264 200,344 96,264 78,118" fill="#141413"/>
      <polygon points="200,70 308,126 292,254 200,326 108,254 92,126" fill="#F8F7F4" stroke="#2D4A3E" stroke-width="5"/>
      <path d="M120 168 L200 134 L280 168" fill="none" stroke="#2D4A3E" stroke-width="8"/>
      <path d="M132 188 L200 158 L268 188" fill="none" stroke="#141413" stroke-width="7"/>
      <text x="200" y="238" text-anchor="middle" font-family="Courier,monospace" font-size="40" font-weight="700" fill="#141413">1000</text>
      <rect x="132" y="254" width="136" height="24" fill="#2D4A3E"/>
      <text x="200" y="270" text-anchor="middle" font-family="Courier,monospace" font-size="13" font-weight="700" letter-spacing="2" fill="#F8F7F4">H225M HRS</text>
    `),
  },
  {
    id: 'sarex-23',
    code: 'PATCH 03',
    title: 'SAREX Malsing 23',
    medium: 'Bilateral Exercise Patch',
    mockupLabel: 'Mock-up',
    finalLabel: 'Final',
    mockupNote:
      'Vector draft: thin coastal radar sweep rings, overlapping compass ticks, and dual-flag ribbon labels.',
    finalNote:
      'Embroidery constraint: eliminated 0.5pt ticks, consolidated compass crosshairs into bold tatami fill + crisp 4mm text.',
    // Drop final WebP at public/assets/logo-sarex-23-mockup.webp & logo-sarex-23-final.webp
    mockupImage: frame(`
      <rect x="74" y="88" width="252" height="224" rx="18" fill="#F8F7F4" stroke="#141413" stroke-width="1.2"/>
      <circle cx="200" cy="196" r="76" fill="none" stroke="#666560" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="200" cy="196" r="52" fill="none" stroke="#141413" stroke-width="1"/>
      <circle cx="200" cy="196" r="26" fill="none" stroke="#666560" stroke-width="1"/>
      <line x1="112" y1="196" x2="288" y2="196" stroke="#141413" stroke-width="1"/>
      <line x1="200" y1="108" x2="200" y2="284" stroke="#141413" stroke-width="1"/>
      <text x="200" y="114" text-anchor="middle" font-family="Courier,monospace" font-size="14" letter-spacing="2" fill="#141413">SAREX MALSING</text>
      <text x="200" y="294" text-anchor="middle" font-family="Courier,monospace" font-size="16" fill="#666560">2023 // DRAFT</text>
    `),
    finalImage: frame(`
      <rect x="70" y="84" width="260" height="232" rx="22" fill="#141413"/>
      <rect x="82" y="96" width="236" height="208" rx="14" fill="#F8F7F4" stroke="#2D4A3E" stroke-width="5"/>
      <circle cx="200" cy="200" r="60" fill="none" stroke="#141413" stroke-width="6"/>
      <path d="M200 132 V268 M132 200 H268" stroke="#2D4A3E" stroke-width="6"/>
      <circle cx="200" cy="200" r="14" fill="#141413"/>
      <rect x="96" y="108" width="208" height="24" fill="#141413"/>
      <text x="200" y="124" text-anchor="middle" font-family="Courier,monospace" font-size="13" font-weight="700" letter-spacing="2" fill="#F8F7F4">SAREX MALSING</text>
      <text x="200" y="290" text-anchor="middle" font-family="Courier,monospace" font-size="18" font-weight="700" letter-spacing="3" fill="#2D4A3E">'23</text>
    `),
  },
  {
    id: '125-sqn-coin',
    code: 'PATCH 04',
    title: '125 SQN Coin',
    medium: 'Die-Struck Challenge Coin · 50mm',
    mockupLabel: 'Mock-up',
    finalLabel: 'Final',
    mockupNote:
      'CAD line draft: fine bevel knurling marks, dual concentric legends, and thin crest linework.',
    finalNote:
      'Metal-die constraint: enforced >=0.45mm raised brass walls for recessed enamel fills and stepped 3D relief ring.',
    // Drop final WebP at public/assets/logo-125sqn-coin-mockup.webp & logo-125sqn-coin-final.webp
    mockupImage: frame(`
      <circle cx="200" cy="200" r="134" fill="#F8F7F4" stroke="#141413" stroke-width="1.2"/>
      <circle cx="200" cy="200" r="118" fill="none" stroke="#666560" stroke-width="1" stroke-dasharray="2 4"/>
      <circle cx="200" cy="200" r="88" fill="none" stroke="#141413" stroke-width="1"/>
      <polygon points="200,136 244,174 226,246 174,246 156,174" fill="none" stroke="#141413" stroke-width="1.4"/>
      <text x="200" y="106" text-anchor="middle" font-family="Courier,monospace" font-size="13" letter-spacing="2" fill="#666560">125 SQUADRON</text>
      <text x="200" y="210" text-anchor="middle" font-family="Courier,monospace" font-size="22" fill="#141413">125</text>
      <text x="200" y="302" text-anchor="middle" font-family="Courier,monospace" font-size="11" fill="#666560">CAD WIREFRAME // 50MM</text>
    `),
    finalImage: frame(`
      <circle cx="200" cy="200" r="136" fill="#141413"/>
      <circle cx="200" cy="200" r="124" fill="none" stroke="#F8F7F4" stroke-width="3" stroke-dasharray="3 5"/>
      <circle cx="200" cy="200" r="112" fill="#2D4A3E"/>
      <circle cx="200" cy="200" r="80" fill="#F8F7F4" stroke="#141413" stroke-width="4"/>
      <polygon points="200,138 242,174 224,244 176,244 158,174" fill="#141413"/>
      <text x="200" y="206" text-anchor="middle" font-family="Courier,monospace" font-size="26" font-weight="700" fill="#F8F7F4">125</text>
      <text x="200" y="109" text-anchor="middle" font-family="Courier,monospace" font-size="14" font-weight="700" letter-spacing="3" fill="#F8F7F4">125 SQN</text>
      <text x="200" y="300" text-anchor="middle" font-family="Courier,monospace" font-size="12" font-weight="700" letter-spacing="2" fill="#F8F7F4">DIE-STRUCK</text>
    `),
  },
  {
    id: 'acs-tshirt',
    code: 'PATCH 05',
    title: 'ACS T-Shirt',
    medium: 'Unit Apparel · Screen Print',
    mockupLabel: 'Mock-up',
    finalLabel: 'Final',
    mockupNote:
      'Layout study: halftone chest crest with small secondary back-neck callouts and subtle hairline dividers.',
    finalNote:
      'Screen-print constraint: converted gradients to solid 2-ink spot plates (charcoal + moss) for sharp 110-mesh plastisol print.',
    // Drop final WebP at public/assets/logo-acs-tee-mockup.webp & logo-acs-tee-final.webp
    mockupImage: frame(`
      <path d="M126 92 L164 80 Q200 104 236 80 L274 92 L316 140 L286 168 L266 150 V318 H134 V150 L114 168 L84 140 Z" fill="#F8F7F4" stroke="#141413" stroke-width="1.4"/>
      <rect x="164" y="148" width="72" height="54" fill="none" stroke="#666560" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="200" y="180" text-anchor="middle" font-family="Courier,monospace" font-size="16" fill="#141413">ACS</text>
      <text x="200" y="238" text-anchor="middle" font-family="Courier,monospace" font-size="11" fill="#666560">HALFTONE TEST</text>
    `),
    finalImage: frame(`
      <path d="M126 92 L164 80 Q200 104 236 80 L274 92 L316 140 L286 168 L266 150 V318 H134 V150 L114 168 L84 140 Z" fill="#141413"/>
      <path d="M164 84 Q200 108 236 84" fill="none" stroke="#F8F7F4" stroke-width="2"/>
      <rect x="158" y="144" width="84" height="58" fill="#F8F7F4" stroke="#2D4A3E" stroke-width="4"/>
      <text x="200" y="181" text-anchor="middle" font-family="Courier,monospace" font-size="24" font-weight="700" letter-spacing="2" fill="#141413">ACS</text>
      <line x1="158" y1="226" x2="242" y2="226" stroke="#2D4A3E" stroke-width="4"/>
      <text x="200" y="248" text-anchor="middle" font-family="Courier,monospace" font-size="12" font-weight="700" letter-spacing="2" fill="#F8F7F4">2-INK PRINT</text>
    `),
  },
];
