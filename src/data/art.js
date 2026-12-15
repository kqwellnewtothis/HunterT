const svgUri = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const plate = (code, body) =>
  svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <rect width="400" height="500" fill="#F8F7F4"/>
  <rect x="20" y="20" width="360" height="460" fill="none" stroke="#E2E0D8" stroke-width="1.5"/>
  <text x="34" y="42" font-family="Courier,monospace" font-size="12" fill="#666560">${code} // MONOCHROME STUDY</text>
  ${body}
  <path d="M12 12 H28 M12 12 V28 M388 12 H372 M388 12 V28 M12 488 H28 M12 488 V472 M388 488 H372 M388 488 V472" stroke="#141413" stroke-width="1.5" fill="none"/>
</svg>
`);

export const ART_ARCHIVE = [
  {
    id: 'art-01',
    code: 'ART 01',
    title: 'Tree #1',
    medium: 'Ink & Graphite Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-01-tree-1.webp
    image: plate(
      'ART 01',
      `
      <line x1="60" y1="410" x2="340" y2="410" stroke="#141413" stroke-width="2"/>
      <path d="M200 410 V150 M200 280 L146 218 M200 250 L256 196 M200 205 L164 156" stroke="#141413" stroke-width="4" fill="none" stroke-linecap="square"/>
      <circle cx="200" cy="146" r="56" fill="none" stroke="#141413" stroke-width="2"/>
      <circle cx="152" cy="196" r="40" fill="#F1EFE9" stroke="#141413" stroke-width="2"/>
      <circle cx="248" cy="186" r="44" fill="none" stroke="#2D4A3E" stroke-width="2"/>
    `
    ),
    alt: 'ART 01 — Tree #1 monochrome geometric ink study',
  },
  {
    id: 'art-02',
    code: 'ART 02',
    title: 'Tree #2',
    medium: 'Ink & Graphite Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-02-tree-2.webp
    image: plate(
      'ART 02',
      `
      <line x1="64" y1="414" x2="336" y2="414" stroke="#141413" stroke-width="2"/>
      <path d="M200 414 L196 122" stroke="#141413" stroke-width="5"/>
      <polygon points="200,96 126,238 274,238" fill="none" stroke="#141413" stroke-width="2.5"/>
      <polygon points="200,152 106,304 294,304" fill="#F1EFE9" stroke="#141413" stroke-width="2.5"/>
      <polygon points="200,214 92,366 308,366" fill="none" stroke="#2D4A3E" stroke-width="2"/>
    `
    ),
    alt: 'ART 02 — Tree #2 tiered monochrome conifer study',
  },
  {
    id: 'art-03',
    code: 'ART 03',
    title: 'Tree #3',
    medium: 'Ink & Graphite Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-03-tree-3.webp
    image: plate(
      'ART 03',
      `
      <line x1="64" y1="414" x2="336" y2="414" stroke="#141413" stroke-width="2"/>
      <path d="M204 414 C202 330 184 260 198 182" stroke="#141413" stroke-width="5" fill="none"/>
      <path d="M196 290 C156 266 132 232 128 192" stroke="#141413" stroke-width="3" fill="none"/>
      <path d="M196 246 C236 226 262 204 274 166" stroke="#141413" stroke-width="3" fill="none"/>
      <path d="M104 198 Q144 108 214 118 Q284 128 292 208 Q226 240 104 198 Z" fill="none" stroke="#141413" stroke-width="2"/>
      <path d="M126 186 Q198 150 268 188" fill="none" stroke="#2D4A3E" stroke-width="2" stroke-dasharray="5 5"/>
    `
    ),
    alt: 'ART 03 — Tree #3 windswept canopy ink study',
  },
  {
    id: 'art-04',
    code: 'ART 04',
    title: 'Tree #4',
    medium: 'Ink & Graphite Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-04-tree-4.webp
    image: plate(
      'ART 04',
      `
      <line x1="70" y1="414" x2="330" y2="414" stroke="#141413" stroke-width="2"/>
      <path d="M192 414 V160 M208 414 V160" stroke="#141413" stroke-width="2.5"/>
      <path d="M200 104 L268 172 L250 250 H150 L132 172 Z" fill="#141413"/>
      <path d="M200 124 L250 176 L236 234 H164 L150 176 Z" fill="#F8F7F4"/>
      <line x1="200" y1="124" x2="200" y2="234" stroke="#2D4A3E" stroke-width="2.5"/>
      <line x1="158" y1="184" x2="242" y2="184" stroke="#141413" stroke-width="2"/>
    `
    ),
    alt: 'ART 04 — Tree #4 architectural crown study',
  },
  {
    id: 'art-05',
    code: 'ART 05',
    title: 'Mountain #1',
    medium: 'Contour Relief Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-05-mountain-1.webp
    image: plate(
      'ART 05',
      `
      <polygon points="52,374 176,144 304,374" fill="#141413"/>
      <polygon points="176,144 240,374 304,374" fill="#F1EFE9" stroke="#141413" stroke-width="2"/>
      <polygon points="168,374 268,204 352,374" fill="none" stroke="#141413" stroke-width="2.5"/>
      <line x1="48" y1="374" x2="352" y2="374" stroke="#141413" stroke-width="2"/>
      <line x1="48" y1="396" x2="352" y2="396" stroke="#2D4A3E" stroke-width="2"/>
      <circle cx="294" cy="122" r="22" fill="none" stroke="#141413" stroke-width="2"/>
    `
    ),
    alt: 'ART 05 — Mountain #1 split-shadow peak study',
  },
  {
    id: 'art-06',
    code: 'ART 06',
    title: 'Mountain #2',
    medium: 'Contour Relief Study',
    year: 'Archive',
    // Drop final WebP at public/assets/art-06-mountain-2.webp
    image: plate(
      'ART 06',
      `
      <path d="M52 346 L124 238 L178 286 L248 164 L348 346" fill="none" stroke="#141413" stroke-width="3"/>
      <path d="M52 372 L134 274 L190 314 L256 206 L348 372" fill="none" stroke="#666560" stroke-width="2"/>
      <path d="M52 398 L144 312 L202 344 L264 252 L348 398" fill="none" stroke="#2D4A3E" stroke-width="2"/>
      <line x1="248" y1="164" x2="264" y2="252" stroke="#141413" stroke-width="1.5" stroke-dasharray="4 4"/>
    `
    ),
    alt: 'ART 06 — Mountain #2 layered elevation ridge study',
  },
  {
    id: 'art-07',
    code: 'ART 07',
    title: '125 SQN Mascot',
    medium: 'Character & Crest Study',
    year: 'RSAF Archive',
    // Drop final WebP at public/assets/art-07-125sqn-mascot.webp
    image: plate(
      'ART 07',
      `
      <circle cx="200" cy="242" r="118" fill="#F1EFE9" stroke="#141413" stroke-width="2.5"/>
      <polygon points="122,158 150,208 250,208 278,158 264,254 200,322 136,254" fill="#141413"/>
      <polygon points="154,228 182,238 166,252" fill="#F8F7F4"/>
      <polygon points="246,228 218,238 234,252" fill="#F8F7F4"/>
      <polygon points="184,272 216,272 200,290" fill="#2D4A3E"/>
      <path d="M168 300 H232" stroke="#F8F7F4" stroke-width="3"/>
      <text x="200" y="396" text-anchor="middle" font-family="Courier,monospace" font-size="14" font-weight="700" letter-spacing="3" fill="#141413">125 SQN // PUMA</text>
    `
    ),
    alt: 'ART 07 — 125 SQN Mascot geometric monochrome crest study',
  },
];
