export type PillarId = 'all' | 'apps' | 'aqua' | 'lens' | 'design';

export interface PillarMeta {
  id: PillarId;
  label: string;
  shortcut: string;
  targetId: string;
}

export interface DossierProfile {
  name: string;
  brand: string;
  monogram: string;
  location: string;
  education: string;
  headline: string;
  thesis: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
  credentials: string[];
  toc: Array<{
    code: string;
    label: string;
    href: string;
    pillar: Exclude<PillarId, 'all'>;
    note: string;
  }>;
}

export interface AppProject {
  id: string;
  code: string;
  title: string;
  category: string;
  stack: string[];
  status: string;
  summary: string;
  architecture: string;
  metric: string;
  interactiveMode: 'ei-dosing' | 'funnel-audit' | 'sheet-engine';
}

export interface AquascapeBuild {
  id: string;
  code: string;
  name: string;
  tankSpec: string;
  dimensions: string;
  volumeLiters: number;
  ph: string;
  khGh: string;
  co2: string;
  par: string;
  photoperiod: string;
  hardscape: string;
  flora: string[];
  notes: string;
  blueprintSvg: string;
  scapeSvg: string;
}

export interface FieldFrame {
  id: string;
  roll: string;
  title: string;
  discipline: string;
  location: string;
  stock: string;
  focal: string;
  aperture: string;
  shutter: string;
  iso: string;
  caption: string;
  bwPlate: string;
  colorPlate: string;
}

export interface StoryboardCut {
  id: string;
  cut: string;
  title: string;
  timecode: string;
  lens: string;
  movement: string;
  audioCue: string;
  note: string;
  frameSvg: string;
}

export interface MarketingCampaign {
  id: string;
  code: string;
  client: string;
  title: string;
  format: string;
  creative: {
    artDirection: string;
    copyHook: string;
    deliverable: string;
    visualSvg: string;
  };
  strategy: {
    hook: string;
    persona: string;
    funnelStage: string;
    conversionLift: string;
    channel: string;
    kpiSummary: string;
  };
}

export interface EmblemLogo {
  id: string;
  code: string;
  title: string;
  medium: string;
  productionSpec: string;
  svgUri: string;
}

export interface InkArtwork {
  id: string;
  code: string;
  title: string;
  medium: string;
  dimensions: string;
  paths: Array<{
    d: string;
    strokeWidth: number;
    accent?: boolean;
  }>;
}

const svgUri = (svg: string): string =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

export const PROFILE: DossierProfile = {
  name: 'Hunter Tan',
  brand: 'HUNTER TAN // RIMLESS DOSSIER',
  monogram: 'HT',
  location: 'Singapore',
  education: 'SIM-RMIT Bachelor of Business (Finance & Economics)',
  headline: 'Engineering living ecosystems in code, glass, lens, and brand growth.',
  thesis:
    'Multidisciplinary builder bridging B2B marketing, commercial finance, functional frontend utilities, planted aquascaping, optical field documentation, and production-constrained brand design.',
  email: 'hunterrforbusiness@gmail.com',
  instagramHandle: '@withlovehunter',
  instagramUrl: 'https://www.instagram.com/withlovehunter/',
  linkedinLabel: 'linkedin.com/in/hunter-tan',
  linkedinUrl: 'https://www.linkedin.com/in/hunter-tan',
  credentials: [
    'Legate Enterprise (Accounts & Finance)',
    'KoomiPay (BD)',
    'Johnson Controls (Marketing & Comms)',
    'PaperMarket (Product Marketing)',
    'Vehs.com (Marketing Analyst)',
    'RSAF 125 SQN (Aircrew Specialist)',
  ],
  toc: [
    {
      code: '01',
      label: 'Functional Web Apps & Telemetry',
      href: '#sec-apps',
      pillar: 'apps',
      note: 'Zero-framework utilities, EI dosing sandbox, B2B specs',
    },
    {
      code: '02',
      label: 'Rimless Aquascaping Builds',
      href: '#sec-aqua',
      pillar: 'aqua',
      note: 'Golden-ratio blueprints, CO2/PAR logs, botanical flora',
    },
    {
      code: '03',
      label: 'Photo, Aviation & Animatic Cuts',
      href: '#sec-lens',
      pillar: 'lens',
      note: 'Darkroom B&W-to-color contact sheet & 3-cut storyboard',
    },
    {
      code: '04',
      label: 'Design, Emblems & Campaign KPIs',
      href: '#sec-design',
      pillar: 'design',
      note: 'Creative vs Strategy teardown, RSAF crests, ink plates',
    },
  ],
};

export const PILLARS: PillarMeta[] = [
  { id: 'all', label: 'ALL', shortcut: '1', targetId: 'top' },
  { id: 'apps', label: 'APPS', shortcut: '2', targetId: 'sec-apps' },
  { id: 'aqua', label: 'AQUA', shortcut: '3', targetId: 'sec-aqua' },
  { id: 'lens', label: 'LENS', shortcut: '4', targetId: 'sec-lens' },
  { id: 'design', label: 'DESIGN', shortcut: '5', targetId: 'sec-design' },
];

export const APPS: AppProject[] = [
  {
    id: 'ei-workbench',
    code: 'APP 01 // UTILITY',
    title: 'Rimless EI Dosing Workbench',
    category: 'State Utility · Vanilla TS',
    stack: ['TypeScript', 'Pure DOM State', 'Zero Deps'],
    status: 'LIVE IN SANDBOX',
    summary:
      'Deterministic Estimative Index macro/micro nutrient calculator translating tank volume and PAR tier into exact weekly dry-salt schedules.',
    architecture:
      'Pure mathematical reducer with zero external state libraries; instant tactile preset buttons and clipboard schedule export.',
    metric: '< 3 KB gzipped · 0ms recalc',
    interactiveMode: 'ei-dosing',
  },
  {
    id: 'b2b-funnel-sheet',
    code: 'APP 02 // COMMERCIAL',
    title: 'B2B Funnel & CAC Telemetry Sheet',
    category: 'Marketing + Finance Model',
    stack: ['TypeScript', 'Tabular Grid', 'Salesforce/Pardot Schema'],
    status: 'PRODUCTION SPEC',
    summary:
      'Bridges Pardot MQL velocity with CFO-grade payback horizons so marketing teams quantify pipeline yield before scaling spend.',
    architecture:
      'Immutable scenario rows calculating CAC payback, blended LTV:CAC, and SQL stage decay using native Web APIs.',
    metric: 'Used across B2B BD & campaign reviews',
    interactiveMode: 'funnel-audit',
  },
  {
    id: 'contact-sheet-engine',
    code: 'APP 03 // DARKROOM',
    title: 'Monochrome Contact Sheet Engine',
    category: 'Archival Media Proofing',
    stack: ['Astro Static', 'GPU Opacity Layers', 'Container Queries'],
    status: 'LIVE ENGINE',
    summary:
      'Zero-runtime archival gallery separating silver-gelatin proofs, EXIF metadata, and multi-cut animatics without layout thrashing.',
    architecture:
      'Static HTML shells hydrated only on user intent; image crossfades restricted exclusively to compositor opacity.',
    metric: '100 Lighthouse Perf · Ice-Cold Idle',
    interactiveMode: 'sheet-engine',
  },
];

export const AQUASCAPES: AquascapeBuild[] = [
  {
    id: 'tank-60p-iwagumi',
    code: 'TANK 01 // 60P',
    name: '60P Iwagumi Mist',
    tankSpec: 'Opti-White Rimless · High-Energy',
    dimensions: '60 × 30 × 36 cm',
    volumeLiters: 64,
    ph: '6.4',
    khGh: '2 / 5 dH',
    co2: '2.0 bps (30 ppm)',
    par: '115 µmol',
    photoperiod: '7.0h / day',
    hardscape: '5-Stone Seiryu Sanzon-Iwagumi + ADA Amazonia v2',
    flora: ['Hemianthus callitrichoides "Cuba"', 'Eleocharis acicularis Mini', 'Riccardia chamedryfolia'],
    notes:
      'Golden-ratio Oyaishi main stone anchored at 1:1.618 horizontal division; pressurized inline CO2 tuned for pearl-oxygenation.',
    blueprintSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <rect width="480" height="300" fill="#EDEBE3"/>
        <rect x="28" y="34" width="424" height="236" fill="none" stroke="#141413" stroke-width="1.5"/>
        <line x1="190" y1="34" x2="190" y2="270" stroke="#9E5A1A" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="28" y1="180" x2="452" y2="180" stroke="#9E5A1A" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="28" y1="68" x2="452" y2="68" stroke="#2B4C3F" stroke-width="1" stroke-dasharray="6 4"/>
        <polygon points="154,238 188,108 228,156 244,238" fill="none" stroke="#141413" stroke-width="1.8"/>
        <polygon points="116,242 138,166 168,200 176,242" fill="none" stroke="#141413" stroke-width="1.4"/>
        <polygon points="274,244 310,162 344,198 354,244" fill="none" stroke="#141413" stroke-width="1.4"/>
        <path d="M28 242 Q145 224 250 238 T452 232" fill="none" stroke="#2B4C3F" stroke-width="1.5"/>
        <text x="40" y="54" font-family="Courier,monospace" font-size="11" fill="#2B4C3F">WATERLINE // -30MM RIMLESS</text>
        <text x="196" y="102" font-family="Courier,monospace" font-size="10" fill="#9E5A1A">OYAISHI 1:1.618</text>
        <text x="34" y="290" font-family="Courier,monospace" font-size="10" fill="#5C5B55">600 x 300 x 360 MM · BLUEPRINT SPEC</text>
      </svg>
    `),
    scapeSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <defs>
          <linearGradient id="water1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DCE8E2"/>
            <stop offset="100%" stop-color="#F6F5F0"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="#F6F5F0"/>
        <rect x="28" y="34" width="424" height="236" fill="url(#water1)" stroke="#141413" stroke-width="2"/>
        <path d="M28 68 Q140 63 240 68 T452 67" fill="none" stroke="#2B4C3F" stroke-width="1.5"/>
        <polygon points="152,240 188,108 228,156 244,240" fill="#2E2F2D"/>
        <polygon points="188,108 212,174 228,156" fill="#5C5B55"/>
        <polygon points="116,244 138,168 168,202 176,244" fill="#3D3E3B"/>
        <polygon points="274,244 310,162 344,198 354,244" fill="#3D3E3B"/>
        <path d="M28 242 C110 218, 190 226, 260 236 C330 246, 395 224, 452 232 L452 270 L28 270 Z" fill="#2B4C3F"/>
        <path d="M28 252 C125 236, 230 250, 320 242 C385 236, 420 244, 452 246 L452 270 L28 270 Z" fill="#1D352B"/>
        <circle cx="204" cy="96" r="2" fill="#2B4C3F"/>
        <circle cx="212" cy="84" r="1.5" fill="#2B4C3F"/>
        <circle cx="318" cy="144" r="2" fill="#2B4C3F"/>
        <text x="38" y="260" font-family="Courier,monospace" font-size="10" fill="#EAE8E1">HC CUBA CARPET · DAY 45 MATURATION</text>
      </svg>
    `),
  },
  {
    id: 'tank-45f-blackwater',
    code: 'TANK 02 // 45F',
    name: '45F Blackwater Drift',
    tankSpec: 'Shallow Lagoon · Low-Maintenance',
    dimensions: '45 × 27 × 20 cm',
    volumeLiters: 24,
    ph: '6.0',
    khGh: '1 / 3 dH',
    co2: '1.0 bps (18 ppm)',
    par: '65 µmol',
    photoperiod: '6.5h / day',
    hardscape: 'Tannin Spiderwood + La Plata Cosmetic Sand',
    flora: ['Anubias barteri var. nana Petite', 'Bucephalandra kedagang', 'Salvinia natans'],
    notes:
      'Shallow 20cm water column engineered for surface breaklines, emergent wood tips, and slow-growing epiphyte clusters.',
    blueprintSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <rect width="480" height="300" fill="#EDEBE3"/>
        <rect x="28" y="88" width="424" height="172" fill="none" stroke="#141413" stroke-width="1.5"/>
        <line x1="28" y1="112" x2="452" y2="112" stroke="#9E5A1A" stroke-width="1" stroke-dasharray="5 4"/>
        <path d="M120 232 C152 174, 210 120, 294 64 M168 182 C230 176, 300 186, 362 152 M150 202 C110 190, 82 172, 64 148" fill="none" stroke="#141413" stroke-width="2"/>
        <circle cx="152" cy="196" r="24" fill="none" stroke="#2B4C3F" stroke-width="1.4" stroke-dasharray="3 3"/>
        <circle cx="212" cy="176" r="18" fill="none" stroke="#2B4C3F" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="40" y="104" font-family="Courier,monospace" font-size="10" fill="#9E5A1A">EMERGENT DRIFTWOOD APEX (+24MM)</text>
        <text x="34" y="284" font-family="Courier,monospace" font-size="10" fill="#5C5B55">450 x 270 x 200 MM · SHALLOW SECTION</text>
      </svg>
    `),
    scapeSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <defs>
          <linearGradient id="amber2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EDE0CE"/>
            <stop offset="100%" stop-color="#DFC9AD"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="#F6F5F0"/>
        <rect x="28" y="88" width="424" height="172" fill="url(#amber2)" stroke="#141413" stroke-width="2"/>
        <line x1="28" y1="112" x2="452" y2="112" stroke="#9E5A1A" stroke-width="1.5"/>
        <path d="M112 240 C150 176, 206 118, 294 64" fill="none" stroke="#3D2B1F" stroke-width="8" stroke-linecap="round"/>
        <path d="M168 182 C230 176, 300 186, 362 152" fill="none" stroke="#3D2B1F" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 202 C110 190, 82 172, 64 148" fill="none" stroke="#3D2B1F" stroke-width="4" stroke-linecap="round"/>
        <circle cx="152" cy="196" r="20" fill="#2B4C3F"/>
        <circle cx="174" cy="186" r="14" fill="#1D352B"/>
        <circle cx="212" cy="176" r="16" fill="#2B4C3F"/>
        <path d="M28 240 L452 234 L452 260 L28 260 Z" fill="#C9B99F"/>
        <text x="38" y="252" font-family="Courier,monospace" font-size="10" fill="#141413">BLACKWATER TANNIN · EPIPHYTE MAT</text>
      </svg>
    `),
  },
  {
    id: 'tank-90p-dutch',
    code: 'TANK 03 // 90P',
    name: '90P Dutch Terraces',
    tankSpec: 'Botanical Rhythm · High-Light',
    dimensions: '90 × 45 × 45 cm',
    volumeLiters: 182,
    ph: '6.6',
    khGh: '3 / 6 dH',
    co2: '3.5 bps (32 ppm)',
    par: '140 µmol',
    photoperiod: '8.0h / day',
    hardscape: 'Terraced Substrate + Minimalist Volcanic Base',
    flora: ['Rotala rotundifolia "H\'ra"', 'Staurogyne repens', 'Cryptocoryne wendtii Bronze'],
    notes:
      'High-contrast botanical streets separating crimson Rotala focal stems from cool-green mid-ground carpets under strict EI dosing.',
    blueprintSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <rect width="480" height="300" fill="#EDEBE3"/>
        <rect x="28" y="34" width="424" height="236" fill="none" stroke="#141413" stroke-width="1.5"/>
        <path d="M40 240 L120 110 L210 240 M180 240 L264 88 L340 240 M310 240 L392 128 L440 240" fill="none" stroke="#2B4C3F" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="296" y1="34" x2="296" y2="270" stroke="#9E5A1A" stroke-width="1.2" stroke-dasharray="5 4"/>
        <text x="304" y="54" font-family="Courier,monospace" font-size="10" fill="#9E5A1A">FOCAL STREET 61.8%</text>
        <text x="34" y="290" font-family="Courier,monospace" font-size="10" fill="#5C5B55">900 x 450 x 450 MM · TERRACE ZONING</text>
      </svg>
    `),
    scapeSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
        <rect width="480" height="300" fill="#F6F5F0"/>
        <rect x="28" y="34" width="424" height="236" fill="#E3ECE7" stroke="#141413" stroke-width="2"/>
        <path d="M44 238 C56 168, 90 120, 146 116 C188 114, 214 176, 224 238 Z" fill="#2B4C3F"/>
        <path d="M214 238 C228 142, 260 88, 304 90 C342 92, 360 158, 368 238 Z" fill="#9E5A1A"/>
        <path d="M332 238 C346 168, 378 130, 412 130 C436 130, 444 186, 446 238 Z" fill="#1D352B"/>
        <path d="M28 228 Q160 208 270 226 T452 222 L452 270 L28 270 Z" fill="#375F4F"/>
        <text x="38" y="256" font-family="Courier,monospace" font-size="10" fill="#EAE8E1">ROTALA H'RA STREET · 140 PAR</text>
      </svg>
    `),
  },
];

export const FIELD_FRAMES: FieldFrame[] = [
  {
    id: 'roll-01',
    roll: 'ROLL 01 // 04A',
    title: 'H225M Flightline Dawn',
    discipline: 'Aviation',
    location: 'Sembawang Air Base',
    stock: 'HP5 400 -> PORTRA',
    focal: '50mm',
    aperture: 'f/2.0',
    shutter: '1/1000s',
    iso: '400',
    caption: 'Pre-flight rotor walkaround before morning sortie departure.',
    bwPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#1C1C1B"/>
        <rect x="0" y="196" width="400" height="84" fill="#141413"/>
        <line x1="0" y1="196" x2="400" y2="196" stroke="#8F8D86" stroke-width="1.5"/>
        <line x1="60" y1="108" x2="340" y2="108" stroke="#EAE8E1" stroke-width="3"/>
        <path d="M196 108 V138 M132 168 L178 138 H248 L272 162 L322 154 L334 142 L340 166 L264 182 H152 Z" fill="#D5D2C8"/>
        <rect x="172" y="148" width="26" height="14" fill="#141413"/>
        <circle cx="88" cy="76" r="18" fill="none" stroke="#8F8D86" stroke-width="1.5"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#B9B5A8">B&W PROOF // SILVER GELATIN</text>
      </svg>
    `),
    colorPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <defs>
          <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1E302A"/>
            <stop offset="65%" stop-color="#9E5A1A"/>
            <stop offset="100%" stop-color="#E5A04C"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#dawnSky)"/>
        <rect x="0" y="196" width="400" height="84" fill="#141817"/>
        <line x1="60" y1="108" x2="340" y2="108" stroke="#FAF9F6" stroke-width="3"/>
        <path d="M196 108 V138 M132 168 L178 138 H248 L272 162 L322 154 L334 142 L340 166 L264 182 H152 Z" fill="#2B4C3F"/>
        <rect x="172" y="148" width="26" height="14" fill="#E5A04C"/>
        <circle cx="88" cy="76" r="18" fill="#E5A04C" opacity="0.85"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#FAF9F6">DEVELOPED // WARM DAWN PRINT</text>
      </svg>
    `),
  },
  {
    id: 'roll-02',
    roll: 'ROLL 02 // 11A',
    title: 'MacRitchie Canopy Mist',
    discipline: 'Fieldwork',
    location: 'Central Catchment, SG',
    stock: 'TRI-X -> EKTACHROME',
    focal: '35mm',
    aperture: 'f/2.8',
    shutter: '1/250s',
    iso: '200',
    caption: 'Riparian roots and diffused tropical light informing hardscape layouts.',
    bwPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#242422"/>
        <path d="M40 280 L88 62 L134 280 M154 280 L204 42 L252 280 M276 280 L328 78 L374 280" fill="#141413"/>
        <path d="M0 218 Q120 198 210 216 T400 212 L400 280 L0 280 Z" fill="#5C5B55"/>
        <line x1="120" y1="20" x2="210" y2="220" stroke="#EAE8E1" stroke-width="1.5" opacity="0.35"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#D5D2C8">B&W PROOF // CANOPY CONTRAST</text>
      </svg>
    `),
    colorPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#1C2E26"/>
        <path d="M40 280 L88 62 L134 280 M154 280 L204 42 L252 280 M276 280 L328 78 L374 280" fill="#12211B"/>
        <path d="M0 218 Q120 198 210 216 T400 212 L400 280 L0 280 Z" fill="#2B4C3F"/>
        <line x1="120" y1="20" x2="210" y2="220" stroke="#A8D5BE" stroke-width="2" opacity="0.45"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#EAE8E1">DEVELOPED // BOTANICAL SLIDE</text>
      </svg>
    `),
  },
  {
    id: 'roll-03',
    roll: 'ROLL 03 // 19A',
    title: 'Tiong Bahru Dusk Rain',
    discipline: 'Street',
    location: 'Seng Poh Road, SG',
    stock: 'DOUBLE-X -> CINESTILL',
    focal: '35mm',
    aperture: 'f/1.4',
    shutter: '1/60s',
    iso: '800',
    caption: 'Wet asphalt reflections under pre-war shophouse arcades after rain.',
    bwPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#171716"/>
        <rect x="34" y="42" width="128" height="156" fill="none" stroke="#8F8D86" stroke-width="1.5"/>
        <rect x="218" y="54" width="148" height="144" fill="none" stroke="#8F8D86" stroke-width="1.5"/>
        <rect x="64" y="76" width="32" height="44" fill="#D5D2C8"/>
        <rect x="248" y="88" width="42" height="54" fill="#EAE8E1"/>
        <line x1="0" y1="204" x2="400" y2="204" stroke="#EAE8E1" stroke-width="1.5"/>
        <line x1="80" y1="204" x2="80" y2="262" stroke="#8F8D86" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="268" y1="204" x2="268" y2="268" stroke="#EAE8E1" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#B9B5A8">B&W PROOF // WET ARCADE</text>
      </svg>
    `),
    colorPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#121A18"/>
        <rect x="34" y="42" width="128" height="156" fill="#1A2623" stroke="#68B899" stroke-width="1.5"/>
        <rect x="218" y="54" width="148" height="144" fill="#1A2623" stroke="#E5A04C" stroke-width="1.5"/>
        <rect x="64" y="76" width="32" height="44" fill="#E5A04C"/>
        <rect x="248" y="88" width="42" height="54" fill="#68B899"/>
        <line x1="0" y1="204" x2="400" y2="204" stroke="#E5A04C" stroke-width="1.5"/>
        <line x1="80" y1="204" x2="80" y2="262" stroke="#E5A04C" stroke-width="3" opacity="0.65"/>
        <line x1="268" y1="204" x2="268" y2="268" stroke="#68B899" stroke-width="3" opacity="0.65"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#FAF9F6">DEVELOPED // TUNGSTEN HALATION</text>
      </svg>
    `),
  },
  {
    id: 'roll-04',
    roll: 'ROLL 04 // 27A',
    title: 'Kyoto Kamo Bridges',
    discipline: 'Travel',
    location: 'Kamogawa, JP',
    stock: 'ACROS -> PRO400H',
    focal: '85mm',
    aperture: 'f/2.0',
    shutter: '1/500s',
    iso: '400',
    caption: 'Minimalist river geometry and balanced stepping-stone spacing.',
    bwPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#E4E2DA"/>
        <path d="M0 118 Q180 102 400 124" fill="none" stroke="#141413" stroke-width="2"/>
        <line x1="0" y1="168" x2="400" y2="168" stroke="#141413" stroke-width="2.5"/>
        <rect x="86" y="168" width="12" height="42" fill="#141413"/>
        <rect x="196" y="168" width="12" height="42" fill="#141413"/>
        <rect x="306" y="168" width="12" height="42" fill="#141413"/>
        <ellipse cx="96" cy="230" rx="22" ry="7" fill="#5C5B55"/>
        <ellipse cx="164" cy="236" rx="24" ry="7" fill="#141413"/>
        <ellipse cx="238" cy="228" rx="20" ry="7" fill="#5C5B55"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#141413">B&W PROOF // KAMOGAWA</text>
      </svg>
    `),
    colorPlate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
        <rect width="400" height="280" fill="#EDEBE3"/>
        <rect x="0" y="180" width="400" height="100" fill="#CFE0D8"/>
        <path d="M0 118 Q180 102 400 124" fill="none" stroke="#2B4C3F" stroke-width="2.5"/>
        <line x1="0" y1="168" x2="400" y2="168" stroke="#9E5A1A" stroke-width="3"/>
        <rect x="86" y="168" width="12" height="42" fill="#141413"/>
        <rect x="196" y="168" width="12" height="42" fill="#141413"/>
        <rect x="306" y="168" width="12" height="42" fill="#141413"/>
        <ellipse cx="96" cy="230" rx="22" ry="7" fill="#666560"/>
        <ellipse cx="164" cy="236" rx="24" ry="7" fill="#2B4C3F"/>
        <ellipse cx="238" cy="228" rx="20" ry="7" fill="#9E5A1A"/>
        <text x="16" y="264" font-family="Courier,monospace" font-size="10" fill="#141413">DEVELOPED // COOL RIVER PRINT</text>
      </svg>
    `),
  },
];

export const STORYBOARD_CUTS: StoryboardCut[] = [
  {
    id: 'cut-01',
    cut: 'CUT 01',
    title: 'WIDE ESTABLISHING // RIMLESS ROOM',
    timecode: '00:00:00 -> 00:04:12',
    lens: '24mm T1.5 Anamorphic',
    movement: 'Slow 40cm slider push-in',
    audioCue: 'Room tone + quiet CO2 bubble tick',
    note: 'Anchor viewer in natural morning light hitting glass edges before revealing the subject.',
    frameSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">
        <rect width="480" height="270" fill="#141413"/>
        <rect x="24" y="24" width="432" height="222" fill="none" stroke="#5C5B55" stroke-width="1"/>
        <rect x="130" y="74" width="220" height="122" fill="none" stroke="#68B899" stroke-width="2"/>
        <path d="M180 120 L215 120 M240 135 L290 135" stroke="#E5A04C" stroke-width="2" marker-end="url(#arr)"/>
        <path d="M150 184 L196 124 L250 184" fill="none" stroke="#EAE8E1" stroke-width="1.5"/>
        <text x="34" y="46" font-family="Courier,monospace" font-size="11" fill="#EAE8E1">CUT 01 // 24MM SLIDER IN</text>
      </svg>
    `),
  },
  {
    id: 'cut-02',
    cut: 'CUT 02',
    title: 'MACRO TENSION // PEARL & ROTOR',
    timecode: '00:04:13 -> 00:09:06',
    lens: '90mm f/2.8 Macro',
    movement: 'Locked tripod rack focus',
    audioCue: 'Rhythmic mechanical click + water shimmer',
    note: 'Match-cut precision between aquascape oxygen pearling and aviation pre-flight checks.',
    frameSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">
        <rect width="480" height="270" fill="#141413"/>
        <circle cx="240" cy="135" r="76" fill="none" stroke="#E5A04C" stroke-width="1.5" stroke-dasharray="6 4"/>
        <circle cx="240" cy="135" r="34" fill="none" stroke="#68B899" stroke-width="2"/>
        <line x1="90" y1="135" x2="390" y2="135" stroke="#EAE8E1" stroke-width="1"/>
        <text x="34" y="46" font-family="Courier,monospace" font-size="11" fill="#EAE8E1">CUT 02 // 90MM RACK FOCUS</text>
      </svg>
    `),
  },
  {
    id: 'cut-03',
    cut: 'CUT 03',
    title: 'PAYOFF RELEASE // PRODUCT LOCKUP',
    timecode: '00:09:07 -> 00:15:00',
    lens: '50mm f/1.4 Prime',
    movement: 'Whip pan to hard static frame',
    audioCue: 'Sub drop + crisp brand CTA sting',
    note: 'Deliver hook resolution inside first 15s for high mobile reel retention and clean CTA handoff.',
    frameSvg: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270">
        <rect width="480" height="270" fill="#141413"/>
        <rect x="168" y="48" width="144" height="174" fill="none" stroke="#EAE8E1" stroke-width="2"/>
        <rect x="184" y="72" width="112" height="72" fill="#2B4C3F"/>
        <rect x="184" y="160" width="112" height="14" fill="#E5A04C"/>
        <rect x="184" y="186" width="84" height="10" fill="#9BA39D"/>
        <text x="34" y="46" font-family="Courier,monospace" font-size="11" fill="#EAE8E1">CUT 03 // 9:16 PAYOFF CTA</text>
      </svg>
    `),
  },
];

export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: 'camp-jci',
    code: 'CAMPAIGN 01 // B2B',
    client: 'Johnson Controls APAC',
    title: 'Smart Building Energy Sprint',
    format: 'LinkedIn + Pardot Nurture Series',
    creative: {
      artDirection:
        'High-contrast architectural wireframe cuts paired with concise HVAC ROI callouts; zero corporate stock clichés.',
      copyHook: '"Your chiller plant knows where 18% of margin leaks. Your ledger should too."',
      deliverable: '9:16 Video Teaser + 3-Touch Pardot Sequence',
      visualSvg: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 360">
          <rect width="270" height="360" fill="#141413"/>
          <rect x="20" y="20" width="230" height="320" fill="none" stroke="#68B899" stroke-width="1.5"/>
          <polyline points="42,228 84,188 128,200 176,124 226,96" fill="none" stroke="#E5A04C" stroke-width="3"/>
          <text x="36" y="56" font-family="Courier,monospace" font-size="12" font-weight="700" fill="#FAF9F6">18% ENERGY</text>
          <text x="36" y="74" font-family="Courier,monospace" font-size="12" font-weight="700" fill="#68B899">MARGIN RECOVERY</text>
          <rect x="36" y="274" width="198" height="36" fill="#2B4C3F"/>
          <text x="135" y="297" text-anchor="middle" font-family="Courier,monospace" font-size="11" font-weight="700" fill="#FAF9F6">AUDIT PLAYBOOK ↗</text>
        </svg>
      `),
    },
    strategy: {
      hook: 'Cost-leak diagnostic headline within first 2 seconds',
      persona: 'APAC Facilities Directors & Commercial Ops Leads',
      funnelStage: 'TOFU -> MQL Qualification',
      conversionLift: '+28% Email CTR · 1.6x MQL velocity',
      channel: 'Salesforce / Pardot + LinkedIn',
      kpiSummary:
        'Aligned technical building telemetry with CFO payback language to filter high-intent enterprise demos.',
    },
  },
  {
    id: 'camp-papermarket',
    code: 'CAMPAIGN 02 // D2C',
    client: 'PaperMarket Singapore',
    title: 'Seasonal Craft Bundle Reels',
    format: '9:16 Vertical Reels + Wix Landing',
    creative: {
      artDirection:
        'Overhead tactile tabletop framing, rhythmic scissors/paper Foley cuts, and numbered step captions.',
      copyHook: '"One kit, three weekend gifts — zero wasted cardstock."',
      deliverable: '3x 15s Vertical Reels + Wix Bundle Grid',
      visualSvg: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 360">
          <rect width="270" height="360" fill="#EDEBE3"/>
          <rect x="24" y="24" width="222" height="312" fill="none" stroke="#141413" stroke-width="1.5"/>
          <rect x="48" y="64" width="174" height="118" fill="#FAF9F6" stroke="#141413" stroke-width="1.5"/>
          <rect x="68" y="84" width="134" height="78" fill="#2B4C3F"/>
          <text x="135" y="128" text-anchor="middle" font-family="Courier,monospace" font-size="14" font-weight="700" fill="#FAF9F6">3-IN-1 KIT</text>
          <text x="48" y="220" font-family="Courier,monospace" font-size="11" font-weight="700" fill="#141413">HOOK: ZERO WASTE</text>
          <text x="48" y="242" font-family="Courier,monospace" font-size="11" fill="#9E5A1A">REEL CUT // 15 SEC</text>
          <rect x="48" y="274" width="174" height="34" fill="#141413"/>
          <text x="135" y="295" text-anchor="middle" font-family="Courier,monospace" font-size="11" font-weight="700" fill="#FAF9F6">SHOP BUNDLE</text>
        </svg>
      `),
    },
    strategy: {
      hook: 'Tactile process ASMR + instant gift outcome by 00:03',
      persona: 'DIY Creators & Seasonal Gifting Buyers (SG)',
      funnelStage: 'MOFU -> Cart Conversion',
      conversionLift: '+34% Bundle PDP Click-Through',
      channel: 'Instagram Reels + Wix Storefront',
      kpiSummary:
        'Paired short-form visual proof with streamlined 3-tier bundle pricing to reduce choice paralysis on mobile.',
    },
  },
  {
    id: 'camp-koomipay',
    code: 'CAMPAIGN 03 // FINTECH',
    client: 'KoomiPay BD',
    title: 'Merchant Settlement Tear-Down',
    format: 'Outbound Deck + One-Pager',
    creative: {
      artDirection:
        'Monospace financial ledger layout contrasting legacy card fees against instant cross-border settlement.',
      copyHook: '"Cut reconciliation drag from T+5 days to same-afternoon visibility."',
      deliverable: 'Interactive ROI Comparison Deck',
      visualSvg: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 360">
          <rect width="270" height="360" fill="#1A2321"/>
          <rect x="20" y="20" width="230" height="320" fill="none" stroke="#9BA39D" stroke-width="1"/>
          <text x="36" y="58" font-family="Courier,monospace" font-size="12" font-weight="700" fill="#EAE8E1">SETTLEMENT AUDIT</text>
          <line x1="36" y1="74" x2="234" y2="74" stroke="#68B899" stroke-width="1.5"/>
          <rect x="36" y="98" width="90" height="118" fill="#141413" stroke="#9BA39D" stroke-width="1"/>
          <rect x="144" y="98" width="90" height="118" fill="#2B4C3F" stroke="#68B899" stroke-width="1.5"/>
          <text x="81" y="160" text-anchor="middle" font-family="Courier,monospace" font-size="14" font-weight="700" fill="#9BA39D">T+5</text>
          <text x="189" y="160" text-anchor="middle" font-family="Courier,monospace" font-size="14" font-weight="700" fill="#FAF9F6">T+0</text>
          <text x="36" y="256" font-family="Courier,monospace" font-size="11" fill="#E5A04C">FX SPREAD SAVED</text>
          <text x="36" y="276" font-family="Courier,monospace" font-size="11" fill="#EAE8E1">LIVE BD PROPOSAL</text>
        </svg>
      `),
    },
    strategy: {
      hook: 'Working-capital speed framed in CFO cash-cycle days',
      persona: 'SME Finance Controllers & E-Commerce Merchants',
      funnelStage: 'BOFU -> Activation',
      conversionLift: '2.1x Demo-to-Proposal Rate',
      channel: 'Outbound BD + Founder Pitch',
      kpiSummary:
        'Replaced generic feature slides with live merchant fee-delta tables tailored to monthly GMV bands.',
    },
  },
];

export const EMBLEM_LOGOS: EmblemLogo[] = [
  {
    id: 'logo-500',
    code: 'CREST 01',
    title: 'H225M 500 Hours',
    medium: 'Flight Suit Patch · 90mm',
    productionSpec: '>=1.2mm Stroke · 3.5mm Merrowed Border',
    svgUri: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#EDEBE3"/>
        <circle cx="120" cy="120" r="88" fill="#141413"/>
        <circle cx="120" cy="120" r="78" fill="none" stroke="#2B4C3F" stroke-width="5" stroke-dasharray="4 3"/>
        <circle cx="120" cy="120" r="70" fill="#F6F5F0"/>
        <rect x="64" y="102" width="112" height="6" fill="#141413"/>
        <path d="M115 80 H125 V102 H115 Z M92 114 H148 L140 132 H100 Z" fill="#2B4C3F"/>
        <text x="120" y="72" text-anchor="middle" font-family="Courier,monospace" font-size="12" font-weight="700" fill="#141413">H225M</text>
        <text x="120" y="164" text-anchor="middle" font-family="Courier,monospace" font-size="22" font-weight="700" fill="#141413">500 HRS</text>
      </svg>
    `),
  },
  {
    id: 'logo-1000',
    code: 'CREST 02',
    title: 'H225M 1000 Hours',
    medium: 'Flight Suit Patch · 95mm',
    productionSpec: '6-Bar Satin Wings · Anti-Bleed Counters',
    svgUri: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#EDEBE3"/>
        <polygon points="120,32 192,70 182,162 120,208 58,162 48,70" fill="#141413"/>
        <polygon points="120,42 184,76 174,156 120,196 66,156 56,76" fill="#F6F5F0" stroke="#9E5A1A" stroke-width="4"/>
        <path d="M72 104 L120 82 L168 104" fill="none" stroke="#2B4C3F" stroke-width="6"/>
        <text x="120" y="144" text-anchor="middle" font-family="Courier,monospace" font-size="26" font-weight="700" fill="#141413">1000</text>
        <text x="120" y="168" text-anchor="middle" font-family="Courier,monospace" font-size="10" font-weight="700" fill="#9E5A1A">H225M MILESTONE</text>
      </svg>
    `),
  },
  {
    id: 'logo-sarex',
    code: 'CREST 03',
    title: 'SAREX Malsing 23',
    medium: 'Bilateral Exercise Patch',
    productionSpec: 'Tatami Fill · High-Contrast Radar Lockup',
    svgUri: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#EDEBE3"/>
        <rect x="42" y="50" width="156" height="140" rx="14" fill="#141413"/>
        <rect x="50" y="58" width="140" height="124" rx="10" fill="#F6F5F0" stroke="#2B4C3F" stroke-width="4"/>
        <circle cx="120" cy="122" r="34" fill="none" stroke="#141413" stroke-width="4"/>
        <path d="M120 82 V162 M80 122 H160" stroke="#2B4C3F" stroke-width="4"/>
        <text x="120" y="75" text-anchor="middle" font-family="Courier,monospace" font-size="10" font-weight="700" fill="#141413">SAREX MALSING</text>
        <text x="120" y="176" text-anchor="middle" font-family="Courier,monospace" font-size="12" font-weight="700" fill="#9E5A1A">'23</text>
      </svg>
    `),
  },
  {
    id: 'logo-coin',
    code: 'CREST 04',
    title: '125 SQN Challenge Coin',
    medium: 'Die-Struck Brass · 50mm',
    productionSpec: '>=0.45mm Raised Metal Enamel Dam',
    svgUri: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#EDEBE3"/>
        <circle cx="120" cy="120" r="86" fill="#141413"/>
        <circle cx="120" cy="120" r="76" fill="none" stroke="#F6F5F0" stroke-width="2" stroke-dasharray="3 4"/>
        <circle cx="120" cy="120" r="68" fill="#2B4C3F"/>
        <circle cx="120" cy="120" r="46" fill="#F6F5F0" stroke="#141413" stroke-width="3"/>
        <polygon points="120,86 146,108 136,148 104,148 94,108" fill="#141413"/>
        <text x="120" y="124" text-anchor="middle" font-family="Courier,monospace" font-size="16" font-weight="700" fill="#F6F5F0">125</text>
        <text x="120" y="68" text-anchor="middle" font-family="Courier,monospace" font-size="10" font-weight="700" fill="#F6F5F0">125 SQN</text>
      </svg>
    `),
  },
];

export const INK_ARTWORKS: InkArtwork[] = [
  {
    id: 'ink-tree-1',
    code: 'INK 01',
    title: 'Tree #1 // Canopy Arc',
    medium: '0.3mm Fineliner on Paper',
    dimensions: '210 × 297 mm',
    paths: [
      { d: 'M36 334 H284', strokeWidth: 2 },
      { d: 'M160 334 V134 M160 242 L116 188 M160 218 L208 172', strokeWidth: 3 },
      { d: 'M160 118 m-48 0 a48 48 0 1 0 96 0 a48 48 0 1 0 -96 0', strokeWidth: 1.8 },
      { d: 'M122 162 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0', strokeWidth: 1.8, accent: true },
    ],
  },
  {
    id: 'ink-tree-2',
    code: 'INK 02',
    title: 'Tree #2 // Tiered Conifer',
    medium: '0.3mm Fineliner on Paper',
    dimensions: '210 × 297 mm',
    paths: [
      { d: 'M36 334 H284', strokeWidth: 2 },
      { d: 'M160 334 V92', strokeWidth: 3.2 },
      { d: 'M160 72 L96 184 H224 Z', strokeWidth: 1.8 },
      { d: 'M160 124 L82 246 H238 Z', strokeWidth: 1.8, accent: true },
      { d: 'M160 180 L68 302 H252 Z', strokeWidth: 1.8 },
    ],
  },
  {
    id: 'ink-mountain-1',
    code: 'INK 03',
    title: 'Mountain #1 // Relief Split',
    medium: 'Contour Ink Study',
    dimensions: '210 × 297 mm',
    paths: [
      { d: 'M28 310 L138 112 L248 310 H28', strokeWidth: 2.2 },
      { d: 'M138 112 L192 310', strokeWidth: 1.6, accent: true },
      { d: 'M144 310 L226 164 L296 310', strokeWidth: 2 },
      { d: 'M236 96 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0', strokeWidth: 1.6 },
    ],
  },
  {
    id: 'ink-mascot',
    code: 'INK 04',
    title: '125 SQN Mascot Study',
    medium: 'Geometric Crest Ink',
    dimensions: 'Squadron Heritage',
    paths: [
      { d: 'M160 198 m-94 0 a94 94 0 1 0 188 0 a94 94 0 1 0 -188 0', strokeWidth: 1.8 },
      { d: 'M94 126 L120 168 H200 L226 126 L214 214 L160 272 L106 214 Z', strokeWidth: 2.4 },
      { d: 'M122 184 L148 194 L132 206 Z M198 184 L172 194 L188 206 Z', strokeWidth: 1.8, accent: true },
      { d: 'M146 226 H174 L160 242 Z', strokeWidth: 2 },
    ],
  },
];
