export type DisciplineId = 'all' | 'campaigns' | 'motion' | 'living' | 'experiments';
export type ActId = 'lens' | 'bonsai' | 'scape';

const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE_URL = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

export const mediaUrl = (filename: string): string => `${BASE_URL}media/${filename}`;

/**
 * Add filenames placed inside `public/media/` here to replace typographic
 * contact-frame slates with live WebP media without triggering 404 requests.
 */
export const UPLOADED_MEDIA = new Set<string>([]);

export const hasUploadedMedia = (filename: string): boolean =>
  UPLOADED_MEDIA.has(filename);

export interface DisciplineMeta {
  id: DisciplineId;
  label: string;
}

export interface ActConfig {
  id: ActId;
  code: string;
  buttonLabel: string;
  progress: number;
  timecode: string;
  optics: string;
  subtitle: string;
}

export interface StudioChapter {
  id: string;
  afCode: string;
  title: string;
  discipline: Exclude<DisciplineId, 'all'>;
  disciplineLabel: string;
  act: ActId;
  actProgress: number;
  coords: [number, number, number];
  mediaFile: string;
  specs: {
    format: string;
    cadence: string;
    actLabel: string;
    status: string;
  };
  visualFrame: {
    slateCode: string;
    aspect: '16:10' | '4:5';
    caption: string;
  };
  processNotes: {
    intent: string;
    constraints: string;
    method: string;
    deliverables: string;
  };
}

export const STUDIO_META = {
  mark: 'HT // LIVING FRAMES',
  title: 'LIVING FRAMES — Sculpting Light, Motion & Living Form',
  subtitle: 'Sculpting Light, Motion & Living Form',
  tagline:
    'An editorial creative studio & personal craft archive rooted in Photography, Videography, Bonsai, Aquascaping, and Digital Direction.',
  dispatchEmail: 'studio@livingframes.local',
  location: 'Singapore · Studio & Field',
  reelDurationSeconds: 36,
} as const;

export const ACTS: ActConfig[] = [
  {
    id: 'lens',
    code: 'ACT I',
    buttonLabel: '01 LENS',
    progress: 0.0,
    timecode: '00:01',
    optics: '35MM · f/1.8 · [ACT I]',
    subtitle: '00:01 // Light through an open aperture...',
  },
  {
    id: 'bonsai',
    code: 'ACT II',
    buttonLabel: '02 BONSAI',
    progress: 0.5,
    timecode: '00:14',
    optics: '50MM · f/2.8 · [ACT II]',
    subtitle: "00:14 // Pruning away everything that isn't essential...",
  },
  {
    id: 'scape',
    code: 'ACT III',
    buttonLabel: '03 SCAPE',
    progress: 1.0,
    timecode: '00:28',
    optics: '28MM · f/4.0 · [ACT III]',
    subtitle: '00:28 // Living ecosystems built to hold attention.',
  },
];

export const DISCIPLINES: DisciplineMeta[] = [
  { id: 'all', label: 'ALL' },
  { id: 'campaigns', label: 'CAMPAIGNS & STRATEGY' },
  { id: 'motion', label: 'MOTION & STILLS' },
  { id: 'living', label: 'LIVING STUDIES' },
  { id: 'experiments', label: 'EXPERIMENTS' },
];

export const CHAPTERS: StudioChapter[] = [
  {
    id: 'creative-direction',
    afCode: 'AF·01',
    title: 'Creative Direction & Digital Campaigns',
    discipline: 'campaigns',
    disciplineLabel: 'CAMPAIGNS & STRATEGY',
    act: 'lens',
    actProgress: 0.08,
    coords: [-1.52, 0.78, 0.3],
    mediaFile: 'chapter-01-campaigns.webp',
    specs: {
      format: 'Omnichannel Storyboard & Funnel Architecture',
      cadence: 'Modular Launch Sprints',
      actLabel: 'ACT I // APERTURE',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 01 // CAMPAIGN DIRECTION SLATE',
      aspect: '16:10',
      caption:
        'Modular slot for hero campaign key frames, conversion hooks, and multi-channel rollout boards.',
    },
    processNotes: {
      intent:
        'Unify visual hook architecture with measurable audience pathways across paid, social, and owned touchpoints.',
      constraints:
        'Maintain sharp brand recognition within the opening two seconds while keeping copy minimal and scannable.',
      method:
        'Sequence teaser pacing, message hierarchy, and landing flow handoffs before scaling distribution.',
      deliverables:
        'Campaign treatment decks, conversion copy frames, and modular creative testing matrices.',
    },
  },
  {
    id: 'short-form-motion',
    afCode: 'AF·02',
    title: 'Short-Form Videography & Animatics',
    discipline: 'motion',
    disciplineLabel: 'MOTION & STILLS',
    act: 'lens',
    actProgress: 0.22,
    coords: [-0.46, 0.94, 0.24],
    mediaFile: 'chapter-02-motion.webp',
    specs: {
      format: '9:16 Vertical & 16:9 Cinema Cuts',
      cadence: '24fps / Storyboard Rhythms',
      actLabel: 'ACT I // APERTURE',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 02 // ANIMATIC REEL FRAME',
      aspect: '4:5',
      caption:
        'Dedicated frame for motion cuts, match-cut storyboards, sound-cue pacing sheets, and kinetic reels.',
    },
    processNotes: {
      intent:
        'Hold viewer attention through deliberate rhythm, tactile sound design, and crisp opening visual tension.',
      constraints:
        'Zero wasted runtime; every cut must either advance narrative clarity or sharpen product feel.',
      method:
        'Block tight animatic beats on paper first, shoot intentional focal lengths, and cut to rhythmic markers.',
      deliverables:
        'Vertical teaser sequences, storyboard animatics, and modular social cutdowns.',
    },
  },
  {
    id: 'monochrome-stills',
    afCode: 'AF·03',
    title: '35mm Monochrome & Field Photography',
    discipline: 'motion',
    disciplineLabel: 'MOTION & STILLS',
    act: 'lens',
    actProgress: 0.34,
    coords: [0.92, 0.68, 0.3],
    mediaFile: 'chapter-03-stills.webp',
    specs: {
      format: '35mm Prime / Silver-Gelatin & Raw Studies',
      cadence: 'Available Light & Contrast',
      actLabel: 'ACT I // APERTURE',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 03 // FIELD CONTACT SHEET',
      aspect: '4:5',
      caption:
        'Contact-sheet slot for documentary street frames, aviation light studies, and architectural tonal plates.',
    },
    processNotes: {
      intent:
        'Strip color distraction away until geometry, gesture, and natural directional light carry the frame alone.',
      constraints:
        'Work exclusively with single-prime focal discipline and zero artificial studio strobes on location.',
      method:
        'Scout morning and dusk edge light, wait for clean negative space, and proof in high-contrast monochrome.',
      deliverables:
        'Curated contact sheets, print-ready tonal series, and editorial visual essays.',
    },
  },
  {
    id: 'bonsai-studies',
    afCode: 'AF·04',
    title: 'Windswept Bonsai Studies',
    discipline: 'living',
    disciplineLabel: 'LIVING STUDIES',
    act: 'bonsai',
    actProgress: 0.52,
    coords: [-1.18, -0.34, 0.42],
    mediaFile: 'chapter-04-bonsai.webp',
    specs: {
      format: 'Multi-Year Structural Pruning & Wiring',
      cadence: 'Seasonal Growth Cycles',
      actLabel: 'ACT II // BONSAI',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 04 // NEBARI & CANOPY STUDY',
      aspect: '4:5',
      caption:
        'Archive frame for seasonal pruning progressions, trunk taper lines, and negative-space (Ma) silhouettes.',
    },
    processNotes: {
      intent:
        'Sculpt living branch flow and negative space (Ma) so every pad reads like wind-carved mountain architecture.',
      constraints:
        'Respect biological energy recovery windows—never rush wire bends or over-prune mature limbs.',
      method:
        'Anchor asymmetric primary limbs first, thin interior shoots for light penetration, and refine pad tiers.',
      deliverables:
        'Seasonal progression logs, structural wire schematics, and silhouette plates.',
    },
  },
  {
    id: 'rimless-aquascape',
    afCode: 'AF·05',
    title: 'Rimless Aquascape Compositions',
    discipline: 'living',
    disciplineLabel: 'LIVING STUDIES',
    act: 'scape',
    actProgress: 0.86,
    coords: [0.42, -0.42, 0.36],
    mediaFile: 'chapter-05-aquascape.webp',
    specs: {
      format: 'Rimless Glass · Iwagumi & Nature Style',
      cadence: 'CO2 & Laminar Flow Equilibrium',
      actLabel: 'ACT III // SCAPE',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 05 // SUBMERGED COMPOSITION',
      aspect: '16:10',
      caption:
        'Golden-ratio hardscape layouts, driftwood lines, and aquatic flora maturation photographs.',
    },
    processNotes: {
      intent:
        'Compose underwater scale using golden-ratio (1:1.618) focal rock peaks, open water valleys, and calm flow.',
      constraints:
        'Balance light intensity, dissolved CO2 stability, and nutrient uptake to sustain clean biological equilibrium.',
      method:
        'Dry-set hardscape triangulation before flooding, establish laminar circulation, and trim carpets to slope.',
      deliverables:
        'Hardscape elevation studies, water balance logs, and final photographic plates.',
    },
  },
  {
    id: 'web-experiments',
    afCode: 'AF·06',
    title: 'Functional Web Experiments',
    discipline: 'experiments',
    disciplineLabel: 'EXPERIMENTS',
    act: 'scape',
    actProgress: 0.96,
    coords: [1.58, -0.14, 0.22],
    mediaFile: 'chapter-06-experiments.webp',
    specs: {
      format: 'Procedural GLSL, TypeScript & Lightweight UI',
      cadence: 'Zero-Bloat Interactive Systems',
      actLabel: 'ACT III // SCAPE',
      status: 'TEMPLATE READY · EDIT IN studioArchive.ts',
    },
    visualFrame: {
      slateCode: 'PLATE 06 // INTERACTIVE SYSTEM STUDY',
      aspect: '16:10',
      caption:
        'Interactive web utilities, shader studies, and foldable-native micro-tools engineered for cold efficiency.',
    },
    processNotes: {
      intent:
        'Build expressive spatial interfaces and tactile tools that stay responsive across foldable phones and desktops.',
      constraints:
        'Strict single-draw-call rendering, zero heavy runtime frameworks, and automatic idle sleep at 0 FPS.',
      method:
        'Precompute GPU buffer attributes, drive DOM projections cleanly via transform, and isolate static content.',
      deliverables:
        'Procedural WebGL particle engines, interactive sandboxes, and modular UI components.',
    },
  },
];
