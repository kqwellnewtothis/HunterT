import type { PillarId } from '../data/portfolio';

const STORAGE_THEME_KEY = 'ht-dossier-theme';
const PILLAR_SHORTCUTS: Record<string, PillarId> = {
  '1': 'all',
  '2': 'apps',
  '3': 'aqua',
  '4': 'lens',
  '5': 'design',
};

const copyText = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback handled below
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
};

export function initWorkspaceController(): void {
  let interactionCount = 0;

  const telemetryCountEls = Array.from(
    document.querySelectorAll<HTMLElement>('[data-telemetry-count]')
  );

  const logInteraction = (): void => {
    interactionCount += 1;
    const padded = String(interactionCount).padStart(2, '0');
    for (const el of telemetryCountEls) {
      el.textContent = padded;
    }
  };

  /* 1. Daylight / Actinic Theme Toggle */
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const themeLabel = document.querySelector<HTMLElement>('[data-theme-label]');

  const syncThemeUI = (theme: 'daylight' | 'actinic'): void => {
    document.documentElement.dataset.theme = theme;
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'actinic'));
    }
    if (themeLabel) {
      themeLabel.textContent = theme === 'actinic' ? 'ACTINIC NIGHT' : 'DAYLIGHT';
    }
  };

  const initialTheme =
    document.documentElement.dataset.theme === 'actinic' ? 'actinic' : 'daylight';
  syncThemeUI(initialTheme);

  const toggleTheme = (): void => {
    const next =
      document.documentElement.dataset.theme === 'actinic' ? 'daylight' : 'actinic';
    syncThemeUI(next);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {
      // Ignore storage restriction
    }
    window.dispatchEvent(new CustomEvent('dossier:theme-change', { detail: next }));
    logInteraction();
  };

  themeBtn?.addEventListener('click', toggleTheme);

  /* 2. Pillar Filtering ([ALL|APPS|AQUA|LENS|DESIGN]) + Shortcuts 1-5 */
  const filterButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-pillar-filter]')
  );
  const pillarSections = Array.from(
    document.querySelectorAll<HTMLElement>('[data-pillar-section]')
  );
  const activePillarEl = document.querySelector<HTMLElement>('[data-active-pillar-label]');

  let currentPillar: PillarId = 'all';

  const applyPillar = (nextPillar: PillarId, shouldRecord = true): void => {
    currentPillar = nextPillar;
    for (const btn of filterButtons) {
      const btnPillar = btn.dataset.pillarFilter as PillarId | undefined;
      btn.setAttribute('aria-pressed', String(btnPillar === nextPillar));
    }
    for (const sec of pillarSections) {
      const secPillar = sec.dataset.pillarSection;
      sec.hidden = nextPillar !== 'all' && secPillar !== nextPillar;
    }
    if (activePillarEl) {
      activePillarEl.textContent = nextPillar.toUpperCase();
    }
    if (shouldRecord) {
      logInteraction();
    }
  };

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      const next = (btn.dataset.pillarFilter as PillarId | undefined) ?? 'all';
      applyPillar(next, true);
    });
  }

  const tocLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-toc-pillar]')
  );
  for (const link of tocLinks) {
    link.addEventListener('click', () => {
      const targetPillar = link.dataset.tocPillar as PillarId | undefined;
      if (targetPillar && currentPillar !== 'all' && currentPillar !== targetPillar) {
        applyPillar('all', true);
      } else {
        logInteraction();
      }
    });
  }

  /* 3. Interactive App Sandbox (Rimless EI Dosing Workbench) */
  const eiVolumeInput = document.querySelector<HTMLInputElement>('[data-ei-liters]');
  const eiTierButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-ei-tier]')
  );
  const eiPresetButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-ei-preset]')
  );
  const eiKno3El = document.querySelector<HTMLElement>('[data-ei-out="kno3"]');
  const eiKh2po4El = document.querySelector<HTMLElement>('[data-ei-out="kh2po4"]');
  const eiMicrosEl = document.querySelector<HTMLElement>('[data-ei-out="micros"]');
  const eiWcEl = document.querySelector<HTMLElement>('[data-ei-out="wc"]');
  const eiCopyBtn = document.querySelector<HTMLButtonElement>('[data-ei-copy]');

  let eiTier: 'low' | 'high' = 'high';

  const recalcEI = (): string => {
    const rawLiters = Number(eiVolumeInput?.value ?? '64');
    const liters = Math.max(5, Math.min(1000, Number.isFinite(rawLiters) ? rawLiters : 64));
    const scale = (liters / 75) * (eiTier === 'high' ? 1 : 0.45);
    const kno3 = (scale * 1.45).toFixed(2);
    const kh2po4 = (scale * 0.35).toFixed(2);
    const micros = (scale * 0.4).toFixed(2);
    const wcLiters = Math.round(liters * (eiTier === 'high' ? 0.5 : 0.3));

    if (eiKno3El) eiKno3El.textContent = `${kno3}g · 3x/wk`;
    if (eiKh2po4El) eiKh2po4El.textContent = `${kh2po4}g · 3x/wk`;
    if (eiMicrosEl) eiMicrosEl.textContent = `${micros}g · 3x/wk`;
    if (eiWcEl) eiWcEl.textContent = `${wcLiters}L weekly`;

    return `EI Dosing (${liters}L, ${eiTier.toUpperCase()} PAR): KNO3 ${kno3}g, KH2PO4 ${kh2po4}g, Micros ${micros}g (3x/wk) + ${wcLiters}L WC`;
  };

  eiVolumeInput?.addEventListener('input', () => {
    recalcEI();
  });

  eiVolumeInput?.addEventListener('change', () => {
    recalcEI();
    logInteraction();
  });

  for (const btn of eiTierButtons) {
    btn.addEventListener('click', () => {
      eiTier = btn.dataset.eiTier === 'low' ? 'low' : 'high';
      for (const peer of eiTierButtons) {
        peer.setAttribute('aria-pressed', String(peer === btn));
      }
      recalcEI();
      logInteraction();
    });
  }

  for (const btn of eiPresetButtons) {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.eiPreset;
      if (eiVolumeInput && preset) {
        eiVolumeInput.value = preset;
      }
      recalcEI();
      logInteraction();
    });
  }

  eiCopyBtn?.addEventListener('click', async () => {
    const summary = recalcEI();
    const ok = await copyText(summary);
    if (eiCopyBtn) {
      const original = eiCopyBtn.dataset.originalLabel ?? 'Copy Dosing Spec';
      eiCopyBtn.dataset.originalLabel = original;
      eiCopyBtn.textContent = ok ? 'Copied Spec' : 'Spec Ready';
      window.setTimeout(() => {
        eiCopyBtn.textContent = original;
      }, 1800);
    }
    logInteraction();
  });

  recalcEI();

  /* 4. Aquascape Blueprint <-> Scape Toggle */
  const aquaCards = Array.from(document.querySelectorAll<HTMLElement>('[data-aqua-card]'));
  for (const card of aquaCards) {
    const toggleBtn = card.querySelector<HTMLButtonElement>('[data-aqua-toggle]');
    const stateLabel = card.querySelector<HTMLElement>('[data-aqua-state]');
    toggleBtn?.addEventListener('click', () => {
      const nextScape = !card.classList.contains('is-scape');
      card.classList.toggle('is-scape', nextScape);
      toggleBtn.setAttribute('aria-pressed', String(nextScape));
      toggleBtn.textContent = nextScape ? 'Show Blueprint' : 'Reveal Scape';
      if (stateLabel) {
        stateLabel.textContent = nextScape ? 'BOTANICAL PLATE' : 'BLUEPRINT SPEC';
      }
      logInteraction();
    });
  }

  /* 5. Contact Sheet Darkroom Develop (100% Tap Parity) & Storyboard Cuts */
  const contactCards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-contact-card]')
  );
  for (const card of contactCards) {
    const devBtn = card.querySelector<HTMLButtonElement>('[data-develop-toggle]');
    const stockBadge = card.querySelector<HTMLElement>('[data-develop-badge]');
    devBtn?.addEventListener('click', () => {
      const developed = !card.classList.contains('is-developed');
      card.classList.toggle('is-developed', developed);
      devBtn.setAttribute('aria-pressed', String(developed));
      devBtn.textContent = developed ? 'Return B&W' : 'Develop Color';
      if (stockBadge) {
        stockBadge.textContent = developed ? 'COLOR PRINT' : 'B&W PROOF';
      }
      logInteraction();
    });
  }

  const developAllBtn = document.querySelector<HTMLButtonElement>('[data-develop-all]');
  let allDeveloped = false;
  developAllBtn?.addEventListener('click', () => {
    allDeveloped = !allDeveloped;
    developAllBtn.setAttribute('aria-pressed', String(allDeveloped));
    developAllBtn.textContent = allDeveloped ? 'Reset Sheet B&W' : 'Develop Full Sheet';
    for (const card of contactCards) {
      card.classList.toggle('is-developed', allDeveloped);
      const devBtn = card.querySelector<HTMLButtonElement>('[data-develop-toggle]');
      const stockBadge = card.querySelector<HTMLElement>('[data-develop-badge]');
      if (devBtn) {
        devBtn.setAttribute('aria-pressed', String(allDeveloped));
        devBtn.textContent = allDeveloped ? 'Return B&W' : 'Develop Color';
      }
      if (stockBadge) {
        stockBadge.textContent = allDeveloped ? 'COLOR PRINT' : 'B&W PROOF';
      }
    }
    logInteraction();
  });

  const cutTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-cut-tab]'));
  const cutPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-cut-panel]'));
  for (const tab of cutTabs) {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.cutTab;
      for (const peer of cutTabs) {
        peer.setAttribute('aria-pressed', String(peer === tab));
      }
      for (const panel of cutPanels) {
        panel.hidden = panel.dataset.cutPanel !== targetId;
      }
      logInteraction();
    });
  }

  /* 6. Marketing Studio [CREATIVE VIEW] <-> [STRATEGY & KPI VIEW] */
  const studioGlobalBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-studio-mode-btn]')
  );
  const campaignCards = Array.from(
    document.querySelectorAll<HTMLElement>('[data-campaign-card]')
  );

  const setCardStudioMode = (card: HTMLElement, mode: 'creative' | 'strategy'): void => {
    const isStrategy = mode === 'strategy';
    card.dataset.campaignMode = mode;
    const creativePanel = card.querySelector<HTMLElement>('[data-view-panel="creative"]');
    const strategyPanel = card.querySelector<HTMLElement>('[data-view-panel="strategy"]');
    if (creativePanel) creativePanel.hidden = isStrategy;
    if (strategyPanel) strategyPanel.hidden = !isStrategy;

    const cardToggle = card.querySelector<HTMLButtonElement>('[data-campaign-toggle]');
    if (cardToggle) {
      cardToggle.setAttribute('aria-pressed', String(isStrategy));
      cardToggle.textContent = isStrategy ? 'Switch: Creative' : 'Switch: Strategy & KPI';
    }
  };

  for (const btn of studioGlobalBtns) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.studioModeBtn === 'strategy' ? 'strategy' : 'creative';
      for (const peer of studioGlobalBtns) {
        peer.setAttribute('aria-pressed', String(peer === btn));
      }
      for (const card of campaignCards) {
        setCardStudioMode(card, mode);
      }
      logInteraction();
    });
  }

  for (const card of campaignCards) {
    const cardToggle = card.querySelector<HTMLButtonElement>('[data-campaign-toggle]');
    cardToggle?.addEventListener('click', () => {
      const next = card.dataset.campaignMode === 'strategy' ? 'creative' : 'strategy';
      setCardStudioMode(card, next);
      logInteraction();
    });
  }

  /* 7. Ink Artwork IntersectionObserver (stroke-dashoffset draw-on) */
  const inkSvgs = Array.from(document.querySelectorAll<SVGElement>('[data-ink-svg]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (inkSvgs.length > 0) {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const svg of inkSvgs) svg.classList.add('is-drawn');
    } else {
      const inkObserver = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-drawn');
            obs.unobserve(entry.target);
          }
        },
        { threshold: 0.2 }
      );
      for (const svg of inkSvgs) inkObserver.observe(svg);
    }
  }

  /* 8. Commission / Pitch Brief Drawer */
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
  const briefEmailTarget = drawerRoot?.dataset.targetEmail ?? 'hunterrforbusiness@gmail.com';

  let lastTriggerEl: HTMLElement | null = null;
  let drawerOpen = false;

  const composeBrief = (): string => {
    if (!briefForm) return '';
    const data = new FormData(briefForm);
    const scopes = data.getAll('scope').map(String).filter(Boolean);
    const timeline = String(data.get('timeline') ?? 'Flexible');
    const sender = String(data.get('sender') ?? '').trim() || 'Prospective Partner';
    const notes =
      String(data.get('notes') ?? '').trim() ||
      'Interested in discussing a web build, marketing sprint, or custom visual commission.';

    return [
      `TO: Hunter Tan <${briefEmailTarget}>`,
      `FROM: ${sender}`,
      `PILLAR SCOPE: ${scopes.length ? scopes.join(' + ') : 'General / Multi-disciplinary'}`,
      `TIMELINE: ${timeline}`,
      `BRIEF:`,
      notes,
    ].join('\n');
  };

  const syncMailto = (): void => {
    if (!briefMailto) return;
    const body = composeBrief();
    const subject = encodeURIComponent('Commission / Pitch Brief — Rimless Studio Dossier');
    briefMailto.href = `mailto:${briefEmailTarget}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const openDrawer = (trigger: HTMLElement | null): void => {
    if (!drawerRoot || drawerOpen) return;
    lastTriggerEl = trigger;
    drawerOpen = true;
    drawerRoot.hidden = false;
    document.body.classList.add('has-drawer-open');
    syncMailto();
    requestAnimationFrame(() => {
      drawerRoot.classList.add('is-open');
      const firstFocusable = drawerRoot.querySelector<HTMLElement>(
        'button, input, select, textarea, a[href]'
      );
      firstFocusable?.focus();
    });
    logInteraction();
  };

  const closeDrawer = (): void => {
    if (!drawerRoot || !drawerOpen) return;
    drawerOpen = false;
    drawerRoot.classList.remove('is-open');
    drawerRoot.hidden = true;
    document.body.classList.remove('has-drawer-open');
    lastTriggerEl?.focus();
    lastTriggerEl = null;
  };

  for (const btn of openDrawerBtns) {
    btn.addEventListener('click', () => openDrawer(btn));
  }
  for (const btn of closeDrawerBtns) {
    btn.addEventListener('click', closeDrawer);
  }
  drawerBackdrop?.addEventListener('click', closeDrawer);

  briefForm?.addEventListener('input', syncMailto);
  briefForm?.addEventListener('change', syncMailto);

  briefCopyBtn?.addEventListener('click', async () => {
    const text = composeBrief();
    const ok = await copyText(text);
    if (briefStatus) {
      briefStatus.textContent = ok
        ? `Brief copied. Ready to paste or email ${briefEmailTarget}.`
        : `Direct email: ${briefEmailTarget}`;
    }
    logInteraction();
  });

  /* 9. Global Keyboard Shortcuts (1-5 Pillars, T Theme, Esc Drawer) */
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

    const mappedPillar = PILLAR_SHORTCUTS[event.key];
    if (mappedPillar) {
      applyPillar(mappedPillar, true);
      return;
    }

    if (event.key.toLowerCase() === 't') {
      toggleTheme();
    }
  });
}
