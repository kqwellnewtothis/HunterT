export type BuyerLens = 'all' | 'b2c' | 'b2b' | 'craft';
export type CampaignTag = 'b2c' | 'b2b' | 'ops' | 'craft';

const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

export const mediaUrl = (filename: string): string => `${BASE_URL}media/${filename}`;

/**
 * Add filenames placed inside `public/media/` here to swap typographic
 * viewfinder slates for live WebP renders without triggering 404 requests.
 */
export const UPLOADED_MEDIA = new Set<string>([]);

export const hasUploadedMedia = (filename: string): boolean =>
  UPLOADED_MEDIA.has(filename);

export interface LensOption {
  id: BuyerLens;
  label: string;
  shortcut: string;
}

export interface CampaignEntry {
  id: string;
  sceneCode: string;
  company: string;
  role: string;
  period: string;
  layout: 'vertical-reel' | 'b2b-blueprint' | 'ledger';
  lensTags: CampaignTag[];
  headlineMetric: string;
  secondaryMetric?: string;
  mediaFile?: string;
  slateCode: string;
  slateCaption: string;
  creative: {
    angle: string;
    execution: string;
    artifact: string;
  };
  commercial: {
    funnelStage: string;
    insight: string;
    outcome: string;
  };
}

export interface PressEntry {
  id: string;
  outlet: string;
  role: string;
  date: string;
  note: string;
}

export interface CraftPlate {
  id: string;
  plateCode: string;
  title: string;
  discipline: string;
  mediaFile: string;
  spec: string;
  note: string;
}

export interface StandaloneBuild {
  id: string;
  code: string;
  title: string;
  purpose: string;
  stack: string;
}

export interface AfterHoursPolaroid {
  id: string;
  frameCode: string;
  title: string;
  mediaFile: string;
  caption: string;
}

export const IDENTITY = {
  name: 'Hunter Tan',
  monogram: 'HT',
  location: 'Singapore',
  email: 'huntertanpersonal@gmail.com',
  linkedinLabel: 'linkedin.com/in/hunter-tan-012b28288',
  linkedinUrl: 'https://www.linkedin.com/in/hunter-tan-012b28288',
  positioningTitle: 'Full-Funnel B2B & B2C Digital Marketer & Creative Technologist',
  hook: 'B2C thumb-stopping creative instincts. B2B pipeline discipline. Finance-fluent execution.',
  subcopy:
    'Bridging high-retention vertical video and emblem craft with Salesforce Pardot demand generation, outbound F&B acquisition, and ERP financial rigor.',
  education: {
    degree: 'Bachelor of Business (Double Major in Finance & Economics)',
    institution: 'RMIT University',
    period: 'Jul 2024 – Present',
    gpa: 'GPA 3.6 / 4.0',
    awards: ['IRAS Book Prize (Gold)', 'WILL Top Tier Company Award'],
  },
  heroFrames: {
    frameAFile: 'hunter-frame-1.webp',
    frameBFile: 'hunter-frame-2.webp',
    frameASlate: 'FRAME 01A // DIRECTOR VIEWFINDER — HUNTER TAN (SG)',
    frameBSlate: 'FRAME 01B // ANIMATIC LINE-BOIL — EXPOSURE B',
  },
  proofTickets: [
    { label: '40K REEL', detail: 'PaperMarket Mini VIP', plane: 'near' },
    { label: 'PARDOT 7% CTR', detail: '28% Avg Open · JCI', plane: 'mid' },
    { label: 'IRAS GOLD', detail: 'RMIT 3.6 GPA · Fin & Econ', plane: 'far' },
    { label: 'CNA FEATURED', detail: 'CNA · ST · Lianhe Zaobao', plane: 'mid' },
  ],
  scenes: [
    { code: 'SCENE 01', label: 'THE HOOK & STAGE', href: '#scene-hero', note: 'Positioning · 2.5D portrait slate' },
    { code: 'SCENE 02', label: 'CAMPAIGN WALKWAY', href: '#scene-walkway', note: 'PaperMarket · JCI · KOOMI · Legate · RSAF' },
    { code: 'SCENE 03', label: 'GROWTH LAB SANDBOX', href: '#scene-lab', note: 'B2C vs B2B Funnel & CAC Payback Simulator' },
    { code: 'SCENE 04', label: 'PUBLIC VOICE & CRAFT RAIL', href: '#scene-voice', note: 'CNA / ST / 联合早报 · Swipeable craft exhibition' },
    { code: 'SCENE 05', label: 'AFTER HOURS', href: '#scene-afterhours', note: 'Apps · Street camera roll · Planted tank' },
  ],
} as const;

export const LENSES: LensOption[] = [
  { id: 'all', label: 'ALL', shortcut: '1' },
  { id: 'b2c', label: 'B2C DEMAND', shortcut: '2' },
  { id: 'b2b', label: 'B2B PIPELINE', shortcut: '3' },
  { id: 'craft', label: 'CRAFT & APPS', shortcut: '4' },
];

export const CAMPAIGNS: CampaignEntry[] = [
  {
    id: 'papermarket',
    sceneCode: 'REEL 01 // B2C LAUNCH',
    company: 'PaperMarket',
    role: 'Product Marketing (Freelance)',
    period: 'Oct – Dec 2024',
    layout: 'vertical-reel',
    lensTags: ['b2c', 'craft'],
    headlineMetric: '40K VIEWS',
    secondaryMetric: 'THE MINI VIP LAUNCH',
    mediaFile: 'papermarket-mini-vip.webp',
    slateCode: '9:16 VERTICAL STORYBOARD // PAPERMARKET',
    slateCaption: 'Teaser & promo reel sequence for "THE MINI VIP" launch across retail & social.',
    creative: {
      angle: 'Thumb-stopping vertical hook framed around tactile product unboxing and crisp pacing cuts.',
      execution: 'Produced launch teaser and promo edits tailored for omnichannel in-store screens and social reels.',
      artifact: '9:16 promo video series + omnichannel launch kit ("THE MINI VIP").',
    },
    commercial: {
      funnelStage: 'Top-of-Funnel Awareness -> In-Store & Online Traffic',
      insight: 'Synced online teaser drops with physical retail merchandising cues to sustain launch momentum.',
      outcome: 'Reached 40,000 organic and promotional views across the Oct–Dec campaign window.',
    },
  },
  {
    id: 'johnson-controls',
    sceneCode: 'BLUEPRINT 02 // B2B APAC',
    company: 'Johnson Controls',
    role: 'Marketing & Comms Intern',
    period: 'Jan – Aug 2025',
    layout: 'b2b-blueprint',
    lensTags: ['b2b'],
    headlineMetric: '28% OPEN / 7% CTR',
    secondaryMetric: '+15% LINKEDIN ENGAGEMENT',
    mediaFile: 'jci-apac-funnel.webp',
    slateCode: '16:10 B2B TELEMETRY // AU · MY · TH',
    slateCaption: 'Salesforce Pardot email distribution + APAC regional LinkedIn insight loop.',
    creative: {
      angle: 'Localized enterprise messaging adapted across Australia, Malaysia, and Thailand market nuances.',
      execution: 'Built and distributed structured Salesforce Pardot email campaigns alongside LinkedIn editorial assets.',
      artifact: 'APAC competitor intelligence brief + Pardot multi-touch email sequences.',
    },
    commercial: {
      funnelStage: 'Lead Nurture & Regional Demand Generation',
      insight: 'Fed LinkedIn metric diagnostics and regional competitor benchmarks directly into content cadence.',
      outcome: 'Drove +15% LinkedIn engagement and 28% avg open rate / 7% CTR (above industry benchmarks).',
    },
  },
  {
    id: 'koomi',
    sceneCode: 'LEDGER 03 // OUTBOUND BD',
    company: 'KOOMI',
    role: 'Business Development Intern',
    period: 'Jan – Jun 2026',
    layout: 'ledger',
    lensTags: ['b2b'],
    headlineMetric: '9 MERCHANTS',
    secondaryMetric: 'ACQUIRED & RETAINED',
    slateCode: 'F&B OUTBOUND SOLUTION SELLING',
    slateCaption: 'Consultative POS, payments, and F&B operations workflow pitching.',
    creative: {
      angle: 'Translated POS, payment routing, and back-of-house ops complexity into plain owner-operator ROI.',
      execution: 'Ran cold prospecting, live floor demos, and merchant workflow consultations across F&B outlets.',
      artifact: 'Consultative merchant diagnostic & onboarding playbook.',
    },
    commercial: {
      funnelStage: 'Outbound Prospecting -> Closed-Won & Retention',
      insight: 'Retention starts during discovery by solving real shift-reconciliation friction, not pitching features.',
      outcome: 'Successfully prospected, closed, and retained 9 F&B merchant accounts.',
    },
  },
  {
    id: 'vehs',
    sceneCode: 'LEDGER 04 // AGENCY GROWTH',
    company: 'VEHS.COM',
    role: 'Product Marketing Analyst',
    period: 'Apr – Nov 2024',
    layout: 'ledger',
    lensTags: ['b2c', 'b2b'],
    headlineMetric: 'MULTI-INDUSTRY',
    secondaryMetric: 'F&B · RETAIL · LIFESTYLE',
    slateCode: 'COMPETITOR & MARKET BENCHMARKING',
    slateCaption: 'Cross-vertical campaign execution grounded in structured competitor audits.',
    creative: {
      angle: 'Adapted tone and visual positioning cleanly across distinct F&B, retail, and lifestyle brand voices.',
      execution: 'Executed multi-industry client campaigns pairing market research with agile campaign iteration.',
      artifact: 'Vertical positioning matrices + campaign execution briefs.',
    },
    commercial: {
      funnelStage: 'Positioning Strategy -> Multi-Channel Execution',
      insight: 'Structured competitor benchmarking uncovers underpriced positioning white space before spend scales.',
      outcome: 'Delivered multi-industry client campaigns spanning F&B, retail, and lifestyle accounts.',
    },
  },
  {
    id: 'legate',
    sceneCode: 'LEDGER 05 // COMMERCIAL MOAT',
    company: 'Legate Enterprise',
    role: 'Accounts & Finance Intern',
    period: 'Sept 2026 – Present',
    layout: 'ledger',
    lensTags: ['b2b', 'ops'],
    headlineMetric: 'SYNERGIX ERP',
    secondaryMetric: 'MARKETING-TO-FINANCE FLUENCY',
    slateCode: 'AR/AP · RECONCILIATION · SALES ALIGNMENT',
    slateCaption: 'Partnering directly with Sales inside Synergix ERP to hit cash & operational KPIs.',
    creative: {
      angle: 'Turned fragmented invoice and settlement follow-ups into clear, friction-free Sales-Finance handoffs.',
      execution: 'Streamlined AR/AP workflows and bank reconciliations in Synergix ERP with tight audit accuracy.',
      artifact: 'Reconciliation workflow cadence + Sales account resolution tracker.',
    },
    commercial: {
      funnelStage: 'Closed-Won Revenue -> Realized Cash Collection',
      insight: 'A marketer who reads AR/AP ledgers inside ERP systems understands unit economics, payback, and real margin.',
      outcome: 'Partnered with Sales to resolve commercial accounts cleanly and hit operational KPIs.',
    },
  },
  {
    id: 'rsaf',
    sceneCode: 'LEDGER 06 // SQUADRON OPS',
    company: 'Republic of Singapore Air Force (RSAF)',
    role: 'Aircrew Specialist',
    period: 'Jan – Apr 2024',
    layout: 'ledger',
    lensTags: ['ops', 'craft'],
    headlineMetric: 'RSAF CREATIVE',
    secondaryMetric: 'EMBLEMS · VIP LOGISTICS',
    slateCode: 'PROJECT DIRECTION & COMPLIANCE',
    slateCaption: 'Creative project teams, emblem/patch art direction, and VIP visit execution.',
    creative: {
      angle: 'Enforced production-grade emblem clarity suited to real flight-suit embroidery and squadron heritage.',
      execution: 'Directed creative project teams on squadron patches and emblems while executing strict VIP protocols.',
      artifact: 'Squadron emblem/patch art direction + VIP logistics & compliance briefs.',
    },
    commercial: {
      funnelStage: 'Cross-Team Project Delivery Under Zero-Error Standards',
      insight: 'Zero-defect military aviation logistics sharpens stakeholder calm, compliance rigor, and deadline ownership.',
      outcome: 'Delivered creative emblem suites alongside compliant VIP visit operations.',
    },
  },
];

export const TOOL_STACK = [
  {
    group: 'Growth / CRM',
    tools: ['Salesforce Pardot', 'Wix', 'Xenioo', 'R Studio', 'PyCharm'],
  },
  {
    group: 'Creative / Video',
    tools: ['Premiere Pro', 'CapCut', 'Illustrator', 'Photoshop', 'InDesign', 'Procreate', 'Fresco', 'Canva'],
  },
  {
    group: 'Commercial ERP',
    tools: ['Synergix', 'AutoCount', 'M365'],
  },
] as const;

export const PRESS_FEATURES: PressEntry[] = [
  {
    id: 'cna',
    outlet: 'Channel News Asia (CNA)',
    role: 'Media Contributor',
    date: 'Jan 2025',
    note: 'Shared lived perspective as a former foster child to build public understanding and reduce stigma.',
  },
  {
    id: 'msf',
    outlet: 'MSF Fostering Open House',
    role: 'Panellist',
    date: 'Jul 2024',
    note: 'Spoke on panel alongside prospective foster parents and community advocates.',
  },
  {
    id: 'print',
    outlet: 'The Straits Times & 联合早报 (Lianhe Zaobao)',
    role: 'Featured Coverage',
    date: '2024 – 2025',
    note: 'National English and Chinese press features amplifying Singapore fostering awareness.',
  },
];

export const CRAFT_RAIL_ITEMS: CraftPlate[] = [
  {
    id: 'craft-1',
    plateCode: 'FRAME 01 // EMBLEM',
    title: 'RSAF Flight Suit Patch Direction',
    discipline: 'Emblem & Merch Design',
    mediaFile: 'craft-rsaf-500hrs.webp',
    spec: 'Illustrator · Embroidery Tolerance',
    note: 'Bold stroke hierarchy engineered so typography and crests read cleanly on stitched Nomex patches.',
  },
  {
    id: 'craft-2',
    plateCode: 'FRAME 02 // INSIGNIA',
    title: 'Squadron Exercise Patch Suite',
    discipline: 'Brand Identity',
    mediaFile: 'craft-rsaf-sarex.webp',
    spec: 'Illustrator · Spot Thread Palette',
    note: 'Distilled mission themes into simplified color blocks respecting vendor stitch density limits.',
  },
  {
    id: 'craft-3',
    plateCode: 'FRAME 03 // COINAGE',
    title: 'Squadron Commemorative Coin Spec',
    discipline: '3D Relief Vector',
    mediaFile: 'craft-rsaf-coin.webp',
    spec: 'Vector Die-Line · Enamel Dams',
    note: 'Balanced recessed enamel walls and raised metallic borders for crisp die-struck fabrication.',
  },
  {
    id: 'craft-4',
    plateCode: 'FRAME 04 // OPTICS',
    title: 'Aviation & Field Contact Frames',
    discipline: 'Photography',
    mediaFile: 'craft-photo-aviation.webp',
    spec: '35mm / 50mm Prime · Natural Light',
    note: 'High-contrast monochrome framing from flightline dawn exercises and field assignments.',
  },
  {
    id: 'craft-5',
    plateCode: 'FRAME 05 // MOTION',
    title: 'Short-Form Video & Reel Cuts',
    discipline: 'Videography & Edit',
    mediaFile: 'craft-photo-street.webp',
    spec: 'Premiere Pro · CapCut · 9:16',
    note: 'Beat-matched visual hooks and pacing cuts honed across 40K-view retail launch edits.',
  },
  {
    id: 'craft-6',
    plateCode: 'FRAME 06 // INK',
    title: 'Procreate & Fresco Ink Studies',
    discipline: 'Illustration',
    mediaFile: 'craft-ink-study.webp',
    spec: 'Procreate · Adobe Fresco',
    note: 'Fine-line botanical, topography, and mascot studies exploring monochrome silhouette weight.',
  },
];

export const STANDALONE_APPS: StandaloneBuild[] = [
  {
    id: 'app-cac-sim',
    code: 'BUILD 01 // LIVE ABOVE',
    title: 'B2C vs B2B Funnel & CAC Payback Simulator',
    purpose: 'Interactive marketing-to-finance diagnostic built with zero runtime libraries.',
    stack: 'TypeScript · Native Range Inputs · Instant Unit Economics',
  },
  {
    id: 'app-dossier',
    code: 'BUILD 02 // ARCHITECTURE',
    title: 'Animatic Storyboard & Campaign Walkway',
    purpose: 'Foldable-first static Astro site engineered for <2% GPU usage and 0ms idle load.',
    stack: 'Astro 5 · CSS 3D Perspective · Sleeping rAF Scroll',
  },
  {
    id: 'app-workflow',
    code: 'BUILD 03 // COMMERCIAL',
    title: 'Salesforce Pardot & Chatbot Audit Utilities',
    purpose: 'Rapid funnel diagnostic workflows combining Xenioo bot logic and CRM lead scoring.',
    stack: 'R Studio · PyCharm · Pardot · Xenioo',
  },
];

export const AFTER_HOURS: AfterHoursPolaroid[] = [
  {
    id: 'ah-apps',
    frameCode: 'POLAROID A',
    title: 'Functional App Tinkering',
    mediaFile: 'afterhours-apps.webp',
    caption: 'Weekend TypeScript utilities turning spreadsheets into crisp, tactile web calculators.',
  },
  {
    id: 'ah-camera',
    frameCode: 'POLAROID B',
    title: 'Street & Field Camera Roll',
    mediaFile: 'afterhours-camera.webp',
    caption: 'Chasing wet Singapore evening reflections and quiet architectural lines off the clock.',
  },
  {
    id: 'ah-aqua',
    frameCode: 'POLAROID C',
    title: 'Planted Aquascape Tank',
    mediaFile: 'afterhours-aquascape.webp',
    caption: 'Trimming a low-key rimless planted aquarium — patience, water balance, and stillness.',
  },
];
