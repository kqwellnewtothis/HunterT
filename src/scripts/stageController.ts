import type { BuyerLens } from '../data/portfolio';

const STORAGE_THEME_KEY = 'ht-storyboard-theme';
const LENS_SHORTCUTS: Record<string, BuyerLens> = {
  '1': 'all',
  '2': 'b2c',
  '3': 'b2b',
  '4': 'craft',
};

const copyText = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
};

export function initStageController(): void {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let opsCount = 0;

  const opsEls = Array.from(document.querySelectorAll<HTMLElement>('[data-telemetry-count]'));
  const logOp = (): void => {
    opsCount += 1;
    const text = String(opsCount).padStart(2, '0');
    for (const el of opsEls) el.textContent = text;
  };

  /* 1. Darkroom Night / Newsprint Toggle */
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const themeLabel = document.querySelector<HTMLElement>('[data-theme-label]');

  const syncTheme = (theme: 'newsprint' | 'darkroom'): void => {
    document.documentElement.dataset.theme = theme;
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(theme === 'darkroom'));
    if (themeLabel) themeLabel.textContent = theme === 'darkroom' ? 'DARKROOM' : 'NEWSPRINT';
  };

  syncTheme(document.documentElement.dataset.theme === 'darkroom' ? 'darkroom' : 'newsprint');

  const toggleTheme = (): void => {
    const next =
      document.documentElement.dataset.theme === 'darkroom' ? 'newsprint' : 'darkroom';
    syncTheme(next);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {
      // Ignore restricted storage
    }
    logOp();
  };

  themeBtn?.addEventListener('click', toggleTheme);

  /* 2. Buyer-State Lens Switcher ([ALL] [B2C DEMAND] [B2B PIPELINE] [CRAFT & APPS]) */
  const lensBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-lens-filter]')
  );
  const activeLensEl = document.querySelector<HTMLElement>('[data-active-lens]');
  const campaignCards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-campaign-card]')
  );
  const lensScenes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-scene-lenses]')
  );

  let currentLens: BuyerLens = 'all';

  const applyLens = (lens: BuyerLens, record = true): void => {
    currentLens = lens;
    for (const btn of lensBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lensFilter === lens));
    }
    if (activeLensEl) {
      activeLensEl.textContent = lens.toUpperCase();
    }

    for (const card of campaignCards) {
      const tags = (card.dataset.lensTags ?? '').split(',');
      card.hidden = lens !== 'all' && !tags.includes(lens);
    }

    for (const scene of lensScenes) {
      const allowed = (scene.dataset.sceneLenses ?? 'all').split(',');
      scene.hidden = lens !== 'all' && !allowed.includes(lens);
    }

    if (record) logOp();
  };

  for (const btn of lensBtns) {
    btn.addEventListener('click', () => {
      const lens = (btn.dataset.lensFilter as BuyerLens | undefined) ?? 'all';
      applyLens(lens, true);
    });
  }

  const sceneJumps = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-scene-jump]')
  );
  for (const link of sceneJumps) {
    link.addEventListener('click', () => {
      if (currentLens !== 'all') {
        applyLens('all', true);
      } else {
        logOp();
      }
    });
  }

  /* 3. Hero 2.5D Animatic Line-Boil + Pointer Tilt (Off-Screen Paused) */
  const heroStage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const animaticViewport = document.querySelector<HTMLElement>('[data-animatic-viewport]');
  const frameToggleBtn = document.querySelector<HTMLButtonElement>(
    '[data-animatic-frame-toggle]'
  );
  const boilToggleBtn = document.querySelector<HTMLButtonElement>(
    '[data-animatic-boil-toggle]'
  );
  const animaticReadout = document.querySelector<HTMLElement>('[data-animatic-readout]');

  let isFrameB = false;
  let boilEnabled = !reducedMotionQuery.matches;
  let heroVisible = true;
  let boilTimer = 0;

  const syncFrameUI = (): void => {
    animaticViewport?.classList.toggle('is-frame-b', isFrameB);
    frameToggleBtn?.setAttribute('aria-pressed', String(isFrameB));
    if (animaticReadout) {
      animaticReadout.textContent = isFrameB ? 'FRAME 01B' : 'FRAME 01A';
    }
  };

  const syncBoilState = (): void => {
    window.clearInterval(boilTimer);
    boilTimer = 0;

    if (boilToggleBtn) {
      boilToggleBtn.setAttribute('aria-pressed', String(boilEnabled));
      boilToggleBtn.textContent = boilEnabled ? 'Boil: ON' : 'Boil: OFF';
    }

    if (!boilEnabled || !heroVisible || document.hidden || reducedMotionQuery.matches) {
      return;
    }

    boilTimer = window.setInterval(() => {
      isFrameB = !isFrameB;
      syncFrameUI();
    }, 950);
  };

  frameToggleBtn?.addEventListener('click', () => {
    boilEnabled = false;
    isFrameB = !isFrameB;
    syncFrameUI();
    syncBoilState();
    logOp();
  });

  boilToggleBtn?.addEventListener('click', () => {
    boilEnabled = !boilEnabled;
    syncBoilState();
    logOp();
  });

  if (heroStage && animaticViewport && !reducedMotionQuery.matches) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = Boolean(entries[0]?.isIntersecting);
        syncBoilState();
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(heroStage);

    let lastTiltTime = 0;
    heroStage.addEventListener(
      'pointermove',
      (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        const now = performance.now();
        if (now - lastTiltTime < 45) return;
        lastTiltTime = now;
        const rect = heroStage.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        animaticViewport.style.setProperty('--tilt-x', `${(nx * 8).toFixed(2)}px`);
        animaticViewport.style.setProperty('--tilt-y', `${(ny * 8).toFixed(2)}px`);
      },
      { passive: true }
    );

    heroStage.addEventListener('pointerleave', () => {
      animaticViewport.style.setProperty('--tilt-x', '0px');
      animaticViewport.style.setProperty('--tilt-y', '0px');
    });
  } else if (boilToggleBtn) {
    boilEnabled = false;
    syncBoilState();
  }

  document.addEventListener('visibilitychange', syncBoilState);
  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches) boilEnabled = false;
    syncBoilState();
  });
  syncBoilState();

  /* 4. Sleeping rAF Scroll-Depth Choreography (0% Idle CPU/GPU) */
  const depthCards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-depth-card]')
  );
  if (depthCards.length > 0 && !reducedMotionQuery.matches) {
    let scrollRaf = 0;

    const updateDepth = (): void => {
      scrollRaf = 0;
      const vh = window.innerHeight || 800;
      for (const card of depthCards) {
        if (card.hidden) continue;
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const rate = Number(card.dataset.depthRate ?? '0.35');
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const shiftY = (-clamped * 12 * rate).toFixed(2);
        const scale = (1 - Math.abs(clamped) * 0.015).toFixed(4);
        card.style.setProperty('--depth-y', `${shiftY}px`);
        card.style.setProperty('--depth-scale', scale);
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollRaf) {
          scrollRaf = requestAnimationFrame(updateDepth);
        }
      },
      { passive: true }
    );
    updateDepth();
  }

  /* 5. Campaign [CREATIVE EXECUTION] <-> [COMMERCIAL & FUNNEL LOGIC] */
  const walkwayGlobalBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-walkway-mode-btn]')
  );

  const setCardMode = (card: HTMLElement, mode: 'creative' | 'commercial'): void => {
    const isCommercial = mode === 'commercial';
    card.dataset.campaignMode = mode;
    const creativePanel = card.querySelector<HTMLElement>('[data-mode-panel="creative"]');
    const commercialPanel = card.querySelector<HTMLElement>('[data-mode-panel="commercial"]');
    if (creativePanel) creativePanel.hidden = isCommercial;
    if (commercialPanel) commercialPanel.hidden = !isCommercial;

    const btn = card.querySelector<HTMLButtonElement>('[data-card-mode-toggle]');
    if (btn) {
      btn.setAttribute('aria-pressed', String(isCommercial));
      btn.textContent = isCommercial
        ? 'Reveal: Creative Execution'
        : 'Reveal: Commercial & Funnel Logic';
    }
  };

  for (const btn of walkwayGlobalBtns) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.walkwayModeBtn === 'commercial' ? 'commercial' : 'creative';
      for (const peer of walkwayGlobalBtns) {
        peer.setAttribute('aria-pressed', String(peer === btn));
      }
      for (const card of campaignCards) {
        setCardMode(card, mode);
      }
      logOp();
    });
  }

  for (const card of campaignCards) {
    const toggle = card.querySelector<HTMLButtonElement>('[data-card-mode-toggle]');
    toggle?.addEventListener('click', () => {
      const next = card.dataset.campaignMode === 'commercial' ? 'creative' : 'commercial';
      setCardMode(card, next);
      logOp();
    });
  }

  /* 6. Growth Lab: B2C vs B2B Funnel & CAC Payback Simulator */
  const simInputs = {
    budget: document.querySelector<HTMLInputElement>('[data-sim-input="budget"]'),
    ctr: document.querySelector<HTMLInputElement>('[data-sim-input="ctr"]'),
    cvr: document.querySelector<HTMLInputElement>('[data-sim-input="cvr"]'),
    value: document.querySelector<HTMLInputElement>('[data-sim-input="value"]'),
  };
  const simReadouts = {
    budget: document.querySelector<HTMLElement>('[data-sim-readout="budget"]'),
    ctr: document.querySelector<HTMLElement>('[data-sim-readout="ctr"]'),
    cvr: document.querySelector<HTMLElement>('[data-sim-readout="cvr"]'),
    value: document.querySelector<HTMLElement>('[data-sim-readout="value"]'),
  };
  const simOutputs = {
    clicks: document.querySelector<HTMLElement>('[data-sim-out="clicks"]'),
    conversions: document.querySelector<HTMLElement>('[data-sim-out="conversions"]'),
    cac: document.querySelector<HTMLElement>('[data-sim-out="cac"]'),
    revenue: document.querySelector<HTMLElement>('[data-sim-out="revenue"]'),
    verdict: document.querySelector<HTMLElement>('[data-sim-verdict]'),
  };
  const presetBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-sim-preset]')
  );

  let activePreset: 'b2c' | 'b2b' = 'b2c';

  const recalcSimulator = (): void => {
    const budget = Number(simInputs.budget?.value ?? '2500');
    const ctr = Number(simInputs.ctr?.value ?? '2.4');
    const cvr = Number(simInputs.cvr?.value ?? '2.2');
    const value = Number(simInputs.value?.value ?? '85');

    const impressions = (budget / 18) * 1000;
    const clicks = Math.max(1, Math.round(impressions * (ctr / 100)));
    const conversions = Math.max(1, Math.round(clicks * (cvr / 100)));
    const cac = budget / conversions;
    const grossReturn = conversions * value;
    const roas = budget > 0 ? grossReturn / budget : 0;

    if (simReadouts.budget) simReadouts.budget.textContent = `S$${budget.toLocaleString('en-US')}`;
    if (simReadouts.ctr) simReadouts.ctr.textContent = `${ctr.toFixed(1)}%`;
    if (simReadouts.cvr) simReadouts.cvr.textContent = `${cvr.toFixed(1)}%`;
    if (simReadouts.value) simReadouts.value.textContent = `S$${value.toLocaleString('en-US')}`;

    if (simOutputs.clicks) simOutputs.clicks.textContent = clicks.toLocaleString('en-US');
    if (simOutputs.conversions) {
      simOutputs.conversions.textContent = conversions.toLocaleString('en-US');
    }
    if (simOutputs.cac) simOutputs.cac.textContent = `S$${cac.toFixed(2)}`;
    if (simOutputs.revenue) {
      simOutputs.revenue.textContent = `S$${Math.round(grossReturn).toLocaleString('en-US')} · ${roas.toFixed(2)}x`;
    }

    if (simOutputs.verdict) {
      if (roas >= 3.0) {
        simOutputs.verdict.textContent = `HIGH CONTRIBUTION (${roas.toFixed(2)}x) — ${activePreset.toUpperCase()} CAC clears comfortably with scalable cash buffer.`;
      } else if (roas >= 1.5) {
        simOutputs.verdict.textContent = `POSITIVE CONTRIBUTION (${roas.toFixed(2)}x) — ${activePreset.toUpperCase()} payback holds; monitor retention & margin.`;
      } else {
        simOutputs.verdict.textContent = `MARGIN COMPRESSED (${roas.toFixed(2)}x) — Tighten top-funnel CTR hook or lift AOV before scaling spend.`;
      }
    }
  };

  for (const input of Object.values(simInputs)) {
    input?.addEventListener('input', recalcSimulator);
    input?.addEventListener('change', () => {
      recalcSimulator();
      logOp();
    });
  }

  for (const btn of presetBtns) {
    btn.addEventListener('click', () => {
      activePreset = btn.dataset.simPreset === 'b2b' ? 'b2b' : 'b2c';
      for (const peer of presetBtns) {
        peer.setAttribute('aria-pressed', String(peer === btn));
      }
      if (activePreset === 'b2b') {
        if (simInputs.budget) simInputs.budget.value = '6000';
        if (simInputs.ctr) simInputs.ctr.value = '1.8';
        if (simInputs.cvr) simInputs.cvr.value = '2.6';
        if (simInputs.value) simInputs.value.value = '1800';
      } else {
        if (simInputs.budget) simInputs.budget.value = '2500';
        if (simInputs.ctr) simInputs.ctr.value = '2.4';
        if (simInputs.cvr) simInputs.cvr.value = '2.2';
        if (simInputs.value) simInputs.value.value = '85';
      }
      recalcSimulator();
      logOp();
    });
  }

  recalcSimulator();

  /* 7. Exhibition Walkway Rail Drag + Arrow Navigation */
  const railTrack = document.querySelector<HTMLElement>('[data-rail-track]');
  const railPrev = document.querySelector<HTMLButtonElement>('[data-rail-prev]');
  const railNext = document.querySelector<HTMLButtonElement>('[data-rail-next]');

  const stepRail = (dir: number): void => {
    if (!railTrack) return;
    const distance = Math.max(240, Math.round(railTrack.clientWidth * 0.72));
    railTrack.scrollBy({
      left: dir * distance,
      behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
    });
    logOp();
  };

  railPrev?.addEventListener('click', () => stepRail(-1));
  railNext?.addEventListener('click', () => stepRail(1));

  if (railTrack) {
    let dragging = false;
    let startX = 0;
    let startScrollLeft = 0;

    railTrack.addEventListener('pointerdown', (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      dragging = true;
      startX = event.clientX;
      startScrollLeft = railTrack.scrollLeft;
      railTrack.classList.add('is-dragging');
      railTrack.setPointerCapture(event.pointerId);
    });

    railTrack.addEventListener('pointermove', (event: PointerEvent) => {
      if (!dragging) return;
      railTrack.scrollLeft = startScrollLeft - (event.clientX - startX);
    });

    const endDrag = (): void => {
      dragging = false;
      railTrack.classList.remove('is-dragging');
    };
    railTrack.addEventListener('pointerup', endDrag);
    railTrack.addEventListener('pointercancel', endDrag);
  }

  /* 8. Brief Drawer */
  const drawerRoot = document.querySelector<HTMLElement>('[data-brief-drawer]');
  const openDrawerBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-open-drawer]')
  );
  const closeDrawerBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-close-drawer]')
  );
  const drawerBackdrop = document.querySelector<HTMLElement>('[data-drawer-backdrop]');
  const briefForm = document.querySelector<HTMLFormElement>('[data-brief-form]');
  const briefCopyBtn = document.querySelector<HTMLButtonElement>('[data-brief-copy]');
  const briefMailto = document.querySelector<HTMLAnchorElement>('[data-brief-mailto]');
  const briefStatus = document.querySelector<HTMLElement>('[data-brief-status]');
  const targetEmail = drawerRoot?.dataset.targetEmail ?? 'huntertanpersonal@gmail.com';

  let lastTrigger: HTMLElement | null = null;
  let drawerOpen = false;

  const composeBrief = (): string => {
    if (!briefForm) return '';
    const data = new FormData(briefForm);
    const scopes = data.getAll('scope').map(String).filter(Boolean);
    const timeline = String(data.get('timeline') ?? 'Full-Time / Graduate Role');
    const sender = String(data.get('sender') ?? '').trim() || 'Prospective Team';
    const notes =
      String(data.get('notes') ?? '').trim() ||
      'Interested in discussing a B2B/B2C marketing role, BD opportunity, or creative tech brief.';

    return [
      `TO: Hunter Tan <${targetEmail}>`,
      `FROM: ${sender}`,
      `MANDATE: ${scopes.length ? scopes.join(' + ') : 'Marketing & Creative Tech'}`,
      `TIMELINE: ${timeline}`,
      'NOTES:',
      notes,
    ].join('\n');
  };

  const syncMailto = (): void => {
    if (!briefMailto) return;
    const body = composeBrief();
    const subject = encodeURIComponent('Brief for Hunter Tan — Marketing & Creative Tech');
    briefMailto.href = `mailto:${targetEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const openDrawer = (trigger: HTMLElement | null): void => {
    if (!drawerRoot || drawerOpen) return;
    lastTrigger = trigger;
    drawerOpen = true;
    drawerRoot.hidden = false;
    document.body.classList.add('has-drawer-open');
    syncMailto();
    requestAnimationFrame(() => {
      drawerRoot.classList.add('is-open');
      drawerRoot
        .querySelector<HTMLElement>('button, input, select, textarea, a[href]')
        ?.focus();
    });
    logOp();
  };

  const closeDrawer = (): void => {
    if (!drawerRoot || !drawerOpen) return;
    drawerOpen = false;
    drawerRoot.classList.remove('is-open');
    drawerRoot.hidden = true;
    document.body.classList.remove('has-drawer-open');
    lastTrigger?.focus();
    lastTrigger = null;
  };

  for (const btn of openDrawerBtns) btn.addEventListener('click', () => openDrawer(btn));
  for (const btn of closeDrawerBtns) btn.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  briefForm?.addEventListener('input', syncMailto);
  briefForm?.addEventListener('change', syncMailto);

  briefCopyBtn?.addEventListener('click', async () => {
    const ok = await copyText(composeBrief());
    if (briefStatus) {
      briefStatus.textContent = ok
        ? `Brief copied. Paste directly or email ${targetEmail}.`
        : `Direct email: ${targetEmail}`;
    }
    logOp();
  });

  /* 9. Keyboard Shortcuts (1-4 Lenses, D Darkroom, Esc Drawer) */
  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && drawerOpen) {
      event.preventDefault();
      closeDrawer();
      return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT')
    ) {
      return;
    }

    const lens = LENS_SHORTCUTS[event.key];
    if (lens) {
      applyLens(lens, true);
      return;
    }

    if (event.key.toLowerCase() === 'd') {
      toggleTheme();
    }
  });
}
