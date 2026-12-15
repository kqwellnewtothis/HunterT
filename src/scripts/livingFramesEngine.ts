import * as THREE from 'three';
import {
  ACTS,
  CHAPTERS,
  STUDIO_META,
  hasUploadedMedia,
  mediaUrl,
  type DisciplineId,
  type StudioChapter,
} from '../data/studioArchive';

const THEME_KEY = 'lf-studio-theme';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cubicBezier(
  p0: [number, number, number],
  p1: [number, number, number],
  p2: [number, number, number],
  p3: [number, number, number],
  t: number
): [number, number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
    uuu * p0[2] + 3 * uu * t * p1[2] + 3 * u * tt * p2[2] + ttt * p3[2],
  ];
}

function buildParticleAttributes(count: number): {
  aperture: Float32Array;
  bonsai: Float32Array;
  scape: Float32Array;
  meta: Float32Array;
} {
  const aperture = new Float32Array(count * 3);
  const bonsai = new Float32Array(count * 3);
  const scape = new Float32Array(count * 3);
  const meta = new Float32Array(count * 4);
  const rand = mulberry32(20261215);

  const bladeCount = 9;
  const padCenters: Array<{ c: [number, number, number]; rx: number; ry: number; rz: number }> = [
    { c: [-1.18, 0.84, 0.14], rx: 0.56, ry: 0.16, rz: 0.42 },
    { c: [-0.48, 1.12, -0.08], rx: 0.68, ry: 0.18, rz: 0.46 },
    { c: [0.38, 0.96, 0.2], rx: 0.54, ry: 0.15, rz: 0.38 },
    { c: [1.04, 0.48, -0.14], rx: 0.52, ry: 0.14, rz: 0.36 },
    { c: [-0.94, 0.24, -0.22], rx: 0.46, ry: 0.13, rz: 0.34 },
    { c: [0.06, 0.54, -0.26], rx: 0.48, ry: 0.14, rz: 0.34 },
    { c: [1.42, 0.08, 0.12], rx: 0.38, ry: 0.12, rz: 0.28 },
  ];

  const iwagumiPeaks: Array<{ x: number; z: number; h: number; rx: number; rz: number }> = [
    { x: -0.62, z: -0.12, h: 1.48, rx: 0.58, rz: 0.46 },
    { x: -1.32, z: 0.24, h: 0.86, rx: 0.42, rz: 0.36 },
    { x: 0.78, z: -0.22, h: 0.72, rx: 0.44, rz: 0.34 },
    { x: 1.38, z: 0.18, h: 0.52, rx: 0.36, rz: 0.28 },
  ];

  for (let i = 0; i < count; i += 1) {
    const idx3 = i * 3;
    const idx4 = i * 4;
    const seed = rand();

    /* --- FORM A: 35mm Optical Aperture --- */
    const roleA = rand();
    if (roleA < 0.48) {
      // 9 curved angled iris blades
      const blade = Math.floor(rand() * bladeCount);
      const baseTheta = (blade / bladeCount) * Math.PI * 2;
      const t = rand();
      const radius = 0.52 + t * 1.15;
      const sweep = baseTheta + t * 0.62;
      const bladeThickness = (rand() - 0.5) * 0.09;
      aperture[idx3] = Math.cos(sweep) * radius + bladeThickness * Math.sin(sweep);
      aperture[idx3 + 1] = Math.sin(sweep) * radius - bladeThickness * Math.cos(sweep);
      aperture[idx3 + 2] = (blade % 2 === 0 ? 0.05 : -0.05) + (t - 0.5) * 0.18;
    } else if (roleA < 0.84) {
      // Cylindrical lens barrel depth rings & front element flange
      const ringSelect = Math.floor(rand() * 5);
      const ringZ = -0.85 + ringSelect * 0.38;
      const ringRadius = 1.62 + (ringSelect === 4 ? 0.16 : 0) + (rand() - 0.5) * 0.04;
      const theta = rand() * Math.PI * 2;
      aperture[idx3] = Math.cos(theta) * ringRadius;
      aperture[idx3 + 1] = Math.sin(theta) * ringRadius;
      aperture[idx3 + 2] = ringZ + (rand() - 0.5) * 0.06;
    } else {
      // Optical axis floating bokeh discs
      const r = Math.sqrt(rand()) * 0.45;
      const theta = rand() * Math.PI * 2;
      aperture[idx3] = Math.cos(theta) * r;
      aperture[idx3 + 1] = Math.sin(theta) * r;
      aperture[idx3 + 2] = -0.95 + rand() * 1.9;
    }

    /* --- FORM B: Windswept 3D Bonsai --- */
    const roleB = rand();
    let bColor = 0; // 0: silver/ink, 1: botanical, 2: amber
    if (roleB < 0.14) {
      // Shallow rectangular bonsai pot rim & corners
      const side = Math.floor(rand() * 4);
      const u = rand() * 2 - 1;
      const potY = -1.24 + (rand() - 0.5) * 0.18;
      if (side < 2) {
        bonsai[idx3] = u * 1.15;
        bonsai[idx3 + 2] = side === 0 ? 0.58 : -0.58;
      } else {
        bonsai[idx3] = side === 2 ? 1.15 : -1.15;
        bonsai[idx3 + 2] = u * 0.58;
      }
      bonsai[idx3 + 1] = potY;
      bColor = 2;
    } else if (roleB < 0.4) {
      // Tapered S-curve trunk + nebari root flare + 4 primary asymmetric limbs
      const branch = rand();
      if (branch < 0.46) {
        const t = rand();
        const pt = cubicBezier(
          [-0.28, -1.16, 0.04],
          [-0.64, -0.45, 0.22],
          [0.52, 0.22, -0.18],
          [-0.36, 1.08, -0.05],
          t
        );
        const taper = (1 - t * 0.72) * (t < 0.14 ? 0.22 : 0.11);
        const a = rand() * Math.PI * 2;
        bonsai[idx3] = pt[0] + Math.cos(a) * taper;
        bonsai[idx3 + 1] = pt[1] + (rand() - 0.5) * 0.04;
        bonsai[idx3 + 2] = pt[2] + Math.sin(a) * taper;
      } else {
        const limbIdx = Math.floor(rand() * 4);
        const t = rand();
        const limbCurves: Array<
          [[number, number, number], [number, number, number], [number, number, number], [number, number, number]]
        > = [
          [
            [-0.34, -0.2, 0.12],
            [-0.78, -0.05, 0.18],
            [-1.02, 0.55, 0.16],
            [-1.18, 0.82, 0.14],
          ],
          [
            [0.08, 0.18, -0.04],
            [0.32, 0.34, 0.12],
            [0.36, 0.72, 0.18],
            [0.38, 0.94, 0.2],
          ],
          [
            [0.16, -0.06, -0.06],
            [0.56, 0.06, -0.12],
            [0.88, 0.32, -0.14],
            [1.04, 0.46, -0.14],
          ],
          [
            [-0.44, -0.34, -0.02],
            [-0.72, -0.1, -0.14],
            [-0.86, 0.12, -0.2],
            [-0.94, 0.22, -0.22],
          ],
        ];
        const c = limbCurves[limbIdx];
        const pt = cubicBezier(c[0], c[1], c[2], c[3], t);
        const r = (1 - t * 0.65) * 0.055;
        const a = rand() * Math.PI * 2;
        bonsai[idx3] = pt[0] + Math.cos(a) * r;
        bonsai[idx3 + 1] = pt[1] + (rand() - 0.5) * 0.03;
        bonsai[idx3 + 2] = pt[2] + Math.sin(a) * r;
      }
      bColor = 2;
    } else {
      // 7 flattened oblate cloud foliage pads with negative space (Ma)
      const pad = padCenters[Math.floor(rand() * padCenters.length)];
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rad = Math.cbrt(rand());
      bonsai[idx3] = pad.c[0] + Math.sin(phi) * Math.cos(theta) * pad.rx * rad;
      bonsai[idx3 + 1] = pad.c[1] + Math.cos(phi) * pad.ry * rad;
      bonsai[idx3 + 2] = pad.c[2] + Math.sin(phi) * Math.sin(theta) * pad.rz * rad;
      bColor = 1;
    }

    /* --- FORM C: Submerged Rimless Aquascape --- */
    const roleC = rand();
    let motionRole = 0; // 0: static/gentle sway, 1: laminar current, 2: upward pearling
    if (roleC < 0.36) {
      // Asymmetric Iwagumi triangular stone peaks
      const peak = iwagumiPeaks[Math.floor(rand() * iwagumiPeaks.length)];
      const u = rand(); // height along cone (0 base -> 1 tip)
      const angle = rand() * Math.PI * 2;
      const ridgeNoise = 0.8 + 0.35 * Math.sin(angle * 3 + peak.x * 2);
      const radiusScale = (1 - u * 0.88) * ridgeNoise;
      scape[idx3] = peak.x + Math.cos(angle) * peak.rx * radiusScale;
      scape[idx3 + 1] = -0.92 + u * peak.h;
      scape[idx3 + 2] = peak.z + Math.sin(angle) * peak.rz * radiusScale;
    } else if (roleC < 0.52) {
      // Sweeping driftwood curve
      const t = rand();
      const pt = cubicBezier(
        [-1.35, -0.82, 0.25],
        [-0.35, -0.08, -0.15],
        [0.58, 0.42, 0.14],
        [1.56, 0.16, -0.18],
        t
      );
      const r = (1 - t * 0.65) * 0.08;
      const a = rand() * Math.PI * 2;
      scape[idx3] = pt[0] + Math.cos(a) * r;
      scape[idx3 + 1] = pt[1] + Math.sin(a) * r;
      scape[idx3 + 2] = pt[2] + (rand() - 0.5) * 0.05;
    } else if (roleC < 0.74) {
      // Sloped undulating foreground carpet & background stem terrace
      const x = (rand() * 2 - 1) * 2.04;
      const z = (rand() * 2 - 1) * 0.92;
      const slope = -0.96 + (0.5 - z * 0.45) * 0.24 + Math.sin(x * 1.9) * 0.08;
      scape[idx3] = x;
      scape[idx3 + 1] = slope + (rand() - 0.5) * 0.07;
      scape[idx3 + 2] = z;
    } else if (roleC < 0.9) {
      // Horizontal laminar water-current streams
      scape[idx3] = (rand() * 2 - 1) * 2.1;
      scape[idx3 + 1] = -0.35 + rand() * 1.25;
      scape[idx3 + 2] = (rand() * 2 - 1) * 0.85;
      motionRole = 1;
    } else {
      // Upward micro-pearling oxygen bubbles
      scape[idx3] = -1.6 + rand() * 3.2;
      scape[idx3 + 1] = -0.85 + rand() * 1.85;
      scape[idx3 + 2] = (rand() * 2 - 1) * 0.72;
      motionRole = 2;
    }

    meta[idx4] = seed;
    meta[idx4 + 1] = 0.75 + rand() * 1.35;
    meta[idx4 + 2] = bColor;
    meta[idx4 + 3] = motionRole;
  }

  return { aperture, bonsai, scape, meta };
}

const VERTEX_SHADER = `
  attribute vec3 aBonsai;
  attribute vec3 aScape;
  attribute vec4 aMeta;

  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uPointerStrength;

  varying float vColorRole;
  varying float vAlpha;

  void main() {
    float seed = aMeta.x;
    float sizeFactor = aMeta.y;
    float bonsaiRole = aMeta.z;
    float motionRole = aMeta.w;

    float stagger = (seed - 0.5) * 0.12;
    float p = clamp(uProgress + stagger, 0.0, 1.0);

    float t1 = smoothstep(0.0, 0.5, p);
    float t2 = smoothstep(0.5, 1.0, p);

    vec3 basePos = mix(position, aBonsai, t1);
    basePos = mix(basePos, aScape, t2);

    // Curl-like dispersion during transitions
    float disp1 = sin(t1 * 3.14159265);
    float disp2 = sin(t2 * 3.14159265);
    float disp = max(disp1, disp2);

    vec3 swirl = vec3(
      sin(basePos.y * 2.4 + seed * 6.2831 + uTime * 0.6),
      cos(basePos.z * 2.4 + seed * 12.566 + uTime * 0.5),
      sin(basePos.x * 2.4 + seed * 9.424 + uTime * 0.55)
    );
    basePos += swirl * disp * 0.36;

    // Continuous living breathing / laminar flow / micro-pearling
    if (motionRole > 1.5 && t2 > 0.35) {
      float rise = mod(basePos.y + 0.9 + uTime * (0.28 + seed * 0.25), 1.95) - 0.9;
      basePos.y = mix(basePos.y, rise, t2);
      basePos.x += sin(uTime * 1.4 + seed * 10.0) * 0.03 * t2;
    } else if (motionRole > 0.5 && t2 > 0.35) {
      float flowX = mod(basePos.x + 2.1 + uTime * (0.42 + seed * 0.22), 4.2) - 2.1;
      basePos.x = mix(basePos.x, flowX, t2);
      basePos.y += sin(flowX * 2.2 + uTime * 0.8) * 0.03 * t2;
    } else {
      basePos.y += sin(uTime * 0.85 + seed * 6.2831) * 0.024;
      basePos.x += cos(uTime * 0.65 + seed * 6.2831) * 0.015;
    }

    vec4 mvPos = modelViewMatrix * vec4(basePos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;
    vec2 ndc = clipPos.xy / max(abs(clipPos.w), 0.001);

    float distToPointer = length(ndc - uPointer);
    float repel = smoothstep(0.45, 0.0, distToPointer) * uPointerStrength;
    vec2 pushDir = normalize(ndc - uPointer + vec2(0.0001));
    mvPos.xy += pushDir * repel * 0.28;

    gl_Position = projectionMatrix * mvPos;

    float depthScale = clamp(18.0 / max(-mvPos.z, 1.5), 1.0, 5.5);
    gl_PointSize = clamp(sizeFactor * depthScale * uPixelRatio, 1.4, 8.5);

    // Encode color role smoothly across forms
    float roleOut = mix(0.0, bonsaiRole, t1);
    float scapeColor = motionRole > 1.5 ? 2.0 : (motionRole > 0.5 ? 1.0 : (basePos.y < -0.5 ? 1.0 : 0.0));
    vColorRole = mix(roleOut, scapeColor, t2);
    vAlpha = mix(0.72, 0.92, sizeFactor * 0.45);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uThemeMix;
  varying float vColorRole;
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float glow = smoothstep(0.5, 0.1, dist);

    // Ink palette (#EDEAE2 silver, #7FA68E botanical, #D48C46 amber)
    vec3 inkSilver = vec3(0.929, 0.918, 0.886);
    vec3 inkBotanical = vec3(0.498, 0.651, 0.557);
    vec3 inkAmber = vec3(0.831, 0.549, 0.275);

    // Washi palette (#141514 sumi, #2E5A44 pine, #9E5918 ochre)
    vec3 washiSumi = vec3(0.078, 0.082, 0.078);
    vec3 washiPine = vec3(0.180, 0.353, 0.267);
    vec3 washiOchre = vec3(0.620, 0.349, 0.094);

    vec3 c0 = mix(inkSilver, washiSumi, uThemeMix);
    vec3 c1 = mix(inkBotanical, washiPine, uThemeMix);
    vec3 c2 = mix(inkAmber, washiOchre, uThemeMix);

    float w1 = clamp(vColorRole, 0.0, 1.0);
    float w2 = clamp(vColorRole - 1.0, 0.0, 1.0);
    vec3 finalColor = mix(mix(c0, c1, w1), c2, w2);

    gl_FragColor = vec4(finalColor, glow * vAlpha);
  }
`;

function createRimlessGlassBox(): THREE.LineSegments {
  const w = 2.22;
  const h = 1.15;
  const d = 1.06;
  const verts = new Float32Array([
    -w, -h, -d, w, -h, -d, w, -h, -d, w, -h, d, w, -h, d, -w, -h, d, -w, -h, d, -w, -h, -d,
    -w, h, -d, w, h, -d, w, h, -d, w, h, d, w, h, d, -w, h, d, -w, h, d, -w, h, -d,
    -w, -h, -d, -w, h, -d, w, -h, -d, w, h, -d, w, -h, d, w, h, d, -w, -h, d, -w, h, d,
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0x7fa68e,
    transparent: true,
    opacity: 0,
  });
  return new THREE.LineSegments(geo, mat);
}

export function initLivingFramesStudio(): void {
  const canvas = document.getElementById('living-canvas') as HTMLCanvasElement | null;
  const stageViewport = document.querySelector<HTMLElement>('[data-stage-viewport]');
  const noWebglFallback = document.querySelector<HTMLElement>('[data-no-webgl]');
  const opticalReadout = document.querySelector<HTMLElement>('[data-optical-readout]');
  const thermalReadout = document.querySelector<HTMLElement>('[data-thermal-state]');
  const subtitleEl = document.querySelector<HTMLElement>('[data-cinema-subtitle]');
  const timecodeEl = document.querySelector<HTMLElement>('[data-timecode-readout]');
  const progressBarEl = document.querySelector<HTMLElement>('[data-scrubber-bar]');
  const titleLayer = document.querySelector<HTMLElement>('[data-stage-title]');

  const actJumpBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-act-jump]'));
  const reelToggleBtn = document.querySelector<HTMLButtonElement>('[data-reel-toggle]');
  const skipReelBtn = document.querySelector<HTMLButtonElement>('[data-reel-skip]');
  const disciplineBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-discipline-filter]')
  );
  const themeToggleBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const themeLabelEl = document.querySelector<HTMLElement>('[data-theme-label]');

  const afButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-af-id]'));

  /* Archive Index Drawer */
  const archiveShell = document.querySelector<HTMLElement>('[data-archive-shell]');
  const archiveOpenBtn = document.querySelector<HTMLButtonElement>('[data-archive-open]');
  const archiveCloseBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-archive-close]')
  );
  const archiveBackdrop = document.querySelector<HTMLElement>('[data-archive-backdrop]');
  const archiveItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-archive-chapter]')
  );

  /* Focus Chapter Drawer */
  const focusShell = document.querySelector<HTMLElement>('[data-focus-shell]');
  const focusCloseBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-focus-close]')
  );
  const focusBackdrop = document.querySelector<HTMLElement>('[data-focus-backdrop]');
  const focusAfEl = document.querySelector<HTMLElement>('[data-focus-af]');
  const focusTitleEl = document.querySelector<HTMLElement>('[data-focus-title]');
  const focusDisciplineEl = document.querySelector<HTMLElement>('[data-focus-discipline]');
  const focusSpecsEls = {
    format: document.querySelector<HTMLElement>('[data-focus-spec="format"]'),
    cadence: document.querySelector<HTMLElement>('[data-focus-spec="cadence"]'),
    actLabel: document.querySelector<HTMLElement>('[data-focus-spec="actLabel"]'),
    status: document.querySelector<HTMLElement>('[data-focus-spec="status"]'),
  };
  const focusVisualPanel = document.querySelector<HTMLElement>('[data-focus-panel="visual"]');
  const focusNotesPanel = document.querySelector<HTMLElement>('[data-focus-panel="notes"]');
  const focusModeBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-focus-mode-btn]')
  );
  const focusMediaSlot = document.querySelector<HTMLElement>('[data-focus-media-slot]');
  const focusVisualCaption = document.querySelector<HTMLElement>('[data-focus-caption]');
  const focusNotesEls = {
    intent: document.querySelector<HTMLElement>('[data-focus-note="intent"]'),
    constraints: document.querySelector<HTMLElement>('[data-focus-note="constraints"]'),
    method: document.querySelector<HTMLElement>('[data-focus-note="method"]'),
    deliverables: document.querySelector<HTMLElement>('[data-focus-note="deliverables"]'),
  };
  const focusPrevBtn = document.querySelector<HTMLButtonElement>('[data-focus-prev]');
  const focusNextBtn = document.querySelector<HTMLButtonElement>('[data-focus-next]');

  /* Studio Dispatch Sheet */
  const dispatchShell = document.querySelector<HTMLElement>('[data-dispatch-shell]');
  const dispatchOpenBtn = document.querySelector<HTMLButtonElement>('[data-dispatch-open]');
  const dispatchCloseBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-dispatch-close]')
  );
  const dispatchBackdrop = document.querySelector<HTMLElement>('[data-dispatch-backdrop]');
  const dispatchForm = document.querySelector<HTMLFormElement>('[data-dispatch-form]');
  const dispatchCopyBtn = document.querySelector<HTMLButtonElement>('[data-dispatch-copy]');
  const dispatchMailto = document.querySelector<HTMLAnchorElement>('[data-dispatch-mailto]');
  const dispatchStatus = document.querySelector<HTMLElement>('[data-dispatch-status]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentTheme: 'ink' | 'washi' =
    document.documentElement.dataset.theme === 'washi' ? 'washi' : 'ink';
  let currentDiscipline: DisciplineId = 'all';
  let activeChapterId: string | null = null;
  let focusMode: 'visual' | 'notes' = 'visual';
  let isArchiveOpen = false;
  let isDispatchOpen = false;
  let isReelPlaying = false;
  let hasWebGL = false;

  let targetProgress = 0;
  let smoothProgress = 0;
  let currentThemeMix = currentTheme === 'washi' ? 1 : 0;
  let targetThemeMix = currentThemeMix;
  let baseCamZ = 6.2;
  let baseCamX = 0;
  let targetCamX = 0;
  let targetCamY = 0;
  let pointerNDC = new THREE.Vector2(0, 0);
  let pointerStrength = 0;

  let rafId = 0;
  let lastFrameMs = 0;
  let lastActivityMs = performance.now();
  let lastTriggerEl: HTMLElement | null = null;

  /* --- WebGL Renderer & Scene Setup --- */
  let renderer: THREE.WebGLRenderer | null = null;
  let scene: THREE.Scene | null = null;
  let camera: THREE.PerspectiveCamera | null = null;
  let points: THREE.Points | null = null;
  let material: THREE.ShaderMaterial | null = null;
  let rimlessBox: THREE.LineSegments | null = null;
  let vpWidth = window.innerWidth;
  let vpHeight = window.innerHeight;

  const setThermal = (state: string): void => {
    if (thermalReadout) thermalReadout.textContent = state;
  };

  if (canvas) {
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: 'low-power',
        alpha: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 40);

      const particleCount = window.innerWidth < 640 ? 5000 : 8500;
      const attrs = buildParticleAttributes(particleCount);

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(attrs.aperture, 3));
      geometry.setAttribute('aBonsai', new THREE.BufferAttribute(attrs.bonsai, 3));
      geometry.setAttribute('aScape', new THREE.BufferAttribute(attrs.scape, 3));
      geometry.setAttribute('aMeta', new THREE.BufferAttribute(attrs.meta, 4));

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
          uPointer: { value: pointerNDC },
          uPointerStrength: { value: 0 },
          uThemeMix: { value: currentThemeMix },
        },
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      rimlessBox = createRimlessGlassBox();
      scene.add(rimlessBox);

      hasWebGL = true;
    } catch {
      hasWebGL = false;
      renderer = null;
    }
  }

  if (!hasWebGL) {
    if (noWebglFallback) noWebglFallback.hidden = false;
    setThermal('NO-WEBGL');
  }

  /* --- Camera & Hinge-Safe Split Calibration --- */
  const calibrateCamera = (): void => {
    vpWidth = window.innerWidth;
    vpHeight = Math.max(window.innerHeight, 1);
    const aspect = vpWidth / vpHeight;

    let fov = 44;
    let zDist = 6.2;
    if (vpWidth <= 340) {
      fov = 54;
      zDist = 9.4;
    } else if (aspect < 0.72) {
      fov = 50;
      zDist = 8.4;
    } else if (aspect >= 0.72 && aspect <= 1.25) {
      fov = 46;
      zDist = 6.9;
    } else {
      fov = 42;
      zDist = 5.9;
    }
    baseCamZ = zDist;

    if (renderer && camera && material) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(vpWidth, vpHeight, false);
      material.uniforms.uPixelRatio.value = dpr;

      camera.fov = fov;
      camera.aspect = aspect;

      if (activeChapterId && vpWidth >= 640) {
        // Shift frustum center onto left viewport pane so focus drawer stays clear on right pane
        camera.setViewOffset(vpWidth, vpHeight, Math.round(vpWidth * 0.24), 0, vpWidth, vpHeight);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
    }
  };

  /* --- Sync Scrubber, Subtitles, Optical Readout & Projected Reticles --- */
  const syncHUDAndTimeline = (p: number): void => {
    const act =
      p < 0.34 ? ACTS[0] : p < 0.74 ? ACTS[1] : ACTS[2];

    if (opticalReadout) opticalReadout.textContent = act.optics;
    if (subtitleEl) subtitleEl.textContent = act.subtitle;

    const secs = Math.round(p * STUDIO_META.reelDurationSeconds);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    if (timecodeEl) {
      timecodeEl.textContent = `${mm}:${ss} / 00:${STUDIO_META.reelDurationSeconds}`;
    }

    if (progressBarEl) {
      progressBarEl.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
    }

    for (const btn of actJumpBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.actJump === act.id));
    }

    if (titleLayer) {
      titleLayer.classList.toggle('is-dimmed', p > 0.16 || Boolean(activeChapterId));
      titleLayer.classList.toggle('is-split', Boolean(activeChapterId) && vpWidth >= 640);
    }
  };

  const hudEl = document.querySelector<HTMLElement>('.vf-hud');
  const scrubberEl = document.querySelector<HTMLElement>('.scrubber-dock');

  const projectReticles = (): void => {
    const filtered = new Set(
      CHAPTERS.filter(
        (c) => currentDiscipline === 'all' || c.discipline === currentDiscipline
      ).map((c) => c.id)
    );

    const maxX = activeChapterId && vpWidth >= 640 ? vpWidth * 0.48 : vpWidth;
    const hudBottom = hudEl?.getBoundingClientRect().bottom ?? (vpWidth <= 340 ? 185 : 112);
    const scrubberTop = scrubberEl?.getBoundingClientRect().top ?? vpHeight - 96;
    const minY = Math.round(hudBottom + 8);
    const maxY = Math.max(minY + 60, Math.round(scrubberTop - 8));

    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];

    CHAPTERS.forEach((chapter, idx) => {
      const btn = afButtons[idx];
      if (!btn) return;
      const visible = filtered.has(chapter.id);
      btn.hidden = !visible;
      if (!visible) return;

      btn.setAttribute('aria-pressed', String(chapter.id === activeChapterId));

      let sx = 0;
      let sy = 0;
      if (hasWebGL && camera) {
        const v = new THREE.Vector3(chapter.coords[0], chapter.coords[1], chapter.coords[2]);
        v.project(camera);
        sx = (v.x * 0.5 + 0.5) * vpWidth;
        sy = (-v.y * 0.5 + 0.5) * vpHeight;
      } else {
        const cols = vpWidth < 640 ? 2 : 3;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        sx = ((col + 0.5) / cols) * maxX;
        sy = minY + 40 + row * 72;
      }

      const btnW = btn.offsetWidth || 72;
      const btnH = btn.offsetHeight || 44;
      let x = Math.max(8, Math.min(maxX - btnW - 8, sx - btnW * 0.5));
      let y = Math.max(minY, Math.min(maxY - btnH, sy - btnH * 0.5));

      // Lightweight AABB separation so reticles never overlap or occlude each other
      for (let pass = 0; pass < 4; pass += 1) {
        for (const box of placed) {
          const overlapX = x < box.x + box.w + 6 && x + btnW + 6 > box.x;
          const overlapY = y < box.y + box.h + 6 && y + btnH + 6 > box.y;
          if (overlapX && overlapY) {
            if (x + btnW * 0.5 >= box.x + box.w * 0.5) {
              x = Math.min(maxX - btnW - 8, box.x + box.w + 8);
            } else {
              x = Math.max(8, box.x - btnW - 8);
            }
            if (x < box.x + box.w + 6 && x + btnW + 6 > box.x) {
              if (y + btnH + 6 <= maxY - btnH) {
                y = Math.min(maxY - btnH, box.y + box.h + 8);
              } else {
                y = Math.max(minY, box.y - btnH - 8);
              }
            }
          }
        }
      }

      placed.push({ x, y, w: btnW, h: btnH });
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  };

  const isCanvasOccluded = (): boolean => {
    if (document.hidden) return true;
    if (isArchiveOpen || isDispatchOpen) return true;
    if (activeChapterId && vpWidth < 640) return true;
    return false;
  };

  const renderFrame = (timeSec: number): void => {
    if (!renderer || !scene || !camera || !material) {
      projectReticles();
      return;
    }

    material.uniforms.uProgress.value = smoothProgress;
    material.uniforms.uTime.value = timeSec;
    material.uniforms.uThemeMix.value = currentThemeMix;
    material.uniforms.uPointerStrength.value = pointerStrength;

    if (rimlessBox) {
      const boxMat = rimlessBox.material as THREE.LineBasicMaterial;
      const fade = Math.max(0, Math.min(1, (smoothProgress - 0.62) / 0.25));
      boxMat.opacity = fade * (currentTheme === 'washi' ? 0.34 : 0.24);
      boxMat.color.setHex(currentTheme === 'washi' ? 0x2e5a44 : 0x7fa68e);
      rimlessBox.visible = fade > 0.01;
    }

    const orbitAngle = (smoothProgress - 0.5) * 0.42;
    const camX = baseCamX + Math.sin(orbitAngle) * 0.6;
    const camY = targetCamY + (smoothProgress > 0.7 ? 0.1 : 0.0);
    camera.position.set(camX, camY, baseCamZ);
    camera.lookAt(targetCamX, targetCamY, 0);

    renderer.render(scene, camera);
    projectReticles();
  };

  const stopLoop = (label: string): void => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (hasWebGL) setThermal(label);
  };

  const wakeEngine = (): void => {
    lastActivityMs = performance.now();
    if (!hasWebGL) {
      projectReticles();
      return;
    }
    if (isCanvasOccluded()) {
      stopLoop('0FPS OCCLUDED');
      return;
    }
    if (reducedMotion.matches) {
      smoothProgress = targetProgress;
      currentThemeMix = targetThemeMix;
      renderFrame(0);
      stopLoop('STATIC');
      return;
    }
    if (!rafId) {
      lastFrameMs = performance.now();
      setThermal('ACTIVE');
      rafId = requestAnimationFrame(loop);
    }
  };

  const loop = (now: number): void => {
    if (isCanvasOccluded() || reducedMotion.matches) {
      stopLoop(reducedMotion.matches ? 'STATIC' : '0FPS OCCLUDED');
      return;
    }

    const dt = Math.min((now - lastFrameMs) / 1000, 0.06);
    lastFrameMs = now;

    if (isReelPlaying) {
      targetProgress = Math.min(1, targetProgress + dt / STUDIO_META.reelDurationSeconds);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.scrollTo({ top: targetProgress * maxScroll, behavior: 'auto' });
      lastActivityMs = now;
      if (targetProgress >= 1) {
        isReelPlaying = false;
        syncReelButton();
      }
    }

    const progDiff = targetProgress - smoothProgress;
    const themeDiff = targetThemeMix - currentThemeMix;
    smoothProgress += progDiff * Math.min(1, dt * 8);
    currentThemeMix += themeDiff * Math.min(1, dt * 7);
    pointerStrength = Math.max(0, pointerStrength - dt * 1.6);

    if (Math.abs(progDiff) < 0.0008) smoothProgress = targetProgress;
    if (Math.abs(themeDiff) < 0.002) currentThemeMix = targetThemeMix;

    syncHUDAndTimeline(smoothProgress);
    renderFrame(now * 0.001);

    const idleElapsed = now - lastActivityMs;
    const isSettled =
      Math.abs(progDiff) < 0.001 && Math.abs(themeDiff) < 0.002 && pointerStrength < 0.01;

    if (!isReelPlaying && isSettled && idleElapsed > 4000) {
      stopLoop('0FPS IDLE');
      return;
    }

    rafId = requestAnimationFrame(loop);
  };

  /* --- Scroll & Pointer Synchronization --- */
  const syncScrollToProgress = (): void => {
    if (isReelPlaying) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    wakeEngine();
  };

  const stopReelOnUserScroll = (): void => {
    if (!isReelPlaying) return;
    isReelPlaying = false;
    syncReelButton();
  };

  window.addEventListener('scroll', syncScrollToProgress, { passive: true });
  window.addEventListener('wheel', stopReelOnUserScroll, { passive: true });
  window.addEventListener('touchstart', stopReelOnUserScroll, { passive: true });

  window.addEventListener(
    'pointermove',
    (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerNDC.set(
        (event.clientX / Math.max(vpWidth, 1)) * 2 - 1,
        -(event.clientY / Math.max(vpHeight, 1)) * 2 + 1
      );
      pointerStrength = 0.85;
      wakeEngine();
    },
    { passive: true }
  );

  canvas?.addEventListener(
    'pointerdown',
    (event: PointerEvent) => {
      pointerNDC.set(
        (event.clientX / Math.max(vpWidth, 1)) * 2 - 1,
        -(event.clientY / Math.max(vpHeight, 1)) * 2 + 1
      );
      pointerStrength = 1.0;
      wakeEngine();
    },
    { passive: true }
  );

  /* --- Guided Reel Controls --- */
  const syncReelButton = (): void => {
    if (!reelToggleBtn) return;
    reelToggleBtn.setAttribute('aria-pressed', String(isReelPlaying));
    reelToggleBtn.textContent = isReelPlaying ? '❚❚ PAUSE REEL' : '▶ PLAY REEL';
  };

  const jumpToProgress = (p: number): void => {
    isReelPlaying = false;
    syncReelButton();
    targetProgress = Math.max(0, Math.min(1, p));
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: targetProgress * maxScroll, behavior: 'auto' });
    syncHUDAndTimeline(targetProgress);
    wakeEngine();
  };

  for (const btn of actJumpBtns) {
    btn.addEventListener('click', () => {
      const act = ACTS.find((a) => a.id === btn.dataset.actJump);
      if (act) jumpToProgress(act.progress);
    });
  }

  reelToggleBtn?.addEventListener('click', () => {
    if (reducedMotion.matches) {
      jumpToProgress(targetProgress < 0.4 ? 0.5 : targetProgress < 0.9 ? 1.0 : 0.0);
      return;
    }
    if (targetProgress >= 0.98) {
      jumpToProgress(0);
    }
    isReelPlaying = !isReelPlaying;
    syncReelButton();
    wakeEngine();
  });

  skipReelBtn?.addEventListener('click', () => {
    jumpToProgress(1.0);
  });

  /* --- Ink / Washi Theme Toggle --- */
  const syncThemeUI = (theme: 'ink' | 'washi'): void => {
    currentTheme = theme;
    targetThemeMix = theme === 'washi' ? 1 : 0;
    document.documentElement.dataset.theme = theme;
    themeToggleBtn?.setAttribute('aria-pressed', String(theme === 'washi'));
    if (themeLabelEl) {
      themeLabelEl.textContent = theme === 'washi' ? 'WASHI' : 'INK';
    }
  };

  syncThemeUI(currentTheme);

  themeToggleBtn?.addEventListener('click', () => {
    const next = currentTheme === 'ink' ? 'washi' : 'ink';
    syncThemeUI(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage failures
    }
    wakeEngine();
  });

  /* --- Discipline Filters --- */
  const applyDiscipline = (discipline: DisciplineId): void => {
    currentDiscipline = discipline;
    for (const btn of disciplineBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.disciplineFilter === discipline));
    }
    for (const row of archiveItems) {
      const rowDisc = row.dataset.discipline;
      row.hidden = discipline !== 'all' && rowDisc !== discipline;
    }
    projectReticles();
  };

  for (const btn of disciplineBtns) {
    btn.addEventListener('click', () => {
      const d = (btn.dataset.disciplineFilter as DisciplineId | undefined) ?? 'all';
      applyDiscipline(d);
    });
  }

  /* --- Focus Drawer (Chapter Reader + Visual/Notes Toggle) --- */
  let focusModeToggleState: 'visual' | 'notes' = 'visual';

  const setFocusMode = (mode: 'visual' | 'notes'): void => {
    focusMode = mode;
    focusModeToggleState = mode;
    for (const btn of focusModeBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.focusModeBtn === focusModeToggleState));
    }
    if (focusVisualPanel) focusVisualPanel.hidden = mode !== 'visual';
    if (focusNotesPanel) focusNotesPanel.hidden = mode !== 'notes';
  };

  for (const btn of focusModeBtns) {
    btn.addEventListener('click', () => {
      setFocusMode(btn.dataset.focusModeBtn === 'notes' ? 'notes' : 'visual');
    });
  }

  const renderChapterMedia = (chapter: StudioChapter): void => {
    if (!focusMediaSlot) return;
    focusMediaSlot.dataset.aspect = chapter.visualFrame.aspect;
    focusMediaSlot.replaceChildren();

    if (hasUploadedMedia(chapter.mediaFile)) {
      const img = document.createElement('img');
      img.src = mediaUrl(chapter.mediaFile);
      img.alt = chapter.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = () => {
        focusMediaSlot.replaceChildren(buildContactSlate(chapter));
      };
      focusMediaSlot.appendChild(img);
    } else {
      focusMediaSlot.appendChild(buildContactSlate(chapter));
    }
  };

  const buildContactSlate = (chapter: StudioChapter): HTMLElement => {
    const box = document.createElement('div');
    box.className = 'contact-slate';

    const top = document.createElement('div');
    top.className = 'contact-slate__bar';
    const tl = document.createElement('span');
    tl.textContent = chapter.afCode;
    const tr = document.createElement('span');
    tr.textContent = chapter.visualFrame.aspect;
    top.append(tl, tr);

    const core = document.createElement('div');
    core.className = 'contact-slate__core';
    const code = document.createElement('p');
    code.className = 'contact-slate__code';
    code.textContent = chapter.visualFrame.slateCode;
    const cap = document.createElement('p');
    cap.className = 'contact-slate__caption';
    cap.textContent = chapter.visualFrame.caption;
    core.append(code, cap);

    const bot = document.createElement('div');
    bot.className = 'contact-slate__bar';
    const bl = document.createElement('span');
    bl.textContent = `DROP public/media/${chapter.mediaFile}`;
    const br = document.createElement('span');
    br.textContent = 'MODULAR SLOT';
    bot.append(bl, br);

    box.append(top, core, bot);
    return box;
  };

  const openChapter = (chapterId: string, trigger: HTMLElement | null = null): void => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (!chapter || !focusShell) return;

    lastTriggerEl = trigger ?? lastTriggerEl;
    activeChapterId = chapter.id;
    targetCamX = chapter.coords[0] * 0.14;
    targetCamY = chapter.coords[1] * 0.12;

    if (focusAfEl) focusAfEl.textContent = chapter.afCode;
    if (focusTitleEl) focusTitleEl.textContent = chapter.title;
    if (focusDisciplineEl) focusDisciplineEl.textContent = chapter.disciplineLabel;
    if (focusSpecsEls.format) focusSpecsEls.format.textContent = chapter.specs.format;
    if (focusSpecsEls.cadence) focusSpecsEls.cadence.textContent = chapter.specs.cadence;
    if (focusSpecsEls.actLabel) focusSpecsEls.actLabel.textContent = chapter.specs.actLabel;
    if (focusSpecsEls.status) focusSpecsEls.status.textContent = chapter.specs.status;
    if (focusVisualCaption) focusVisualCaption.textContent = chapter.visualFrame.caption;
    if (focusNotesEls.intent) focusNotesEls.intent.textContent = chapter.processNotes.intent;
    if (focusNotesEls.constraints) {
      focusNotesEls.constraints.textContent = chapter.processNotes.constraints;
    }
    if (focusNotesEls.method) focusNotesEls.method.textContent = chapter.processNotes.method;
    if (focusNotesEls.deliverables) {
      focusNotesEls.deliverables.textContent = chapter.processNotes.deliverables;
    }

    renderChapterMedia(chapter);
    setFocusMode(focusMode);

    focusShell.hidden = false;
    requestAnimationFrame(() => focusShell.classList.add('is-open'));

    jumpToProgress(chapter.actProgress);
    calibrateCamera();
    wakeEngine();

    focusShell.querySelector<HTMLButtonElement>('[data-focus-close]')?.focus();
  };

  const closeFocus = (): void => {
    if (!activeChapterId || !focusShell) return;
    activeChapterId = null;
    targetCamX = 0;
    targetCamY = 0;
    focusShell.classList.remove('is-open');
    focusShell.hidden = true;
    calibrateCamera();
    syncHUDAndTimeline(smoothProgress);
    wakeEngine();
    lastTriggerEl?.focus();
    lastTriggerEl = null;
  };

  const stepChapter = (delta: number): void => {
    const visibleChapters = CHAPTERS.filter(
      (c) => currentDiscipline === 'all' || c.discipline === currentDiscipline
    );
    if (visibleChapters.length === 0) return;
    const currIdx = visibleChapters.findIndex((c) => c.id === activeChapterId);
    const nextIdx = (currIdx + delta + visibleChapters.length) % visibleChapters.length;
    openChapter(visibleChapters[nextIdx].id);
  };

  afButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const ch = CHAPTERS[idx];
      if (ch) openChapter(ch.id, btn);
    });
  });

  for (const btn of focusCloseBtns) btn.addEventListener('click', closeFocus);
  focusBackdrop?.addEventListener('click', closeFocus);
  focusPrevBtn?.addEventListener('click', () => stepChapter(-1));
  focusNextBtn?.addEventListener('click', () => stepChapter(1));

  /* --- Archive Index Modal --- */
  const openArchive = (): void => {
    if (!archiveShell) return;
    isArchiveOpen = true;
    archiveShell.hidden = false;
    document.body.classList.add('has-modal-open');
    requestAnimationFrame(() => archiveShell.classList.add('is-open'));
    wakeEngine();
    archiveShell.querySelector<HTMLButtonElement>('[data-archive-close]')?.focus();
  };

  const closeArchive = (): void => {
    if (!archiveShell || !isArchiveOpen) return;
    isArchiveOpen = false;
    archiveShell.classList.remove('is-open');
    archiveShell.hidden = true;
    document.body.classList.remove('has-modal-open');
    wakeEngine();
  };

  archiveOpenBtn?.addEventListener('click', openArchive);
  for (const btn of archiveCloseBtns) btn.addEventListener('click', closeArchive);
  archiveBackdrop?.addEventListener('click', closeArchive);

  for (const row of archiveItems) {
    row.addEventListener('click', () => {
      const id = row.dataset.archiveChapter;
      closeArchive();
      if (id) openChapter(id, archiveOpenBtn ?? null);
    });
  }

  /* --- Studio Dispatch Commission Generator --- */
  const composeDispatch = (): string => {
    if (!dispatchForm) return '';
    const fd = new FormData(dispatchForm);
    const topics = fd.getAll('scope').map(String).filter(Boolean);
    const sender = String(fd.get('sender') ?? '').trim() || 'Studio Collaborator';
    const note =
      String(fd.get('note') ?? '').trim() ||
      'Inquiry regarding creative direction, motion/stills, or living form installation.';
    return [
      `TO: ${STUDIO_META.dispatchEmail}`,
      `FROM: ${sender}`,
      `CHAPTERS: ${topics.length ? topics.join(' + ') : 'General Commission'}`,
      'NOTE:',
      note,
    ].join('\n');
  };

  const syncDispatchMailto = (): void => {
    if (!dispatchMailto) return;
    const subj = encodeURIComponent('Studio Dispatch — LIVING FRAMES');
    dispatchMailto.href = `mailto:${STUDIO_META.dispatchEmail}?subject=${subj}&body=${encodeURIComponent(composeDispatch())}`;
  };

  const openDispatch = (): void => {
    if (!dispatchShell) return;
    isDispatchOpen = true;
    dispatchShell.hidden = false;
    document.body.classList.add('has-modal-open');
    syncDispatchMailto();
    requestAnimationFrame(() => dispatchShell.classList.add('is-open'));
    wakeEngine();
    dispatchShell.querySelector<HTMLButtonElement>('[data-dispatch-close]')?.focus();
  };

  const closeDispatch = (): void => {
    if (!dispatchShell || !isDispatchOpen) return;
    isDispatchOpen = false;
    dispatchShell.classList.remove('is-open');
    dispatchShell.hidden = true;
    document.body.classList.remove('has-modal-open');
    wakeEngine();
    dispatchOpenBtn?.focus();
  };

  dispatchOpenBtn?.addEventListener('click', openDispatch);
  for (const btn of dispatchCloseBtns) btn.addEventListener('click', closeDispatch);
  dispatchBackdrop?.addEventListener('click', closeDispatch);
  dispatchForm?.addEventListener('input', syncDispatchMailto);
  dispatchForm?.addEventListener('change', syncDispatchMailto);

  dispatchCopyBtn?.addEventListener('click', async () => {
    const text = composeDispatch();
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (dispatchStatus) {
      dispatchStatus.textContent = copied
        ? `Dispatch note copied (${STUDIO_META.dispatchEmail}).`
        : `Ready to email ${STUDIO_META.dispatchEmail}.`;
    }
  });

  /* --- Global Escape & ResizeObserver --- */
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (isDispatchOpen) closeDispatch();
    else if (isArchiveOpen) closeArchive();
    else if (activeChapterId) closeFocus();
  });

  if (stageViewport && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      calibrateCamera();
      wakeEngine();
    });
    ro.observe(stageViewport);
  } else {
    window.addEventListener('resize', () => {
      calibrateCamera();
      wakeEngine();
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop('0FPS HIDDEN');
    else wakeEngine();
  });

  calibrateCamera();
  syncHUDAndTimeline(0);
  applyDiscipline('all');
  syncReelButton();
  wakeEngine();
}
